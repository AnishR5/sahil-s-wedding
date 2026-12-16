"use client";

import { useEffect, useId, useRef } from "react";

/**
 * A slow, sparse shower of realistic petals (or gold foil) over a section's art.
 * Each petal falls (`petal-fall`), drifts side to side (`petal-sway`) and tumbles in
 * 3D (`petal-tumble`): three CSS animations, so it costs the main thread nothing.
 * It pauses while off screen and is hidden for reduced motion (see globals.css).
 *
 * Place it inside the art box of an EventSection (sizes are in cqw of the art width).
 * `fall` is how far a petal travels, in cqw: about the art's height in cqw.
 */

export type PetalKind = "marigold" | "yellow" | "rose" | "blush" | "jasmine" | "gold";

/** deterministic spread so server and client render the same petals */
const rnd = (i: number, n: number) => ((Math.sin(i * 91.17 + n * 47.73) * 43758.5453) % 1 + 1) % 1;

function PetalArt({ kind, gid }: { kind: PetalKind; gid: string }) {
  switch (kind) {
    case "marigold":
    case "yellow":
      // a ruffled marigold petal: fan-shaped with a frilled outer edge and fine veins
      return (
        <svg viewBox="0 0 24 26" className="block h-full w-full overflow-visible">
          <path
            d="M12 25 C8 21 3 15 2.2 9.5 C2 7.6 3 6.6 4.2 6.9 C4.4 5.2 5.8 4.2 7.2 4.9 C7.6 3.1 9.3 2.2 10.6 3.2 C11.2 1.6 12.8 1.6 13.4 3.2 C14.7 2.2 16.4 3.1 16.8 4.9 C18.2 4.2 19.6 5.2 19.8 6.9 C21 6.6 22 7.6 21.8 9.5 C21 15 16 21 12 25Z"
            fill={`url(#${gid}-${kind})`}
          />
          <path d="M12 24 L12 6 M12 22 C10 17 8 12 6.4 7.4 M12 22 C14 17 16 12 17.6 7.4 M12 23 C9.6 19 6.4 14 4 9.6 M12 23 C14.4 19 17.6 14 20 9.6" stroke={kind === "marigold" ? "#C8530A" : "#C99A12"} strokeWidth="0.35" fill="none" opacity="0.55" />
          <path d="M5 9 C8 7 16 7 19 9" stroke="#FFF3C0" strokeWidth="0.6" fill="none" opacity="0.5" />
        </svg>
      );
    case "rose":
    case "blush":
      // a cupped rose petal: a broad, slightly uneven top, darker at the base, a sheen
      return (
        <svg viewBox="0 0 24 24" className="block h-full w-full overflow-visible">
          <path
            d="M12 23 C6.4 21.4 2.2 16.4 2.4 10.4 C2.6 5.2 6.8 2.4 11 2.9 C12.1 3 12.9 3.5 13.8 3.1 C18.2 2.5 21.6 5.6 21.7 10.4 C21.8 16.2 17.8 21.4 12 23Z"
            fill={`url(#${gid}-${kind})`}
          />
          <path d="M6 8 C8 5.6 10.4 5.6 11.4 7.4" stroke="#FFFFFF" strokeWidth="0.9" fill="none" opacity="0.28" strokeLinecap="round" />
          <path d="M12 22 C11.6 17 11.8 12 12 7" stroke={kind === "rose" ? "#7A0C27" : "#B34A68"} strokeWidth="0.35" fill="none" opacity="0.35" />
        </svg>
      );
    case "jasmine":
      // a slender jasmine petal: ivory, warmer at the base
      return (
        <svg viewBox="0 0 14 26" className="block h-full w-full overflow-visible">
          <path d="M7 25 C3.6 20 1.6 13 2.4 7.4 C3 3.4 5 1.6 7 1.4 C9 1.6 11 3.4 11.6 7.4 C12.4 13 10.4 20 7 25Z" fill={`url(#${gid}-jasmine)`} />
          <path d="M7 24 C6.6 17 6.8 9 7 3" stroke="#E2D2B0" strokeWidth="0.4" fill="none" opacity="0.7" />
        </svg>
      );
    case "gold":
      // a flake of gold foil: an irregular sliver that flashes as it turns
      return (
        <svg viewBox="0 0 20 16" className="block h-full w-full overflow-visible">
          <path d="M1.5 6 L7 1.2 L14 2.6 L18.6 7.4 L15.4 14 L8 14.8 L3 11.4Z" fill={`url(#${gid}-gold)`} />
          <path d="M3.6 6.4 L13.6 4 L16 8.4" stroke="#FFF6D2" strokeWidth="0.7" fill="none" opacity="0.7" />
        </svg>
      );
  }
}

function Defs({ gid }: { gid: string }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <radialGradient id={`${gid}-marigold`} cx="0.5" cy="0.9" r="0.95">
          <stop offset="0" stopColor="#D9600B" />
          <stop offset="0.45" stopColor="#F28A16" />
          <stop offset="1" stopColor="#FFB534" />
        </radialGradient>
        <radialGradient id={`${gid}-yellow`} cx="0.5" cy="0.9" r="0.95">
          <stop offset="0" stopColor="#E3A20E" />
          <stop offset="0.5" stopColor="#F6C531" />
          <stop offset="1" stopColor="#FFE07A" />
        </radialGradient>
        <radialGradient id={`${gid}-rose`} cx="0.5" cy="0.95" r="1">
          <stop offset="0" stopColor="#8E0F2E" />
          <stop offset="0.5" stopColor="#C8234B" />
          <stop offset="1" stopColor="#E9667F" />
        </radialGradient>
        <radialGradient id={`${gid}-blush`} cx="0.5" cy="0.95" r="1">
          <stop offset="0" stopColor="#D2557A" />
          <stop offset="0.55" stopColor="#F096AC" />
          <stop offset="1" stopColor="#FCD3DC" />
        </radialGradient>
        <linearGradient id={`${gid}-jasmine`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#F3E4BE" />
          <stop offset="0.35" stopColor="#FFFBF0" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={`${gid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF0B8" />
          <stop offset="0.4" stopColor="#E2B24C" />
          <stop offset="0.7" stopColor="#F8DC8A" />
          <stop offset="1" stopColor="#A8761E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function PetalShower({
  kinds,
  count = 16,
  fall = 185,
  size = [2.6, 4.6],
  duration = [11, 17],
  seed = 1,
}: {
  /** petal mix; repeat a kind to make it more common */
  kinds: PetalKind[];
  count?: number;
  /** fall distance in cqw (about the art's height) */
  fall?: number;
  /** petal width range, in cqw */
  size?: [number, number];
  /** seconds to fall the whole way */
  duration?: [number, number];
  seed?: number;
}) {
  const gid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);

  // run only while the section is on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden data-paused className="petal-shower pointer-events-none absolute inset-0 overflow-hidden">
      <Defs gid={gid} />
      {Array.from({ length: count }, (_, i) => {
        const r = (n: number) => rnd(i + seed * 101, n);
        const kind = kinds[Math.floor(r(1) * kinds.length)];
        const depth = r(2); // 0 far, 1 near
        const w = size[0] + (size[1] - size[0]) * depth;
        const dur = duration[1] - (duration[1] - duration[0]) * depth; // nearer petals fall a little faster
        return (
          <div
            key={i}
            className="petal-fall absolute top-0"
            style={{
              left: `${(i + 0.5) * (100 / count) + (r(3) - 0.5) * (70 / count)}%`,
              width: `${w}cqw`,
              aspectRatio: kind === "jasmine" ? "14 / 26" : kind === "gold" ? "20 / 16" : "24 / 25",
              ["--fall" as string]: `${fall}cqw`,
              ["--dur" as string]: `${dur.toFixed(2)}s`,
              ["--delay" as string]: `${(-r(4) * dur).toFixed(2)}s`,
            }}
          >
            <div
              className="petal-sway h-full w-full"
              style={{
                ["--sway" as string]: `${(3 + r(5) * 5).toFixed(2)}cqw`,
                ["--sdur" as string]: `${(3.2 + r(6) * 2.6).toFixed(2)}s`,
                ["--sdelay" as string]: `${(-r(7) * 4).toFixed(2)}s`,
              }}
            >
              <div
                className="petal-tumble h-full w-full"
                style={{
                  ["--tdur" as string]: `${(kind === "gold" ? 2.2 : 4) + r(8) * 3}s`,
                  ["--tdelay" as string]: `${(-r(9) * 5).toFixed(2)}s`,
                  ["--spin" as string]: r(10) > 0.5 ? "1" : "-1",
                  opacity: 0.6 + depth * 0.4,
                }}
              >
                <PetalArt kind={kind} gid={gid} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
