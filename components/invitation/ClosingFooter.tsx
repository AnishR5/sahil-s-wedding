"use client";

import { motion } from "motion/react";
import Seal from "@/components/decorations/Seal";
import Divider from "@/components/decorations/Divider";
import { COUPLE, DATES, WEDDING_YEAR } from "@/lib/config";
import { fadeUp, inView, stagger } from "@/lib/motion";

export default function ClosingFooter() {
  return (
    <footer className="paper relative border-t border-gold/25 px-6 pb-[max(3rem,env(safe-area-inset-bottom))] pt-12">
      <motion.div className="mx-auto flex max-w-md flex-col items-center text-center" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
        <motion.div variants={fadeUp}>
          <Seal className="h-auto w-20" shimmer={false} />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-5 font-script text-[1.8rem] leading-tight text-maroon">
          We look forward to celebrating with you.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-4">
          <Divider />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-3 font-display text-[2.1rem] font-semibold leading-none text-maroon">
          {COUPLE.displayNames}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-2 font-display text-xl text-ink">
          {DATES.range}
          {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
        </motion.p>
      </motion.div>
    </footer>
  );
}
