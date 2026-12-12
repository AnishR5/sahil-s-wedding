"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import EnvelopeOpening, { type EnvelopeHandle } from "./EnvelopeOpening";
import { COUPLE } from "@/lib/config";
import { EASE } from "@/lib/motion";

/**
 * Step 1: the closed envelope with the S & V seal. Tapping it (or the button)
 * plays the opening and hands over to the invitation card underneath.
 */
export default function EnvelopeLanding({ onOpening, onOpened }: { onOpening: () => void; onOpened: () => void }) {
  const envelope = useRef<EnvelopeHandle>(null);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const reduce = useReducedMotion();

  async function open() {
    if (opening) return;
    setOpening(true);
    onOpening();
    if (!reduce) {
      const panel = document.querySelector<HTMLElement>("[data-card-panel]");
      await envelope.current?.open(panel?.getBoundingClientRect() ?? null);
    }
    setGone(true);
  }

  return (
    <AnimatePresence onExitComplete={onOpened}>
      {!gone && (
        <motion.div
          key="envelope"
          className="paper fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.6 : 0.45, ease: EASE }}
        >
          {/* soft wash of the seal's palette */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,250,240,0.9)_0%,rgba(143,167,194,0.16)_55%,rgba(194,64,63,0.10)_100%)]" />

          <motion.div
            className="relative flex flex-col items-center"
            animate={{ opacity: opening ? 0 : 1, y: opening ? -8 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="label-caps text-ink-soft">You are invited</p>
            <p className="mt-1 font-script text-[1.9rem] leading-tight text-maroon">to celebrate {COUPLE.displayNames}</p>
          </motion.div>

          <div
            className="relative mt-6 w-[min(80vw,360px,calc((100svh-15rem)*0.74))] cursor-pointer"
            onClick={open}
            aria-hidden
          >
            <div className={opening ? "" : "float-y"} style={{ animationDuration: "6.5s" }}>
              <EnvelopeOpening ref={envelope} className="aspect-[100/135] w-full" />
            </div>
          </div>

          <motion.button
            type="button"
            onClick={open}
            className="relative mt-8 min-h-12 rounded-full border border-gold/70 bg-paper/80 px-7 py-2.5 font-display text-xl font-semibold tracking-wide text-maroon shadow-[0_6px_18px_-10px_rgba(74,46,42,0.6)] transition-colors hover:bg-parchment"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            disabled={opening}
          >
            Open invitation
          </motion.button>
          <motion.p className="relative mt-2 text-[0.95rem] text-ink-soft" animate={{ opacity: opening ? 0 : 0.85 }}>
            or tap the envelope
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
