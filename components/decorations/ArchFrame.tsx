import { archMaskUrl, archPath, type ArchOptions } from "@/lib/arch";

type Props = {
  /** aspect of the frame in arbitrary units; the box always keeps this ratio */
  w: number;
  h: number;
  arch?: ArchOptions;
  /** gold double outline */
  outline?: boolean;
  /** fill behind the content, inside the arch */
  fill?: string;
  className?: string;
  contentClassName?: string;
  children?: React.ReactNode;
};

/**
 * The site's cusped arch as a frame: content is masked to the arch and a gold
 * double line is drawn around it. Used for the card window, the map and Phere.
 */
export default function ArchFrame({ w, h, arch, outline = true, fill, className = "", contentClassName = "", children }: Props) {
  const mask = archMaskUrl(w, h, arch);
  const gap = Math.max(w, h) * 0.018;
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div
        className={`absolute inset-0 ${contentClassName}`}
        style={{
          background: fill,
          maskImage: mask,
          WebkitMaskImage: mask,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      >
        {children}
      </div>
      {outline && (
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <path d={archPath(w, h, arch)} fill="none" stroke="var(--color-gold)" strokeWidth={gap * 0.32} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.6 }} />
          <path d={archPath(w, h, { ...arch, inset: gap })} fill="none" stroke="var(--color-gold)" strokeOpacity={0.75} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 0.8 }} />
        </svg>
      )}
    </div>
  );
}
