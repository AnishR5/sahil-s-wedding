"use client";

import EventSection, { SwayLayer } from "./EventSection";
import PetalShower from "@/components/decorations/PetalShower";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const art = ART["08-varmala"];
const L = art.layers;

/** fairy-light bulbs in the painting, in source pixels (736 × 1294) */
const BULBS: [number, number][] = [
  [177, 97], [279, 97], [375, 97], [475, 97], [575, 97],
  [177, 124], [265, 124], [357, 124], [442, 124], [525, 124], [600, 124],
  [195, 147], [254, 147], [325, 147], [397, 147], [465, 147], [530, 147],
  [175, 160], [237, 160], [292, 160], [345, 160], [410, 160], [477, 160],
];

/** a soft warm glow over one painted bulb, twinkling on its own rhythm */
function Bulb({ x, y, i }: { x: number; y: number; i: number }) {
  return (
    <div
      aria-hidden
      className="twinkle pointer-events-none absolute aspect-square w-[3.6%] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: `${(x / art.width) * 100}%`,
        top: `${(y / art.height) * 100}%`,
        background: "radial-gradient(circle, rgba(255,236,190,0.95) 0%, rgba(255,214,140,0.5) 35%, rgba(255,200,120,0) 70%)",
        ["--dur" as string]: `${2.4 + ((i * 7) % 11) / 5}s`,
        ["--delay" as string]: `${-((i * 13) % 17) / 4}s`,
      }}
    />
  );
}

/**
 * Step 6, Varmala, on the couple's chosen painting: a golden mandap in a garden.
 * Signature: the jasmine strings sway with their brass bells, the fairy lights
 * twinkle, and rose and jasmine petals shower softly over the couple. 12:38 PM is the muhurat, so the time is set larger with a caption.
 */
export default function VarmalaSection() {
  return (
    <EventSection event={getEvent("varmala")}>
      {BULBS.map(([x, y], i) => (
        <Bulb key={i} x={x} y={y} i={i} />
      ))}
      <SwayLayer layer={L.jasmineLeft} amp={1.4} dur={5.6} delay={-1.2} />
      <SwayLayer layer={L.jasmineRight} amp={1.6} dur={4.9} delay={-3.1} />
      <PetalShower kinds={["rose", "blush", "blush", "jasmine", "rose", "jasmine"]} count={16} fall={(art.height / art.width) * 100 + 10} seed={8} />
    </EventSection>
  );
}
