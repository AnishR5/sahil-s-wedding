"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Diya } from "@/components/decorations/Mandap";
import PhereScene from "@/components/decorations/PhereScene";
import { getEvent } from "@/lib/events";
import { EASE } from "@/lib/motion";
import { useSectionProgress } from "@/lib/useSectionProgress";
import EventDetails from "./EventDetails";
import { LotusDivider } from "./Reveal";

/**
 * Phere: the most sacred page. On a deep, warm night ground a shamiana assembles as
 * the guest scrolls and the sacred fire is kindled; the couple, tied together, walk
 * around the fire. Beneath, seven diyas light one by one, for the seven vows.
 */

const event = getEvent("phere");

const reveal = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** hand-block "buti" print, as a CSS background so it costs nothing on scroll */
const BUTI = (() => {
  const c = encodeURIComponent("#d9a441");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 56 56'><g fill='${c}'><path d='M28 16c2.5 3 3 6 0 11c-3-5-2.5-8 0-11z'/><path d='M28 27c-2-3.5-5-5.5-9-5.5c.8 3.5 4.5 5.5 9 5.5zM28 27c2-3.5 5-5.5 9-5.5c-.8 3.5-4.5 5.5-9 5.5z' opacity='.8'/><circle cx='28' cy='31' r='1.2'/><circle cx='0' cy='0' r='1.4'/><circle cx='56' cy='0' r='1.4'/><circle cx='0' cy='56' r='1.4'/><circle cx='56' cy='56' r='1.4'/></g></svg>`;
  return `url("data:image/svg+xml,${svg.replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
})();

function VowDiya({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const start = 0.12 + index * 0.1;
  const lit = useTransform(progress, [start, start + 0.08], [0, 1]);
  return <Diya lit={lit} className="w-9 sm:w-11" />;
}

export default function PhereSection() {
  const mandap = useSectionProgress<HTMLDivElement>(["start 0.9", "center 0.5"]);
  const vows = useSectionProgress<HTMLDivElement>(["start 0.95", "end 0.65"]);

  return (
    <section
      id="phere"
      aria-labelledby="phere-title"
      className="relative overflow-hidden px-4 pt-24 pb-24 text-center sm:px-6 md:pt-32 md:pb-32"
      style={{
        backgroundColor: "#2b120c",
        backgroundImage:
          "radial-gradient(70% 45% at 50% 55%, rgba(242,134,46,0.22), transparent 70%), linear-gradient(180deg, #2a0f0c 0%, #3d1710 50%, #2a0f0c 100%)",
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: BUTI }} />

      <motion.div className="relative mx-auto max-w-xl" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.p variants={item} className="font-caps text-[0.72rem] tracking-[0.32em] text-[#dcbf7c]/80 uppercase">
          The sacred union
        </motion.p>
        <div className="mt-3">
          <motion.p variants={item} className="font-display text-xl text-[#dcbf7c] italic sm:text-2xl">
            Seven steps, seven vows —
          </motion.p>
          <motion.h2
            variants={item}
            id="phere-title"
            className="gold-text-deep mt-2 font-caps text-[3.4rem] leading-[1.05] font-medium tracking-[0.04em] sm:text-[4.6rem]"
          >
            {event.title}
          </motion.h2>
          <motion.div variants={item}>
            <LotusDivider />
          </motion.div>
        </div>
      </motion.div>

      <div ref={mandap.ref} className="relative mx-auto mt-8 w-full max-w-[28rem] md:max-w-[34rem]">
        <PhereScene progress={mandap.progress} className="w-full" />
      </div>

      <div
        ref={vows.ref}
        className="relative mx-auto mt-4 flex max-w-md items-end justify-center gap-1.5 sm:gap-3"
        aria-label="Seven diyas for the seven vows"
        role="img"
      >
        {Array.from({ length: 7 }, (_, i) => (
          <VowDiya key={i} progress={vows.progress} index={i} />
        ))}
      </div>

      <motion.div className="relative mx-auto mt-10 max-w-md" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <motion.div variants={item}>
          <EventDetails event={event} tone="dark" />
        </motion.div>
      </motion.div>
    </section>
  );
}
