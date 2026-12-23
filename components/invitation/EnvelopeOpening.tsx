"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useAnimate } from "motion/react";
import PeelSeal, { type PeelSealHandle } from "@/components/decorations/PeelSeal";
import { CardFace } from "./InvitationCard";
import { EASE } from "@/lib/motion";

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const GOLD = "#C9A15A";

/** envelope liner: deep maroon with a fine gold lattice of dots and diamonds */
const LINER = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><rect width='24' height='24' fill='#5E1421'/>` +
    `<path d='M12 7 L14 12 L12 17 L10 12Z' fill='${GOLD}' opacity='0.55'/>` +
    `<g fill='${GOLD}' opacity='0.45'><circle cx='0' cy='0' r='1'/><circle cx='24' cy='0' r='1'/><circle cx='0' cy='24' r='1'/><circle cx='24' cy='24' r='1'/></g>` +
    `</svg>`
);

/** the flap's outline, in the envelope's 100 x 135 units (its point meets the seal) */
const FLAP_PATH = "M0 0 H100 L55.5 69.5 Q50 75.5 44.5 69.5Z";
/** the front pocket (everything below the flap's back edge) */
const POCKET_PATH = "M0 0 L50 34 L100 0 V135 H0Z";

/** one gold corner flourish, drawn for the top-left corner in a 13 x 13 box */
function Flourish() {
  return (
    <g fill="none" stroke={GOLD} strokeWidth="0.32" strokeLinecap="round">
      <path d="M1.6 1.6 C5 1.6 6.2 4.4 8.8 3.9 C10.9 3.5 11.2 1.4 9.7 1.2 C8.6 1.1 8.4 2.4 9.2 2.7" />
      <path d="M1.6 1.6 C1.6 5 4.4 6.2 3.9 8.8 C3.5 10.9 1.4 11.2 1.2 9.7 C1.1 8.6 2.4 8.4 2.7 9.2" />
      <path d="M1.6 1.6 C3.2 2 4.8 3.2 5.5 5.5 C3.2 4.8 2 3.2 1.6 1.6Z" fill={GOLD} stroke="none" />
      <path d="M5.5 5.5 C6.6 6.2 7.2 7.2 7.3 8.4" />
      <path d="M5.5 5.5 C6.2 6.6 7.2 7.2 8.4 7.3" />
      <circle cx="8.3" cy="8.3" r="0.45" fill={GOLD} stroke="none" />
      <path d="M11 1.6 H13" />
      <path d="M1.6 11 V13" />
    </g>
  );
}

/** the double gold frame with a flourish in each corner, in 100 x 135 units */
function Frame() {
  return (
    <g>
      <rect x="2.2" y="2.2" width="95.6" height="130.6" fill="none" stroke={GOLD} strokeWidth="0.4" />
      <rect x="3.6" y="3.6" width="92.8" height="127.8" fill="none" stroke={GOLD} strokeWidth="0.22" opacity="0.8" />
      <g transform="translate(3.6 3.6)"><Flourish /></g>
      <g transform="translate(96.4 3.6) scale(-1 1)"><Flourish /></g>
      <g transform="translate(3.6 131.4) scale(1 -1)"><Flourish /></g>
      <g transform="translate(96.4 131.4) scale(-1 -1)"><Flourish /></g>
    </g>
  );
}

export type EnvelopeHandle = {
  /** plays seal peel → flap → card → card fills the screen; resolves when done */
  open: (target: DOMRect | null) => Promise<void>;
};

/**
 * The envelope artwork and its opening choreography.
 * Layers, back to front: back wall + liner, the card, the front pocket, the flap, the seal.
 * The seal peels off like a sticker: a fold line sweeps from its lower-right edge
 * towards the upper-left, the peeled part flips over showing the paper back, then
 * the whole seal lifts away.
 */
const EnvelopeOpening = forwardRef<EnvelopeHandle, { className?: string }>(function EnvelopeOpening({ className = "" }, ref) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const seal = useRef<PeelSealHandle>(null);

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
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      // 1. the seal peels back from its lower-right edge...
      //    ...and, as the curl finishes, lifts off and away in one continuous gesture
      await seal.current?.peel();
      // 2. flap folds back and fades as it passes upright, so its lining never
      //    shows as a triangle above the envelope
      const flap = animate(
        "[data-flap]",
        { rotateX: [0, 100], opacity: [1, 1, 0] },
        { duration: 0.5, ease: [0.45, 0, 0.2, 1], opacity: { duration: 0.5, times: [0, 0.6, 1] } }
      );
      await wait(420);
      // 3. the card slides up out of the envelope (starts as the flap settles)
      await animate("[data-card]", { y: "-62%" }, { duration: 0.75, ease: EASE });
      await flap;
      // 4. the envelope falls away and the card grows to become the page
      const mover = root.querySelector<HTMLElement>("[data-card-move]");
      if (mover && card) {
        mover.style.zIndex = "6";
        // grow about the card's own centre, so it lands exactly on the page's card
        const m = mover.getBoundingClientRect();
        const c = card.getBoundingClientRect();
        mover.style.transformOrigin = `${c.left + c.width / 2 - m.left}px ${c.top + c.height / 2 - m.top}px`;
      }
      animate("[data-env-part]", { opacity: 0, y: 60 }, { duration: 0.6, ease: EASE });
      if (card && target) {
        const r = card.getBoundingClientRect();
        // match the page card's height (on a phone the page uses a wider version of
        // the card, which the envelope fades to reveal)
        const scale = target.height / r.height;
        const dx = target.left + target.width / 2 - (r.left + r.width / 2);
        const dy = target.top + target.height / 2 - (r.top + r.height / 2);
        await animate("[data-card-move]", { x: dx, y: dy, scale }, { duration: 0.75, ease: [0.65, 0, 0.35, 1] });
      }
    },
  }));

  return (
    <div ref={scope} className={`relative ${className}`} style={{ perspective: "1400px" }}>
      {/* back wall: the liner shows once the flap is open */}
      <div data-env-part className="absolute inset-0 z-[1] overflow-hidden rounded-[3px] bg-[#5E1421] shadow-[0_26px_50px_-18px_rgba(60,14,22,0.6)]">
        <div className="absolute inset-x-[4%] top-[3%] h-[40%]" style={{ backgroundImage: LINER, backgroundSize: "18px 18px" }} />
      </div>

      {/* the card, waiting inside */}
      <div data-card-move className="absolute inset-0 z-[2] origin-center">
        <div data-card className="absolute bottom-[2%] left-[20%] aspect-[705/1533] w-[60%] overflow-hidden rounded-[2px] shadow-[0_4px_14px_rgba(40,10,16,0.35)]">
          {/* rendered at a fixed design size and scaled down, so it is the same face as the real page */}
          <div className="absolute left-0 top-0 h-[870px] w-[400px] origin-top-left" style={{ transform: "scale(var(--card-scale, 0.66))" }} data-card-inner>
            <CardFace decorative />
          </div>
        </div>
      </div>

      {/* front pocket, with its part of the gold frame */}
      <svg data-env-part viewBox="0 0 100 135" preserveAspectRatio="none" className="absolute inset-0 z-[3] h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="env-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8E2535" />
            <stop offset="1" stopColor="#701A28" />
          </linearGradient>
          <clipPath id="env-pocket">
            <path d={POCKET_PATH} />
          </clipPath>
        </defs>
        <path d={POCKET_PATH} fill="url(#env-front)" />
        {/* the lower folds meeting under the seal */}
        <path d="M0 135 L50 71 L100 135" stroke="#4E0F1A" strokeWidth="0.3" fill="none" opacity="0.55" />
        <path d="M0 135 L50 71 L100 135Z" fill="#000" opacity="0.06" />
        <g clipPath="url(#env-pocket)">
          <Frame />
        </g>
      </svg>
      <div
        data-env-part
        className="paper pointer-events-none absolute inset-0 z-[3] opacity-30 mix-blend-multiply"
        style={{ clipPath: "polygon(0 0, 50% 25.2%, 100% 0, 100% 100%, 0 100%)" }}
      />

      {/* flap: folds back and fades on opening */}
      <div data-flap data-env-part className="absolute inset-x-0 top-0 z-[4] h-[58%] origin-top" style={{ transformStyle: "preserve-3d" }}>
        <svg
          viewBox="0 0 100 78.3"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full drop-shadow-[0_4px_4px_rgba(40,8,14,0.35)]"
          style={{ backfaceVisibility: "hidden" }}
          aria-hidden
        >
          <defs>
            <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8A2333" />
              <stop offset="1" stopColor="#7C1D2C" />
            </linearGradient>
            <clipPath id="env-flap-clip">
              <path d={FLAP_PATH} />
            </clipPath>
          </defs>
          <path d={FLAP_PATH} fill="url(#env-flap)" />
          <g clipPath="url(#env-flap-clip)">
            <Frame />
          </g>
          {/* gold line along the flap's edges */}
          <path d="M5.6 3.6 L48.6 66.2 Q50 68.2 51.4 66.2 L94.4 3.6" fill="none" stroke={GOLD} strokeWidth="0.4" />
        </svg>
        <div
          className="paper pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
          style={{ clipPath: "polygon(0 0, 100% 0, 55.5% 88.8%, 50% 96.4%, 44.5% 88.8%)", backfaceVisibility: "hidden" }}
        />
      </div>

      {/* the seal over the flap point; peels off on opening */}
      <div className="absolute left-1/2 top-[53%] z-[5] w-[27%] -translate-x-1/2 -translate-y-1/2">
        <PeelSeal ref={seal} liftAttrs={{ "data-env-part": true }} />
      </div>
    </div>
  );
});

export default EnvelopeOpening;
