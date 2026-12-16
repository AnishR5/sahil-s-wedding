"""
The invitation card art (art-src/ref-card.png, 732 x 1024, the designer's card,
used with their permission): paint the sample wording out of the centre panel,
then cut the card into three slices so it can grow taller on a phone:

  top    rows 0..490    (corner flowers, top of the panel)
  mid    59 rows that repeat seamlessly: the panel and its border band from rows
         490..549 (four repeats of the band's 14.7 px pattern); the side margins
         from one row of buti motifs (rows 490..541) padded with 8 plain rows
  bottom rows 549..1024 (bottom of the panel, corner flowers)

Writes art-src/11-card-clean.png and public/illustrations/11-card-floral-{top,mid,bottom}.webp.
Run: python3 scripts/card-clean.py
"""
import numpy as np
from PIL import Image, ImageFilter

SRC = "art-src/ref-card.png"
TOP_END, BOTTOM_START = 490, 549
SIDES = [(0, 118), (616, 732)]  # buti margins, outside the border band

img = Image.open(SRC).convert("RGB")
a = np.asarray(img).astype(float)
H, W, _ = a.shape


def diffuse(img, holes, iters):
    """fill holes from the surrounding pixels (repeated neighbour averaging)"""
    fill = np.where(holes[..., None], img[~holes].mean(0), img)
    for _ in range(iters):
        p = np.pad(fill, ((1, 1), (1, 1), (0, 0)), mode="edge")
        fill = np.where(holes[..., None], (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4, img)
    return fill


# the wording sits inside the panel; panel paper is about L 195-210, ink is darker
x0, y0, x1, y1 = 205, 236, 525, 768
box = np.s_[y0:y1, x0:x1]
L = a[box].mean(2)
sat = a[box].max(2) - a[box].min(2)
ink = (L < 184) & (sat < 34)  # neutral ink only: the flowers that overlap the panel are coloured
ink_img = Image.fromarray((ink * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
hole = np.asarray(ink_img) > 0

# fine texture of the bare panel, to lay back over the smooth fill
bare = a[188:230, 200:530]
hp = bare - np.asarray(Image.fromarray(bare.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(float)
sigma = hp.std()

f = diffuse(a[box], hole, 600)
rng = np.random.default_rng(7)
n = rng.normal(0, 1, f.shape[:2])
n = np.asarray(Image.fromarray(((n * 40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7))).astype(float) - 128
noise = (n / max(n.std(), 1e-3) * sigma * 0.55)[..., None]
a[box] = np.where(hole[..., None], f + noise, a[box])
out = np.clip(a, 0, 255).astype(np.uint8)
Image.fromarray(out).save("art-src/11-card-clean.png")

mid = out[TOP_END:BOTTOM_START].copy()
for c0, c1 in SIDES:
    mid[:, c0:c1] = np.concatenate([out[490:541, c0:c1], out[527:535, c0:c1]])
slices = {"top": out[:TOP_END], "mid": mid, "bottom": out[BOTTOM_START:]}
for name, px in slices.items():
    Image.fromarray(px).save(f"public/illustrations/11-card-floral-{name}.webp", quality=90, method=6)
    print(name, W, len(px))
print("panel sigma", round(sigma, 2))
