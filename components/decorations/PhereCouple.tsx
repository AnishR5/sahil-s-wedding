/**
 * The bride and groom for the Phere scene, drawn in profile facing right, feet at
 * (0, 0), about 96 units tall. Styled like a miniature painting: gentle profiles,
 * rich textiles (buti-printed sherwani, panelled lehenga with a zari hem) and
 * jewellery. Gradients and patterns come from <CoupleDefs>, keyed by the scene's id.
 */

const SKIN = "#E3AE89";
const SKIN_SHADE = "#C98E6C";
const HAIR = "#2A1712";
const ZARI = "#E7C26A";
const ZARI_DEEP = "#B5862E";

export function CoupleDefs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-sherwani`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F7EBC8" />
        <stop offset="1" stopColor="#DDBD78" />
      </linearGradient>
      <linearGradient id={`${id}-shadeL`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3A1A0C" stopOpacity="0.32" />
        <stop offset="0.55" stopColor="#3A1A0C" stopOpacity="0" />
      </linearGradient>
      <pattern id={`${id}-buti`} width="5" height="6" patternUnits="userSpaceOnUse">
        <g fill="#B98A34" opacity="0.75">
          <circle cx="2.5" cy="3" r="0.42" />
          <circle cx="2.5" cy="2.1" r="0.3" />
          <circle cx="2.5" cy="3.9" r="0.3" />
          <circle cx="1.6" cy="3" r="0.3" />
          <circle cx="3.4" cy="3" r="0.3" />
        </g>
      </pattern>
      <linearGradient id={`${id}-safa`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F8C46A" />
        <stop offset="1" stopColor="#D9782A" />
      </linearGradient>
      <linearGradient id={`${id}-maroon`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#A2213A" />
        <stop offset="1" stopColor="#5E0A1A" />
      </linearGradient>
      <linearGradient id={`${id}-lehenga`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#D11E46" />
        <stop offset="0.7" stopColor="#9C0F30" />
        <stop offset="1" stopColor="#7A0C27" />
      </linearGradient>
      <pattern id={`${id}-lbuti`} width="6" height="6.5" patternUnits="userSpaceOnUse">
        <g fill="#F3D57E" opacity="0.85">
          <path d="M3 1.6 L3.7 3.2 L3 4.8 L2.3 3.2Z" />
          <circle cx="0.2" cy="5.6" r="0.35" />
          <circle cx="5.8" cy="5.6" r="0.35" />
        </g>
      </pattern>
      <linearGradient id={`${id}-veil`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E8506F" stopOpacity="0.86" />
        <stop offset="1" stopColor="#C42850" stopOpacity="0.74" />
      </linearGradient>
      <linearGradient id={`${id}-zari`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F6E3A1" />
        <stop offset="0.5" stopColor="#D9A93F" />
        <stop offset="1" stopColor="#F3D57E" />
      </linearGradient>
    </>
  );
}

/** ruched churidar folds at the ankle */
const Ruching = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 2} ${y} q2 1 4 0 M${x - 2.1} ${y + 2} q2 1 4 0 M${x - 2.2} ${y + 4} q2 1 4 0`} stroke="#C9B48A" strokeWidth="0.35" fill="none" />
);

export function Groom({ id }: { id: string }) {
  const u = (n: string) => `url(#${id}-${n})`;
  return (
    <g strokeLinejoin="round">
      {/* turban tail (shamla) down the back, with a gold border and fringe */}
      <path d="M-6.4 -83 C-10.4 -76 -12.6 -66 -12.2 -54 L-8.4 -54 C-8.8 -65 -7.4 -74 -3.6 -82Z" fill={u("safa")} />
      <path d="M-12.2 -54 L-8.4 -54" stroke={ZARI} strokeWidth="1.1" />
      {[-11.6, -10.3, -9].map((x) => <path key={x} d={`M${x} -53.4 v2`} stroke={ZARI_DEEP} strokeWidth="0.5" />)}

      {/* patka falling down the back: maroon velvet, zari edges, tasselled end */}
      <path d="M-5 -66 C-12.6 -57 -17 -43 -16.4 -29 L-10.2 -29 C-10.6 -42 -7.6 -55 -1.4 -63Z" fill={u("maroon")} />
      <path d="M-5 -66 C-12.6 -57 -17 -43 -16.4 -29 M-1.4 -63 C-7.6 -55 -10.6 -42 -10.2 -29" stroke={ZARI} strokeWidth="0.8" fill="none" />
      <path d="M-16.4 -29 H-10.2" stroke={ZARI} strokeWidth="1.4" />
      {[-15.6, -14, -12.4, -10.8].map((x) => (
        <g key={x}>
          <path d={`M${x} -28.4 v2.6`} stroke={ZARI_DEEP} strokeWidth="0.45" />
          <circle cx={x} cy={-25.5} r="0.55" fill={ZARI} />
        </g>
      ))}

      {/* legs in ruched churidar, mid-step */}
      <path d="M-5 -27 C-6 -18 -7 -9 -7.2 -2 L-3 -2 C-2.6 -9 -1.4 -18 0 -27Z" fill="#E8D9B6" />
      <Ruching x={-5} y={-9} />
      <path d="M1 -27 C3.2 -18 5.2 -9 6.2 -2 L10.2 -2 C9.4 -9 7.6 -18 5.4 -27Z" fill="#F3E8CF" />
      <Ruching x={8} y={-9} />
      {/* embroidered mojari with curled toes */}
      <path d="M-9.4 -2.6 H-1.2 C1.2 -2.6 2.6 -1.4 3.2 0 H-9.4Z" fill="#B98A34" />
      <path d="M4 -2.6 H12.4 C15 -2.6 16.4 -1.6 17 0 H4Z" fill="#D9A93F" />
      <path d="M17 0 C18.2 -1 18.4 -2.6 17.2 -3.2" stroke="#B98A34" strokeWidth="0.8" fill="none" />
      {[6, 8.4, 10.8, 13.2].map((x) => <circle key={x} cx={x} cy={-1.3} r="0.4" fill="#7A1426" />)}

      {/* sherwani: A-line, buti-printed, shaded at the back */}
      <path d="M-9 -66 C-11.2 -52 -13.4 -38 -15.2 -25 C-5 -24 5 -24 14.6 -25 C13 -38 11 -52 9 -66Z" fill={u("sherwani")} />
      <path d="M-9 -66 C-11.2 -52 -13.4 -38 -15.2 -25 C-5 -24 5 -24 14.6 -25 C13 -38 11 -52 9 -66Z" fill={u("buti")} />
      <path d="M-9 -66 C-11.2 -52 -13.4 -38 -15.2 -25 C-5 -24 5 -24 14.6 -25 C13 -38 11 -52 9 -66Z" fill={u("shadeL")} />
      {/* hem border: gold band with a maroon zigzag */}
      <path d="M-14.8 -28.4 C-5 -27.4 5 -27.4 14.2 -28.4 L14.6 -25 C5 -24 -5 -24 -15.2 -25Z" fill={u("zari")} />
      <path d="M-14 -26.6 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1 l1.4 -1 l1.4 1" stroke="#7A1426" strokeWidth="0.45" fill="none" />
      {/* placket with jewelled buttons, and a gold sash at the waist */}
      <path d="M4.6 -64.6 L7.6 -28.4 M5.8 -64.6 L8.8 -28.4" stroke={ZARI_DEEP} strokeWidth="0.55" />
      {[-60, -55, -50, -40, -35].map((y) => {
        const x = 6.2 + (y + 64) * 0.083;
        return (
          <g key={y}>
            <circle cx={x} cy={y} r="0.95" fill={ZARI} />
            <circle cx={x} cy={y} r="0.5" fill="#B01E38" />
          </g>
        );
      })}
      <path d="M-11.6 -46.4 C-3 -44.4 5 -44.4 11.4 -46.4 L11.6 -44 C5 -42.2 -3 -42.2 -11.9 -44Z" fill={u("zari")} />
      <path d="M8.6 -44.4 l2 4.4 l-1.2 0.4 l-1.6 -4Z" fill={u("zari")} />
      {/* bandhgala collar */}
      <path d="M-3.4 -67.6 H5.2 L5.6 -64.6 H-3.6Z" fill={u("zari")} />
      <path d="M-2.6 -66.1 H4.8" stroke="#7A1426" strokeWidth="0.5" strokeDasharray="0.6 0.8" />

      {/* three strands of pearls with an emerald drop */}
      <path d="M-1 -64.6 C0 -59 3 -55.6 7.6 -54.2" stroke="#FFF8EA" strokeWidth="1.2" strokeDasharray="0.05 1.5" strokeLinecap="round" fill="none" />
      <path d="M-1.6 -64.4 C-1 -56 2.6 -51.6 8 -50" stroke="#FFF8EA" strokeWidth="1.2" strokeDasharray="0.05 1.5" strokeLinecap="round" fill="none" />
      <path d="M-2.2 -64.2 C-2 -53 2.4 -47.6 8.6 -46.2" stroke="#FFF8EA" strokeWidth="1.2" strokeDasharray="0.05 1.5" strokeLinecap="round" fill="none" />
      <path d="M8.6 -46.4 l1.3 1.6 l-1.3 2 l-1.3 -2Z" fill="#1E7A4E" stroke={ZARI} strokeWidth="0.35" />

      {/* patka over the shoulder */}
      <path d="M-8.4 -65.6 C-2.4 -63 3.6 -57 7.6 -49 L4.4 -47.2 C0.6 -54.6 -4.4 -60.2 -10 -62.8Z" fill={u("maroon")} />
      <path d="M-8.4 -65.6 C-2.4 -63 3.6 -57 7.6 -49 M4.4 -47.2 C0.6 -54.6 -4.4 -60.2 -10 -62.8" stroke={ZARI} strokeWidth="0.7" fill="none" />

      {/* sleeve, gold cuff, hand */}
      <path d="M0.6 -62.6 C6.8 -57 10.2 -49 11.2 -42 L7 -41 C6 -47 3.2 -53.4 -2.6 -59Z" fill={u("sherwani")} />
      <path d="M0.6 -62.6 C6.8 -57 10.2 -49 11.2 -42 L7 -41 C6 -47 3.2 -53.4 -2.6 -59Z" fill={u("buti")} />
      <path d="M6.8 -43.6 L11 -44.6 L11.3 -42 L7 -41Z" fill={u("zari")} />
      <path d="M7.4 -41 C7.8 -38.6 9.4 -37 11.4 -37.4 C12.8 -37.8 13 -39.6 12.2 -41.6 L11.2 -42Z" fill={SKIN} />
      <path d="M10.4 -39.4 C11.2 -39 12 -39.2 12.4 -39.8" stroke={SKIN_SHADE} strokeWidth="0.35" fill="none" />

      {/* neck */}
      <path d="M-2.2 -71 L3.4 -71 L3.8 -66.4 L-2.6 -66.4Z" fill={SKIN} />
      <path d="M-2.2 -71 L-2.6 -66.4 L-0.4 -66.4 L0 -70Z" fill={SKIN_SHADE} opacity="0.5" />

      {/* head in profile: forehead, nose, lips, chin; ear, eye, brow */}
      <path
        d="M-5.2 -79 C-5.6 -75 -4.6 -71.6 -1.6 -69.8 C0.4 -68.6 4 -68.4 6.6 -69 C7.8 -69.4 8.2 -70.4 8 -71.2 L8.8 -72 L8.4 -72.8 L9 -73.4 L8.8 -74.2 L10.4 -75 C10.6 -75.6 9.6 -77.2 8.6 -78.2 L8.2 -81 Z"
        fill={SKIN}
      />
      <path d="M-2.2 -72.6 C-2.4 -71 -1.6 -69.8 0 -69.2 L0.6 -70.6 C-0.6 -71 -1.4 -72 -1.4 -73.4Z" fill={SKIN_SHADE} opacity="0.45" />
      <path d="M-5.6 -80.6 L3 -80.6 C2.6 -79 2 -77.6 1.4 -76.4 L0.6 -77.8 L-1.8 -77.4 C-2.4 -75.6 -3 -74 -3.8 -72.6 C-5 -74.2 -5.6 -76.6 -5.6 -80.6Z" fill={HAIR} />
      <ellipse cx="-0.6" cy="-75.4" rx="1.2" ry="1.9" fill={SKIN_SHADE} />
      <circle cx="-0.6" cy="-73.2" r="0.6" fill={ZARI} />
      <path d="M5.4 -77 Q6.6 -78 7.9 -77.1 Q6.7 -76.3 5.4 -77Z" fill="#FFF8EE" />
      <circle cx="7" cy="-77.1" r="0.42" fill={HAIR} />
      <path d="M5.4 -77 Q6.6 -78 7.9 -77.1" stroke={HAIR} strokeWidth="0.45" fill="none" strokeLinecap="round" />
      <path d="M5.8 -78.8 C6.8 -79.5 7.9 -79.4 8.6 -78.8" stroke={HAIR} strokeWidth="0.6" fill="none" strokeLinecap="round" />
      <path d="M8.9 -72.6 L8.1 -72.5" stroke="#B5655A" strokeWidth="0.6" strokeLinecap="round" />
      <path d="M-5.2 -79 C-5.6 -76 -5.2 -74 -4 -72.6 L-3 -74 C-3.6 -75.6 -3.6 -77.6 -3 -79Z" fill={HAIR} />

      {/* safa: folded turban in bands, zari base, jewelled sarpech and a plume */}
      <path d="M-7.6 -79.6 C-9.2 -89 -1.6 -96 5.6 -95 C11.8 -94 13 -87.6 10.4 -79.6 C4.6 -82 -1.8 -82 -7.6 -79.6Z" fill={u("safa")} />
      <path d="M-7 -84 C-1 -86.6 5.4 -86.6 11.2 -84.4" stroke="#C0612A" strokeWidth="1.1" fill="none" />
      <path d="M-6.6 -88 C-1.2 -90.4 4.8 -90.4 10.4 -88.6" stroke="#C0612A" strokeWidth="1" fill="none" />
      <path d="M-4.6 -91.8 C-0.4 -93.4 4.4 -93.4 8.8 -92.2" stroke="#C0612A" strokeWidth="0.9" fill="none" />
      <path d="M-6.8 -86 C-1 -88.4 5.2 -88.4 11 -86.4" stroke="#FFD892" strokeWidth="0.6" fill="none" opacity="0.8" />
      <path d="M-7.6 -79.6 C-1.8 -82 4.6 -82 10.4 -79.6 L10.6 -81.6 C4.6 -84 -1.8 -84 -7.8 -81.6Z" fill={u("zari")} />
      {/* kalgi plume */}
      <path d="M8.4 -93 C10 -100 14 -104.4 17.6 -105.6 C15.6 -101.6 13.6 -97.6 11 -92.6Z" fill="#FBF3DD" />
      <path d="M9.4 -93 C11.4 -98.4 14.2 -102.2 17.6 -105.6" stroke="#E5D3A8" strokeWidth="0.4" fill="none" />
      {/* sarpech: gold brooch with a ruby and pearl drops */}
      <path d="M6.6 -92.6 L9 -95 L11.4 -92.6 L9 -86.6Z" fill={u("zari")} stroke={ZARI_DEEP} strokeWidth="0.3" />
      <circle cx="9" cy="-91.4" r="1.2" fill="#B01E38" />
      {[7.4, 9, 10.6].map((x, i) => <circle key={x} cx={x} cy={-85.4 + (i === 1 ? 0.8 : 0)} r="0.55" fill="#FFF8EA" />)}
    </g>
  );
}

export function Bride({ id }: { id: string }) {
  const u = (n: string) => `url(#${id}-${n})`;
  const skirt = "M-7 -44 L7 -44 C12.6 -31 18.6 -14 23.4 0 C15 1.2 7 0 0 1 C-7 0 -16 1.4 -25.4 0 C-21 -14 -13.6 -31 -7 -44Z";
  return (
    <g strokeLinejoin="round">
      {/* hair bun, under the veil */}
      <ellipse cx="-4.6" cy="-67" rx="3.4" ry="3" fill={HAIR} />

      {/* dupatta falling behind to the floor: sheer, zari border, gota fringe, sequins */}
      <path d="M-5 -64 C-8 -50 -16 -28 -28.4 -4 L-32 -6.4 C-21.6 -28 -13 -48 -10.6 -64 C-9.6 -68 -8.2 -70.4 -6.2 -72Z" fill={u("veil")} />
      <path d="M-10.6 -64 C-13 -48 -21.6 -28 -32 -6.4" stroke={u("zari")} strokeWidth="1.6" fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const x = -10.8 - t * 21.6 - Math.sin(t * Math.PI) * 2;
        const y = -63 + t * 56.6;
        return <circle key={i} cx={x - 1} cy={y + 0.8} r="0.5" fill={ZARI} />;
      })}
      {[[-12, -50], [-15, -41], [-19, -31], [-23, -21], [-9, -57], [-14, -34], [-20, -14]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="0.45" fill="#FFF3C9" />
      ))}

      {/* lehenga: panelled (kalis), buti work, shaded at the back, heavy zari hem */}
      <path d={skirt} fill={u("lehenga")} />
      <path d={skirt} fill={u("lbuti")} />
      <path d={skirt} fill={u("shadeL")} />
      {[-0.82, -0.5, -0.18, 0.14, 0.46, 0.78].map((k) => (
        <path key={k} d={`M${(k * 7).toFixed(2)} -43 C${(k * 12).toFixed(2)} -28 ${(k * 19).toFixed(2)} -14 ${(k * 24).toFixed(2)} -1`} stroke="#5E0A1A" strokeWidth="0.35" opacity="0.5" fill="none" />
      ))}
      <path d="M-24.8 -2 C-15 -0.6 -7 -1.6 0 -0.8 C7 -1.6 15 -0.4 22.8 -2 L21 -8.4 C13 -7 6 -8 0 -7.2 C-6 -8 -14 -6.8 -22.6 -8.4Z" fill={u("zari")} />
      <path d="M-23.2 -5.2 C-15 -4 -7 -5 0 -4.2 C7 -5 15 -3.8 21.8 -5.2" stroke="#7A0C27" strokeWidth="0.9" strokeDasharray="0.9 1.1" fill="none" />
      <path d="M-21.4 -11.6 C-14 -10.4 -7 -11.2 0 -10.6 C7 -11.2 14 -10.2 20 -11.6" stroke={ZARI} strokeWidth="0.9" fill="none" />
      <path d="M-20.6 -13.4 C-14 -12.2 -7 -13 0 -12.4 C7 -13 14 -12 19.4 -13.4" stroke={ZARI} strokeWidth="0.4" fill="none" />

      {/* midriff and kamarbandh */}
      <path d="M-6.6 -47.6 L6.4 -47.6 L7 -44 L-7 -44Z" fill={SKIN} />
      <path d="M-7.2 -44.6 C-2 -43.2 3 -43.2 7.2 -44.6" stroke={ZARI} strokeWidth="1.1" fill="none" />
      <path d="M2.6 -43.6 l0.9 2.2 l-0.9 1.2 l-0.9 -1.2Z" fill={ZARI} />

      {/* choli with zari edges */}
      <path d="M-6 -61 C-7.2 -55 -7.2 -50 -6.8 -47.6 L6.6 -47.6 C6.8 -50 6.6 -55 5.2 -61Z" fill="#8E1230" />
      <path d="M-6.8 -48.4 H6.6" stroke={ZARI} strokeWidth="0.8" />

      {/* necklaces: choker with rubies, long rani haar with a pendant */}
      <path d="M-1.4 -61.4 C0.6 -59.6 3.6 -59.6 5 -61.2" stroke={ZARI} strokeWidth="1.3" fill="none" />
      {[0, 1.6, 3.2].map((x) => <circle key={x} cx={0.4 + x} cy={-60.2 + (x === 1.6 ? 0.3 : 0)} r="0.45" fill="#B01E38" />)}
      <path d="M-2 -61 C-1.6 -55 1.6 -51.6 5.6 -51" stroke={ZARI} strokeWidth="0.6" fill="none" />
      <path d="M5.6 -51.6 l1.2 1.4 l-1.2 1.8 l-1.2 -1.8Z" fill="#B01E38" stroke={ZARI} strokeWidth="0.35" />

      {/* arm reaching forward: choli sleeve, red-and-ivory chooda, kaleere, mehendi hand */}
      <path d="M1.2 -59.6 C4.4 -57.4 6.6 -55 7.8 -52.6 L5 -50.8 C4 -52.8 2.4 -54.6 0 -56Z" fill="#8E1230" />
      <path d="M7.8 -52.6 L5 -50.8" stroke={ZARI} strokeWidth="0.8" />
      <path d="M5 -50.8 C7 -48.4 9.4 -46 11.8 -44.6 L13 -46.4 C10.6 -47.8 8.6 -50 7.8 -52.6Z" fill={SKIN} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${7.6 + i * 0.7} ${-49.6 + i * 0.62} l1.7 -1.7`} stroke={i % 3 === 2 ? ZARI : i % 2 ? "#FFF3E0" : "#C8183F"} strokeWidth="0.75" strokeLinecap="round" />
      ))}
      <path d="M10.4 -46 l0.4 2.4 M11.4 -46.6 l0.6 2.6" stroke={ZARI} strokeWidth="0.45" />
      <circle cx="10.8" cy="-43.4" r="0.55" fill={ZARI} />
      <circle cx="12" cy="-43.8" r="0.55" fill={ZARI} />
      <path d="M11.8 -44.6 C12.6 -43.6 14 -43.4 14.8 -44.2 C15.4 -45 15 -46.2 13 -46.4Z" fill="#C9805A" />

      {/* neck */}
      <path d="M-1.2 -64.6 L2.8 -64.6 L3 -60.6 L-1.4 -60.6Z" fill={SKIN} />

      {/* face in profile: soft brow, nose, lips; eye with lashes, bindi */}
      <path
        d="M-4.2 -70.4 C-4.6 -66.6 -3 -64 0.2 -63.2 C2.4 -62.8 5.2 -63 6.4 -63.8 C7.2 -64.4 7.4 -65.2 7.2 -65.8 L7.8 -66.4 L7.4 -67 L8 -67.6 L7.8 -68.4 L9 -69 C9.2 -69.6 8.4 -70.8 7.6 -71.6 L7.2 -74.4 Z"
        fill="#E8B896"
      />
      <path d="M4.9 -70.6 Q6 -71.6 7.3 -70.7 Q6.1 -69.9 4.9 -70.6Z" fill="#FFF8EE" />
      <circle cx="6.4" cy="-70.7" r="0.4" fill={HAIR} />
      <path d="M4.9 -70.6 Q6 -71.6 7.3 -70.7 l0.6 -0.4" stroke={HAIR} strokeWidth="0.45" fill="none" strokeLinecap="round" />
      <path d="M5.2 -72.2 C6.1 -72.8 7 -72.7 7.6 -72.2" stroke={HAIR} strokeWidth="0.45" fill="none" strokeLinecap="round" />
      <circle cx="7.6" cy="-73.4" r="0.5" fill="#B01E38" />
      <path d="M8 -66.8 C7.6 -66.4 7.2 -66.4 6.9 -66.7" stroke="#C0405A" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      {/* nath: a gold hoop from the nose with a pearl chain to the ear */}
      <circle cx="7.4" cy="-67.4" r="1.6" fill="none" stroke={ZARI} strokeWidth="0.4" />
      <path d="M7 -66 C4.6 -66 1.6 -67.6 0 -69.6" stroke="#FFF8EA" strokeWidth="0.5" strokeDasharray="0.05 0.9" strokeLinecap="round" fill="none" />
      {/* jhumka under the ear */}
      <path d="M-0.4 -68.4 v1.2" stroke={ZARI} strokeWidth="0.4" />
      <path d="M-1.6 -65.4 C-1.6 -66.8 -1 -67.4 -0.4 -67.4 C0.2 -67.4 0.8 -66.8 0.8 -65.4Z" fill={ZARI} />
      {[-1.2, -0.4, 0.4].map((x) => <circle key={x} cx={x} cy={-64.8} r="0.35" fill="#FFF8EA" />)}

      {/* dupatta over the head, framing the face, with a zari border */}
      <path d="M-6.2 -72 C-4.6 -79.8 4 -81.4 8 -75.4 C6.8 -73.6 5 -74.6 3.2 -74.8 C-1.6 -75.2 -3.4 -71.6 -4.2 -66.4 C-4.6 -63.4 -5 -63.4 -5 -64 Z" fill={u("veil")} />
      <path d="M-6.2 -72 C-4.6 -79.8 4 -81.4 8 -75.4" stroke={u("zari")} strokeWidth="1.3" fill="none" />
      {[-3, 0, 3, 6].map((x, i) => <circle key={x} cx={x} cy={-78.4 + Math.abs(i - 1.5) * 0.9} r="0.45" fill="#FFF3C9" />)}
      {/* maang tikka at the parting */}
      <path d="M4.6 -77.6 C5.6 -76.4 6.2 -75.4 6.4 -74.6" stroke={ZARI} strokeWidth="0.4" fill="none" />
      <circle cx="6.5" cy="-74.2" r="0.9" fill={ZARI} />
      <circle cx="6.5" cy="-74.2" r="0.45" fill="#B01E38" />
    </g>
  );
}
