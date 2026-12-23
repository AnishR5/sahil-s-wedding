"use client";

import EventSection, { SwayLayer } from "./EventSection";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const art = ART["10-phere"];
const L = art.layers;

/**
 * Step 7, Phere ("Twirls of Togetherness"), on the client's chosen painting with its
 * night sky repainted as a radiant sunset: a flower-covered mandap in a garden, the
 * couple at the sacred fire, and rays of gold, orange and crimson fanning out from
 * the sun low behind the dome. Signature: the four rose garlands sway from the top.
 */
export default function PhereSection() {
  return (
    <EventSection event={getEvent("phere")}>
      <SwayLayer layer={L.garlandL1} amp={1.6} dur={6.2} delay={-0.8} />
      <SwayLayer layer={L.garlandL2} amp={2} dur={5.1} delay={-2.4} />
      <SwayLayer layer={L.garlandR2} amp={2} dur={5.4} delay={-1.6} />
      <SwayLayer layer={L.garlandR1} amp={1.6} dur={6.6} delay={-3.3} />
    </EventSection>
  );
}
