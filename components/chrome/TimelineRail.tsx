"use client";

import { useNav, type NavItem } from "@/lib/nav";
import { useT } from "@/lib/i18n";

type Props = { active: string | null; onPick: (id: string) => void };

/**
 * Desktop only: a slim timeline down the right edge, a diamond per page grouped by
 * day. Hover or focus a diamond to see its name.
 */
export default function TimelineRail({ active, onPick }: Props) {
  const t = useT();
  const NAV = useNav();
  const dot = (it: NavItem) => (
    <li key={it.id}>
      <a
        href={`#${it.id}`}
        aria-label={it.time ? `${it.label}, ${it.time}` : it.label}
        aria-current={active === it.id ? "location" : undefined}
        onClick={(e) => {
          e.preventDefault();
          onPick(it.id);
        }}
        className="group relative grid size-11 place-items-center"
      >
        <span
          aria-hidden
          className={`size-2.5 rotate-45 border transition-[background-color,border-color,scale] duration-300 group-hover:scale-125 ${
            active === it.id ? "scale-125 border-maroon bg-maroon" : "border-gold bg-paper"
          }`}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-full mr-1 rounded-sm bg-paper/95 px-2.5 py-1 font-display text-[1.05rem] font-semibold whitespace-nowrap text-ink opacity-0 shadow-sm ring-1 ring-gold/30 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {it.label}
        </span>
      </a>
    </li>
  );

  return (
    <nav
      aria-label={t.chrome.timeline}
      className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-center rounded-full bg-paper/90 py-2 shadow-[0_6px_24px_-12px_rgba(74,46,42,0.5)] ring-1 ring-gold/30 lg:flex"
    >
      <ol>{dot(NAV.start)}</ol>
      {NAV.days.map((d) => (
        <div key={d.day} className="flex flex-col items-center">
          <span className="label-caps mt-1 text-[0.62rem] tracking-[0.14em] text-maroon">{d.label}</span>
          <ol>{d.items.map(dot)}</ol>
        </div>
      ))}
      <ol>{dot(NAV.end)}</ol>
    </nav>
  );
}
