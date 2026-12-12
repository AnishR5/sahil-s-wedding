"use client";

import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";

/**
 * The Phere scene: a shamiana (canopy) on gold pillars, a brass havan kund with the
 * sacred fire, and the couple, tied by the gathbandhan, walking clockwise around it.
 * The mandap builds itself with scroll (`progress`); the couple walk on a time loop
 * while the scene is on screen. With reduced motion they stand still beside the fire.
 *
 * viewBox 400 × 460. The walk is an ellipse on the floor around the kund.
 */

const CX = 200;
const CY = 354; // walk ellipse centre (floor)
const RX = 118;
const RY = 30;
const LAP_SECONDS = 16;
const GAP = 0.62; // radians the bride walks behind the groom

const f = (n: number) => n.toFixed(2);

/* ---------------- figures (drawn facing right, feet at 0,0, ~92 tall) ---------------- */

function Groom({ id }: { id: string }) {
  return (
    <g>
      {/* patka (stole) falling down the back, maroon with a gold border */}
      <path d="M-6 -66 C-13 -56 -17 -42 -16 -28 L-10 -28 C-11 -41 -8 -54 -2 -63Z" fill={`url(#${id}-maroon)`} />
      <path d="M-16 -28 L-10 -28" stroke="#E7C26A" strokeWidth="1.4" />
      {/* churidar legs mid-step and mojari with curled toes */}
      <path d="M-5 -27 C-6 -18 -7 -9 -7 -2 L-3 -2 C-2 -9 -1 -18 0 -27Z" fill="#F1E6CC" />
      <path d="M1 -27 C3 -18 5 -9 6 -2 L10 -2 C9 -9 7 -18 5 -27Z" fill="#E4D3AE" />
      <path d="M-9 -2.4 H-1 C1 -2.4 2.4 -1.4 3 0 H-9Z" fill="#C99A3E" />
      <path d="M4 -2.4 H12 C14.6 -2.4 16 -1.6 16.6 0 H4Z" fill="#D9A93F" />
      <path d="M16.6 0 C17.6 -1 17.8 -2.4 16.8 -3" stroke="#C99A3E" strokeWidth="0.8" fill="none" />
      {/* sherwani, A-line, ivory gold, with a gold hem band and buttons */}
      <path d="M-9 -66 C-11 -52 -13 -38 -14.6 -26 L14 -26 C12.6 -38 10.6 -52 9 -66Z" fill={`url(#${id}-sherwani)`} />
      <path d="M-14.2 -29 L13.6 -29 L14 -26 L-14.6 -26Z" fill="#C99A3E" />
      {[-11, -6, -1, 4, 9].map((x) => <circle key={x} cx={x} cy={-27.5} r="0.7" fill="#7A1426" />)}
      <path d="M5.4 -64 L7.6 -29" stroke="#C99A3E" strokeWidth="0.8" />
      {[-58, -52, -46, -40, -34].map((y) => <circle key={y} cx={6.2 + (y + 64) * 0.06} cy={y} r="0.85" fill="#B01E38" />)}
      {/* pearl mala */}
      <path d="M-3 -66 C-1 -58 3 -54 7 -53" stroke="#FFF8EA" strokeWidth="1.6" strokeDasharray="0.1 2" strokeLinecap="round" fill="none" />
      {/* patka over the shoulder */}
      <path d="M-8 -65 C-2 -62 4 -56 8 -48 L5 -46 C1 -53 -4 -59 -9.6 -62Z" fill={`url(#${id}-maroon)`} />
      {/* arm forward, hand holding the patka end */}
      <path d="M1 -62 C7 -56 10 -48 11 -41 L7 -40 C6 -46 3 -53 -2 -59Z" fill="#E6D3A3" />
      <path d="M6.6 -42 L11 -42.6" stroke="#C99A3E" strokeWidth="1.2" />
      <circle cx="9.6" cy="-39" r="2.4" fill="#D9A27E" />
      {/* collar, neck, head */}
      <path d="M-2.4 -70 L3 -70 L3.2 -65 L-2.6 -65Z" fill="#D9A27E" />
      <path d="M-4 -66 H5 V-64.6 H-4Z" fill="#C99A3E" />
      <path d="M-5 -76 C-5 -82 0 -84 4 -83 C7 -82 8 -79 8 -77 L9.8 -74.6 L8.1 -73.8 C8 -71 6 -69 2 -69 C-2 -69 -5 -72 -5 -76Z" fill="#E3AE89" />
      {/* safa: folded turban, tail and a jewelled kalgi with a plume */}
      <path d="M-7.4 -80 C-8.6 -89 -1 -94.6 5.4 -93.6 C11 -92.6 12 -87 9.6 -80 C4 -82.2 -2 -82.2 -7.4 -80Z" fill={`url(#${id}-safa)`} />
      <path d="M-6.6 -84 C-1 -86.4 5 -86.4 10.4 -84.4 M-6 -87.6 C-1 -90 4.6 -90 9.6 -88.4 M-4 -91 C0 -92.6 4 -92.6 8 -91.4" stroke="#C0612A" strokeWidth="0.65" fill="none" />
      <path d="M-7.6 -81 C-12 -73 -13.4 -63 -12.4 -52 L-9 -52 C-9.4 -62 -8 -71 -4.4 -80Z" fill="#E8973C" />
      <path d="M8 -91 C10 -98 13.6 -101.6 16.4 -102.6 C14 -98 12.4 -94.6 10.2 -91Z" fill="#F7EAC6" />
      <circle cx="8.6" cy="-90.4" r="1.8" fill="#B01E38" stroke="#F3D57E" strokeWidth="0.6" />
      <path d="M8.6 -88.6 V-85.4" stroke="#FFF8EA" strokeWidth="1" strokeDasharray="0.1 1.4" strokeLinecap="round" />
    </g>
  );
}

function Bride({ id }: { id: string }) {
  return (
    <g>
      {/* lehenga, full and flared, with a rich gold hem */}
      <path d="M-7 -44 L7 -44 C12.6 -31 18.6 -14 23 0 L-25 0 C-21 -14 -13.6 -31 -7 -44Z" fill={`url(#${id}-lehenga)`} />
      <path d="M-24.4 -2 C-8 -0.6 8 -0.6 22.4 -2 L21 -7 C7 -5.6 -7 -5.6 -22.6 -7Z" fill="#D9A93F" />
      <path d="M-22.6 -4.6 C-8 -3.4 8 -3.4 21.6 -4.6" stroke="#7A0C27" strokeWidth="0.6" strokeDasharray="1.2 1.4" fill="none" />
      <path d="M-20.6 -11 C-7 -9.8 7 -9.8 19.6 -11" stroke="#E7C26A" strokeWidth="0.7" fill="none" />
      {[[-15, -20], [-7, -26], [0, -18], [8, -25], [14, -16], [-12, -32], [4, -34]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 1.4} L${x + 1.1} ${y} L${x} ${y + 1.4} L${x - 1.1} ${y}Z`} fill="#F3D57E" />
      ))}
      {/* choli, midriff, arm with red chooda, hand reaching to the gathbandhan */}
      <path d="M-6 -60 C-7 -54 -7 -49 -6.6 -47 L6.4 -47 C6.6 -49 6.4 -54 5 -60Z" fill="#8E1230" />
      <path d="M-6.6 -47 L6.4 -47 L7 -44 L-7 -44Z" fill="#E3AE89" />
      <path d="M2 -58 C7 -54 10.4 -49 12.4 -45 L9.4 -43 C7.4 -47 4.4 -51 0.2 -54Z" fill="#E3AE89" />
      <path d="M7.4 -48.4 L10 -50.2 M8.2 -47.2 L10.8 -49 M9 -46 L11.6 -47.8" stroke="#C8183F" strokeWidth="1.1" />
      <circle cx="11.6" cy="-43.6" r="2" fill="#E3AE89" />
      {/* neck, head, maang tikka and nath */}
      <path d="M-1 -64 L2.6 -64 L2.6 -59 L-1 -59Z" fill="#E3AE89" />
      <path d="M-4.6 -69 C-4.6 -74.4 -0.6 -76.6 3 -76 C6 -75.4 7.2 -73 7.2 -71 L8.6 -69 L7.2 -68.2 C7 -65.4 5.4 -63.4 1.8 -63.4 C-1.8 -63.4 -4.6 -65.6 -4.6 -69Z" fill="#E8B896" />
      <circle cx="5.2" cy="-74.6" r="1" fill="#F3D57E" />
      <circle cx="7.6" cy="-68.4" r="0.8" fill="#F3D57E" />
      <path d="M-1 -61.6 C1 -59 4 -59 6 -61" stroke="#F3D57E" strokeWidth="0.8" fill="none" />
      {/* dupatta: over the head and flowing to the floor, sheer with a gold border */}
      <path
        d="M-6 -72 C-4 -79.4 4 -80.4 7.4 -75 C6 -73 4 -73.6 2 -74 C-2 -74 -4 -70 -5 -64 C-8 -50 -16 -28 -28 -4 L-31.4 -6 C-21 -28 -12.6 -48 -10.4 -64 C-9.4 -68 -8 -70 -6 -72Z"
        fill="#E0476E"
        opacity="0.8"
      />
      <path d="M-6 -72 C-4 -79.4 4 -80.4 7.4 -75 M-10.4 -64 C-12.6 -48 -21 -28 -31.4 -6" stroke="#F3D57E" strokeWidth="1" fill="none" />
      {[[-12, -50], [-15, -40], [-19, -30], [-23, -20], [-8, -56]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="0.6" fill="#FFF3C9" />
      ))}
    </g>
  );
}

/* ---------------- mandap parts ---------------- */

function Pillar({ x, top, bottom, w, id }: { x: number; top: number; bottom: number; w: number; id: string }) {
  const h = bottom - top;
  const beads = Math.floor((h - 30) / 7);
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={h} fill={`url(#${id}-pillar)`} />
      {/* fluting */}
      {[-0.25, 0, 0.25].map((k) => (
        <path key={k} d={`M${f(x + k * w)} ${top + 10} V${bottom - 12}`} stroke="#8A5A1E" strokeWidth="0.4" opacity="0.5" />
      ))}
      {/* capital and base */}
      <path d={`M${f(x - w / 2 - 3)} ${top} H${f(x + w / 2 + 3)} L${f(x + w / 2)} ${top + 8} H${f(x - w / 2)}Z`} fill={`url(#${id}-gold)`} />
      <path d={`M${f(x - w / 2)} ${bottom - 10} H${f(x + w / 2)} L${f(x + w / 2 + 3)} ${bottom} H${f(x - w / 2 - 3)}Z`} fill={`url(#${id}-gold)`} />
      {/* a single marigold string down the face, flowers at the capital */}
      {Array.from({ length: beads }, (_, i) => (
        <circle key={i} cx={x} cy={top + 16 + i * 7} r={w / 6} fill={i % 2 ? "#F29A2E" : "#F5C542"} />
      ))}
      {[[-w / 2, 10, "#F2B8C6"], [w / 2, 10, "#F2B8C6"], [0, 8, "#E2577C"], [-w / 4, 14, "#FFF8EA"], [w / 4, 14, "#FFF8EA"]].map(([dx, dy, c], k) => (
        <circle key={k} cx={x + (dx as number)} cy={top + (dy as number)} r={w / 4.2} fill={c as string} />
      ))}
    </g>
  );
}

/** pointed, cusped (multi-lobed) arch edge from the left spring to the right spring */
function cuspedArch(l: number, r: number, spring: number, apex: number, lobes = 4) {
  const cx = (l + r) / 2;
  const pts: [number, number][] = [];
  const N = 60;
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i <= N; i++) {
      const t = side === 0 ? i / N : 1 - i / N;
      // cubic from spring up to apex
      const x0 = l, y0 = spring, x1 = l, y1 = spring - (spring - apex) * 0.7, x2 = cx - (cx - l) * 0.35, y2 = apex + 4, x3 = cx, y3 = apex;
      const u = 1 - t;
      let x = u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3;
      const y = u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3;
      const dip = 6 - 6 * Math.abs(Math.sin(lobes * Math.PI * t)) ** 0.55; // lobes curve up, cusps point down
      if (side === 1) x = 2 * cx - x;
      pts.push([x, y + dip]);
    }
  }
  return pts;
}

/* ---------------- the scene ---------------- */

export default function PhereScene({ progress, className = "" }: { progress: MotionValue<number>; className?: string }) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const refs = {
    gBack: useRef<SVGGElement>(null),
    gFront: useRef<SVGGElement>(null),
    bBack: useRef<SVGGElement>(null),
    bFront: useRef<SVGGElement>(null),
    tieBack: useRef<SVGPathElement>(null),
    tieFront: useRef<SVGPathElement>(null),
  };

  // scroll build: pillars rise, canopy settles, garlands and couple appear, fire kindles
  const pillarScale = useTransform(progress, [0, 0.35], [0, 1]);
  const canopyY = useTransform(progress, [0.15, 0.5], [-70, 0]);
  const canopyO = useTransform(progress, [0.15, 0.42], [0, 1]);
  const decoO = useTransform(progress, [0.35, 0.6], [0, 1]);
  const fireS = useTransform(progress, [0.4, 0.65], [0.1, 1]);
  const coupleO = useTransform(progress, [0.5, 0.72], [0, 1]);

  useEffect(() => {
    const place = (theta: number) => {
      const set = (who: "g" | "b", th: number, anchor: [number, number]) => {
        const x = CX + RX * Math.sin(th);
        const y = CY + RY * Math.cos(th);
        const depth = (Math.cos(th) + 1) / 2; // 0 back, 1 front
        const s = 1.0 + 0.5 * depth; // the couple are the subject: large in front
        // walking clockwise seen from above: leftwards in front, rightwards behind.
        // Facing narrows through the turns at each end, like a figure turning.
        const face = -Math.cos(th);
        const sx = Math.sign(face || 1) * Math.max(0.28, Math.abs(face));
        const bob = Math.abs(Math.sin(th * 9)) * -1.4 * s;
        const t = `translate(${f(x)} ${f(y + bob)}) scale(${f(sx * s)} ${f(s)})`;
        const front = Math.cos(th) > -0.05;
        const fr = refs[`${who}Front`].current!;
        const bk = refs[`${who}Back`].current!;
        fr.setAttribute("transform", t);
        bk.setAttribute("transform", t);
        fr.style.display = front ? "" : "none";
        bk.style.display = front ? "none" : "";
        return { p: [x + anchor[0] * sx * s, y + bob + anchor[1] * s] as [number, number], front };
      };
      const g = set("g", theta, [-12, -32]);
      const b = set("b", theta + GAP, [11.4, -42]);
      const mx = (g.p[0] + b.p[0]) / 2;
      const my = Math.max(g.p[1], b.p[1]) + 9;
      const d = `M${f(b.p[0])} ${f(b.p[1])} Q${f(mx)} ${f(my)} ${f(g.p[0])} ${f(g.p[1])}`;
      const front = g.front || b.front;
      refs.tieFront.current!.setAttribute("d", d);
      refs.tieBack.current!.setAttribute("d", d);
      refs.tieFront.current!.style.display = front ? "" : "none";
      refs.tieBack.current!.style.display = front ? "none" : "";
    };

    const START = 0.5; // groom front-left of the fire, bride following on the right
    place(START);
    if (reduce) return;

    let raf = 0;
    let last = performance.now();
    let theta = START;
    let visible = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      theta -= (dt / LAP_SECONDS) * Math.PI * 2;
      place(theta);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) {
        visible = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    if (svgRef.current) io.observe(svgRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // refs are stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const arch = cuspedArch(36, 364, 196, 128);
  const archD = `M${arch.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")}`;
  const tassels = arch.filter((_, i) => i % 8 === 4);

  return (
    <svg ref={svgRef} viewBox="0 0 400 440" className={className} role="img" aria-label="Under a domed mandap on gold pillars hung with marigolds and jasmine, the bride and groom, tied together, walk around the sacred fire.">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3A1" />
          <stop offset="0.35" stopColor="#D9A93F" />
          <stop offset="0.6" stopColor="#F3D57E" />
          <stop offset="1" stopColor="#A9741F" />
        </linearGradient>
        <linearGradient id={`${id}-pillar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9C6B1C" />
          <stop offset="0.35" stopColor="#F3D57E" />
          <stop offset="0.6" stopColor="#D9A93F" />
          <stop offset="1" stopColor="#7E5413" />
        </linearGradient>
        <linearGradient id={`${id}-dome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9D6B4" />
          <stop offset="0.4" stopColor="#FFF8EA" />
          <stop offset="1" stopColor="#D9C29A" />
        </linearGradient>
        <linearGradient id={`${id}-pelmet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF1E4" />
          <stop offset="1" stopColor="#EED3C6" />
        </linearGradient>
        <linearGradient id={`${id}-sherwani`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5E7BE" />
          <stop offset="1" stopColor="#D6B46A" />
        </linearGradient>
        <linearGradient id={`${id}-safa`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7B85A" />
          <stop offset="1" stopColor="#D9782A" />
        </linearGradient>
        <linearGradient id={`${id}-maroon`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9A1C34" />
          <stop offset="1" stopColor="#5E0A1A" />
        </linearGradient>
        <linearGradient id={`${id}-lehenga`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8183F" />
          <stop offset="1" stopColor="#7A0C27" />
        </linearGradient>
        <linearGradient id={`${id}-drape`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFF8EE" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F3DCD2" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A0E18" />
          <stop offset="1" stopColor="#2E0910" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFB45A" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FFB45A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFE9A8" />
          <stop offset="0.4" stopColor="#FFB13B" />
          <stop offset="1" stopColor="#E0461E" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* back wall: deep maroon hanging with gold buti, between the back pillars */}
      <motion.g style={{ opacity: canopyO }}>
        <rect x="84" y="150" width="232" height="156" fill={`url(#${id}-back)`} />
        {Array.from({ length: 30 }, (_, i) => {
          const x = 98 + (i % 6) * 41 + (Math.floor(i / 6) % 2) * 20;
          const y = 164 + Math.floor(i / 6) * 30;
          return <path key={i} d={`M${x} ${y - 4} C${x + 3} ${y - 1} ${x + 3} ${y + 2} ${x} ${y + 4} C${x - 3} ${y + 2} ${x - 3} ${y - 1} ${x} ${y - 4}Z`} fill="#D9A93F" opacity="0.35" />;
        })}
      </motion.g>

      {/* floor: ivory platform with a rangoli ring around the kund */}
      <path d="M62 300 H338 L394 404 H6Z" fill="#F4E8D2" />
      <path d="M6 404 H394 V420 H6Z" fill="#D9BF92" />
      <path d="M6 404 H394" stroke="#B5862E" strokeWidth="1.2" />
      <path d="M12 413 H388" stroke="#F3D57E" strokeWidth="0.8" strokeDasharray="1 5" strokeLinecap="round" />
      <ellipse cx={CX} cy={CY} rx={RX + 20} ry={RY + 12} fill="none" stroke="#D9A93F" strokeWidth="1" opacity="0.7" />
      <ellipse cx={CX} cy={CY} rx={RX - 22} ry={RY - 10} fill="none" stroke="#C9302C" strokeWidth="0.8" strokeDasharray="2 4" opacity="0.55" />
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return <circle key={i} cx={CX + (RX + 20) * Math.cos(a)} cy={CY + (RY + 12) * Math.sin(a)} r="1.9" fill={i % 2 ? "#F29A2E" : "#E2577C"} />;
      })}

      {/* back pillars */}
      <motion.g style={{ scaleY: pillarScale, transformBox: "fill-box", originY: 1 }}>
        <Pillar x={86} top={146} bottom={306} w={10} id={id} />
        <Pillar x={314} top={146} bottom={306} w={10} id={id} />
      </motion.g>

      {/* the couple, far side of the fire */}
      <motion.g style={{ opacity: coupleO }}>
        <path ref={refs.tieBack} fill="none" stroke="#E7C26A" strokeWidth="2.4" strokeLinecap="round" />
        <g ref={refs.bBack}><Bride id={id} /></g>
        <g ref={refs.gBack}><Groom id={id} /></g>
      </motion.g>

      {/* havan kund and the sacred fire */}
      <ellipse cx={CX} cy={318} rx="112" ry="84" fill={`url(#${id}-glow)`} />
      <path d="M150 330 H250 L262 342 H138Z" fill="#C88A3A" />
      <path d="M138 342 H262 V356 H138Z" fill="#9C5F22" />
      <path d="M146 356 H254 V366 H146Z" fill="#7E4A1A" />
      <path d="M138 342 H262 M146 356 H254" stroke="#F3D57E" strokeWidth="0.9" />
      {[150, 170, 190, 210, 230, 250].map((x) => <circle key={x} cx={x} cy={349} r="1.3" fill="#F3D57E" />)}
      <path d="M156 332 H244 L252 340 H148Z" fill="#3A1A0C" />
      <motion.g style={{ scale: fireS, transformBox: "fill-box", originY: 1 }}>
        <g className="fire-flicker">
          <path d="M200 252 C220 278 240 302 232 328 C226 342 174 342 168 328 C160 302 182 284 200 252Z" fill={`url(#${id}-flame)`} />
          <path d="M180 286 C188 302 194 318 186 338 C168 332 168 308 180 286Z" fill="#FF8A2B" opacity="0.8" />
          <path d="M220 290 C232 306 232 324 218 338 C210 322 212 304 220 290Z" fill="#FF8A2B" opacity="0.8" />
          <path d="M200 288 C212 304 214 322 204 338 C190 334 188 310 200 288Z" fill="#FFF3C4" />
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <circle key={i} className="ember" cx={186 + i * 4.6} cy={290} r="1.4" fill="#FFD27A" style={{ ["--dur" as string]: `${2.4 + i * 0.37}s`, ["--delay" as string]: `${-i * 0.6}s`, ["--dx" as string]: `${(i % 2 ? 1 : -1) * (4 + i)}px` }} />
        ))}
      </motion.g>

      {/* the couple, near side of the fire */}
      <motion.g style={{ opacity: coupleO }}>
        <path ref={refs.tieFront} fill="none" stroke="#E7C26A" strokeWidth="2.6" strokeLinecap="round" />
        <g ref={refs.bFront}><Bride id={id} /></g>
        <g ref={refs.gFront}><Groom id={id} /></g>
      </motion.g>

      {/* front pillars */}
      <motion.g style={{ scaleY: pillarScale, transformBox: "fill-box", originY: 1 }}>
        <Pillar x={26} top={112} bottom={408} w={15} id={id} />
        <Pillar x={374} top={112} bottom={408} w={15} id={id} />
      </motion.g>

      {/* kalash on either side, with mango leaves and a coconut */}
      <motion.g style={{ opacity: decoO }}>
        {[60, 340].map((x) => (
          <g key={x} transform={`translate(${x} 402) scale(1.15)`}>
            <path d="M-11 0 C-15 -8 -13 -16 -6 -19 H6 C13 -16 15 -8 11 0Z" fill="#C88A3A" />
            <path d="M-12 -8 H12" stroke="#C9302C" strokeWidth="1.6" />
            <path d="M-7 -19 H7 V-22 H-7Z" fill="#9C5F22" />
            {[-1, 1].map((sd) => (
              <path key={sd} d={`M0 -22 C${sd * 6} -26 ${sd * 11} -26 ${sd * 14} -22 C${sd * 10} -21 ${sd * 5} -21 0 -22Z`} fill="#5E8A3A" />
            ))}
            <ellipse cx="0" cy="-27" rx="5.5" ry="6" fill="#8A5A2E" />
          </g>
        ))}
      </motion.g>

      {/* the canopy: cusped arch pelmet, gold cornice, chhatri domes */}
      <motion.g style={{ y: canopyY, opacity: canopyO }}>
        {/* pelmet with the cusped arch cut from it */}
        <path d={`M12 112 H388 V204 L364 196 ${archD.replace("M", "L")} L36 196 L12 204Z`} fill={`url(#${id}-pelmet)`} />
        <path d={archD} fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.4" />
        <path d={archD} fill="none" stroke="#B5862E" strokeWidth="0.6" transform="translate(0 -5)" opacity="0.7" />
        {/* lotus medallion over the apex, and a gold vine along the pelmet */}
        <g transform="translate(200 120)">
          <path d="M0 -6 C4 -2 4 2 0 6 C-4 2 -4 -2 0 -6Z" fill="#E2577C" />
          <path d="M0 6 C-4 0 -10 -2 -13 0 C-11 4 -6 6 0 6Z M0 6 C4 0 10 -2 13 0 C11 4 6 6 0 6Z" fill="#F2B8C6" />
        </g>
        {[80, 130, 270, 320].map((x) => (
          <circle key={x} cx={x} cy={124} r="2.4" fill="#E2577C" stroke="#D9A93F" strokeWidth="0.6" />
        ))}
        {/* jasmine tassels along the arch */}
        {tassels.map(([x, y], i) => (
          <g key={i}>
            <path d={`M${f(x)} ${f(y)} V${f(y + 10)}`} stroke="#B5862E" strokeWidth="0.5" />
            <circle cx={x} cy={y + 6} r="1.5" fill="#FFF8EA" />
            <circle cx={x} cy={y + 10.5} r="1.9" fill={i % 2 ? "#F2B8C6" : "#F5C542"} />
          </g>
        ))}

        {/* cornice with set stones and a row of lotus-bud battlements */}
        <rect x="8" y="98" width="384" height="16" fill={`url(#${id}-gold)`} />
        <path d="M8 98 H392 M8 114 H392" stroke="#7E5413" strokeWidth="0.7" />
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={i} cx={15 + i * 12.8} cy={106} r="1.9" fill={i % 2 ? "#B01E38" : "#1E7A4E"} stroke="#F3D57E" strokeWidth="0.4" />
        ))}
        {Array.from({ length: 27 }, (_, i) => {
          const x = 26 + i * 13.2;
          if (x > 112 && x < 288) return null;
          return <path key={i} d={`M${f(x)} 98 C${f(x - 4)} 94 ${f(x - 2)} 90 ${f(x)} 88 C${f(x + 2)} 90 ${f(x + 4)} 94 ${f(x)} 98Z`} fill={`url(#${id}-gold)`} />;
        })}

        {/* central chhatri dome */}
        <rect x="116" y="90" width="168" height="9" fill={`url(#${id}-gold)`} />
        <path d="M126 90 C126 62 152 46 172 40 C186 35 195 28 200 16 C205 28 214 35 228 40 C248 46 274 62 274 90Z" fill={`url(#${id}-dome)`} />
        {[150, 175, 225, 250].map((x) => (
          <path key={x} d={`M200 18 C${200 + (x - 200) * 0.4} 40 ${x} 60 ${x} 90`} stroke="#C99A3E" strokeWidth="0.9" fill="none" />
        ))}
        <path d="M200 18 V90" stroke="#C99A3E" strokeWidth="0.9" />
        <path d="M126 90 C126 62 152 46 172 40 C186 35 195 28 200 16 C205 28 214 35 228 40 C248 46 274 62 274 90" fill="none" stroke="#B5862E" strokeWidth="1" />
        <path d="M200 0 C205 6 205 11 200 16 C195 11 195 6 200 0Z" fill={`url(#${id}-gold)`} />
        <circle cx="200" cy="16.5" r="2.6" fill={`url(#${id}-gold)`} />
        {/* corner chhatris over the front pillars */}
        {[26, 374].map((x) => (
          <g key={x}>
            <rect x={x - 20} y="91" width="40" height="7" fill={`url(#${id}-gold)`} />
            <path d={`M${x - 16} 91 C${x - 16} 76 ${x - 6} 70 ${x} 62 C${x + 6} 70 ${x + 16} 76 ${x + 16} 91Z`} fill={`url(#${id}-dome)`} stroke="#B5862E" strokeWidth="0.8" />
            <path d={`M${x} 52 C${x + 3} 56 ${x + 3} 59 ${x} 62 C${x - 3} 59 ${x - 3} 56 ${x} 52Z`} fill={`url(#${id}-gold)`} />
          </g>
        ))}
      </motion.g>

      {/* sheer drapes falling outside the front pillars, tied with marigolds */}
      <motion.g style={{ opacity: decoO }}>
        {[1, -1].map((sd) => (
          <g key={sd} transform={sd === -1 ? "translate(400 0) scale(-1 1)" : undefined}>
            <path d="M4 114 C26 114 40 132 36 166 C32 206 28 240 32 262 C24 300 18 360 16 410 L2 410 C4 350 8 300 18 262 C8 228 2 166 4 114Z" fill={`url(#${id}-drape)`} />
            <path d="M36 166 C32 206 28 240 32 262 C24 300 18 360 16 410" fill="none" stroke="#D9A93F" strokeWidth="0.8" />
            <circle cx="28" cy="262" r="5.4" fill="#F29A2E" />
            <circle cx="24" cy="268" r="4" fill="#F5C542" />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}
