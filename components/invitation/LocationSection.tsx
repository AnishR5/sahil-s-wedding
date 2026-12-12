"use client";

import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import ArchFrame from "@/components/decorations/ArchFrame";
import Divider from "@/components/decorations/Divider";
import { Vine } from "@/components/decorations/BotanicalBorder";
import { VENUE } from "@/lib/config";
import { fadeUp, inView, stagger } from "@/lib/motion";

/** Step 9: the venue, with the map framed in the site's arch. */
export default function LocationSection() {
  const embed = VENUE.embedQuery
    ? `https://maps.google.com/maps?q=${encodeURIComponent(VENUE.embedQuery)}&z=14&output=embed`
    : null;

  return (
    <section id="venue" aria-labelledby="venue-title" className="paper relative overflow-hidden px-6 pb-16 pt-20 md:pt-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent_30%,rgba(217,164,65,0.12)_100%)]" />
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
        <motion.p variants={fadeUp} className="label-caps text-gold-deep">
          Where to find us
        </motion.p>
        <motion.h2 variants={fadeUp} id="venue-title" className="mt-2 font-display text-[clamp(2.6rem,11vw,3.6rem)] font-semibold leading-none text-maroon">
          Venue
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-4">
          <Divider />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-4 font-display text-[clamp(1.7rem,7vw,2.2rem)] font-semibold leading-tight text-ink">
          {VENUE.name}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-1 text-ink">
          {VENUE.place}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-1 text-ink-soft">
          {VENUE.address ?? (
            // TODO: placeholder until the family confirms the full address (lib/config.ts → VENUE.address)
            <span className="italic" data-placeholder="address">
              Full address to be added
            </span>
          )}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 w-[min(84vw,360px)]">
          <ArchFrame w={60} h={74} arch={{ lobes: 4, head: 0.6 }} fill="var(--color-parchment)" className="drop-shadow-[0_10px_24px_rgba(74,46,42,0.18)]">
            {embed ? (
              // TODO: verify the pin lands on Osara Agri Tourism; set VENUE.embedQuery to null to hide the map
              <iframe
                src={embed}
                title={`Map showing ${VENUE.name}, ${VENUE.place}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 [filter:sepia(0.2)_saturate(0.9)]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-end pb-[18%] text-gold-deep">
                <MapPin className="size-10" aria-hidden />
                <p className="mt-2 font-display text-xl text-ink">{VENUE.name}</p>
              </div>
            )}
          </ArchFrame>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-maroon px-5 py-3 font-sans font-medium text-ivory shadow-[0_8px_20px_-12px_rgba(122,46,58,0.9)] transition-colors hover:bg-[#65232f]"
          >
            <MapPin className="size-4.5" aria-hidden />
            Open in Google Maps
          </a>
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-gold bg-paper/70 px-5 py-3 font-sans font-medium text-maroon transition-colors hover:bg-parchment"
          >
            <Navigation className="size-4.5" aria-hidden />
            Get Directions
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
