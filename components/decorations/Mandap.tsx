"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * The wedding mandap, assembled by a progress value (0 → 1): the platform
 * settles, pillars rise, the domed canopy descends, marigold strings drop
 * and finally the sacred fire is kindled.
 */

const GOLD = "#d9a441";
const GOLD_DEEP = "#8a5f20";

function Pillar({ x, w, top, bottom, rise, faded = false }: { x: number; w: number; top: number; bottom: number; rise: MotionValue<number>; faded?: boolean }) {
  const h = bottom - top;
  return (
    <motion.g style={{ scaleY: rise, originY: 1, opacity: faded ? 0.55 : 1 }}>
      <rect x={x - 3} y={bottom - 10} width={w + 6} height="10" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
      <rect x={x} y={top} width={w} height={h - 10} fill="url(#mandap-pillar)" stroke={GOLD_DEEP} strokeWidth="0.8" />
      {[0.2, 0.45, 0.7].map((f) => (
        <g key={f}>
          <rect x={x - 1.5} y={top + h * f} width={w + 3} height="4" fill={GOLD} />
          <circle cx={x + w / 2} cy={top + h * f + 12} r="2" fill="#9a1f25" />
        </g>
      ))}
      <path d={`M${x - 5} ${top}h${w + 10}l-4 -8h${-(w + 2)}z`} fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
    </motion.g>
  );
}

export default function Mandap({ progress, className = "" }: { progress: MotionValue<number>; className?: string }) {
  const base = useTransform(progress, [0, 0.15], [0, 1]);
  const riseBack = useTransform(progress, [0.08, 0.34], [0, 1]);
  const riseFront = useTransform(progress, [0.14, 0.4], [0, 1]);
  const canopyY = useTransform(progress, [0.36, 0.58], [-50, 0]);
  const canopyO = useTransform(progress, [0.36, 0.5], [0, 1]);
  const strings = useTransform(progress, [0.52, 0.7], [0, 1]);
  const fire = useTransform(progress, [0.62, 0.78], [0, 1]);
  const glow = useTransform(progress, [0.62, 0.9], [0, 1]);

  return (
    <svg viewBox="0 0 320 300" className={className} aria-hidden overflow="visible">
      <defs>
        <linearGradient id="mandap-pillar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3e2b8" />
          <stop offset="0.5" stopColor="#fff6dd" />
          <stop offset="1" stopColor="#d9c08a" />
        </linearGradient>
        <radialGradient id="mandap-fireglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.8" />
          <stop offset="0.5" stopColor="#f2b631" stopOpacity="0.25" />
          <stop offset="1" stopColor="#f2b631" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mandap-dome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b3242c" />
          <stop offset="1" stopColor="#6b1219" />
        </linearGradient>
      </defs>

      {/* warm glow of the fire */}
      <motion.circle cx="160" cy="220" r="150" fill="url(#mandap-fireglow)" style={{ opacity: glow }} />

      {/* platform */}
      <motion.g style={{ opacity: base }}>
        <path d="M20 262h280l14 16H6z" fill="#e9d3a2" stroke={GOLD_DEEP} strokeWidth="0.8" />
        <path d="M6 278h308v10H6z" fill="#d7b777" stroke={GOLD_DEEP} strokeWidth="0.8" />
        <path d="M-4 288h328v12H-4z" fill="#c29a55" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M${26 + i * 20} 270l5-4 5 4-5 4z`} fill="#9a1f25" opacity="0.7" />
        ))}
      </motion.g>

      {/* back pillars (lighter, further away) */}
      <Pillar x={78} w={12} top={104} bottom={262} rise={riseBack} faded />
      <Pillar x={230} w={12} top={104} bottom={262} rise={riseBack} faded />

      {/* sacred fire: havan kund */}
      <motion.g style={{ opacity: fire }}>
        <path d="M128 262l6-26h52l6 26z" fill="#b8692e" stroke="#5e2a12" strokeWidth="1" />
        <path d="M130 240h60" stroke={GOLD} strokeWidth="3" />
        <path d="M140 250h40" stroke="#5e2a12" strokeWidth="1" strokeDasharray="3 3" />
        <g className="fire-flicker">
          <path d="M160 236C140 226 142 206 150 194C152 204 156 206 158 200C156 188 162 176 170 170C168 184 180 192 178 208C176 222 172 230 160 236Z" fill="#f2862e" />
          <path d="M160 236C150 230 150 218 156 210C158 216 162 216 162 212C162 206 166 200 170 196C170 206 174 214 172 222C170 230 166 234 160 236Z" fill="#fcd34d" />
          <path d="M160 236C156 232 156 226 160 222C164 226 164 232 160 236Z" fill="#fff7d6" />
        </g>
      </motion.g>

      {/* front pillars */}
      <Pillar x={34} w={16} top={96} bottom={262} rise={riseFront} />
      <Pillar x={270} w={16} top={96} bottom={262} rise={riseFront} />

      {/* canopy */}
      <motion.g style={{ y: canopyY, opacity: canopyO }}>
        <path d="M22 96C40 60 96 40 160 22C224 40 280 60 298 96Z" fill="url(#mandap-dome)" stroke={GOLD_DEEP} strokeWidth="1" />
        <path d="M44 88C66 62 110 48 160 34C210 48 254 62 276 88" fill="none" stroke={GOLD} strokeWidth="1.6" />
        <path d="M84 80C108 64 132 56 160 48C188 56 212 64 236 80" fill="none" stroke={GOLD} strokeWidth="1" strokeDasharray="2 4" />
        {/* scalloped valance */}
        <path d={`M18 96${Array.from({ length: 14 }).map((_, i) => `Q${24 + i * 20.3} 112 ${38.3 + i * 20.3} 96`).join("")}`} fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
        <rect x="16" y="92" width="288" height="6" fill="#9a1f25" />
        {/* kalash */}
        <path d="M150 22c0-8 20-8 20 0c0 6-4 8-10 8s-10-2-10-8z" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="0.8" />
        <path d="M154 14c2-6 10-6 12 0z" fill="#5f7148" />
        <path d="M160 2c3 4 3 8 0 12c-3-4-3-8 0-12z" fill={GOLD} />
      </motion.g>

      {/* marigold strings */}
      <motion.g style={{ scaleY: strings, originY: 0, opacity: strings }}>
        {[60, 100, 140, 180, 220, 260].map((x, i) => (
          <g key={x}>
            <line x1={x} y1="104" x2={x} y2={150 + (i % 2) * 18} stroke="#6f5a2a" strokeWidth="0.6" />
            {Array.from({ length: 5 + (i % 2) }).map((_, j) => (
              <circle key={j} cx={x} cy={110 + j * 8} r="3.6" fill={j % 2 ? "#f2b631" : "#e8912d"} />
            ))}
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

/** A clay diya whose flame is revealed by `lit` (0 → 1). */
export function Diya({ lit, className = "" }: { lit: MotionValue<number>; className?: string }) {
  const scale = useTransform(lit, [0, 1], [0.2, 1]);
  const halo = useTransform(lit, [0, 1], [0, 0.35]);
  return (
    <svg viewBox="0 0 40 44" className={className} aria-hidden>
      <motion.circle cx="20" cy="18" r="14" fill="#f2b631" style={{ opacity: halo }} />
      <motion.g style={{ opacity: lit, scale, originX: 0.5, originY: 1 }}>
        <g className="fire-flicker">
          <path d="M20 26C14 22 15 14 20 6C25 14 26 22 20 26Z" fill="#f2862e" />
          <path d="M20 26C17 23 18 18 20 13C22 18 23 23 20 26Z" fill="#fde68a" />
        </g>
      </motion.g>
      <path d="M4 28C8 40 32 40 36 28Z" fill="#b8692e" stroke="#5e2a12" strokeWidth="1" />
      <path d="M4 28h32" stroke="#d9a441" strokeWidth="2" />
      <path d="M36 28l4-3" stroke="#5e2a12" strokeWidth="1.4" />
    </svg>
  );
}
