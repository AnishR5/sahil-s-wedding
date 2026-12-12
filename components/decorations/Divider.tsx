/** Small gold divider: tapering lines either side of a tiny lotus bud. */
export default function Divider({ className = "", color = "var(--color-gold)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 160 16" className={`h-4 w-36 ${className}`} aria-hidden>
      <path d="M4 8 H62" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
      <path d="M30 8 H62" stroke={color} strokeWidth="1" />
      <path d="M98 8 H156" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
      <path d="M98 8 H130" stroke={color} strokeWidth="1" />
      <circle cx="66" cy="8" r="1.4" fill={color} />
      <circle cx="94" cy="8" r="1.4" fill={color} />
      <g fill={color}>
        <path d="M80 1.5 C83.5 5 83.5 10 80 13.5 C76.5 10 76.5 5 80 1.5Z" />
        <path d="M80 13.5 C76 12.5 72.5 9.5 71.5 6 C75 6.5 78 9 80 13.5Z" opacity="0.8" />
        <path d="M80 13.5 C84 12.5 87.5 9.5 88.5 6 C85 6.5 82 9 80 13.5Z" opacity="0.8" />
      </g>
    </svg>
  );
}
