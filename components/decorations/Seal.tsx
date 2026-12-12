import { useId } from "react";
import { PARTNERS } from "@/lib/config";

/**
 * The S & V crest (groom first): an SVG recreation of reference Image 1 (dusty-blue scalloped
 * cartouche, dotted cream centre, gold serif monogram, pomegranates on a flowering vine,
 * butterflies). The initials are live text from lib/config.ts.
 */

type Pt = [number, number];
const CX = 110;

// right half of the cartouche, top to bottom; mirrored for the left
const WIDEN = 1.12;
const RIGHT: Pt[] = (
  [
    [128, 31], [152, 33], [170, 49], [178, 73], // shoulder lobes
    [171, 92], // notch
    [180, 118], [183, 150], [180, 182], // side
    [171, 208], // notch
    [178, 227], [170, 251], [152, 267], [128, 269], // lower shoulder
  ] as Pt[]
).map(([x, y]) => [CX + (x - CX) * WIDEN, y] as Pt);

function cartouche(scale = 1): string {
  const s = (p: Pt): Pt => [CX + (p[0] - CX) * scale, 150 + (p[1] - 150) * scale];
  const fmt = (p: Pt) => `${s(p)[0].toFixed(1)} ${s(p)[1].toFixed(1)}`;
  const arc = (a: Pt, b: Pt, bulge = 0.62) => {
    const [x1, y1] = s(a);
    const [x2, y2] = s(b);
    const r = Math.hypot(x2 - x1, y2 - y1) * bulge;
    return `A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${fmt(b)}`;
  };
  const top: Pt = [CX, 4];
  const bottom: Pt = [CX, 296];
  const left = RIGHT.map(([x, y]) => [2 * CX - x, y] as Pt);

  let d = `M ${fmt(top)} C ${fmt([CX + 4, 18])} ${fmt([CX + 14, 22])} ${fmt(RIGHT[0])} `;
  for (let i = 1; i < RIGHT.length; i++) d += arc(RIGHT[i - 1], RIGHT[i]) + " ";
  d += `C ${fmt([CX + 14, 278])} ${fmt([CX + 4, 282])} ${fmt(bottom)} `;
  d += `C ${fmt([CX - 4, 282])} ${fmt([CX - 14, 278])} ${fmt(left[left.length - 1])} `;
  for (let i = left.length - 1; i > 0; i--) d += arc(left[i], left[i - 1]) + " ";
  d += `C ${fmt([CX - 14, 22])} ${fmt([CX - 4, 18])} ${fmt(top)} Z`;
  return d;
}

const OUTLINE = cartouche(1);
const INNER = cartouche(0.875);

function Leaf({ x, y, r, s = 1, light = false }: { x: number; y: number; r: number; s?: number; light?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C6 -7 18 -7 26 0 C18 7 6 7 0 0Z" fill={light ? "#A9BA86" : "#7F9558"} />
      <path d="M0 0 C6 -7 18 -7 26 0" fill="none" stroke="#5E7240" strokeWidth="0.6" opacity="0.6" />
      <path d="M2 0 H22" stroke="#E9E2C4" strokeWidth="0.6" opacity="0.7" />
    </g>
  );
}

function Pomegranate({ x, y, r = 20, flip = false, grad }: { x: number; y: number; r?: number; flip?: boolean; grad: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * (r / 20)} ${r / 20})`}>
      {/* seeds bursting from the crown */}
      <g stroke="#E9EEF3" strokeWidth="1" strokeLinecap="round">
        <path d="M-3 -21 L-7 -30 M0 -22 L0 -32 M3 -21 L8 -29 M-1 -22 L-4 -31 M2 -22 L5 -31" />
      </g>
      <g fill="#8FA7C2">
        <circle cx="-7" cy="-30" r="1.2" /><circle cx="0" cy="-32" r="1.2" /><circle cx="8" cy="-29" r="1.2" />
      </g>
      <path d="M-7 -17 L-6 -25 L-2 -19 L0 -26 L2 -19 L6 -25 L7 -17Z" fill="#A9303A" />
      <circle r="20" fill={`url(#${grad})`} />
      {/* embroidered surface */}
      <g fill="none" stroke="#F0C66E" strokeWidth="0.7" opacity="0.85">
        <path d="M-12 -6 C-6 -2 -6 6 -12 10" />
        <path d="M2 -12 C6 -6 12 -6 16 -10" />
        <path d="M-2 6 C2 10 8 10 12 6" />
      </g>
      <g fill="#F4D58A">
        <circle cx="-6" cy="-9" r="1" /><circle cx="6" cy="2" r="1" /><circle cx="-2" cy="12" r="1" /><circle cx="11" cy="-3" r="0.9" />
        <circle cx="-13" cy="2" r="0.9" /><circle cx="3" cy="-4" r="0.8" />
      </g>
      <g fill="#8FA7C2">
        <circle cx="-8" cy="4" r="1.3" /><circle cx="8" cy="11" r="1.2" /><circle cx="0" cy="-14" r="1.1" />
      </g>
      <ellipse cx="-7" cy="-8" rx="5" ry="3" fill="#fff" opacity="0.18" transform="rotate(-30 -7 -8)" />
    </g>
  );
}

function Butterfly({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C-10 -14 -18 -6 -12 2 C-16 6 -10 12 0 2Z" fill="#D9A06A" stroke="#8C5A2E" strokeWidth="0.5" />
      <path d="M0 0 C10 -14 18 -6 12 2 C16 6 10 12 0 2Z" fill="#E3B07A" stroke="#8C5A2E" strokeWidth="0.5" />
      <circle cx="-8" cy="-4" r="1.6" fill="#8FA7C2" />
      <circle cx="8" cy="-4" r="1.6" fill="#8FA7C2" />
      <path d="M0 -4 V5" stroke="#5B3A22" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M0 -4 L-3 -9 M0 -4 L3 -9" stroke="#5B3A22" strokeWidth="0.5" />
    </g>
  );
}

function BlueFlower({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-2.6" rx="1.7" ry="2.4" fill="#7F9CC0" transform={`rotate(${a})`} />
      ))}
      <circle r="1.3" fill="#D9A83B" />
    </g>
  );
}

type SealProps = { className?: string; shimmer?: boolean; title?: string };

export default function Seal(props: SealProps) {
  const uid = useId().replace(/:/g, "");
  return <SealArt uid={uid} {...props} />;
}

/**
 * The drawing itself, hook-free so the build-time share image can render it too.
 * `letters={false}` leaves out the initials (the share image sets them as text).
 */
export function SealArt({
  uid,
  className,
  shimmer = true,
  title,
  letters = true,
  width,
  height,
}: SealProps & { uid: string; letters?: boolean; width?: number; height?: number }) {
  const id = (n: string) => `${uid}-${n}`;
  // left letter, right letter: groom first
  const V = PARTNERS[0].initial;
  const S = PARTNERS[1].initial;

  return (
    <svg
      viewBox="0 0 220 300"
      width={width}
      height={height}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#F4DE9C" />
          <stop offset="0.32" stopColor="#D2A24A" />
          <stop offset="0.55" stopColor="#9C6B23" />
          <stop offset="0.78" stopColor="#D9B062" />
          <stop offset="1" stopColor="#A87A2C" />
        </linearGradient>
        <radialGradient id={id("pom")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#E06A5E" />
          <stop offset="0.6" stopColor="#C2403F" />
          <stop offset="1" stopColor="#8E2530" />
        </radialGradient>
        <radialGradient id={id("flower")} cx="0.5" cy="0.8" r="0.9">
          <stop offset="0" stopColor="#9E2B30" />
          <stop offset="0.6" stopColor="#C9474A" />
          <stop offset="1" stopColor="#E07D72" />
        </radialGradient>
        <pattern id={id("dots")} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.75" fill="#C4A27E" opacity="0.7" />
          <circle cx="5" cy="5" r="0.75" fill="#C98A7A" opacity="0.55" />
        </pattern>
        <clipPath id={id("inside")}>
          <path d={OUTLINE} />
        </clipPath>
        {letters && <mask id={id("letters")}>
          <text x="74" y="181" textAnchor="middle" fontSize="104" fill="#fff" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>{V}</text>
          <text x="148" y="181" textAnchor="middle" fontSize="104" fill="#fff" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>{S}</text>
        </mask>}
        <linearGradient id={id("sheen")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFF6D8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* cream centre with dots */}
      <path d={OUTLINE} fill="#F7ECDD" />
      <path d={OUTLINE} fill={`url(#${id("dots")})`} />

      {/* border band: gold rim, dusty blue band, floral trim */}
      <path d={OUTLINE} fill="none" stroke="#C9A35E" strokeWidth="25" clipPath={`url(#${id("inside")})`} />
      <path d={OUTLINE} fill="none" stroke="#7E97B5" strokeWidth="21" clipPath={`url(#${id("inside")})`} />
      <path d={OUTLINE} fill="none" stroke="#9FB4CD" strokeWidth="15" clipPath={`url(#${id("inside")})`} />
      <path d={OUTLINE} fill="none" stroke="#F3E9DA" strokeWidth="1.2" strokeDasharray="0.01 4.6" strokeLinecap="round" transform="translate(110 150) scale(0.955) translate(-110 -150)" />
      <path d={OUTLINE} fill="none" stroke="#C2403F" strokeWidth="2.6" strokeDasharray="0.01 9.2" strokeLinecap="round" transform="translate(110 150) scale(0.965) translate(-110 -150)" />
      <path d={OUTLINE} fill="none" stroke="#B48A45" strokeWidth="1.6" />
      <path d={INNER} fill="none" stroke="#C9A35E" strokeWidth="1.1" />
      <path d={INNER} fill="none" stroke="#C2403F" strokeWidth="0.5" opacity="0.6" transform="translate(110 150) scale(0.985) translate(-110 -150)" />

      {/* vine behind the letters */}
      <g>
        <path d="M108 262 C100 236 116 214 110 190 C104 166 118 140 112 112 C108 92 116 76 114 62" fill="none" stroke="#7F9558" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M112 112 C126 104 134 96 140 84" fill="none" stroke="#7F9558" strokeWidth="1.4" />
        <path d="M110 150 C96 142 86 130 82 118" fill="none" stroke="#7F9558" strokeWidth="1.4" />
        <Leaf x={112} y={226} r={-30} s={0.95} light />
        <Leaf x={108} y={240} r={200} s={0.8} />
        <Leaf x={112} y={128} r={-60} s={0.7} light />
        <Leaf x={110} y={98} r={210} s={0.75} />
        <BlueFlower x={140} y={84} s={1.1} />
        <BlueFlower x={82} y={117} s={1} />
        <BlueFlower x={150} y={128} s={0.8} />
        <BlueFlower x={70} y={96} s={0.75} />
      </g>

      {/* monogram */}
      {letters && <g style={{ fontFamily: "var(--font-display)", fontWeight: 600 }} fill={`url(#${id("gold")})`} stroke="#8C6424" strokeWidth="0.7" paintOrder="stroke">
        <text x="74" y="181" textAnchor="middle" fontSize="104">{V}</text>
        <text x="148" y="181" textAnchor="middle" fontSize="104">{S}</text>
      </g>}
      {shimmer && letters && (
        <g mask={`url(#${id("letters")})`} className="shimmer" aria-hidden>
          <rect
            x="20"
            y="80"
            width="70"
            height="120"
            fill={`url(#${id("sheen")})`}
            style={{ transformBox: "fill-box", animation: "shimmer-sweep 5.5s ease-in-out 1.2s infinite" }}
            className="shimmer"
          />
        </g>
      )}

      {/* foreground: pomegranates, stem tip flower, bud, butterflies */}
      <Leaf x={92} y={208} r={160} s={0.9} />
      <Leaf x={164} y={216} r={20} s={0.85} light />
      <Pomegranate x={78} y={200} r={21} grad={id("pom")} />
      <Pomegranate x={150} y={206} r={20} flip grad={id("pom")} />
      <g transform="translate(104 252)">
        <path d="M0 0 C-7 -4 -7 -14 0 -18 C7 -14 7 -4 0 0Z" fill={`url(#${id("pom")})`} />
        <path d="M-5 -3 C-2 2 2 2 5 -3 L3 2 L0 4 L-3 2Z" fill="#7F9558" />
      </g>
      <g transform="translate(114 62) scale(1.35)">
        <path d="M0 6 C-14 2 -20 -10 -16 -20 C-10 -12 -6 -10 0 -10 C6 -10 10 -12 16 -20 C20 -10 14 2 0 6Z" fill={`url(#${id("flower")})`} />
        <path d="M0 2 C-8 -4 -9 -16 -4 -24 C-1 -16 1 -16 4 -24 C9 -16 8 -4 0 2Z" fill="#C2403F" />
        <path d="M0 -2 C-3 -8 -2 -16 0 -20 C2 -16 3 -8 0 -2Z" fill="#E58A7C" />
        <path d="M-10 8 C-4 4 4 4 10 8 C4 11 -4 11 -10 8Z" fill="#7F9558" />
      </g>
      <Butterfly x={40} y={44} r={-18} s={0.9} />
      <Butterfly x={164} y={106} r={14} s={0.75} />
    </svg>
  );
}
