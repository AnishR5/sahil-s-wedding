"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import ArchFrame from "@/components/decorations/ArchFrame";
import Divider from "@/components/decorations/Divider";
import { CornerSpray, FootPlant, SAGE_TILE, TRELLIS_TILE, Vine } from "@/components/decorations/BotanicalBorder";
import { COUPLE, DATES, PARTNERS, VENUE, WEDDING_YEAR } from "@/lib/config";
import { fadeUp, stagger } from "@/lib/motion";

const WINDOW = { w: 50, h: 100 };

/**
 * The face of the invitation card (layout of reference Image 2, our words).
 * Fills whatever box it's given: sizes are container-relative, so the same face
 * is used full-screen and as the miniature that slides out of the envelope.
 */
export function CardFace({ decorative = false, revealed = true }: { decorative?: boolean; revealed?: boolean }) {
  const Names = decorative ? "p" : "h1";
  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]" aria-hidden={decorative || undefined}>
      {/* sage outer band */}
      <div className="absolute inset-0" style={{ backgroundImage: SAGE_TILE }} />
      {/* mustard trellis field */}
      <div className="absolute inset-[3.4cqmin] shadow-[inset_0_0_0_1px_rgba(140,100,36,.45)]" style={{ backgroundImage: TRELLIS_TILE }} />
      <div className="absolute inset-[3.4cqmin] bg-gradient-to-b from-[#fff6dc]/25 via-transparent to-[#7a5a1e]/10" />

      {/* climbing vines + corner sprays + foot plants */}
      <Vine className="absolute bottom-[4cqh] left-[1.5cqw] h-[86cqh] w-[17cqw]" />
      <Vine className="absolute bottom-[4cqh] right-[1.5cqw] h-[86cqh] w-[17cqw]" mirror />
      <CornerSpray className="absolute left-[3cqw] top-[2.5cqh] w-[34cqw]" />
      <CornerSpray className="absolute right-[3cqw] top-[2.5cqh] w-[34cqw]" mirror />

      {/* arched cream window */}
      <div
        className="absolute left-1/2 top-[9cqh] -translate-x-1/2 drop-shadow-[0_2px_6px_rgba(74,46,42,0.18)]"
        style={{ width: `min(74cqw, ${(82 * WINDOW.w) / WINDOW.h}cqh)` }}
      >
        <ArchFrame w={WINDOW.w} h={WINDOW.h} arch={{ lobes: 4, head: 0.62 }} fill="#FBF4E6" contentClassName="paper">
          <motion.div
            className="flex h-full flex-col items-center justify-center px-[9%] pb-[6%] pt-[26%] text-center [container-type:inline-size]"
            variants={stagger(0.11, decorative ? 0 : 0.35)}
            initial={decorative ? false : "hidden"}
            animate={revealed ? "show" : "hidden"}
          >
            <motion.p variants={fadeUp} className="font-script leading-none text-maroon" style={{ fontSize: "clamp(1.35rem, 9cqw, 2.1rem)" }}>
              Together with their families
            </motion.p>
            <motion.div variants={fadeUp} className="mt-[5cqw]">
              <Names className="font-display font-semibold leading-[0.92] text-maroon" style={{ fontSize: "clamp(2.6rem, 19cqw, 4.6rem)" }}>
                <span className="block">{PARTNERS[0].first}</span>{" "}
                <span className="block font-display text-[0.55em] font-medium italic leading-[1.1] text-gold">&amp;</span>{" "}
                <span className="block">{PARTNERS[1].first}</span>
              </Names>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-[5cqw] max-w-[24ch] text-balance text-ink-soft" style={{ fontSize: "clamp(1rem, 5.6cqw, 1.2rem)", lineHeight: 1.5 }}>
              request the pleasure of your company at the celebrations of their wedding
            </motion.p>
            <motion.div variants={fadeUp} className="mt-[4cqw]">
              <Divider />
            </motion.div>
            <motion.p variants={fadeUp} className="mt-[3cqw] font-display font-semibold text-ink" style={{ fontSize: "clamp(1.4rem, 9cqw, 2.1rem)", lineHeight: 1.1 }}>
              {DATES.range}
              {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-[2.5cqw] text-ink-soft" style={{ fontSize: "clamp(1rem, 5.4cqw, 1.15rem)", lineHeight: 1.45 }}>
              {VENUE.name}
              <br />
              {VENUE.place}
            </motion.p>
          </motion.div>
        </ArchFrame>
      </div>

      <FootPlant className="absolute bottom-[3.2cqh] left-[9cqw] w-[20cqw]" />
      <FootPlant className="absolute bottom-[3.2cqh] right-[9cqw] w-[20cqw]" mirror />
    </div>
  );
}

export default function InvitationCard({ revealed }: { revealed: boolean }) {
  return (
    <section id="invitation" aria-label="Invitation" className="paper relative flex h-[100svh] items-center justify-center overflow-hidden">
      {/* desktop: the card sits on a warm table of paper with faint vines either side */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(141,156,98,0.18)_100%)]" />
        <Vine className="absolute bottom-0 left-[6%] h-[80%] w-40 opacity-20" density={0.8} />
        <Vine className="absolute bottom-0 right-[6%] h-[80%] w-40 opacity-20" density={0.8} mirror />
      </div>

      <div data-card-panel className="relative h-full w-full md:aspect-[0.64] md:h-[calc(100svh-3rem)] md:w-auto md:max-w-[640px] md:shadow-[0_18px_50px_-20px_rgba(74,46,42,0.45)]">
        <CardFace revealed={revealed} />
      </div>

      <a
        href="#engagement"
        className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center gap-0.5 rounded-full bg-paper/90 px-4 py-1.5 text-ink shadow-sm md:bottom-4"
        aria-label="Scroll to the celebrations"
      >
        <span className="label-caps text-ink-soft">Scroll</span>
        <ChevronDown className="cue size-4 text-gold" aria-hidden />
      </a>
    </section>
  );
}
