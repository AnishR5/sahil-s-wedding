"use client";

import { motion, type MotionValue } from "motion/react";

/**
 * Pieces of the Varmala invitation scroll, sized from the stage's CSS variables:
 *   --w  paper width,  --P  paper height,  --R  rod height
 * (set by scrollStageVars). Drawn in vector so they stay crisp at any size.
 */

/** paper is the card art's shape (705 x 1533); rods are a little wider than the paper */
export const PAPER_RATIO = 1533 / 705;
const ROD = 0.085;

/** CSS variables for a scroll stage that fits the screen with a little air around it */
export const scrollStageVars = {
  "--w": `min(84vw, 400px, calc((100svh - 2.5rem) / ${(PAPER_RATIO + ROD * 1.6).toFixed(4)}))`,
  "--P": `calc(var(--w) * ${PAPER_RATIO.toFixed(4)})`,
  "--R": `calc(var(--w) * ${ROD})`,
} as React.CSSProperties;

/** the stage box: paper plus the rods' overhang above and below */
export const stageBox = { width: "calc(var(--w) * 1.16)", height: "calc(var(--P) + var(--R) * 1.6)" } as const;

/** One rod: maroon lacquer with gold collars and turned gold finials. */
function Rod() {
  return (
    <svg viewBox="0 0 116 8.5" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="scroll-rod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A0A14" />
          <stop offset="0.32" stopColor="#9A3142" />
          <stop offset="0.62" stopColor="#5E1421" />
          <stop offset="1" stopColor="#2A060E" />
        </linearGradient>
        <linearGradient id="scroll-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A5418" />
          <stop offset="0.34" stopColor="#F6E3B4" />
          <stop offset="0.62" stopColor="#C9A15A" />
          <stop offset="1" stopColor="#6D4A14" />
        </linearGradient>
      </defs>
      <rect x="6" y="2.3" width="104" height="3.9" rx="1.95" fill="url(#scroll-rod)" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(116 0) scale(-1 1)" : undefined}>
          {/* collar */}
          <rect x="6" y="1.5" width="2.4" height="5.5" rx="0.7" fill="url(#scroll-gold)" />
          {/* finial: a turned knob with a bead at its tip */}
          <path d="M6 2.2 C4.8 2.2 4.4 1.1 3 1.1 C1.4 1.1 0.7 2.6 0.7 4.25 C0.7 5.9 1.4 7.4 3 7.4 C4.4 7.4 4.8 6.3 6 6.3Z" fill="url(#scroll-gold)" />
          <circle cx="0.55" cy="4.25" r="0.75" fill="url(#scroll-gold)" />
          <path d="M2.2 2.2 C1.8 3 1.8 5.5 2.2 6.3" stroke="#FFF4D6" strokeWidth="0.25" fill="none" opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/**
 * A roller: the rod with paper wound round it. `offset` moves its axis from the
 * stage's centre (in units of --P), `wound` is the paper roll's thickness (in units of --w).
 */
export function Roller({ offset, wound, side }: { offset: MotionValue<string> | string; wound: MotionValue<string> | string; side: "top" | "bottom" }) {
  return (
    <motion.div
      className="absolute inset-x-0 top-1/2"
      style={{ height: "var(--R)", y: offset, marginTop: "calc(var(--R) / -2)", zIndex: side === "top" ? 3 : 2 }}
    >
      <Rod />
      {/* the paper wound on the rod: a cream cylinder, lit from above */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[3px] shadow-[0_3px_6px_-2px_rgba(30,6,10,0.55)]"
        style={{
          width: "calc(var(--w) * 0.98)",
          height: wound,
          backgroundImage:
            "linear-gradient(180deg, #C9BA98 0%, #F2E9D6 22%, #FCF8EE 40%, #EFE5D0 68%, #CDBE9C 88%, #B3A27F 100%)",
        }}
      />
    </motion.div>
  );
}

/** The silk tie round the closed scroll: maroon with gold edges. */
export function Ribbon() {
  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: "calc(var(--w) * 0.085)",
        height: "calc(var(--w) * 0.36)",
        backgroundImage:
          "linear-gradient(90deg, #C9A15A 0 7%, #5E1421 7% 14%, #8A2333 30%, #A83A4B 50%, #8A2333 70%, #5E1421 86% 93%, #C9A15A 93%)",
        boxShadow: "0 2px 6px rgba(30,6,10,0.45)",
      }}
    />
  );
}
