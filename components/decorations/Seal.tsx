import { useId } from "react";
import { PARTNERS } from "@/lib/config";

/**
 * The V & S seal (bride first): a lotus rosette. Ivory, pink and maroon petals in
 * three rings around a gold centre, the initials in maroon on ivory. The client's
 * choice (option 3 of the seal review). Initials are live text from lib/config.ts.
 */

const f = (n: number) => n.toFixed(2);

const petal = (r0: number, r1: number, w: number) =>
  `M120 ${f(120 - r0)} C${f(120 + w)} ${f(120 - r0 - (r1 - r0) * 0.35)} ${f(120 + w * 0.7)} ${f(120 - r1 + 6)} 120 ${f(120 - r1)} C${f(120 - w * 0.7)} ${f(120 - r1 + 6)} ${f(120 - w)} ${f(120 - r0 - (r1 - r0) * 0.35)} 120 ${f(120 - r0)}Z`;

const OUTER = Array.from({ length: 16 }, (_, i) => i * 22.5);
const MID = OUTER.map((d) => d + 11.25);
const INNER = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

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
  title,
  letters = true,
  width,
  height,
}: SealProps & { uid: string; letters?: boolean; width?: number; height?: number }) {
  const id = (n: string) => `${uid}-${n}`;
  return (
    <svg
      viewBox="0 0 240 240"
      width={width}
      height={height}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3A1" />
          <stop offset="0.28" stopColor="#D9A93F" />
          <stop offset="0.5" stopColor="#F3D57E" />
          <stop offset="0.72" stopColor="#B07A22" />
          <stop offset="1" stopColor="#E7C26A" />
        </linearGradient>
        <linearGradient id={id("ivory")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#F3E3C3" />
          <stop offset="1" stopColor="#FFF8EA" />
        </linearGradient>
        <linearGradient id={id("pink")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#B8455F" />
          <stop offset="1" stopColor="#E9A1B2" />
        </linearGradient>
        <linearGradient id={id("maroon")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5A0C18" />
          <stop offset="1" stopColor="#9A2539" />
        </linearGradient>
      </defs>
      {OUTER.map((d) => (
        <path key={d} d={petal(70, 116, 15)} transform={`rotate(${d} 120 120)`} fill={`url(#${id("ivory")})`} stroke="#B98A34" strokeWidth="1.1" />
      ))}
      {OUTER.map((d) => (
        <path key={`v${d}`} d="M120 42 V16" transform={`rotate(${d} 120 120)`} stroke="#D9A93F" strokeWidth="0.7" />
      ))}
      {MID.map((d) => (
        <path key={d} d={petal(58, 96, 13)} transform={`rotate(${d} 120 120)`} fill={`url(#${id("pink")})`} stroke="#8E2A40" strokeWidth="0.8" />
      ))}
      {INNER.map((d) => (
        <path key={d} d={petal(48, 74, 16)} transform={`rotate(${d} 120 120)`} fill={`url(#${id("maroon")})`} stroke="#D9A93F" strokeWidth="0.9" />
      ))}
      <circle cx="120" cy="120" r="52" fill={`url(#${id("gold")})`} stroke="#7E5413" strokeWidth="1" />
      <circle cx="120" cy="120" r="46" fill="none" stroke="#FFF3C9" strokeWidth="0.8" strokeDasharray="0.5 3.2" strokeLinecap="round" />
      <circle cx="120" cy="120" r="41" fill="#FBF1D8" stroke="#B07A22" strokeWidth="0.8" />
      {letters && (
        <g fontFamily="var(--font-cormorant), 'Cormorant Garamond', serif" fontWeight={600} textAnchor="middle" fill="#6E1423">
          <text x={SEAL_LETTER_POS.xL} y={SEAL_LETTER_POS.baseline} fontSize={SEAL_LETTER_POS.size}>{PARTNERS[0].initial}</text>
          <text x={SEAL_LETTER_POS.xR} y={SEAL_LETTER_POS.baseline} fontSize={SEAL_LETTER_POS.size}>{PARTNERS[1].initial}</text>
        </g>
      )}
      <path d="M120 108 L122.5 116 L120 124 L117.5 116Z" fill="#C8922F" />
    </svg>
  );
}

/** where the initials sit (viewBox 240 × 240); the share image places its text here */
export const SEAL_LETTER_POS = { xL: 103, xR: 137, baseline: 134, size: 40 };
