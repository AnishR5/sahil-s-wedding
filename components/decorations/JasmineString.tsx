/** A hanging string of jasmine buds with a rose at the end: desktop side decoration. */
export default function JasmineString({ length = 220, accent = "#C45B6B", className = "", style }: { length?: number; accent?: string; className?: string; style?: React.CSSProperties }) {
  const buds = Math.floor((length - 24) / 9);
  return (
    <svg viewBox={`0 0 20 ${length}`} width="20" height={length} className={className} style={style} aria-hidden>
      <path d={`M10 0 V${length - 18}`} stroke="#B8893B" strokeWidth="0.6" opacity="0.6" />
      {Array.from({ length: buds }, (_, i) => (
        <ellipse key={i} cx="10" cy={8 + i * 9} rx="3.1" ry="4.2" fill={i % 6 === 5 ? accent : "#FFF8EC"} stroke="#E4D6B8" strokeWidth="0.5" />
      ))}
      <g transform={`translate(10 ${length - 12})`}>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-4" rx="3" ry="4.4" fill={accent} transform={`rotate(${a})`} />
        ))}
        <circle r="2" fill="#E3B04B" />
      </g>
    </svg>
  );
}
