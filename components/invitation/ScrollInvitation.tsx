"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import PeelSeal, { type PeelSealHandle } from "@/components/decorations/PeelSeal";
import { Ribbon, Roller, scrollStageVars, stageBox } from "@/components/decorations/ScrollParts";
import SiteChrome from "@/components/chrome/SiteChrome";
import { CardFace, ScrollCue } from "./InvitationCard";
import VarmalaSection from "./VarmalaSection";
import LocationSection from "./LocationSection";
import ClosingFooter from "./ClosingFooter";
import { useT } from "@/lib/i18n";
import { EASE, fadeUp, stagger } from "@/lib/motion";

type Stage = "sealed" | "opening" | "open";

/**
 * The Varmala-only invitation. It opens on a closed scroll lying on oxblood velvet:
 * two maroon-and-gold rods with the paper wound between them, tied with a silk band
 * and sealed with the S V seal. Tapping it peels the seal, slips the band and
 * unrolls the scroll (the rods part, the paper opens from the middle) to the
 * invitation; below it, the Varmala page, the venue and the closing line.
 */
export default function ScrollInvitation() {
  const t = useT();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("sealed");
  const seal = useRef<PeelSealHandle>(null);
  const ribbon = useRef<HTMLDivElement>(null);

  // 0 = rolled up, 1 = open
  const unroll = useMotionValue(0);
  const topY = useTransform(unroll, (p) => `calc(var(--P) * ${(-0.5 * p).toFixed(4)} - var(--R) * ${(0.62 * (1 - p)).toFixed(4)})`);
  const bottomY = useTransform(unroll, (p) => `calc(var(--P) * ${(0.5 * p).toFixed(4)} + var(--R) * ${(0.62 * (1 - p)).toFixed(4)})`);
  // the paper on each rod thins a little as it unwinds
  const wound = useTransform(unroll, (p) => `calc(var(--R) * ${(1.24 - 0.42 * p).toFixed(4)})`);
  const hidden = useTransform(unroll, (p) => `${((1 - p) * 50).toFixed(3)}%`);
  const paperClip = useMotionTemplate`inset(${hidden} 0 ${hidden} 0)`;

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // a shared deep link (…/varmala#venue) skips the closed scroll
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) {
      unroll.set(1);
      setStage("open");
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [unroll]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-sealed", stage !== "open");
    return () => document.documentElement.classList.remove("is-sealed");
  }, [stage]);

  async function open() {
    if (stage !== "sealed") return;
    setStage("opening");
    // the scroll is the top of the page; keep it in view however it was opened
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (reduce) {
      unroll.set(1);
    } else {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      await seal.current?.peel();
      await wait(250);
      // the band slips off downwards and fades
      if (ribbon.current) animate(ribbon.current, { y: "40%", opacity: 0 }, { duration: 0.55, ease: [0.4, 0, 0.6, 1] });
      await wait(320);
      await animate(unroll, 1, { duration: 1.7, ease: [0.62, 0, 0.22, 1] });
    }
    setStage("open");
  }

  const sealed = stage === "sealed";

  return (
    <MotionConfig reducedMotion="user">
      {stage === "open" && <SiteChrome />}

      {/* the scroll: the landing, and once open, the invitation page itself */}
      <section
        id="invitation"
        aria-label={t.chrome.invitation}
        className="night relative flex h-[100svh] items-center justify-center overflow-hidden"
      >
        {/* a gold double hairline round the velvet, like the envelope's frame */}
        <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold-soft/35 md:inset-5">
          <div className="absolute inset-1.5 rounded-[2px] border border-gold-soft/20" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_45%,rgba(20,2,6,0.45)_100%)]" />

        <div className="relative" style={{ ...scrollStageVars, ...stageBox }}>
          {/* the words above and the button below, while it is still rolled up */}
          <AnimatePresence>
            {sealed && (
              <motion.div
                key="words"
                className="absolute inset-x-0 top-[13%] flex flex-col items-center px-2 text-center"
                variants={stagger(0.12, 0.2)}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -10, transition: { duration: 0.4, ease: EASE } }}
              >
                <motion.p variants={fadeUp} className="label-caps text-gold-soft">
                  {t.landing.invited}
                </motion.p>
                <motion.p variants={fadeUp} className="mt-3 max-w-[20ch] text-balance font-script text-[clamp(1.6rem,7vw,2.1rem)] leading-tight text-champagne">
                  {t.landing.celebrateVarmala}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* the paper, opening from the middle as the rods part */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.75)] [container-type:size]"
            style={{ width: "var(--w)", height: "var(--P)", clipPath: paperClip }}
          >
            <CardFace revealed={stage === "open"} />
            {/* the paper curls into the rods: a soft shade at top and bottom */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(70,40,20,0.28)_0%,transparent_5%,transparent_95%,rgba(70,40,20,0.28)_100%)]" />
            <AnimatePresence>{stage === "open" && <ScrollCueIn />}</AnimatePresence>
          </motion.div>

          {/* the rods, with the paper wound on them */}
          <Roller side="top" offset={topY} wound={wound} />
          <Roller side="bottom" offset={bottomY} wound={wound} />

          {/* while rolled: the silk band and the seal over the seam; tapping either opens it */}
          {stage !== "open" && (
            <button
              type="button"
              onClick={open}
              disabled={!sealed}
              aria-label={t.landing.open}
              className="absolute left-1/2 top-1/2 z-[4] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-offset-4"
              style={{ width: "calc(var(--w) * 0.3)", aspectRatio: "1" }}
            >
              <div ref={ribbon} className="pointer-events-none absolute inset-0">
                <Ribbon />
              </div>
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
              >
                <PeelSeal ref={seal} />
              </motion.div>
            </button>
          )}

          <AnimatePresence>
            {sealed && (
              <motion.div
                key="button"
                className="absolute inset-x-0 bottom-[11%] flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.8, ease: EASE } }}
                exit={{ opacity: 0, y: 10, transition: { duration: 0.4, ease: EASE } }}
              >
                <button
                  type="button"
                  onClick={open}
                  className="min-h-12 rounded-full border border-gold-soft bg-gradient-to-b from-[#F6E3B4] to-[#D9B46A] px-8 py-3 font-sans font-medium text-night shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] transition-[filter] hover:brightness-105"
                >
                  {t.landing.open}
                </button>
                <p className="mt-3 text-sm text-moon/80">{t.landing.tapScroll}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <main inert={stage !== "open"}>
        <VarmalaSection />
        <LocationSection />
        <ClosingFooter />
      </main>
    </MotionConfig>
  );
}

function ScrollCueIn() {
  return (
    <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.8, delay: 1.2 } }}>
      <ScrollCue to="varmala" />
    </motion.div>
  );
}
