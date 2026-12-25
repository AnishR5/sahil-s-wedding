/**
 * Shared measurements for the Shubh Arambh (Varmala-only) invitation's 3D scene,
 * kept free of three.js so the page can lay out its words before (or without) WebGL.
 *
 * World units: the wreath is an oval centred on the origin; the camera looks a little
 * below it so the wreath sits high on the screen, leaving room for the venue beneath.
 */

export const FOV = 30; // degrees, vertical
export const TUBE = 0.17; // how far the flowers sit from the garland's centre line

/** the joined wreath: an upright oval, like a mirror frame */
export const WREATH = { rx: 1.36, ry: 1.92 };

/** the two garlands before they meet: hanging loops either side */
export const FLOAT = { cx: 0.9, a: 0.55, b: 1.1, droop: 0.24 };

/** where the camera looks (world y); below the wreath's centre */
export const TARGET_Y = -0.6;

export type Layout = {
  /** camera distance */
  d: number;
  /** CSS pixels per world unit at the wreath's depth */
  ppu: number;
  /** the open space inside the wreath, in CSS pixels */
  inner: { cx: number; cy: number; w: number; h: number };
  /** the wreath's outer bottom edge, in CSS pixels from the top */
  bottom: number;
};

export function fitLayout(vw: number, vh: number): Layout {
  const aspect = vw / vh;
  const t = Math.tan((FOV * Math.PI) / 360);
  const edge = TUBE * 1.7;
  const needW = Math.max(2 * (WREATH.rx + edge), 2 * (FLOAT.cx + FLOAT.a + edge)) / 0.9;
  const needH = (2 * (WREATH.ry + edge)) / 0.7;
  const d = Math.max(needH / (2 * t), needW / (2 * t * aspect));
  const ppu = vh / (2 * d * t);
  const cy = vh / 2 + TARGET_Y * ppu; // world y = 0 on screen
  const inset = TUBE * 2.2;
  return {
    d,
    ppu,
    inner: { cx: vw / 2, cy, w: 2 * (WREATH.rx - inset) * ppu, h: 2 * (WREATH.ry - inset) * ppu },
    bottom: cy + (WREATH.ry + edge) * ppu,
  };
}
