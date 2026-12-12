"use client";

import EventSection, { SwayLayer } from "./EventSection";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const L = ART["07-mayra"].layers;

/**
 * Step 7, Mayra (Image 7). Signature: the three red paper lotuses sway on their
 * strings at different speeds and phases. The terracotta arch stays still and crisp.
 */
export default function MayraSection() {
  return (
    <EventSection event={getEvent("mayra")}>
      <SwayLayer layer={L.lotusLeft} amp={2.4} dur={5.3} delay={-0.8} />
      <SwayLayer layer={L.lotusCenter} amp={1.5} dur={6.6} delay={-2.9} />
      <SwayLayer layer={L.lotusRight} amp={2.6} dur={4.7} delay={-1.9} />
    </EventSection>
  );
}
