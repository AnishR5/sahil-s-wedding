"""Cuts animatable layers (lanterns, hanging ornaments) out of section art.

Each layer is the art inside a box, masked to the object's own colours and
dilated a few pixels, so when the layer sways by a degree it always covers
the static copy underneath. Output: public/illustrations/layers/*.webp plus
the box in % of the art (printed, copy into lib/assets.ts).
Run: python3 scripts/cut-layers.py
"""
from PIL import Image, ImageFilter, ImageDraw
import numpy as np, colorsys, os

OUT = "public/illustrations/layers"
os.makedirs(OUT, exist_ok=True)

def cut(src, name, box, keep=None, grow=9, poly=None, string_x=None, clear_above=0):
    im = Image.open(src).convert("RGB")
    W, H = im.size
    crop = im.crop(box)
    a = np.asarray(crop).astype(float) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    sat = (mx - mn) / np.maximum(mx, 1e-6)
    hue = np.zeros_like(mx)
    d = np.maximum(mx - mn, 1e-6)
    hue = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    if poly:  # hand-drawn silhouette (crop coords) where colours can't separate object from background
        mask = Image.new("L", crop.size, 0)
        ImageDraw.Draw(mask).polygon(poly, fill=255)
    else:
        m = keep(hue, sat, mx, r, g, b)
        m[:clear_above] = False  # e.g. stone of the arch the string hangs from
        mask = Image.fromarray((m * 255).astype("uint8"))
        if string_x is not None:  # faint hanging string: include it so object and string move together
            ImageDraw.Draw(mask).rectangle((string_x - 1, 0, string_x + 1, crop.size[1] // 2 + 20), fill=255)
    # close small holes, then grow so the layer hides its static twin
    mask = mask.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(3))
    for _ in range(grow // 2):
        mask = mask.filter(ImageFilter.MaxFilter(3))
    mask = mask.filter(ImageFilter.GaussianBlur(1.6))
    out = crop.convert("RGBA")
    out.putalpha(mask)
    out.save(f"{OUT}/{name}.webp", quality=90)
    l, t, rr, bb = box
    print(f"{name}: left {l/W*100:.2f}% top {t/H*100:.2f}% width {(rr-l)/W*100:.2f}% height {(bb-t)/H*100:.2f}%")

# gold/brass lantern bodies + warm candle glow; excludes cream paper, greens, pinks
def brass(h, s, v, r, g, b):
    gold = (h > 18) & (h < 55) & (s > 0.28) & (v > 0.25)
    dark = (v < 0.45) & (s > 0.2) & (h < 60)
    glow = (h > 20) & (h < 60) & (v > 0.85) & (s > 0.15)
    return gold | dark | glow

# hanging tassel ornament: magenta beads + gold
def ornament(h, s, v, r, g, b):
    return ((s > 0.3) & ((h < 60) | (h > 300))) | (v < 0.5)

E = "public/illustrations/03-engagement.webp"
def lantern(cx, bottom):
    return [(cx-7,0),(cx+7,0),(cx+7,80),(cx+37,108),(cx+44,130),(cx+44,235),(cx+26,252),(cx+12,bottom),
            (cx-12,bottom),(cx-26,252),(cx-44,235),(cx-44,130),(cx-37,108),(cx-7,80)]
cut(E, "03-lantern-left", (44, 138, 150, 432), poly=lantern(54, 292), grow=7)
cut(E, "03-lantern-right", (1016, 136, 1122, 446), poly=lantern(53, 308), grow=7)
cut(E, "03-ornament", (526, 60, 606, 232), ornament)

# ---------- Haldi: everything that isn't cream paper ----------
def not_paper(h, s, v, r, g, b):
    return (s > 0.13) | (v < 0.82)

H = "public/illustrations/04-haldi.webp"
cut(H, "04-marigold-long", (298, 18, 374, 334), not_paper, grow=5)
cut(H, "04-bead-string", (364, 18, 426, 238), not_paper, grow=5)
cut(H, "04-marigold-short", (486, 0, 548, 164), not_paper, grow=5)
cut(H, "04-bell-charm", (910, 108, 960, 304), not_paper, grow=5)
cut(H, "04-birdcage", (970, 120, 1103, 374), not_paper, grow=5)

# ---------- Mayra: the three paper lotuses on their strings, and the peacock ----------
def not_sage(h, s, v, r, g, b):
    return (s > 0.2) | (v < 0.72)

M = "public/illustrations/07-mayra.webp"
cut(M, "07-lotus-left", (252, 338, 362, 594), not_sage, grow=5, string_x=306 - 252)
cut(M, "07-lotus-center", (384, 236, 530, 598), not_sage, grow=5, string_x=456 - 384, clear_above=60)
cut(M, "07-lotus-right", (536, 338, 650, 596), not_sage, grow=5, string_x=593 - 536)

# ---------- Varmala: the two free-hanging jasmine strings with their brass bells ----------
V = "public/illustrations/08-varmala.webp"
def jasmine(w, bell_top, bottom):
    m = w // 2
    return [(10, 0), (w - 10, 0), (w - 10, bell_top - 4), (w - 4, bell_top), (w - 2, bottom),
            (2, bottom), (4, bell_top), (10, bell_top - 4)]
cut(V, "08-jasmine-left", (70, 150, 132, 420), poly=jasmine(62, 230, 268), grow=3)
cut(V, "08-jasmine-right", (604, 150, 666, 402), poly=jasmine(62, 210, 250), grow=3)

# ---------- Phere: the four floral garlands hanging from the top of the frame ----------
# Cut from the text-free painting; the page's base image has them painted out
# (scripts/phere-clean.py), so only these swaying copies are seen.
P = "art-src/10-phere-clean.png"
def garland(clear=None):
    def keep(h, s, v, r, g, b):
        m = (r / (b + 1e-3) > 0.85) | (v > 0.62)
        if clear:
            x1, y1 = clear  # the neighbouring garland's edge inside this box
            m[:y1, :x1] = False
        return m
    return keep
cut(P, "10-garland-l1", (0, 90, 80, 350), garland(), grow=3)
cut(P, "10-garland-l2", (78, 0, 156, 262), garland(), grow=3)
cut(P, "10-garland-r2", (586, 0, 666, 262), garland(), grow=3)
cut(P, "10-garland-r1", (656, 90, 736, 350), garland(clear=(14, 172)), grow=3)
