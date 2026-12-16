"""Paints the sample wording out of the client's Phere reference (art-src/ref-phere.jpg)
so the page can set its own text in the sky. Writes art-src/10-phere-clean.png, and
art-src/10-phere-base.png with the four hanging garlands also painted out: the page
draws those as swaying layers (cut from the clean image by scripts/cut-layers.py).
Both artist's credits ("Designed by @illustrationpalette") are also painted out, with
the artist's permission: the one in the sky by filling from the surrounding sky, the
one over the lawn along its letters (art-src/10-phere-credit-mask.png, traced from the
sky credit's letter shapes).
Run: python3 scripts/phere-clean.py
"""
from PIL import Image, ImageFilter
import numpy as np

im = Image.open("art-src/ref-phere.jpg").convert("RGB")
a = np.asarray(im).astype(float)
H, W, _ = a.shape

def diffuse(img, holes, iters):
    """fill holes from the surrounding pixels (repeated neighbour averaging)"""
    fill = np.where(holes[..., None], img[~holes].mean(0), img)
    for _ in range(iters):
        p = np.pad(fill, ((1, 1), (1, 1), (0, 0)), mode="edge")
        fill = np.where(holes[..., None], (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4, img)
    return fill

grain = np.random.default_rng(11)

# artist's credit in the sky, left of the dome (dome pixels are kept)
cx0, cy0, cx1, cy1 = 90, 714, 286, 762
warm_px = (a[..., 0] - a[..., 2]) > -5
hole = np.zeros((H, W), bool)
hole[cy0:cy1, cx0:cx1] = True
hole &= ~warm_px
box_ = np.s_[cy0 - 8 : cy1 + 8, cx0 - 8 : cx1 + 8]
f = diffuse(a[box_], hole[box_], 2500)
a[box_] = np.where(hole[box_][..., None], f + grain.normal(0, 1.6, f.shape), a[box_])

# artist's credit over the lawn, along its letters
letters = np.asarray(Image.open("art-src/10-phere-credit-mask.png")) > 0
box_ = np.s_[1130:1200, 150:620]
f = diffuse(a[box_], letters[box_], 600)
a[box_] = np.where(letters[box_][..., None], f + grain.normal(0, 4, f.shape), a[box_])

# sample text lies in this band of sky; the dome's finial starts just below it
X0, X1, Y0, Y1 = 78, 660, 292, 676
lum = a.mean(-1)
bg = np.asarray(Image.fromarray(lum.astype("uint8")).filter(ImageFilter.BoxBlur(14))).astype(float)
warm = (a[..., 0] - a[..., 2]) > -25  # cream lettering and gold rules, not the blue sky
mask = np.zeros((H, W), bool)
band = np.s_[Y0:Y1, X0:X1]
mask[band] = ((lum - bg)[band] > 14) | (warm[band] & (lum[band] > 120))
mask[660:, 340:410] = False  # finial
m = Image.fromarray((mask * 255).astype("uint8"))
for _ in range(3):
    m = m.filter(ImageFilter.MaxFilter(3))
mask = np.asarray(m) > 0

def fill_holes(out, mask, box, iters=1200):
    """fill masked pixels inside box by diffusion from the surrounding pixels"""
    x0, y0, x1, y1 = box
    sub = out[y0:y1, x0:x1].copy()
    holes = mask[y0:y1, x0:x1]
    fill = np.where(holes[..., None], sub.mean((0, 1)), sub)
    for _ in range(iters):
        p = np.pad(fill, ((1, 1), (1, 1), (0, 0)), mode="edge")
        avg = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4
        fill = np.where(holes[..., None], avg, sub)
    # a little grain so the filled sky matches the painting's texture
    rng = np.random.default_rng(3)
    fill = np.where(holes[..., None], fill + rng.normal(0, 1.6, fill.shape), fill)
    out[y0:y1, x0:x1] = fill

out = a.copy()
fill_holes(out, mask, (X0 - 20, Y0 - 20, X1 + 20, Y1 + 20))
Image.fromarray(np.clip(out, 0, 255).astype("uint8")).save("art-src/10-phere-clean.png")

# the garlands, for the base image: the strip of sky holding each pair is rebuilt row
# by row from the sky just inside it (median across a few columns, smoothed down the
# rows so no star gets smeared sideways), feathered into the painting at its edges
STRIPS = [((0, 0, 166, 358), (186, 202)), ((572, 0, 736, 358), (558, 572))]
rng = np.random.default_rng(5)
for (x0, y0, x1, y1), (s0, s1) in STRIPS:
    col = np.median(out[y0:y1, s0:s1], axis=1)
    k = 21
    pad = np.pad(col, ((k // 2, k // 2), (0, 0)), mode="edge")
    col = np.stack([pad[i : i + len(col)] for i in range(k)]).mean(0)
    strip = np.repeat(col[:, None, :], x1 - x0, axis=1) + rng.normal(0, 1.6, (y1 - y0, x1 - x0, 3))
    fy = np.clip((y1 - np.arange(y0, y1)) / 16, 0, 1)[:, None]
    inner = x1 - x0 if x0 == 0 else 0
    xs = np.arange(x1 - x0)
    fx = np.clip((inner - xs if x0 == 0 else xs) / 14, 0, 1) if True else 1
    w = (fy * fx[None, :])[..., None]
    out[y0:y1, x0:x1] = strip * w + out[y0:y1, x0:x1] * (1 - w)
res = Image.fromarray(np.clip(out, 0, 255).astype("uint8"))
res.save("art-src/10-phere-base.png")
print("masked px:", int(mask.sum()))
