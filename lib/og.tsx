import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Helpers for the build-time share image and icons (app/opengraph-image.tsx,
 * app/icon.tsx, app/apple-icon.tsx). They run once at build, like next/font.
 */

type FontSpec = { family: string; weight?: number; italic?: boolean; name: string };

/**
 * Fetches a subset of a Google font (only the glyphs in `text`) as TTF, which the
 * image renderer needs (it can't read the WOFF2 files next/font serves).
 * Returns null if the network is unavailable, so the build never fails on it:
 * the image then falls back to the renderer's built-in font.
 */
export async function loadGoogleFont({ family, weight = 400, italic = false, name }: FontSpec, text: string) {
  try {
    const axis = italic ? `ital,wght@1,${weight}` : `wght@${weight}`;
    const url = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axis}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const data = await (await fetch(src[1])).arrayBuffer();
    return { name, data, weight: weight as 400 | 500 | 600, style: (italic ? "italic" : "normal") as "normal" | "italic" };
  } catch {
    return null;
  }
}

export function nonNull<T>(xs: (T | null)[]): T[] {
  return xs.filter((x): x is T => x !== null);
}

/** The couple's seal as a data URL for the share image (art-src/9-seal-og.png, 360px). */
export async function loadSealDataUrl() {
  const png = await readFile(join(process.cwd(), "art-src/9-seal-og.png"));
  return `data:image/png;base64,${png.toString("base64")}`;
}
