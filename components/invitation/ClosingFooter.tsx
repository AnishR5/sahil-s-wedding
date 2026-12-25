"use client";

import { motion } from "motion/react";
import Seal from "@/components/decorations/Seal";
import Divider from "@/components/decorations/Divider";
import { WEDDING_YEAR } from "@/lib/config";
import { useT, useVariant } from "@/lib/i18n";
import { fadeUp, inView, stagger } from "@/lib/motion";

export default function ClosingFooter({ tone = "night" }: { tone?: "night" | "silk" }) {
  const t = useT();
  const varmala = useVariant() === "varmala";
  return (
    <footer className={`${tone} relative border-t border-gold/30 px-6 pb-[max(3rem,env(safe-area-inset-bottom))] pt-12`}>
      <motion.div className="mx-auto flex max-w-md flex-col items-center text-center" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
        <motion.div variants={fadeUp}>
          <Seal className="h-auto w-24 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]" sizes="96px" labelled />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-5 font-script text-[1.8rem] leading-tight text-champagne">
          {t.closing.line}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-4">
          <Divider />
        </motion.div>
        <motion.p variants={fadeUp} className="mt-3 font-display text-[2.1rem] font-semibold leading-none text-champagne">
          {t.couple.names}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-2 font-display text-xl text-moon">
          {varmala ? t.dates.day2 : t.dates.range}
          {WEDDING_YEAR ? ` ${WEDDING_YEAR}` : null}
        </motion.p>
      </motion.div>
    </footer>
  );
}
