"""
Pre-renders the Hindi lines of the link previews (/hi, /hi/varmala) to PNGs in
art-src/og-hi/, shaped by macOS CoreText (scripts/render-text.swift), because the
preview renderer can't shape Devanagari. lib/og-invite.tsx embeds them.
Re-run after changing any Hindi wording in lib/strings.ts that the previews use.
  python3 scripts/og-hindi.py      (macOS; fetches the fonts from Google Fonts)
"""
import os, re, subprocess, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "art-src", "og-hi")
GOLD, CHAMPAGNE, MOON = "#D9B46A", "#F3DFAE", "#E8DCC4"

FONTS = {
    "display": "Noto+Serif+Devanagari:wght@600",
    "script": "Tiro+Devanagari+Hindi",
    "sans": "Mukta:wght@500",
}

# key: (font, px, colour, text); px matches the layout in lib/og-invite.tsx
LINES = {
    "label": ("sans", 30, GOLD, "सादर आमंत्रण"),
    "names": ("display", 84, CHAMPAGNE, "वेदिका संग साहिल"),
    "after-full": ("script", 42, GOLD, "के शुभ विवाह में"),
    "after-varmala": ("script", 42, GOLD, "के शुभ आरंभ में"),
    "date-full": ("display", 46, MOON, "26 एवं 27 जनवरी"),
    "date-varmala": ("display", 42, MOON, "27 जनवरी · दोपहर 12:38 बजे"),
    "venue": ("sans", 26, MOON, "The Silk Routee Resort and Spa · मंचर, पुणे"),
}


def font_file(spec, tmp):
    # an old user agent gets TTF links rather than WOFF2
    css = subprocess.run(["curl", "-sfA", "Mozilla/4.0", f"https://fonts.googleapis.com/css2?family={spec}"], check=True, capture_output=True, text=True).stdout
    urls = re.findall(r"url\((https://[^)]+\.ttf)\)", css)
    path = os.path.join(tmp, spec.split(":")[0] + ".ttf")
    subprocess.run(["curl", "-sfo", path, urls[0]], check=True)
    return path


def main():
    os.makedirs(OUT, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        files = {k: font_file(v, tmp) for k, v in FONTS.items()}
        swift = os.path.join(ROOT, "scripts", "render-text.swift")
        for key, (font, px, colour, text) in LINES.items():
            out = os.path.join(OUT, f"{key}.png")
            subprocess.run(["swift", swift, files[font], str(px), colour, text, out], check=True)
            print("wrote", os.path.relpath(out, ROOT))


main()
