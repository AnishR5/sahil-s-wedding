"use client";

import { forwardRef, useImperativeHandle } from "react";
import { motion, useAnimate, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import Seal from "./Seal";

export type PeelSealHandle = {
  /** peels the seal off and lifts it away; resolves as the lift is under way */
  peel: () => Promise<void>;
};

/**
 * The S V seal as a sticker that peels off: a fold line sweeps from its lower-right
 * edge towards the upper-left, the peeled part turns over in 3D (face, then its
 * paper back), and as the curl finishes the whole seal lifts away. Size it with a
 * wrapper; it fills the wrapper's width. Used on the envelope and the scroll.
 */
const PeelSeal = forwardRef<PeelSealHandle, { liftAttrs?: Record<string, string | boolean> }>(function PeelSeal({ liftAttrs }, ref) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  // seal peel: `fold` is where the fold line sits, in % across the seal along the
  // peel direction (100 = not peeled yet). The part past the fold lifts off the
  // envelope, turning about the fold line in 3D: it shows the seal's face at
  // first, then its paper back as it curls over.
  const fold = useMotionValue(100);
  const lift = useTransform(fold, [100, 62, 30], [0, 80, 165]);
  const stuckClip = useMotionTemplate`polygon(-10% -10%, ${fold}% -10%, ${fold}% 110%, -10% 110%)`;
  const peelClip = useMotionTemplate`polygon(${fold}% -10%, 110% -10%, 110% 110%, ${fold}% 110%)`;
  const peelOrigin = useMotionTemplate`${fold}% 50%`;
  const peelTurn = useMotionTemplate`perspective(700px) rotateY(${useTransform(lift, (d) => -d)}deg)`;
  const backOrigin = useMotionTemplate`${useTransform(fold, (f) => (f + 100) / 2)}% 50%`;
  const foldShade = useMotionTemplate`linear-gradient(90deg, transparent ${useTransform(fold, (f) => f - 14)}%, rgba(40, 8, 14, ${useTransform(lift, [0, 40, 165], [0, 0.3, 0.2])}) ${fold}%)`;
  // the shadow under the seal shrinks with the part still stuck down
  const shadowOpacity = useTransform(fold, [100, 30], [1, 0.35]);

  useImperativeHandle(ref, () => ({
    async peel() {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      animate(fold, 30, { duration: 1.3, ease: [0.42, 0, 0.18, 1] });
      await wait(900);
      if (scope.current) animate(scope.current, { x: -22, y: -42, rotate: -10, scale: 0.94, opacity: 0 }, { duration: 0.75, ease: [0.33, 0, 0.2, 1] });
      await wait(380);
    },
  }));

  return (
        <div ref={scope} className="will-change-transform" {...liftAttrs}>
          <div className="relative aspect-square rotate-45">
            {/* soft shadow (a plain element, not a filter, so nothing is re-blurred each frame) */}
            <motion.div
              className="absolute inset-[3%] rounded-full shadow-[2px_4px_7px_rgba(30,6,10,0.45)]"
              style={{ clipPath: stuckClip, opacity: shadowOpacity }}
            />
            {/* the part still stuck down, shaded where the peel lifts away */}
            <motion.div className="absolute inset-0" style={{ clipPath: stuckClip }}>
              <div className="absolute inset-0 -rotate-45">
                <Seal className="h-auto w-full" labelled eager />
              </div>
              <motion.div className="absolute inset-0 rounded-full" style={{ backgroundImage: foldShade }} />
            </motion.div>
            {/* the peeled part, turning about the fold line */}
            <motion.div className="absolute inset-0 will-change-transform" style={{ transformOrigin: peelOrigin, transform: peelTurn, transformStyle: "preserve-3d" }}>
              {/* its face: the seal artwork */}
              <motion.div className="absolute inset-0" style={{ clipPath: peelClip, backfaceVisibility: "hidden" }}>
                <div className="absolute inset-0 -rotate-45">
                  <Seal className="h-auto w-full" eager />
                </div>
              </motion.div>
              {/* its back: plain paper, a little shaded near the fold */}
              <motion.div className="absolute inset-0" style={{ clipPath: peelClip, transformOrigin: backOrigin, transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_45%_45%,#FBF6EC_0%,#E6DAC4_100%)] shadow-[0_3px_8px_rgba(30,6,10,0.35)]" />
              </motion.div>
            </motion.div>
          </div>
        </div>
  );
});

export default PeelSeal;
