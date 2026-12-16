"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import EventSection from "./EventSection";
import PetalShower from "@/components/decorations/PetalShower";
import { ART } from "@/lib/assets";
import { getEvent } from "@/lib/events";

const event = getEvent("sangeet");

/** a paper sky lantern with a warm glow */
function SkyLantern() {
  return (
    <svg viewBox="0 0 40 56" className="w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="sky-lantern-glow" cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#FFE9B0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F2C46D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sky-lantern-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3D2" />
          <stop offset="1" stopColor="#F2C46D" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="30" r="28" fill="url(#sky-lantern-glow)" />
      <path d="M9 10 Q20 4 31 10 L28 44 Q20 47 12 44Z" fill="url(#sky-lantern-paper)" />
      <path d="M12 44 Q20 47 28 44" stroke="#C98A3C" strokeWidth="1" fill="none" />
      <ellipse cx="20" cy="40" rx="3" ry="2" fill="#FFB347" />
    </svg>
  );
}

/** start positions (% of the art), size, timing */
const LANTERNS = [
  { x: 18, y: 62, w: 4.5, dur: 19, delay: 0, drift: 18 },
  { x: 74, y: 60, w: 4, dur: 22, delay: -6, drift: -14 },
  { x: 40, y: 64, w: 3.4, dur: 24, delay: -13, drift: 10 },
  { x: 88, y: 56, w: 3.6, dur: 20, delay: -9, drift: -8 },
  { x: 8, y: 52, w: 3.2, dur: 26, delay: -17, drift: 12 },
];

/** twinkles over the hanging string lights at the top */
const TWINKLES = Array.from({ length: 16 }, (_, i) => ({
  x: 4 + ((i * 37) % 92),
  y: 2 + ((i * 53) % 17),
  dur: 2.2 + ((i * 7) % 5) * 0.5,
  delay: -((i * 0.73) % 4),
}));

/**
 * Step 5, Sangeet & After Party (Image 5). Signature: a few sky lanterns drift
 * up and fade, with gentle scroll parallax; the string lights twinkle; flakes of
 * gold foil glint as they drift down, like a celebration's last confetti.
 * Light text over a soft dusk scrim so it stays readable.
 */
export default function SangeetSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], reduce ? ["0cqw", "0cqw"] : ["6cqw", "-6cqw"]);

  return (
    <EventSection event={event}>
      <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
        {TWINKLES.map((t, i) => (
          <span
            key={i}
            className="twinkle absolute size-[1.1%] rounded-full"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              background: "radial-gradient(circle, #FFF6D8 0%, rgba(255,230,160,0.6) 40%, transparent 70%)",
              ["--dur" as string]: `${t.dur}s`,
              ["--delay" as string]: `${t.delay}s`,
            }}
          />
        ))}
        <PetalShower kinds={["gold"]} count={14} size={[1.3, 2.4]} duration={[13, 20]} fall={(ART["05-sangeet"].height / ART["05-sangeet"].width) * 100 + 10} seed={5} />
        <motion.div className="absolute inset-0" style={{ y: parallax }}>
          {LANTERNS.map((l, i) => (
            <div
              key={i}
              className="rise absolute"
              style={{
                left: `${l.x}%`,
                top: `${l.y}%`,
                width: `${l.w}%`,
                ["--dur" as string]: `${l.dur}s`,
                ["--delay" as string]: `${l.delay}s`,
                ["--drift" as string]: `${l.drift}px`,
                ["--rise" as string]: "-46cqw",
              }}
            >
              <SkyLantern />
            </div>
          ))}
        </motion.div>
      </div>

      {/* dusk scrim behind the text: keeps ivory text well above 4.5:1 */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          top: `${event.textBox.top - 4}%`,
          left: `${event.textBox.left - 8}%`,
          width: `${event.textBox.width + 16}%`,
          height: `${event.textBox.height + 8}%`,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(44,26,70,0.62) 0%, rgba(44,26,70,0.4) 55%, rgba(44,26,70,0) 100%)",
        }}
      />
    </EventSection>
  );
}
