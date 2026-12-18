"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Divider from "@/components/decorations/Divider";
import JasmineString from "@/components/decorations/JasmineString";
import { ART, type SectionArt } from "@/lib/assets";
import { withYear } from "@/lib/config";
import { useT } from "@/lib/i18n";
import type { WeddingEvent } from "@/lib/events";
import { fadeUp, inView, stagger } from "@/lib/motion";

/** at most this much of the art's width may be cropped away on tall phones (3% a side keeps lanterns and peacocks) */
const MAX_CROP = 0.06;

export function EventText({ event, className = "", style }: { event: WeddingEvent; className?: string; style?: React.CSSProperties }) {
  const light = event.tone === "ivory";
  const main = light ? "text-ivory" : "text-maroon";
  const body = light ? "text-ivory/90" : "text-ink";
  const t = useT();
  const words = t.events[event.id];
  const date = event.day === 1 ? t.dates.day1 : t.dates.day2;
  const optional = [event.subVenue, event.dressCode && `Dress code: ${event.dressCode}`, event.note].filter(Boolean) as string[];

  return (
    <motion.div
      className={`flex flex-col items-center text-center ${className}`}
      style={light ? { ...style, textShadow: "0 1px 14px rgba(30,15,50,0.6)" } : style}
      variants={stagger(0.1, 0.15)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
    >
      <motion.p variants={fadeUp} className="label-caps" style={{ color: light ? "var(--color-gold-soft)" : event.palette.accent }}>
        {t.day(event.day)}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        id={`${event.id}-title`}
        className={`mt-[2.4cqw] text-balance font-display font-semibold leading-[0.98] ${main}`}
        style={{ fontSize: "clamp(2.4rem, 10.5cqw, 3.7rem)" }}
      >
        {words.title}
      </motion.h2>
      <motion.div variants={fadeUp} className="mt-[3cqw]">
        <Divider color={light ? "var(--color-gold-soft)" : undefined} />
      </motion.div>
      <motion.p variants={fadeUp} className={`mt-[2.4cqw] font-display font-medium ${body}`} style={{ fontSize: "clamp(1.3rem, 5.4cqw, 1.6rem)", lineHeight: 1.2 }}>
        {withYear(date)}
      </motion.p>
      {words.timeLabel && (
        <motion.p variants={fadeUp} className="label-caps mt-[1.6cqw]" style={{ color: light ? "var(--color-gold-soft)" : event.palette.accent }}>
          {words.timeLabel}
        </motion.p>
      )}
      <motion.p
        variants={fadeUp}
        className={`font-display font-semibold ${main}`}
        style={{ fontSize: words.timeLabel ? "clamp(2.1rem, 9.4cqw, 2.9rem)" : "clamp(1.75rem, 7.6cqw, 2.4rem)", lineHeight: 1.15 }}
      >
        <time className="[font-variant-numeric:lining-nums]">{words.time}</time>
      </motion.p>
      <motion.p variants={fadeUp} className={`mt-[2.6cqw] max-w-[26ch] font-sans ${body}`} style={{ fontSize: "clamp(1rem, 4.1cqw, 1.15rem)", lineHeight: 1.45 }}>
        {t.venue.name}
        <br />
        {t.venue.place}
      </motion.p>
      {optional.map((line) => (
        <motion.p key={line} variants={fadeUp} className={`mt-1 font-sans ${body}`} style={{ fontSize: "clamp(1rem, 4cqw, 1.1rem)" }}>
          {line}
        </motion.p>
      ))}
    </motion.div>
  );
}

/** A drawn scene used in place of an artwork file (Varmala until clean art arrives). */
export type Scene = { aspect: number; node: React.ReactNode; label: string };

type Props = {
  event: WeddingEvent;
  scene?: Scene;
  /** signature animation layers, positioned in % of the art */
  children?: React.ReactNode;
  /** load the art eagerly (only for the first screens) */
  eager?: boolean;
};

/**
 * One page of the invitation: full-bleed art with the text in its open area.
 * The art lives in a "stage" that keeps the painting's aspect ratio, so text and
 * overlays (in %) stay locked to the painting at any screen size.
 */
export default function EventSection({ event, scene, children, eager = false }: Props) {
  const art: SectionArt | null = event.art ? ART[event.art] : null;
  const aspect = art ? art.width / art.height : scene ? scene.aspect : 0.6;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const sideY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);

  // The page builds itself as it scrolls in: the painting opens through an arched
  // window and settles, then the hanging decorations drop into place (text follows
  // via its own reveal). Scroll-linked, so it plays back in reverse when scrolling up.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.12"] });
  const build = useSpring(enter, { stiffness: 150, damping: 32, mass: 0.5 });
  const windowClip = useTransform(build, (v) => {
    if (v >= 0.995) return "none";
    const e = 1 - v;
    return `inset(${(24 * e).toFixed(2)}% ${(16 * e).toFixed(2)}% 0% round ${(50 * e).toFixed(2)}% ${(50 * e).toFixed(2)}% 0 0 / ${(32 * e).toFixed(2)}% ${(32 * e).toFixed(2)}% 0 0)`;
  });
  const artScale = useTransform(build, [0, 1], [1.16, 1]);
  const decoY = useTransform(build, [0.4, 1], ["-12%", "0%"]);
  const decoOpacity = useTransform(build, [0.4, 0.85], [0, 1]);

  if (!art && !scene) return null;

  return (
    <section
      ref={ref}
      id={event.id}
      aria-labelledby={`${event.id}-title`}
      className="relative flex justify-center overflow-hidden"
      style={{ backgroundColor: event.palette.wash }}
    >
      {/* desktop: the painting's own colours, softly extended to both sides */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {art?.ambient && <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${art.ambient})` }} />}
        <div className="paper absolute inset-0 opacity-40" />
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse 70% 100% at 50% 50%, transparent 45%, ${event.palette.wash}88 100%)` }} />
        <motion.div className="absolute inset-0" style={{ y: sideY }}>
          {[6, 13, 20].map((x, i) => (
            <JasmineString key={`l${x}`} length={180 + i * 70} accent={event.palette.accent} className="absolute top-0 opacity-70" style={{ left: `${x}%` }} />
          ))}
          {[6, 13, 20].map((x, i) => (
            <JasmineString key={`r${x}`} length={250 - i * 50} accent={event.palette.accent} className="absolute top-0 opacity-70" style={{ right: `${x}%` }} />
          ))}
        </motion.div>
      </div>

      {/* the panel: full width on phones (height capped so little is cropped), a tall page on desktop */}
      <motion.div
        className="relative w-full overflow-hidden [container-type:size] md:w-[calc(100svh*var(--a))] md:max-w-full md:shadow-[0_0_60px_-10px_rgba(74,46,42,0.35)]"
        style={{
          "--a": aspect,
          height: `min(100svh, calc(100vw / ${aspect * (1 - MAX_CROP)}))`,
          ...(reduce ? {} : { clipPath: windowClip }),
        } as React.CSSProperties}
      >
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 [container-type:inline-size]"
          style={{
            width: `max(100cqw, calc(100cqh * ${aspect}))`,
            aspectRatio: `${aspect}`,
            // soft colour wash while the painting loads
            backgroundImage: art?.ambient ? `url(${art.ambient})` : undefined,
            backgroundSize: "cover",
          }}
        >
          <motion.div className="absolute inset-0 origin-[50%_70%]" style={reduce ? undefined : { scale: artScale }}>
          {art ? (
            <Image
              src={art.src}
              alt={art.alt}
              fill
              sizes={`(min-width: 768px) ${Math.round(aspect * 100)}vh, 115vw`}
              quality={85}
              loading={eager ? "eager" : "lazy"}
              className="select-none object-cover"
              draggable={false}
            />
          ) : (
            <div role="img" aria-label={scene!.label} className="absolute inset-0">
              {scene!.node}
            </div>
          )}
          </motion.div>
          {children && (
            <motion.div className="pointer-events-none absolute inset-0" style={reduce ? undefined : { y: decoY, opacity: decoOpacity }}>
              {children}
            </motion.div>
          )}
          <EventText
            event={event}
            className="absolute justify-center"
            style={{ top: `${event.textBox.top}%`, left: `${event.textBox.left}%`, width: `${event.textBox.width}%`, height: `${event.textBox.height}%` }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/** A cut-out layer of the art (see scripts/cut-layers.py) that sways from its top. */
export function SwayLayer({ layer, amp, dur, delay = 0, children }: { layer: NonNullable<SectionArt["layers"]>[string]; amp: number; dur: number; delay?: number; children?: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="sway absolute"
      style={{
        left: `${layer.left}%`,
        top: `${layer.top}%`,
        width: `${layer.width}%`,
        height: `${layer.height}%`,
        ["--amp" as string]: `${amp}deg`,
        ["--dur" as string]: `${dur}s`,
        ["--delay" as string]: `${delay}s`,
      }}
    >
      <Image src={layer.src} alt="" fill sizes="12vw" className="object-fill" />
      {children}
    </div>
  );
}

/** Warm flame glow that flickers (opacity + scale only). Position in % of the art. */
export function FlameGlow({ x, y, size = 5, dur = 2.6, delay = 0 }: { x: number; y: number; size?: number; dur?: number; delay?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, aspectRatio: "1" }}>
      <div
        className="flicker h-full w-full rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,226,160,0.95) 0%, rgba(255,186,96,0.45) 32%, rgba(255,160,80,0) 68%)",
          ["--dur" as string]: `${dur}s`,
          ["--delay" as string]: `${delay}s`,
        }}
      />
    </div>
  );
}
