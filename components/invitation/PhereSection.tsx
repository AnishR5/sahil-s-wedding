"use client";

import EventSection, { SwayLayer } from "./EventSection";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const art = ART["10-phere"];
const L = art.layers;

/** painted stars that twinkle, in source pixels (736 × 1308) */
const STARS: [number, number][] = [
  [541, 50], [171, 94], [517, 137], [295, 197], [209, 204], [380, 212], [525, 223],
  [15, 366], [678, 362], [721, 392], [50, 400],
];

function Star({ x, y, i }: { x: number; y: number; i: number }) {
  return (
    <div
      aria-hidden
      className="twinkle pointer-events-none absolute aspect-square w-[2.6%] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: `${(x / art.width) * 100}%`,
        top: `${(y / art.height) * 100}%`,
        background: "radial-gradient(circle, rgba(255,250,235,0.95) 0%, rgba(220,230,255,0.4) 35%, rgba(220,230,255,0) 70%)",
        ["--dur" as string]: `${2.2 + ((i * 7) % 11) / 4}s`,
        ["--delay" as string]: `${-((i * 13) % 17) / 4}s`,
      }}
    />
  );
}

/**
 * Step 7, Phere, on the client's chosen painting: a flower-covered mandap in a garden
 * under a starry night sky, the couple at the sacred fire. Signature: the four rose
 * garlands sway from the top and the stars twinkle.
 */
export default function PhereSection() {
  return (
    <EventSection event={getEvent("phere")}>
      {STARS.map(([x, y], i) => (
        <Star key={i} x={x} y={y} i={i} />
      ))}
      <SwayLayer layer={L.garlandL1} amp={1.6} dur={6.2} delay={-0.8} />
      <SwayLayer layer={L.garlandL2} amp={2} dur={5.1} delay={-2.4} />
      <SwayLayer layer={L.garlandR2} amp={2} dur={5.4} delay={-1.6} />
      <SwayLayer layer={L.garlandR1} amp={1.6} dur={6.6} delay={-3.3} />
    </EventSection>
  );
}
