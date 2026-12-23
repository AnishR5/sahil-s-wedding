// Crops the approved reference art (grey letterbox bars, screenshot artifacts),
// resizes it to a sensible maximum width and writes WebP into public/illustrations.
// Source files live in art-src/ (not served). Run with: npm run images
//
// Note: art-src/8-varmala-clean.png is 8-varmala.webp with the screenshot magnifier
// button painted out (patched from the mirrored left side of the mandap).
// art-src/7-clean.png is 7.webp with the screenshot magnifier button
// painted out (patched with the repeating balustrade from the same image).
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const OUT = "public/illustrations";
const MAX_W = 1200;

/** crop boxes are in source pixels: left, top, width, height */
const jobs = [
  { src: "art-src/1.png", out: "01-seal-crest" }, // reference only, "HM" is baked in: never render
  { src: "art-src/2.webp", out: "02-card-reference" }, // reference only, sample text baked in
  { src: "art-src/3.webp", out: "03-engagement", ambient: true, crop: { left: 0, top: 78, width: 1125, height: 1844 } },
  { src: "art-src/4.webp", out: "04-haldi", ambient: true, crop: { left: 22, top: 83, width: 1103, height: 1833 } },
  { src: "art-src/5.jpg", out: "05-sangeet", ambient: true },
  { src: "art-src/6.png", out: "06-varmala" }, // reference only, sample text baked in
  { src: "art-src/7-clean.png", out: "07-mayra", ambient: true },
  // couple's chosen Varmala art; screenshot magnifier button painted out (mirrored patch)
  { src: "art-src/8-varmala-clean.png", out: "08-varmala", ambient: true },
  // client's Phere reference: sample wording and the garlands painted out (scripts/phere-clean.py)
  { src: "art-src/10-phere-sunset.png", out: "10-phere-sunset", ambient: true }, // scripts/phere-sunset.py
];

await mkdir(OUT, { recursive: true });
for (const j of jobs) {
  let img = sharp(j.src);
  if (j.crop) img = img.extract(j.crop);
  img = img.resize({ width: MAX_W, withoutEnlargement: true });
  const info = await img.webp({ quality: 86, effort: 6 }).toFile(`${OUT}/${j.out}.webp`);
  console.log(`${j.out}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);

  // Tiny pre-blurred copy for the desktop side extensions (upscaled by the browser = soft wash, no CSS blur)
  if (j.ambient) {
    let amb = sharp(j.src);
    if (j.crop) amb = amb.extract(j.crop);
    await amb.resize({ width: 36 }).blur(1.2).webp({ quality: 70 }).toFile(`${OUT}/${j.out}-ambient.webp`);
  }
}
