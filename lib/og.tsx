import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { SEAL_LETTER_POS, SealArt } from "@/components/decorations/Seal";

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

/**
 * The seal for the share image, without its live letters: the image renderer has no
 * fonts inside SVG, so the initials are drawn on top as real text instead.
 * (viewBox 240×240; letter positions in SEAL_LETTERS.)
 */
export function OgSeal({ width, height }: { width: number; height: number }) {
  return flatten(<SealArt uid="og" letters={false} width={width} height={height} />);
}

/**
 * The image renderer accepts only plain tags inside <svg>, so expand the seal's small
 * hook-free sub-components (Leaf, Pomegranate, …) and fragments into plain elements.
 */
function flatten(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return node.map(flatten);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (typeof el.type === "function") return flatten((el.type as (p: unknown) => ReactNode)(el.props));
  if ((el.type as unknown) === Fragment) return Children.toArray(el.props.children).map(flatten);
  if (el.props.children === undefined) return el;
  return cloneElement(el, undefined, ...Children.toArray(el.props.children).map(flatten));
}

export const SEAL_LETTERS = { viewW: 240, viewH: 240, xV: SEAL_LETTER_POS.xL, xS: SEAL_LETTER_POS.xR, baseline: SEAL_LETTER_POS.baseline, size: SEAL_LETTER_POS.size };
