"use client";

import { motion } from "motion/react";
import EventSection, { SwayLayer } from "./EventSection";
import PetalShower from "@/components/decorations/PetalShower";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const L = ART["04-haldi"].layers;

/** A little yellow bird with flapping wings (drawn, not part of the art). */
function Bird() {
  return (
    <svg viewBox="0 0 40 28" className="w-full" aria-hidden>
      <path className="flap" d="M18 14 C14 4 8 2 3 4 C8 7 12 11 16 16Z" fill="#E8B33C" style={{ animationDelay: "-0.1s" }} />
      <ellipse cx="22" cy="17" rx="9" ry="6" fill="#F2C94C" />
      <circle cx="30" cy="13" r="4.4" fill="#F2C94C" />
      <path d="M34 13 L38 14 L34 15Z" fill="#C9781E" />
      <circle cx="31" cy="12" r="0.9" fill="#4A2E2A" />
      <path d="M13 17 L5 15 L8 19Z" fill="#E0A630" />
      <path className="flap" d="M22 15 C20 5 15 2 10 3 C14 7 17 11 20 17Z" fill="#F6D877" />
    </svg>
  );
}

/**
 * Step 4, Haldi (Image 4). Signature: marigold strings, the bell charm and the
 * birdcage sway; marigold and yellow rose petals drift down, turning as they fall;
 * a small yellow bird flies across once as the page arrives.
 * Nothing sits near the right edge, where the art bleeds.
 */
export default function HaldiSection() {
  return (
    <EventSection event={getEvent("haldi")}>
      <SwayLayer layer={L.marigoldLong} amp={1.6} dur={5.6} />
      <SwayLayer layer={L.beadString} amp={2.2} dur={4.8} delay={-1.7} />
      <SwayLayer layer={L.marigoldShort} amp={2} dur={5.1} delay={-3.2} />
      <SwayLayer layer={L.bellCharm} amp={2.4} dur={4.4} delay={-0.9} />
      <SwayLayer layer={L.birdcage} amp={0.9} dur={7.2} delay={-2.4} />
      <PetalShower kinds={["marigold", "marigold", "yellow", "marigold", "blush"]} count={18} fall={ART["04-haldi"].height / ART["04-haldi"].width * 100 + 10} seed={4} />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-[19%] w-[7%]"
        initial={{ x: "-12cqw", y: 0, opacity: 0 }}
        whileInView={{ x: ["-12cqw", "30cqw", "70cqw", "112cqw"], y: [0, -18, 6, -26], opacity: [0, 1, 1, 1] }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 5.5, ease: "easeInOut", delay: 0.6 }}
      >
        <Bird />
      </motion.div>
    </EventSection>
  );
}
