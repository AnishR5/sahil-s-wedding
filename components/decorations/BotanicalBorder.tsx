/**
 * The invitation card's frame, after reference Image 2: a sage band with tiny florets,
 * a mustard trellis band, and painted vines of leaves and flowers climbing both sides,
 * with flowering plants at the foot. Everything is SVG so it stays sharp and tints easily.
 *
 * Geometry is computed (deterministically) from a few parameters so the vines look
 * hand-placed without hundreds of hand-written paths.
 */

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** sage band: cream four-petal florets */
export const SAGE_TILE = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22'><rect width='22' height='22' fill='#8D9C62'/><g fill='#F3EBD3' opacity='0.85'><circle cx='11' cy='8.6' r='1.5'/><circle cx='11' cy='13.4' r='1.5'/><circle cx='8.6' cy='11' r='1.5'/><circle cx='13.4' cy='11' r='1.5'/></g><circle cx='11' cy='11' r='1' fill='#C2403F'/><circle cx='0' cy='0' r='0.9' fill='#E7D9A8'/><circle cx='22' cy='22' r='0.9' fill='#E7D9A8'/><circle cx='22' cy='0' r='0.9' fill='#E7D9A8'/><circle cx='0' cy='22' r='0.9' fill='#E7D9A8'/></svg>`
);

/** mustard trellis band */
export const TRELLIS_TILE = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18'><rect width='18' height='18' fill='#E2B24C'/><path d='M0 0 L18 18 M18 0 L0 18' stroke='#C8962F' stroke-width='1' opacity='0.7'/><circle cx='9' cy='9' r='1.6' fill='#F6E2A6'/><circle cx='9' cy='9' r='0.7' fill='#B5506A'/><circle cx='0' cy='0' r='1.2' fill='#F6E2A6'/><circle cx='18' cy='0' r='1.2' fill='#F6E2A6'/><circle cx='0' cy='18' r='1.2' fill='#F6E2A6'/><circle cx='18' cy='18' r='1.2' fill='#F6E2A6'/></svg>`
);

const n = (v: number) => Number(v.toFixed(1));

function Leaf({ x, y, a, s = 1, tone = 0 }: { x: number; y: number; a: number; s?: number; tone?: number }) {
  const fills = ["#4F6B3A", "#6E8A49", "#86A05C"];
  return (
    <g transform={`translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${s})`}>
      <path d="M0 0 C9 -11 28 -11 40 0 C28 11 9 11 0 0Z" fill={fills[tone % 3]} />
      <path d="M0 0 C9 -11 28 -11 40 0 C28 4 12 4 0 0Z" fill="#fff" opacity="0.12" />
      <path d="M2 0 C14 -1 26 -1 37 0" stroke="#E8E2C0" strokeWidth="0.8" fill="none" opacity="0.55" />
    </g>
  );
}

/** a top-view rosette, Mughal-botanical style */
function Rosette({ x, y, s = 1, hue = 0 }: { x: number; y: number; s?: number; hue?: number }) {
  const outer = hue === 0 ? "#D78B92" : "#C76E5E";
  const inner = hue === 0 ? "#A9455C" : "#9E3B36";
  return (
    <g transform={`translate(${n(x)} ${n(y)}) scale(${s})`}>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={`o${i}`} cx="0" cy="-10" rx="5.6" ry="9" fill={outer} transform={`rotate(${i * 40})`} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={`i${i}`} cx="0" cy="-6" rx="3.4" ry="6" fill={inner} transform={`rotate(${i * 40 + 20})`} />
      ))}
      <circle r="4.2" fill="#E3B04B" />
      <g fill="#8C3A2E">
        <circle cx="-1.4" cy="-1" r="0.7" /><circle cx="1.5" cy="0.6" r="0.7" /><circle cx="0" cy="1.8" r="0.6" />
      </g>
    </g>
  );
}

/** a side-view carnation / bud on its sepals */
function Carnation({ x, y, a = 0, s = 1 }: { x: number; y: number; a?: number; s?: number }) {
  return (
    <g transform={`translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${s})`}>
      <path d="M0 0 C-12 -4 -16 -16 -12 -24 C-8 -18 -4 -18 -3 -24 C-1 -18 1 -18 3 -24 C4 -18 8 -18 12 -24 C16 -16 12 -4 0 0Z" fill="#B8506A" />
      <path d="M0 -3 C-7 -6 -9 -15 -6 -20 C-3 -15 3 -15 6 -20 C9 -15 7 -6 0 -3Z" fill="#E09AA2" />
      <path d="M-6 2 C-3 -3 3 -3 6 2 C3 5 -3 5 -6 2Z" fill="#5C7A3E" />
    </g>
  );
}

function Bud({ x, y, a = 0, s = 1 }: { x: number; y: number; a?: number; s?: number }) {
  return (
    <g transform={`translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${s})`}>
      <path d="M0 0 C-5 -4 -5 -12 0 -16 C5 -12 5 -4 0 0Z" fill="#C2403F" />
      <path d="M-4 -1 C-2 2 2 2 4 -1 L2 3 L-2 3Z" fill="#5C7A3E" />
    </g>
  );
}

/**
 * Climbing vine in a 100×1000 box (bottom to top). `mirror` flips it for the right side.
 */
export function Vine({ className = "", mirror = false, density = 1 }: { className?: string; mirror?: boolean; density?: number }) {
  const H = 1000;
  const pt = (t: number) => ({ x: 48 + 17 * Math.sin(t * Math.PI * 4.6 + 0.4), y: H - 8 - t * (H - 30) });
  const tangent = (t: number) => {
    const a = pt(t);
    const b = pt(t + 0.002);
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  };
  let stem = "";
  for (let i = 0; i <= 60; i++) {
    const p = pt(i / 60);
    stem += `${i ? "L" : "M"}${n(p.x)} ${n(p.y)} `;
  }
  const leaves = [];
  const count = Math.round(30 * density);
  for (let i = 0; i < count; i++) {
    const t = 0.04 + (i / count) * 0.9;
    const p = pt(t);
    const side = i % 2 ? 1 : -1;
    const base = tangent(t);
    leaves.push(<Leaf key={i} x={p.x} y={p.y} a={base + side * (48 + ((i * 13) % 4) * 6)} s={0.8 + ((i * 7) % 5) * 0.08} tone={i} />);
  }
  const flowers = [
    { t: 0.1, dx: 12, s: 1.25, hue: 0 },
    { t: 0.3, dx: -14, s: 1.35, hue: 1 },
    { t: 0.52, dx: 14, s: 1.25, hue: 0 },
    { t: 0.74, dx: -12, s: 1.3, hue: 1 },
    { t: 0.92, dx: 10, s: 1.15, hue: 0 },
  ];
  return (
    <svg viewBox={`0 0 100 ${H}`} preserveAspectRatio="xMidYMax meet" className={className} style={mirror ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d={stem} fill="none" stroke="#4F6B3A" strokeWidth="3.2" strokeLinecap="round" />
      {leaves}
      {flowers.map((f, i) => {
        const p = pt(f.t);
        return <Rosette key={i} x={p.x + f.dx} y={p.y} s={f.s} hue={f.hue} />;
      })}
      <Carnation x={pt(0.2).x - 20} y={pt(0.2).y} a={-40} s={1.1} />
      <Carnation x={pt(0.41).x + 20} y={pt(0.41).y} a={40} s={1.05} />
      <Carnation x={pt(0.63).x - 20} y={pt(0.63).y} a={-40} s={1.1} />
      <Carnation x={pt(0.84).x + 18} y={pt(0.84).y} a={40} s={1} />
      <Bud x={pt(0.985).x} y={pt(0.985).y} a={tangent(0.985) + 90} s={1.1} />
      <Bud x={pt(0.46).x - 18} y={pt(0.46).y - 6} a={-30} s={0.85} />
      <Bud x={pt(0.05).x + 18} y={pt(0.05).y} a={30} s={0.9} />
    </svg>
  );
}

/** Flowering plant for the foot of the card (Image 2's pair of plants). */
export function FootPlant({ className = "", mirror = false }: { className?: string; mirror?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={mirror ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d="M60 118 C60 96 58 78 60 52" stroke="#557040" strokeWidth="2.4" fill="none" />
      <path d="M60 92 C48 84 38 82 28 70" stroke="#557040" strokeWidth="1.8" fill="none" />
      <path d="M60 84 C72 76 82 74 92 62" stroke="#557040" strokeWidth="1.8" fill="none" />
      <Leaf x={60} y={110} a={-160} s={0.8} tone={0} />
      <Leaf x={60} y={106} a={-20} s={0.8} tone={1} />
      <Leaf x={60} y={74} a={-140} s={0.6} tone={2} />
      <Leaf x={60} y={68} a={-40} s={0.6} tone={0} />
      <Rosette x={60} y={44} s={1.2} hue={0} />
      <Carnation x={28} y={70} a={-40} s={0.85} />
      <Carnation x={92} y={62} a={40} s={0.85} />
      <path d="M40 118 H80" stroke="#8C6424" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

/** Corner spray for the top of the card. */
export function CornerSpray({ className = "", mirror = false }: { className?: string; mirror?: boolean }) {
  return (
    <svg viewBox="0 0 140 110" className={className} style={mirror ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <path d="M4 8 C40 14 70 30 96 64" stroke="#557040" strokeWidth="2" fill="none" />
      <path d="M40 18 C46 34 44 50 36 66" stroke="#557040" strokeWidth="1.5" fill="none" />
      <Leaf x={20} y={11} a={30} s={0.7} tone={0} />
      <Leaf x={56} y={26} a={-20} s={0.7} tone={1} />
      <Leaf x={74} y={40} a={70} s={0.66} tone={2} />
      <Leaf x={42} y={36} a={110} s={0.55} tone={1} />
      <Rosette x={96} y={66} s={1.05} hue={1} />
      <Rosette x={36} y={68} s={0.75} hue={0} />
      <Bud x={110} y={34} a={40} s={0.8} />
    </svg>
  );
}
