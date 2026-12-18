"use client";

import { forwardRef } from "react";
import { X } from "lucide-react";
import Seal from "@/components/decorations/Seal";
import { useNav, type NavItem } from "@/lib/nav";
import { useT } from "@/lib/i18n";

type Props = { active: string | null; onPick: (id: string) => void; onClose: () => void };

/**
 * The menu: a native modal <dialog> sliding in from the right (focus trap, Escape and
 * focus return come free). Day 1 and Day 2 are laid out as a gold timeline.
 */
const SectionMenu = forwardRef<HTMLDialogElement, Props>(function SectionMenu({ active, onPick, onClose }, ref) {
  const t = useT();
  const NAV = useNav();
  const link = (it: NavItem, extra = "") => (
    <a
      href={`#${it.id}`}
      aria-current={active === it.id ? "location" : undefined}
      onClick={(e) => {
        e.preventDefault();
        onPick(it.id);
      }}
      className={`group flex min-h-11 items-baseline justify-between gap-4 rounded-sm py-1.5 font-display text-[1.5rem] font-semibold leading-tight transition-colors hover:text-maroon aria-[current]:text-maroon ${extra}`}
    >
      <span>{it.label}</span>
      {it.time && (
        <span className="font-sans text-[0.95rem] font-normal text-ink-soft [font-variant-numeric:lining-nums]">{it.time}</span>
      )}
    </a>
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby="menu-title"
      onClick={(e) => {
        // a click on the backdrop lands on the dialog element itself
        if (e.target === e.currentTarget) onClose();
      }}
      className="paper fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-[min(88vw,380px)] max-w-none overflow-y-auto overscroll-contain border-l border-gold/40 p-0 text-ink shadow-[-24px_0_60px_-30px_rgba(74,46,42,0.6)] transition-[translate,opacity,overlay,display] transition-discrete duration-300 ease-out translate-x-full opacity-0 open:translate-x-0 open:opacity-100 starting:open:translate-x-full starting:open:opacity-0 backdrop:bg-[rgba(52,30,28,0.45)] motion-reduce:transition-none"
    >
      <div className="flex min-h-full flex-col px-7 pt-5 pb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Seal className="size-14 drop-shadow-[0_2px_4px_rgba(74,30,20,0.25)]" sizes="56px" />
            <p id="menu-title" className="font-display text-[1.35rem] font-semibold text-maroon">
              {t.couple.names}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.chrome.closeMenu}
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-gold/10 hover:text-maroon"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label={t.chrome.sections} className="mt-6">
          {link(NAV.start)}

          {NAV.days.map((d) => (
            <section key={d.day} aria-labelledby={`menu-day-${d.day}`} className="mt-6">
              <h2 id={`menu-day-${d.day}`} className="flex items-baseline gap-3">
                <span className="label-caps text-maroon">{d.label}</span>
                <span className="font-display text-[1.1rem] italic text-gold-deep">{d.date}</span>
              </h2>
              <ol className="relative mt-2 ml-1.5 border-l border-gold/50 pl-6">
                {d.items.map((it) => (
                  <li key={it.id} className="relative">
                    <span
                      aria-hidden
                      className={`absolute top-1/2 -left-[1.95rem] size-2.5 -translate-y-1/2 rotate-45 border border-gold transition-colors ${
                        active === it.id ? "bg-maroon border-maroon" : "bg-paper"
                      }`}
                    />
                    {link(it)}
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <div className="mt-6">{link(NAV.end)}</div>
        </nav>
      </div>
    </dialog>
  );
});

export default SectionMenu;
