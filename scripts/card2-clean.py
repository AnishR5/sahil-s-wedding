"""
The invitation card art, from the client's mockup (art-src/ref-card2.jpg, 878 x 1600):
crop the card, paint out its wording and the scroll cue (our live text and Scroll
link sit there instead), keep the floral border, inner frame, corner filigree and
the S V monogram with its peacock and procession.

Writes art-src/12-card-clean.png and public/illustrations/12-card-monogram.webp (705 x 1533).
Run: python3 scripts/card2-clean.py
"""
import numpy as np
from PIL import Image, ImageFilter

img = Image.open("art-src/ref-card2.jpg").convert("RGB").crop((101, 34, 806, 1567))
a = np.asarray(img).astype(float)
H, W, _ = a.shape


def diffuse(img, holes, iters):
    """fill holes from the surrounding pixels (repeated neighbour averaging)"""
    fill = np.where(holes[..., None], img[~holes].mean(0), img)
    for _ in range(iters):
        p = np.pad(fill, ((1, 1), (1, 1), (0, 0)), mode="edge")
        fill = np.where(holes[..., None], (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4, img)
    return fill


def clean(y0, y1, x0, x1, iters=500):
    box = np.s_[y0:y1, x0:x1]
    sub = a[box]
    L = sub.mean(2)
    sat = sub.max(2) - sub.min(2)
    # paper is a pale cream (L ~ 225-240, low saturation); anything darker or more coloured is ink
    paper_L = np.median(L)
    ink = (L < paper_L - 10) | (sat > np.median(sat) + 14)
    hole = np.asarray(Image.fromarray((ink * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
    f = diffuse(sub, hole, iters)
    a[box] = np.where(hole[..., None], f, sub)


clean(470, 1175, 140, 565)   # the wording
clean(1295, 1425, 230, 475)  # the scroll cue and its little ornament

# a whisper of grain over the filled areas so they match the paper
rng = np.random.default_rng(3)
n = rng.normal(0, 1.1, (H, W))[..., None]
mask = np.zeros((H, W), bool)
mask[470:1175, 140:565] = True
mask[1295:1425, 230:475] = True
a = np.where(mask[..., None], a + n, a)

out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
out.save("art-src/12-card-clean.png")
out.save("public/illustrations/12-card-monogram.webp", quality=90, method=6)
print(W, H)
