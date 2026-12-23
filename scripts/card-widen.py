"""
Wider versions of the invitation card (art-src/12-card-clean.png, 705 x 1533) so it
fills phone screens that are wider than the card, without stretching the flowers:

- the top and bottom floral garlands widen by seam insertion: extra columns go in
  along the least detailed paths between the flowers, so no flower is distorted;
- the cream centre (frame lines, paper) widens beside the monogram, with fresh grain;
- the side borders, corners, filigree and monogram are untouched.

Writes public/illustrations/12-card-monogram-w<width>.webp for each width.
The page picks the one nearest the screen's shape (components/invitation/InvitationCard.tsx).
"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "art-src", "12-card-clean.png")
OUT = os.path.join(ROOT, "public", "illustrations")

W, H = 705, 1533
WIDTHS = [782, 858, 935]  # card shapes 0.51, 0.56, 0.61 (width / height)

TOP = (0, 84)  # rows of the top garland, with the cream margin above and below it
BOTTOM = (1449, 1533)
INNER = (100, 605)  # columns the garland seams may use (clear of the side borders)
# where the centre widens: cream columns between the corner filigree and the monogram
CENTRE_COLS = (196, 509)

rng = np.random.default_rng(12)


def energy(img):
    g = img.mean(2)
    gx = np.abs(np.diff(g, axis=1, append=g[:, -1:]))
    gy = np.abs(np.diff(g, axis=0, append=g[-1:, :]))
    return gx + gy


def find_seam(e):
    h, w = e.shape
    cost = e.copy()
    back = np.zeros((h, w), dtype=np.int64)
    for y in range(1, h):
        prev = cost[y - 1]
        left = np.r_[np.inf, prev[:-1]]
        right = np.r_[prev[1:], np.inf]
        stack = np.vstack([left, prev, right])
        idx = stack.argmin(0)
        cost[y] += stack[idx, np.arange(w)]
        back[y] = np.arange(w) + idx - 1
    seam = np.zeros(h, dtype=np.int64)
    seam[-1] = cost[-1].argmin()
    for y in range(h - 1, 0, -1):
        seam[y - 1] = back[y, seam[y]]
    return seam


def widen_band(band, add):
    """seam insertion: find `add` low-energy seams, then duplicate each once"""
    h, w, _ = band.shape
    x0, x1 = INNER
    work = band[:, x0:x1].copy()
    index = np.tile(np.arange(x0, x1), (h, 1))  # original column of each working pixel
    seams = []
    for _ in range(add):
        s = find_seam(energy(work))
        seams.append(index[np.arange(h), s])
        keep = np.ones(work.shape[:2], bool)
        keep[np.arange(h), s] = False
        work = work[keep].reshape(h, -1, 3)
        index = index[keep].reshape(h, -1)
    # insert, row by row: each seam pixel is followed by the mean of it and its right neighbour
    out = np.zeros((h, w + add, 3))
    dup = np.zeros((h, w), dtype=np.int64)
    for s in seams:
        dup[np.arange(h), s] += 1
    for y in range(h):
        row = band[y]
        parts = []
        for x in range(w):
            parts.append(row[x])
            for _ in range(dup[y, x]):
                nxt = row[min(x + 1, w - 1)]
                parts.append((row[x] + nxt) / 2)
        out[y] = np.array(parts)
    return out


def widen_centre(mid, add):
    """repeat a clean cream column at two places beside the monogram, then re-grain"""
    left = add // 2
    right = add - left
    a, b = CENTRE_COLS
    col_a = mid[:, a : a + 1]
    col_b = mid[:, b : b + 1]
    fill_a = np.repeat(col_a, left, axis=1)
    fill_b = np.repeat(col_b, right, axis=1)
    # the paper grain, matched to the source's fine noise
    fill_a = fill_a + rng.normal(0, 1.1, fill_a.shape[:2])[..., None]
    fill_b = fill_b + rng.normal(0, 1.1, fill_b.shape[:2])[..., None]
    return np.concatenate([mid[:, :a], fill_a, mid[:, a:b], fill_b, mid[:, b:]], axis=1)


def main():
    src = np.asarray(Image.open(SRC).convert("RGB")).astype(float)
    assert src.shape[:2] == (H, W)
    for width in WIDTHS:
        add = width - W
        top = widen_band(src[TOP[0] : TOP[1]], add)
        mid = widen_centre(src[TOP[1] : BOTTOM[0]], add)
        bottom = widen_band(src[BOTTOM[0] : BOTTOM[1]], add)
        img = np.clip(np.concatenate([top, mid, bottom], axis=0), 0, 255).astype(np.uint8)
        out = os.path.join(OUT, f"12-card-monogram-w{width}.webp")
        Image.fromarray(img).save(out, quality=90, method=6)
        print("wrote", os.path.relpath(out, ROOT), img.shape[1], "x", img.shape[0])


main()
