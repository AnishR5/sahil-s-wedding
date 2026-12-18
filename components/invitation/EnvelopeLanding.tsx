"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import EnvelopeOpening, { type EnvelopeHandle } from "./EnvelopeOpening";
import { useT } from "@/lib/i18n";
import { EASE } from "@/lib/motion";

/**
 * Step 1: the maroon envelope with the S V seal on cream paper. Tapping it (or the
 * button) peels the seal and plays the opening and hands over to the invitation card underneath.
 */
export default function EnvelopeLanding({ onOpening, onOpened }: { onOpening: () => void; onOpened: () => void }) {
  const t = useT();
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
          {/* soft light on the paper, a little darker at the edges */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(255,252,244,0.6)_0%,transparent_70%,rgba(120,80,50,0.12)_100%)]" />

          <motion.div
            className="relative flex flex-col items-center"
            animate={{ opacity: opening ? 0 : 1, y: opening ? -8 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="label-caps text-maroon">{t.landing.invited}</p>
            <p className="mt-1 font-script text-[1.9rem] leading-tight text-maroon">{t.landing.celebrate}</p>
          </motion.div>

          <div
            className="relative mt-6 w-[min(82vw,380px,calc((100svh-15rem)*0.74))] cursor-pointer"
            onClick={open}
            aria-hidden
          >
            <div className="float-y" style={{ animationDuration: "6.5s", animationPlayState: opening ? "paused" : "running" }}>
              <EnvelopeOpening ref={envelope} className="aspect-[100/135] w-full" />
            </div>
          </div>

          <motion.button
            type="button"
            onClick={open}
            className="relative mt-8 min-h-12 rounded-full border border-gold-soft bg-gradient-to-b from-[#8A2333] to-[#6A1826] px-8 py-2.5 font-display text-xl font-semibold tracking-wide text-champagne shadow-[0_8px_20px_-10px_rgba(90,20,32,0.7),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[filter] hover:brightness-110"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            disabled={opening}
          >
            {t.landing.open}
          </motion.button>
          <motion.p className="relative mt-2 text-[0.95rem] text-ink-soft" animate={{ opacity: opening ? 0 : 0.85 }}>
            {t.landing.tapEnvelope}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
