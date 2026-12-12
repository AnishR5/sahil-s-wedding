import type { Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** parent: staggers its children's "show" */
export const stagger = (gap = 0.09, delay = 0.1): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** child: rises out of a soft blur (reduced motion: MotionConfig drops the y offset; the fade stays) */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: EASE } },
};

/** viewport settings for scroll reveals: once, when a good part is visible */
export const inView = { once: true, amount: 0.35 } as const;
