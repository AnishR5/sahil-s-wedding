"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

/** Staggered fade-up for text blocks (Varmala and Phere, after the inspiration site). */

const parent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const child: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function Reveal({ children, className, amount = 0.25 }: { children: ReactNode; className?: string; amount?: number }) {
  return (
    <motion.div className={className} variants={parent} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={child}>
      {children}
    </motion.div>
  );
}

/** Line, bindi, lotus, bindi, line. */
export function LotusDivider({ className = "mx-auto mt-4 w-44", color = "#b8893b" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 240 24" className={className} aria-hidden>
      <g fill="none" stroke={color} strokeWidth="1" strokeLinecap="round">
        <path d="M6 12H86" />
        <path d="M154 12H234" />
        <path d="M60 8.5H84M156 8.5H180" opacity="0.5" />
        <path d="M60 15.5H84M156 15.5H180" opacity="0.5" />
      </g>
      <g fill={color}>
        <circle cx="94" cy="12" r="2" />
        <circle cx="146" cy="12" r="2" />
        <circle cx="4" cy="12" r="1.5" />
        <circle cx="236" cy="12" r="1.5" />
        <path d="M120 3c3 4 4 8 0 15c-4-7-3-11 0-15z" />
        <path d="M120 18c-3-5-7-8-12-8c1 5 6 8 12 8z" opacity="0.85" />
        <path d="M120 18c3-5 7-8 12-8c-1 5-6 8-12 8z" opacity="0.85" />
        <path d="M120 18c-5-2-10-2-14 1c4 2 9 1 14-1zM120 18c5-2 10-2 14 1c-4 2-9 1-14-1z" opacity="0.6" />
      </g>
    </svg>
  );
}
