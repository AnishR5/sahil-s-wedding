"use client";

import { useT } from "@/lib/i18n";
import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import ArchFrame from "@/components/decorations/ArchFrame";
import Divider from "@/components/decorations/Divider";
import { Vine } from "@/components/decorations/BotanicalBorder";
import { VENUE } from "@/lib/config";
import { fadeUp, inView, stagger } from "@/lib/motion";

/** Step 9: the venue, with the map framed in the site's arch. */
export default function LocationSection({ tone = "night" }: { tone?: "night" | "silk" }) {
  const t = useT();
  const embed = VENUE.embedQuery
    ? `https://maps.google.com/maps?q=${encodeURIComponent(VENUE.embedQuery)}&z=14&output=embed`
    : null;

  return (
    <section id="venue" aria-labelledby="venue-title" className={`${tone} relative overflow-hidden px-6 pb-16 pt-20 md:pt-24`}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {tone === "night" && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent_30%,rgba(0,0,0,0.25)_100%)]" />}
        <Vine className="absolute -left-4 bottom-0 hidden h-[70%] w-32 opacity-25 md:block" density={0.8} />
        <Vine className="absolute -right-4 bottom-0 hidden h-[70%] w-32 opacity-25 md:block" density={0.8} mirror />
      </div>

      <motion.div
        className="relative mx-auto flex max-w-md flex-col items-center text-center"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
      >
        <motion.p variants={fadeUp} className="label-caps text-gold-soft">
          {t.location.kicker}
        </motion.p>
        <motion.h2 variants={fadeUp} id="venue-title" className="mt-2 font-display text-[clamp(2.6rem,11vw,3.6rem)] font-semibold leading-none text-champagne">
          {t.location.heading}
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-4">
          <Divider />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-4 font-display text-[clamp(1.7rem,7vw,2.2rem)] font-semibold leading-tight text-champagne">
          {t.venue.name}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-1 text-moon">
          {t.venue.place}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-1 text-moon/70">
          {VENUE.address ?? (
            // TODO: placeholder until the family confirms the full address (lib/config.ts → VENUE.address)
            <span className="italic" data-placeholder="address">
              {t.location.addressPending}
            </span>
          )}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 w-[min(84vw,360px)]">
          <ArchFrame w={60} h={74} arch={{ lobes: 4, head: 0.6 }} fill="var(--color-parchment)" className="drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
            {embed ? (
              <iframe
                src={embed}
                title={t.location.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 [filter:sepia(0.2)_saturate(0.9)]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-end pb-[18%] text-gold-deep">
                <MapPin className="size-10" aria-hidden />
                <p className="mt-2 font-display text-xl text-ink">{t.venue.name}</p>
              </div>
            )}
          </ArchFrame>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold-soft px-5 py-3 font-sans font-medium text-night shadow-[0_8px_20px_-12px_rgba(0,0,0,0.9)] transition-colors hover:bg-champagne"
          >
            <MapPin className="size-4.5" aria-hidden />
            {t.location.openMaps}
          </a>
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-gold-soft/80 bg-white/[0.04] px-5 py-3 font-sans font-medium text-champagne transition-colors hover:bg-white/10"
          >
            <Navigation className="size-4.5" aria-hidden />
            {t.location.directions}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
