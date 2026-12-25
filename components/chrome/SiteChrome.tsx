"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { navOrder, useNav } from "@/lib/nav";
import { useT, useVariant } from "@/lib/i18n";
import { goToSection, useActiveSection } from "@/lib/useActiveSection";
import MusicToggle from "./MusicToggle";
import SectionMenu from "./SectionMenu";
import TimelineRail from "./TimelineRail";

const ROUND =
  "grid size-12 place-items-center rounded-full bg-paper/95 text-maroon shadow-[0_6px_20px_-10px_rgba(74,46,42,0.55)] ring-1 ring-gold/50 transition-colors hover:bg-paper hover:text-gold-deep";

/** The floating controls, shown only once the envelope is open. */
export default function SiteChrome() {
  const menu = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useT();
  // the music (Mangal Rang) plays on the full invitations only
  const music = useVariant() === "full";
  const nav = useNav();
  const active = useActiveSection(navOrder(nav).map((n) => n.id));

  // keep the page still behind the open menu
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    const d = menu.current;
    if (!d) return;
    const onClose = () => setMenuOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const open = () => {
    menu.current?.showModal();
    setMenuOpen(true);
  };
  const close = () => menu.current?.close();
  const pick = (id: string) => {
    close();
    document.documentElement.classList.remove("menu-open");
    requestAnimationFrame(() => goToSection(id));
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 flex flex-col gap-2.5"
      >
        <button
          type="button"
          onClick={open}
          aria-label={t.chrome.openMenu}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          className={ROUND}
        >
          <Menu className="size-5" strokeWidth={1.6} />
        </button>
        {music && <MusicToggle className={ROUND} />}
      </motion.div>

      <TimelineRail active={active} onPick={goToSection} />
      <SectionMenu ref={menu} active={active} onPick={pick} onClose={close} />
    </>
  );
}
