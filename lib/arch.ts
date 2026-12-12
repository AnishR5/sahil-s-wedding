/**
 * The one cusped (multifoil) arch used across the site.
 *
 * Shape: straight jambs, then `lobes` circular lobes per side climbing a pointed
 * two-centred arch, finished with a small ogee crown. Generated for a real width
 * and height so the lobes stay round at any aspect ratio.
 */

type Pt = [number, number];

export type ArchOptions = {
  /** lobes per side */
  lobes?: number;
  /** height of the arch head as a fraction of the width */
  head?: number;
  /** how far the lobes bulge (0.5 = semicircle) */
  bulge?: number;
  /** inset all edges by this many units (for inner outlines) */
  inset?: number;
  /** extra rise of the crown point, as a fraction of the width */
  crown?: number;
};

const f = (n: number) => Number(n.toFixed(2));

export function archPath(width: number, height: number, opts: ArchOptions = {}): string {
  const { lobes = 4, head = 0.6, bulge = 0.62, inset = 0, crown = 0.05 } = opts;
  const w = width - inset * 2;
  const h = height - inset * 2;
  const ox = inset;
  const oy = inset;

  const crownRise = w * crown;
  const s = Math.min(w * head, h * 0.7) + crownRise; // springline (y), measured from the top
  const apex: Pt = [w / 2, 0];
  const apexBase: Pt = [w / 2, crownRise]; // where the arcs would meet without the crown

  // circle through (0, s) and the apex base, centred on the springline
  const R = (Math.pow(w / 2, 2) + Math.pow(s - crownRise, 2)) / w;
  const cx = R;
  const cy = s;
  const a0 = Math.PI;
  let a1 = Math.atan2(apexBase[1] - cy, apexBase[0] - cx);
  if (a1 < a0) a1 += 2 * Math.PI; // keep walking upward from the left springing
  // walk from a0 (left springing) to just before the crown
  const stop = a0 + (a1 - a0) * 0.9;
  const left: Pt[] = [];
  for (let i = 0; i <= lobes; i++) {
    const a = a0 + ((stop - a0) * i) / lobes;
    left.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }

  const P = (p: Pt) => `${f(p[0] + ox)} ${f(p[1] + oy)}`;
  const arcTo = (from: Pt, to: Pt) => {
    const chord = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const r = chord * bulge;
    return `A ${f(r)} ${f(r)} 0 0 1 ${P(to)}`;
  };

  const right: Pt[] = left.map(([x, y]) => [w - x, y] as Pt).reverse();
  const lastL = left[left.length - 1];
  const firstR = right[0];

  let d = `M ${P([0, h])} L ${P(left[0])} `;
  for (let i = 1; i < left.length; i++) d += arcTo(left[i - 1], left[i]) + " ";
  // ogee crown: concave out of the last lobe, convex into the point
  const k = (apex[0] - lastL[0]) * 0.55;
  d += `C ${P([lastL[0] + k * 0.2, lastL[1] - k * 0.7])} ${P([apex[0] - k * 0.35, apex[1] + k * 0.45])} ${P(apex)} `;
  d += `C ${P([apex[0] + k * 0.35, apex[1] + k * 0.45])} ${P([firstR[0] - k * 0.2, firstR[1] - k * 0.7])} ${P(firstR)} `;
  for (let i = 1; i < right.length; i++) d += arcTo(right[i - 1], right[i]) + " ";
  d += `L ${P([w, h])} Z`;
  return d;
}

/** SVG data URL of the arch, for CSS mask-image (container must share the aspect ratio). */
export function archMaskUrl(width: number, height: number, opts?: ArchOptions): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}' preserveAspectRatio='none'><path d='${archPath(width, height, opts)}' fill='black'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
