"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import Divider from "@/components/decorations/Divider";
import { WEDDING_YEAR } from "@/lib/config";
import { useT, useVariant } from "@/lib/i18n";
import { fadeUp, stagger } from "@/lib/motion";

/** the card art (scripts/card2-clean.py): the client's mockup with its wording painted out */
const CARD_W = 705;
const CARD_H = 1533;
export const CARD_ASPECT = CARD_W / CARD_H;
const cq = (px: number) => `${((px / CARD_W) * 100).toFixed(3)}cqw`;

/**
 * The face of the invitation card: a cream card with a painted floral border, a
 * maroon double frame with gold corner filigree, and the S V monogram in an arch
 * with a peacock and a little baraat procession; our words sit below it.
 * Sizes are container-relative, so the same face is used full-screen and as the
 * miniature that slides out of the envelope.
 */
export function CardFace({ decorative = false, revealed = true }: { decorative?: boolean; revealed?: boolean }) {
  const Names = decorative ? "p" : "h1";
  const t = useT();
  const varmala = useVariant() === "varmala";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F4ECDD] [container-type:size]" aria-hidden={decorative || undefined}>
      <Image
        src="/illustrations/12-card-monogram.webp"
        alt=""
        fill
        sizes="(min-width: 768px) 460px, 100vw"
        quality={85}
        loading="eager"
        draggable={false}
        className="select-none object-cover"
      />

      {/* the words, below the monogram */}
      <div className="absolute flex items-center justify-center" style={{ left: cq(122), right: cq(122), top: cq(468), bottom: cq(250) }}>
          <motion.div
            className="flex w-full flex-col items-center text-center [container-type:inline-size]"
            variants={stagger(0.11, decorative ? 0 : 0.35)}
            initial={decorative ? false : "hidden"}
            animate={revealed ? "show" : "hidden"}
          >
            <motion.p variants={fadeUp} className="font-script leading-none text-maroon" style={{ fontSize: varmala ? "clamp(0.95rem, 8cqw, 1.9rem)" : "clamp(1.1rem, 9cqw, 1.9rem)" }}>
              {t.card.families}
            </motion.p>
            <motion.div variants={fadeUp} className={varmala ? "mt-[3.5cqw]" : "mt-[5cqw]"}>
              <Names className="font-display font-semibold leading-[0.92] text-maroon" style={{ fontSize: varmala ? "clamp(2rem, 16.5cqw, 4.2rem)" : "clamp(2.6rem, 19cqw, 4.6rem)" }}>
                <span className="block">{t.couple.bride}</span>{" "}
                <span className="amp block font-display text-[0.55em] font-medium italic leading-[1.1] text-gold">{t.couple.amp}</span>{" "}
                <span className="block">{t.couple.groom}</span>
              </Names>
            </motion.div>
            <motion.p variants={fadeUp} className={`${varmala ? "mt-[4cqw]" : "mt-[6cqw]"} max-w-[26ch] text-balance text-[#5B2A30]`} style={{ fontSize: varmala ? "clamp(0.82rem, 5.9cqw, 1.15rem)" : "clamp(0.95rem, 6.4cqw, 1.2rem)", lineHeight: varmala ? 1.4 : 1.5 }}>
              {varmala ? t.card.requestVarmala : t.card.request}
            </motion.p>
            <motion.div variants={fadeUp} className={varmala ? "mt-[3.5cqw]" : "mt-[5cqw]"}>
              <Divider />
            </motion.div>
            <motion.p variants={fadeUp} className={`${varmala ? "mt-[3.5cqw]" : "mt-[5cqw]"} font-display font-semibold text-maroon`} style={{ fontSize: varmala ? "clamp(1.2rem, 8.4cqw, 2rem)" : "clamp(1.4rem, 9cqw, 2.1rem)", lineHeight: 1.1 }}>
              {varmala ? t.dates.day2 : t.dates.range}
              {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
            </motion.p>
            {varmala && (
              <motion.p variants={fadeUp} className="mt-[1cqw] flex items-baseline justify-center gap-[2.4cqw] text-maroon">
                <span className="label-caps text-gold-deep" style={{ fontSize: "clamp(0.68rem, 3.9cqw, 0.8rem)" }}>
                  {t.events.varmala.timeLabel}
                </span>
                <span className="font-display font-semibold [font-variant-numeric:lining-nums]" style={{ fontSize: "clamp(1rem, 7cqw, 1.6rem)" }}>
                  {t.events.varmala.time}
                </span>
              </motion.p>
            )}
            <motion.p variants={fadeUp} className="mt-[2.5cqw] text-[#5B2A30]" style={{ fontSize: varmala ? "clamp(0.8rem, 5.6cqw, 1.1rem)" : "clamp(0.9rem, 6cqw, 1.15rem)", lineHeight: varmala ? 1.35 : 1.45 }}>
              {t.venue.name}
              <br />
              {t.venue.place}
            </motion.p>
          </motion.div>
      </div>
    </div>
  );
}

/** "Scroll" at the foot of the card, pointing on to the first event */
export function ScrollCue({ to }: { to: string }) {
  const t = useT();
  return (
    <a
      href={`#${to}`}
      className="pointer-events-auto absolute left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center justify-end gap-0.5 px-4 text-maroon"
      style={{ bottom: cq(128) }}
      aria-label={t.card.scroll}
    >
      <svg viewBox="0 0 40 10" className="mb-1 w-9 text-gold" aria-hidden>
        <path d="M2 6 C10 6 14 2 20 2 C26 2 30 6 38 6" stroke="currentColor" strokeWidth="0.8" fill="none" />
        <path d="M20 0.5 L21.6 3.5 L20 6.5 L18.4 3.5Z" fill="currentColor" />
      </svg>
      <span className="label-caps">{t.card.scroll}</span>
      <ChevronDown className="cue size-4 text-gold" aria-hidden />
    </a>
  );
}

export default function InvitationCard({ revealed }: { revealed: boolean }) {
  const t = useT();
  const next = useVariant() === "varmala" ? "varmala" : "engagement";
  return (
    <section
      id="invitation"
      aria-label={t.chrome.invitation}
      className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#3E372A_0%,#221E17_100%)]"
    >
      <div
        data-card-panel
        className="relative shadow-[0_22px_50px_-18px_rgba(0,0,0,0.7)] [container-type:size] md:!h-[calc(100svh-3rem)]"
        style={{ height: `min(100svh, calc(100vw / ${CARD_ASPECT}))`, aspectRatio: `${CARD_W} / ${CARD_H}` }}
      >
        <CardFace revealed={revealed} />

        <ScrollCue to={next} />
      </div>
    </section>
  );
}
