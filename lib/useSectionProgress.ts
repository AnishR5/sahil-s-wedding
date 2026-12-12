"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion, useScroll, type MotionValue } from "motion/react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/**
 * Scroll progress (0 → 1) of an element. With reduced motion the progress is held
 * at 1, so scroll-built scenes show their finished state without movement.
 * (The preference is read after mount so server and first render match.)
 */
export function useSectionProgress<T extends HTMLElement>(offset: Offset = ["start end", "end start"]) {
  const ref = useRef<T>(null);
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = mounted && !!prefersReduced;

  const { scrollYProgress } = useScroll({ target: ref, offset });
  const done = useMotionValue(1);
  const progress: MotionValue<number> = reduce ? done : scrollYProgress;
  return { ref, progress, reduce };
}
