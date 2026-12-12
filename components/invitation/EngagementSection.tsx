"use client";

import EventSection, { FlameGlow, SwayLayer } from "./EventSection";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const L = ART["03-engagement"].layers;

/** flames of the brass diyas and candle stands, in % of the art */
const DIYAS = [
  { x: 3.4, y: 71.8, s: 4 },
  { x: 6.2, y: 82.7, s: 4.5 },
  { x: 10.8, y: 88.1, s: 5 },
  { x: 16.2, y: 88.2, s: 4.5 },
  { x: 95.7, y: 82.1, s: 4.5 },
  { x: 94.6, y: 86.4, s: 4 },
  { x: 84.5, y: 88.6, s: 5 },
  { x: 85.5, y: 91.5, s: 4.5 },
];

/**
 * Step 3, Engagement (Image 3). Signature: the hanging lanterns and the tassel
 * ornament sway at their own pace; candle and diya flames flicker. The couple is still.
 */
export default function EngagementSection({ eager = false }: { eager?: boolean }) {
  return (
    <EventSection event={getEvent("engagement")} eager={eager}>
      <SwayLayer layer={L.lanternLeft} amp={1.1} dur={6.4}>
        <FlameGlow x={48.7} y={66} size={70} dur={2.9} />
      </SwayLayer>
      <SwayLayer layer={L.lanternRight} amp={0.9} dur={7.3} delay={-2.1}>
        <FlameGlow x={49.8} y={57} size={70} dur={3.3} delay={-1} />
      </SwayLayer>
      <SwayLayer layer={L.ornament} amp={1.8} dur={5.2} delay={-1.3} />
      {DIYAS.map((d, i) => (
        <FlameGlow key={i} x={d.x} y={d.y} size={d.s} dur={2.2 + (i % 3) * 0.45} delay={-i * 0.37} />
      ))}
    </EventSection>
  );
}
