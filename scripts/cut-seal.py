"""Cut the couple's seal (art-src/9-seal.jpg) out of its white background as a round,
transparent image: public/illustrations/09-seal.webp for the site, art-src/9-seal-og.png for the
social preview image (Satori reads PNG)."""
from PIL import Image, ImageDraw

CX, CY, R = 639.5, 576, 508.5  # disc measured from the source
SS = 4
im = Image.open("art-src/9-seal.jpg").convert("RGB")
box = (round(CX - R), round(CY - R), round(CX + R), round(CY + R))
disc = im.crop(box)
w, h = disc.size
mask = Image.new("L", (w * SS, h * SS), 0)
ImageDraw.Draw(mask).ellipse((0, 0, w * SS - 1, h * SS - 1), fill=255)
disc.putalpha(mask.resize((w, h), Image.LANCZOS))
disc.resize((720, 720), Image.LANCZOS).save("public/illustrations/09-seal.webp", quality=90, method=6)
disc.resize((360, 360), Image.LANCZOS).save("art-src/9-seal-og.png", optimize=True)
print(disc.size)
