"""Removes the mandap from the Varmala art, keeping the couple.

The couple is cut out along their white sticker outline (hand-traced polygon),
the mandap area is repainted as open pastel sky over a soft-focus garden in the
painting's own colours, and the couple is pasted back on top.
In:  art-src/8-varmala-clean.png   Out: art-src/8-varmala-open.png
Run: python3 scripts/varmala-no-mandap.py
"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, random

random.seed(7)
SRC, OUT = "art-src/8-varmala-clean.png", "art-src/8-varmala-open.png"
im = Image.open(SRC).convert("RGB")
W, H = im.size
a = np.asarray(im).astype(float)

# the couple, traced just outside their white outline (source px)
COUPLE = [(138, 1294), (138, 1243), (175, 1220), (215, 1185), (250, 1152), (272, 1135), (296, 1110),
          (314, 1088), (312, 1068), (316, 1052), (326, 1043), (340, 1041), (355, 1044), (364, 1040),
          (374, 1033), (390, 1030), (405, 1032), (420, 1043), (434, 1057), (446, 1068), (466, 1077),
          (482, 1095), (496, 1118), (505, 1145), (511, 1175), (513, 1205), (512, 1230), (513, 1294),
          (428, 1294), (427, 1238), (417, 1236), (416, 1294)]

# area to repaint: the mandap, between the gold edge pillars
X0, X1, Y0 = 52, 684, 660
paint = Image.new("L", (W, H), 0)
ImageDraw.Draw(paint).rectangle((X0, Y0, X1, H), fill=255)

# ---- sky: continue each column's colour from just above the canopy, fading to a misty horizon
bg = a.copy()
top = a[Y0 - 6:Y0, X0:X1 + 1].mean(0)               # (w, 3)
top = np.asarray(Image.fromarray(top[None].astype("uint8")).resize((X1 - X0 + 1, 1)).filter(ImageFilter.GaussianBlur(6))).astype(float)[0]
haze = np.array([232, 226, 232.0])
HZ = 1010
for y in range(Y0, H):
    t = min(1, (y - Y0) / (HZ - Y0))
    t = t * t * (3 - 2 * t)
    bg[y, X0:X1 + 1] = top * (1 - t) + haze * t
    # solid hedge-and-lawn base under the foliage dabs, so no haze shows through
    g = min(1, max(0, (y - 1090) / 50))
    if g:
        base = np.array([96, 126, 66.0]) if y < 1190 else np.array([104, 134, 62.0])
        bg[y, X0:X1 + 1] = bg[y, X0:X1 + 1] * (1 - g) + base * g

layer = Image.fromarray(bg.astype("uint8"))

def blobs(n, ybox, rbox, cols, alpha, blur, xbox=(X0 - 20, X1 + 20)):
    global layer
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    for _ in range(n):
        x = random.uniform(*xbox); y = random.uniform(*ybox); r = random.uniform(*rbox)
        c = random.choice(cols)
        d.ellipse((x - r * 1.25, y - r, x + r * 1.25, y + r), fill=(*c, alpha))
    lay = lay.filter(ImageFilter.GaussianBlur(blur))
    layer = Image.alpha_composite(layer.convert("RGBA"), lay).convert("RGB")

# garden in the painting's own colours: misty tree line, side trees that frame the
# couple, hedges with soft roses, lawn. Clusters of blurred dabs read as foliage.
def tree(cx, base, height, width, cols, alpha, blur, dabs=60):
    global layer
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    for _ in range(dabs):
        t = random.random()
        y = base - t * height
        half = width * (0.35 + 0.65 * np.sin(np.pi * min(1, t * 1.15 + 0.05)))
        x = cx + random.uniform(-half, half)
        r = random.uniform(6, 15)
        c = random.choice(cols)
        d.ellipse((x - r, y - r * 0.8, x + r, y + r * 0.8), fill=(*c, alpha))
    layer = Image.alpha_composite(layer.convert("RGBA"), lay.filter(ImageFilter.GaussianBlur(blur))).convert("RGB")

FAR = [(184, 196, 170), (170, 186, 158), (196, 204, 186)]
MID = [(128, 152, 100), (112, 140, 88), (146, 166, 112), (100, 128, 80)]
NEAR = [(84, 114, 62), (70, 100, 54), (98, 128, 70), (60, 88, 48)]
blobs(90, (960, 1040), (16, 34), FAR, 120, 10)
for cx, h, w in [(80, 230, 70), (150, 170, 60), (600, 190, 64), (665, 240, 70), (250, 110, 60), (500, 120, 60)]:
    tree(cx, 1080, h, w, MID, 170, 4.5, dabs=110)
blobs(110, (1060, 1170), (10, 22), NEAR, 210, 3.5)
for cx, h, w in [(70, 120, 60), (668, 130, 60)]:
    tree(cx, 1200, h, w, NEAR, 230, 2.8, dabs=90)
blobs(26, (1120, 1205), (3, 6), [(160, 50, 74), (190, 90, 112), (222, 168, 182)], 170, 2.2)
blobs(80, (1190, 1300), (14, 30), [(104, 136, 60), (92, 124, 54), (118, 146, 70)], 240, 4)
blobs(18, (1225, 1292), (2.5, 5), [(236, 214, 220), (222, 176, 190)], 170, 1.6)

# painterly grain so the new area matches the art's texture
g = np.asarray(layer).astype(float)
g += np.random.default_rng(3).normal(0, 2.2, g.shape)
layer = Image.fromarray(np.clip(g, 0, 255).astype("uint8"))

feather = paint.filter(ImageFilter.GaussianBlur(3))
out = Image.composite(layer, im, feather)

cm = Image.new("L", (W, H), 0)
ImageDraw.Draw(cm).polygon(COUPLE, fill=255)
# drop the old misty background left inside the outline (gap between the faces,
# under the bride's raised arm): low saturation, mid brightness. White outline,
# skin and clothes are untouched.
f = a / 255
sat = (f.max(-1) - f.min(-1)) / np.maximum(f.max(-1), 1e-6)
mist = (sat < 0.17) & (f.max(-1) > 0.45) & (f.max(-1) < 0.91)
mist = Image.fromarray((mist * 255).astype("uint8")).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(7))
cm = Image.fromarray(np.minimum(np.asarray(cm), 255 - np.asarray(mist)))
cm = cm.filter(ImageFilter.GaussianBlur(0.8))
S = 1.2
bx0, by0, bx1 = 130, 1020, 526
TRIM = 5  # the screenshot left a pale line along the bottom edge
cut = im.crop((bx0, by0, bx1, H - TRIM)); cmc = cm.crop((bx0, by0, bx1, H - TRIM))
nw, nh = round(cut.width * S), round(cut.height * S)
cut = cut.resize((nw, nh), Image.LANCZOS); cmc = cmc.resize((nw, nh), Image.LANCZOS)
cx = (bx0 + bx1) / 2
px, py = round(cx - nw / 2), H - nh   # bottom edge kept, so the artist's signature stays in frame
out.paste(cut, (px, py), cmc)
out.save(OUT)
print("saved", OUT)
