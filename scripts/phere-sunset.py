"""
Turns the Phere painting (art-src/10-phere-base.png, a starry night) into a radiant
sunset: a low sun glows behind the mandap's dome and streaks of light fan out from
it across the sky, gold near the sun, through amber, orange and red, to crimson and
a deep indigo at the top corners. The garden and mandap pick up warm sunset light.
The sky replaces the painted night (stars and all); everything else is the painting.

Writes art-src/10-phere-sunset.png; scripts/process-images.mjs makes the web file.
"""
import numpy as np
from PIL import Image, ImageFilter

SRC = "art-src/10-phere-base.png"
OUT = "art-src/10-phere-sunset.png"

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(float)
H, W, _ = a.shape
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = 0.299 * r + 0.587 * g + 0.114 * b
rng = np.random.default_rng(7)

# --- the sky: the cool, blue-grey paint (the mandap, flowers and lawn are all warm or green)
sky = (b > r + 8) & (b >= g - 2) & (lum < 200)
m = Image.fromarray((sky * 255).astype(np.uint8))
m = m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))  # close the star holes
m = m.filter(ImageFilter.GaussianBlur(1.6))
mask = np.asarray(m).astype(float)[..., None] / 255
yy = np.arange(H)[:, None] / H
mask *= np.clip((0.82 - yy) / 0.04, 0, 1)[..., None]

# --- polar coordinates about the sun, low behind the mandap's dome
SX, SY = 0.47 * W, 0.66 * H
X, Y = np.meshgrid(np.arange(W), np.arange(H))
dx, dy = X - SX, Y - SY
dist = np.hypot(dx, dy) / H  # in painting heights
ang = np.arctan2(dy, dx)  # radians

# colour by distance from the sun
stops = [
    (0.00, (255, 236, 176)),  # pale gold, the sun
    (0.07, (255, 206, 120)),  # gold
    (0.16, (248, 164, 72)),  # amber
    (0.27, (234, 116, 52)),  # orange
    (0.38, (206, 74, 46)),  # red-orange
    (0.50, (166, 44, 50)),  # crimson
    (0.62, (116, 30, 56)),  # wine
    (0.72, (70, 28, 64)),  # plum
    (0.84, (36, 30, 66)),  # indigo
    (1.20, (18, 24, 54)),
]
ds = np.array([s[0] for s in stops])
cs = np.array([s[1] for s in stops], dtype=float)
base = np.stack([np.interp(dist, ds, cs[:, c]) for c in range(3)], axis=-1)

# --- the rays: brightness that varies with angle (fine streaks over broad bands),
# broken into soft dashes along each ray, the way long exposures smear the clouds
def angular_noise(n_bins, smooth):
    v = rng.normal(0, 1, n_bins)
    k = np.exp(-0.5 * (np.arange(-3 * smooth, 3 * smooth + 1) / smooth) ** 2)
    v = np.convolve(np.r_[v[-len(k):], v, v[: len(k)]], k / k.sum(), mode="same")[len(k) : -len(k)]
    return (v - v.mean()) / (v.std() + 1e-6)

t = (ang + np.pi) / (2 * np.pi)  # 0..1 round the sun
fine = angular_noise(2400, 2.0)
broad = angular_noise(2400, 28.0)
i = (t * 2399).astype(int)
streak = 0.55 * fine[i] + 0.8 * broad[i]
phase = angular_noise(2400, 6.0)[i] * 3.0
dash = np.sin(dist * 120 + phase)  # the rippled breaks along each ray
rays = streak * 0.16 + dash * 0.05 * np.clip(dist / 0.3, 0, 1)
rays *= np.clip(dist / 0.05, 0, 1)  # the sun itself stays smooth
sky_col = base * (1 + rays[..., None])

# each ray leans its own way: some more golden, some more crimson, and far out
# (where the sky is already dark) a few turn a cool blue
lean = angular_noise(2400, 9.0)[i]
gold = np.array([1.08, 1.02, 0.86])
crimson = np.array([1.0, 0.82, 0.9])
w = np.clip(lean, 0, 1.5)[..., None] / 1.5
v = np.clip(-lean, 0, 1.5)[..., None] / 1.5
sky_col = sky_col * (1 + w * (gold - 1) + v * (crimson - 1))
cool = np.clip(angular_noise(2400, 14.0)[i] - 0.6, 0, 1.2)[..., None] / 1.2 * np.clip((dist - 0.5) / 0.3, 0, 1)[..., None]
sky_col = sky_col * (1 - 0.6 * cool) + np.array([52, 74, 128]) * 0.6 * cool

# a cool teal-blue glimpse low on the left, between the warm rays
teal = np.exp(-(((X - 0.12 * W) / (0.16 * W)) ** 2) - (((Y - 0.56 * H) / (0.05 * H)) ** 2))
sky_col = sky_col * (1 - 0.45 * teal[..., None]) + np.array([70, 110, 130]) * 0.45 * teal[..., None]

# the sun's bloom
bloom = np.exp(-((dist / 0.09) ** 2))
sky_col = sky_col + bloom[..., None] * np.array([30, 26, 16])

# keep a trace of the painting's own brushwork
local = np.asarray(Image.fromarray(np.clip(lum, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(40))).astype(float)
detail = np.clip(lum - local, -30, 10)
sky_col = sky_col * (1 + detail[..., None] / 200)

# a soft deepening behind the page's words (the open sky between the garlands and the
# dome), so the ivory type reads clearly; it looks like the heavier sky overhead
calm = np.exp(-(((X - 0.5 * W) / (0.42 * W)) ** 2) - (((Y - 0.355 * H) / (0.16 * H)) ** 2))
sky_col = sky_col * (1 - 0.3 * calm[..., None])

out = a * (1 - mask) + sky_col * mask

# --- warm sunset light on the garden and mandap, strongest near the sun
near = np.clip(1 - dist / 0.7, 0, 1)[..., None]
lit = out * (np.array([1.04, 0.99, 0.9]) + near * np.array([0.04, 0.0, -0.06]))
out = out * mask + lit * (1 - mask)

Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(OUT)
print("wrote", OUT)
