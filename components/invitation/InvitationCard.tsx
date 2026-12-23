"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
/**
 * Wider versions of the same card (scripts/card-widen.py: more garland, more paper,
 * nothing stretched), so the card can fill a phone screen that is wider than it.
 */
const ART_WIDTHS = [705, 782, 858, 935];
const artSrc = (w: number) => (w === CARD_W ? "/illustrations/12-card-monogram.webp" : `/illustrations/12-card-monogram-w${w}.webp`);
/** a horizontal position on art `w` px wide, and a vertical one (all versions are 1533 tall) */
const cqx = (px: number, w = CARD_W) => `${((px / w) * 100).toFixed(3)}cqw`;
const cqy = (px: number) => `${((px / CARD_H) * 100).toFixed(3)}cqh`;

/**
 * The face of the invitation card: a cream card with a painted floral border, a
 * maroon double frame with gold corner filigree, and the S V monogram in an arch
 * with a peacock and a little baraat procession; our words sit below it.
 * Sizes are container-relative, so the same face is used full-screen and as the
 * miniature that slides out of the envelope.
 */
export function CardFace({ decorative = false, revealed = true, artW = CARD_W }: { decorative?: boolean; revealed?: boolean; artW?: number }) {
  const Names = decorative ? "p" : "h1";
  const t = useT();
  const varmala = useVariant() === "varmala";
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F4ECDD] [container-type:size]" aria-hidden={decorative || undefined}>
      <Image
        src={artSrc(artW)}
        alt=""
        fill
        sizes="(min-width: 768px) 460px, 100vw"
        quality={85}
        loading="eager"
        draggable={false}
        className="select-none object-fill"
      />

      {/* the words, below the monogram */}
      <div className="absolute flex items-center justify-center" style={{ left: cqx(122, artW), right: cqx(122, artW), top: cqy(468), bottom: cqy(250) }}>
          <motion.div
            className="flex w-full flex-col items-center text-center"
            // 1u = 1% of the words' column on the original card, measured from the card's height
            style={{ ["--u" as string]: "0.30072cqh" }}
            variants={stagger(0.11, decorative ? 0 : 0.35)}
            initial={decorative ? false : "hidden"}
            animate={revealed ? "show" : "hidden"}
          >
            <motion.p variants={fadeUp} className="font-script leading-none text-maroon" style={{ fontSize: varmala ? "clamp(0.95rem, calc(8 * var(--u)), 1.9rem)" : "clamp(1.1rem, calc(9 * var(--u)), 1.9rem)" }}>
              {t.card.families}
            </motion.p>
            <motion.div variants={fadeUp} className={varmala ? "mt-[calc(3.5*var(--u))]" : "mt-[calc(5*var(--u))]"}>
              <Names className="font-display font-semibold leading-[0.92] text-maroon" style={{ fontSize: varmala ? "clamp(2rem, calc(16.5 * var(--u)), 4.2rem)" : "clamp(2.6rem, calc(19 * var(--u)), 4.6rem)" }}>
                <span className="block">{t.couple.bride}</span>{" "}
                <span className="amp block font-display text-[0.55em] font-medium italic leading-[1.1] text-gold">{t.couple.amp}</span>{" "}
                <span className="block">{t.couple.groom}</span>
              </Names>
            </motion.div>
            <motion.p variants={fadeUp} className={`${varmala ? "mt-[calc(4*var(--u))]" : "mt-[calc(6*var(--u))]"} max-w-[26ch] text-balance text-[#5B2A30]`} style={{ fontSize: varmala ? "clamp(0.82rem, calc(5.9 * var(--u)), 1.15rem)" : "clamp(0.95rem, calc(6.4 * var(--u)), 1.2rem)", lineHeight: varmala ? 1.4 : 1.5 }}>
              {varmala ? t.card.requestVarmala : t.card.request}
            </motion.p>
            <motion.div variants={fadeUp} className={varmala ? "mt-[calc(3.5*var(--u))]" : "mt-[calc(5*var(--u))]"}>
              <Divider />
            </motion.div>
            <motion.p variants={fadeUp} className={`${varmala ? "mt-[calc(3.5*var(--u))]" : "mt-[calc(5*var(--u))]"} font-display font-semibold text-maroon`} style={{ fontSize: varmala ? "clamp(1.2rem, calc(8.4 * var(--u)), 2rem)" : "clamp(1.4rem, calc(9 * var(--u)), 2.1rem)", lineHeight: 1.1 }}>
              {varmala ? t.dates.day2 : t.dates.range}
              {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
            </motion.p>
            {varmala && (
              <motion.p variants={fadeUp} className="mt-[calc(1*var(--u))] flex items-baseline justify-center gap-[calc(2.4*var(--u))] text-maroon">
                <span className="label-caps text-gold-deep" style={{ fontSize: "clamp(0.68rem, calc(3.9 * var(--u)), 0.8rem)" }}>
                  {t.events.varmala.timeLabel}
                </span>
                <span className="font-display font-semibold [font-variant-numeric:lining-nums]" style={{ fontSize: "clamp(1rem, calc(7 * var(--u)), 1.6rem)" }}>
                  {t.events.varmala.time}
                </span>
              </motion.p>
            )}
            <motion.p variants={fadeUp} className="mt-[calc(2.5*var(--u))] text-[#5B2A30]" style={{ fontSize: varmala ? "clamp(0.8rem, calc(5.6 * var(--u)), 1.1rem)" : "clamp(0.9rem, calc(6 * var(--u)), 1.15rem)", lineHeight: varmala ? 1.35 : 1.45 }}>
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
      style={{ bottom: cqy(128) }}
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

/**
 * On a phone, the card fills the screen: the version of the art nearest the screen's
 * shape is used and fitted exactly (at most ~5% off, too little to see). Elsewhere
 * (desktop, tablets, landscape) the card keeps its shape and sits centred.
 */
function useCardFit(section: React.RefObject<HTMLElement | null>) {
  const [fit, setFit] = useState({ fill: false, artW: CARD_W });
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const a = w / el.clientHeight;
      if (w < 768 && a >= 0.43 && a <= 0.64) {
        const artW = ART_WIDTHS.reduce((best, x) => (Math.abs(x / CARD_H - a) < Math.abs(best / CARD_H - a) ? x : best));
        setFit((f) => (f.fill && f.artW === artW ? f : { fill: true, artW }));
      } else {
        setFit((f) => (f.fill ? { fill: false, artW: CARD_W } : f));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [section]);
  return fit;
}

export default function InvitationCard({ revealed }: { revealed: boolean }) {
  const t = useT();
  const next = useVariant() === "varmala" ? "varmala" : "engagement";
  const section = useRef<HTMLElement>(null);
  const { fill, artW } = useCardFit(section);
  return (
    <section
      ref={section}
      id="invitation"
      aria-label={t.chrome.invitation}
      className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#3E372A_0%,#221E17_100%)]"
    >
      <div
        data-card-panel
        className={`relative [container-type:size] ${fill ? "h-full w-full" : "shadow-[0_22px_50px_-18px_rgba(0,0,0,0.7)] md:!h-[calc(100svh-3rem)]"}`}
        style={fill ? undefined : { height: `min(100svh, calc(100vw / ${CARD_ASPECT}))`, aspectRatio: `${CARD_W} / ${CARD_H}` }}
      >
        <CardFace revealed={revealed} artW={artW} />

        <ScrollCue to={next} />
      </div>
    </section>
  );
}
