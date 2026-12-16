"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import Divider from "@/components/decorations/Divider";
import { COUPLE, DATES, PARTNERS, VENUE, WEDDING_YEAR } from "@/lib/config";
import { fadeUp, stagger } from "@/lib/motion";

/** the designer's card art (scripts/card-clean.py), 732 px wide, cut in three */
const CARD_W = 732;
const TOP_H = 490;
const MID_H = 59;
const BOTTOM_H = 475;
const cq = (px: number) => `${((px / CARD_W) * 100).toFixed(3)}cqw`;

/**
 * The face of the invitation card: the designer's floral card (used with their
 * permission, sample wording painted out) with our words in its centre panel.
 * The top and bottom slices keep their proportions and the plain middle strip
 * repeats, so the card fills a tall phone screen without cropping the flowers.
 * Sizes are container-relative, so the same face is used full-screen and as the
 * miniature that slides out of the envelope.
 */
export function CardFace({ decorative = false, revealed = true }: { decorative?: boolean; revealed?: boolean }) {
  const Names = decorative ? "p" : "h1";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#E6DFD3] [container-type:size]" aria-hidden={decorative || undefined}>
      <div
        className="absolute inset-x-0"
        style={{ top: cq(TOP_H - 1), bottom: cq(BOTTOM_H - 1), backgroundImage: "url(/illustrations/11-card-floral-mid.webp)", backgroundSize: `100cqw ${cq(MID_H)}`, backgroundRepeat: "repeat-y" }}
      />
      <Image src="/illustrations/11-card-floral-top.webp" alt="" width={CARD_W} height={TOP_H} sizes="(min-width: 768px) 640px, 100vw" quality={85} loading="eager" draggable={false} className="absolute left-0 top-0 h-auto w-full select-none" />
      <Image src="/illustrations/11-card-floral-bottom.webp" alt="" width={CARD_W} height={BOTTOM_H} sizes="(min-width: 768px) 640px, 100vw" quality={85} loading="eager" draggable={false} className="absolute bottom-0 left-0 h-auto w-full select-none" />

      {/* the words, inside the panel */}
      <div className="absolute flex items-center justify-center" style={{ left: cq(176), right: cq(174), top: cq(205), bottom: cq(214) }}>
          <motion.div
            className="flex w-full flex-col items-center text-center [container-type:inline-size]"
            variants={stagger(0.11, decorative ? 0 : 0.35)}
            initial={decorative ? false : "hidden"}
            animate={revealed ? "show" : "hidden"}
          >
            <motion.p variants={fadeUp} className="font-script leading-none text-maroon" style={{ fontSize: "clamp(1.2rem, 9.5cqw, 2rem)" }}>
              Together with their families
            </motion.p>
            <motion.div variants={fadeUp} className="mt-[5cqw]">
              <Names className="font-display font-semibold leading-[0.92] text-maroon" style={{ fontSize: "clamp(2.6rem, 19cqw, 4.6rem)" }}>
                <span className="block">{PARTNERS[0].first}</span>{" "}
                <span className="block font-display text-[0.55em] font-medium italic leading-[1.1] text-gold">&amp;</span>{" "}
                <span className="block">{PARTNERS[1].first}</span>
              </Names>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-[5cqw] max-w-[24ch] text-balance text-ink-soft" style={{ fontSize: "clamp(0.95rem, 6.4cqw, 1.2rem)", lineHeight: 1.5 }}>
              request the pleasure of your company at the celebrations of their wedding
            </motion.p>
            <motion.div variants={fadeUp} className="mt-[4cqw]">
              <Divider />
            </motion.div>
            <motion.p variants={fadeUp} className="mt-[3cqw] font-display font-semibold text-ink" style={{ fontSize: "clamp(1.4rem, 9cqw, 2.1rem)", lineHeight: 1.1 }}>
              {DATES.range}
              {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-[2.5cqw] text-ink-soft" style={{ fontSize: "clamp(0.95rem, 6.2cqw, 1.15rem)", lineHeight: 1.45 }}>
              {VENUE.name}
              <br />
              {VENUE.place}
            </motion.p>
          </motion.div>
      </div>
    </div>
  );
}

export default function InvitationCard({ revealed }: { revealed: boolean }) {
  return (
    <section id="invitation" aria-label="Invitation" className="paper relative flex h-[100svh] items-center justify-center overflow-hidden">
      {/* desktop: the card rests on soft rose paper */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,#F3D9D6_0%,#E8C2C0_100%)] md:block" />

      <div data-card-panel className="relative h-full w-full md:aspect-[0.64] md:h-[calc(100svh-3rem)] md:w-auto md:max-w-[640px] md:shadow-[0_22px_50px_-18px_rgba(122,30,48,0.45)]">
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
