"use client";

import { forwardRef, useEffect, useImperativeHandle } from "react";
import { useAnimate } from "motion/react";
import Seal from "@/components/decorations/Seal";
import { CardFace } from "./InvitationCard";
import { EASE } from "@/lib/motion";

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/** Envelope liner after Image 2: mustard with rows of little cream elephants */
const LINER = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='34'><rect width='44' height='34' fill='#E3B24E'/>` +
    `<path d='M0 33 H44' stroke='#8D9C62' stroke-width='2'/><g fill='#8D9C62'><circle cx='11' cy='29.5' r='0.9'/><circle cx='33' cy='29.5' r='0.9'/></g>` +
    `<g fill='#FBF1D8'><path d='M6 19c0-4.6 3.6-7.4 8.4-7.4 3.3 0 5.4 1 6.4 2.9 1.7.1 2.9 1.5 2.9 3.4v4.4c0 .8.5 1.4 1.1 1.4v1c-1.3 0-2.2-1-2.2-2.4v-1.6c-.4.6-.8 1-1.3 1.2v3.4h-1.6v-3.2h-8.4v3.2h-1.6v-3.2h-1.4v3.2h-1.6v-3.6c-.5-.4-.7-1-.7-1.7z'/></g>` +
    `<path d='M9.5 15.8h6.6v4.4h-6.6z' fill='#C2403F' opacity='0.85'/><circle cx='20.6' cy='16.6' r='0.55' fill='#6b4a42'/>` +
    `</svg>`
);

export type EnvelopeHandle = {
  /** plays seal → flap → card → card fills the screen; resolves when done */
  open: (target: DOMRect | null) => Promise<void>;
};

/**
 * The envelope artwork and its opening choreography (transform + opacity only).
 * Layers, back to front: back wall + liner, the card, the front pocket, the flap, the seal.
 */
const EnvelopeOpening = forwardRef<EnvelopeHandle, { className?: string; seal?: React.ReactNode }>(function EnvelopeOpening({ className = "", seal }, ref) {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  // keep the miniature card face scaled to the card slot
  useEffect(() => {
    const card = scope.current?.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const ro = new ResizeObserver(([entry]) => {
      card.style.setProperty("--card-scale", String(entry.contentRect.width / 400));
    });
    ro.observe(card);
    return () => ro.disconnect();
  }, [scope]);

  useImperativeHandle(ref, () => ({
    async open(target) {
      const root = scope.current;
      if (!root) return;
      const card = root.querySelector<HTMLElement>("[data-card]");
      // Whole sequence ≈ 2.6s (+0.45s hand-over fade). Steps overlap so it flows.
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      // 1. seal breaks in two and lifts away
      animate("[data-seal-l]", { x: -14, y: -10, rotate: -9, opacity: 0 }, { duration: 0.55, ease: EASE });
      animate("[data-seal-r]", { x: 14, y: -10, rotate: 9, opacity: 0 }, { duration: 0.55, ease: EASE });
      await wait(300);
      // 2. flap folds back and fades as it passes upright, so its lining never
      //    shows as a triangle above the envelope
      const flap = animate(
        "[data-flap]",
        { rotateX: [0, 100], opacity: [1, 1, 0] },
        { duration: 0.5, ease: [0.45, 0, 0.2, 1], opacity: { duration: 0.5, times: [0, 0.6, 1] } }
      );
      await wait(420);
      // 3. the card slides up out of the envelope (starts as the flap settles)
      await animate("[data-card]", { y: "-58%" }, { duration: 0.75, ease: EASE });
      await flap;
      // 4. the envelope falls away and the card grows to become the page
      const mover = root.querySelector<HTMLElement>("[data-card-move]");
      if (mover) mover.style.zIndex = "6";
      animate("[data-env-part]", { opacity: 0, y: 60 }, { duration: 0.6, ease: EASE });
      if (card && target) {
        const r = card.getBoundingClientRect();
        const scale = Math.max(target.width / r.width, target.height / r.height);
        const dx = target.left + target.width / 2 - (r.left + r.width / 2);
        const dy = target.top + target.height / 2 - (r.top + r.height / 2);
        await animate(
          "[data-card-move]",
          { x: dx, y: dy, scale },
          { duration: 0.75, ease: [0.65, 0, 0.35, 1] }
        );
      }
    },
  }));

  return (
    <div ref={scope} className={`relative ${className}`} style={{ perspective: "1400px" }}>
      {/* back wall: liner shows through the pocket's V */}
      <div data-env-part className="absolute inset-0 z-[1] overflow-hidden rounded-[3px] bg-[#EFE2C8] shadow-[0_24px_50px_-18px_rgba(74,46,42,0.5)]">
        <div className="absolute inset-x-[4%] top-[3%] h-[40%]" style={{ backgroundImage: LINER, backgroundSize: "30px auto" }} />
      </div>

      {/* the card, waiting inside */}
      <div data-card-move className="absolute inset-0 z-[2] origin-center">
        <div data-card className="absolute bottom-[3%] left-[10%] aspect-[0.64] w-[80%] overflow-hidden rounded-[2px] shadow-[0_4px_14px_rgba(74,46,42,0.25)]">
          {/* rendered at a fixed design size and scaled down, so it is the same face as the real page */}
          <div className="absolute left-0 top-0 h-[625px] w-[400px] origin-top-left" style={{ transform: "scale(var(--card-scale, 0.66))" }} data-card-inner>
            <CardFace decorative />
          </div>
        </div>
      </div>

      {/* front pocket */}
      <svg data-env-part viewBox="0 0 100 135" preserveAspectRatio="none" className="absolute inset-0 z-[3] h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="env-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F7EEDF" />
            <stop offset="1" stopColor="#EFE2CB" />
          </linearGradient>
        </defs>
        <path d="M0 0 L50 34 L100 0 V135 H0Z" fill="url(#env-front)" />
        <path d="M0 135 L50 76 L100 135Z" fill="#E9DABF" opacity="0.75" />
        <path d="M0 0 L50 76 L100 0" stroke="#D8C4A0" strokeWidth="0.35" fill="none" />
        <path d="M0 0 L50 34 L100 0" stroke="#C9AE7E" strokeWidth="0.4" fill="none" />
        <rect x="2.2" y="2.2" width="95.6" height="130.6" fill="none" stroke="#B8893B" strokeWidth="0.35" opacity="0.45" />
      </svg>
      <div data-env-part className="paper pointer-events-none absolute inset-0 z-[3] opacity-50 mix-blend-multiply" style={{ clipPath: "polygon(0 0, 50% 25.2%, 100% 0, 100% 100%, 0 100%)" }} />

      {/* flap: folds back and fades on opening */}
      <div data-flap data-env-part className="absolute inset-x-0 top-0 z-[4] h-[58%] origin-top" style={{ transformStyle: "preserve-3d" }}>
        <svg viewBox="0 0 100 78" preserveAspectRatio="none" className="absolute inset-0 h-full w-full drop-shadow-[0_3px_3px_rgba(74,46,42,0.18)]" style={{ backfaceVisibility: "hidden" }} aria-hidden>
          <path d="M0 0 H100 L56 72 Q50 80 44 72Z" fill="#F5EBDA" />
          <path d="M3 1.5 H97 L55 70 Q50 77 45 70Z" fill="none" stroke="#B8893B" strokeWidth="0.35" opacity="0.5" />
        </svg>
      </div>

      {/* wax seal over the flap point, in two halves so it can break */}
      <div className="absolute left-1/2 top-[58%] z-[5] w-[64%] -translate-x-1/2 -translate-y-[58%]">
        <div className="float-y drop-shadow-[0_6px_8px_rgba(74,46,42,0.35)]">
          <div data-seal-l data-env-part style={{ clipPath: "inset(0 49.6% 0 0)" }}>
            {seal ?? <Seal className="h-auto w-full" labelled eager />}
          </div>
          <div data-seal-r data-env-part className="absolute inset-0" style={{ clipPath: "inset(0 0 0 50%)" }}>
            {seal ?? <Seal className="h-auto w-full" eager />}
          </div>
        </div>
      </div>
    </div>
  );
});

export default EnvelopeOpening;
