"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import SiteChrome from "@/components/chrome/SiteChrome";
import Divider from "@/components/decorations/Divider";
import LocationSection from "@/components/invitation/LocationSection";
import ClosingFooter from "@/components/invitation/ClosingFooter";
import { useLang, useT } from "@/lib/i18n";
import { EASE, fadeUp, stagger } from "@/lib/motion";
import { fitLayout, type Layout } from "./garland-layout";
import type { GarlandScene } from "./garland-scene";

type Stage = "sealed" | "opening" | "open";

/**
 * The Shubh Arambh (Varmala-only) invitation: "Exchange of Garlands".
 *
 * On ivory silk, two varmalas float in real 3D, one of marigolds and one of roses
 * and jasmine, each slowly turning, with petals drifting in front of and behind
 * them. Opening the invitation brings them together: they glide in and join into a
 * single oval wreath that frames the couple's names, then breathes gently and leans
 * towards the guest's finger or cursor. The date, muhurat and venue sit beneath.
 *
 * The 3D scene (three.js) loads only on this page. Without WebGL, a drawn gold oval
 * takes the wreath's place and everything else works the same.
 */
export default function GarlandInvitation() {
  const t = useT();
  const hi = useLang() === "hi";
  const reduce = useReducedMotion() ?? false;
  const [stage, setStage] = useState<Stage>("sealed");
  const [layout, setLayout] = useState<Layout | null>(null);
  const [noGL, setNoGL] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<GarlandScene | null>(null);
  const startOpen = useRef(false);

  // a shared deep link (…/varmala#venue) skips the opening
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) {
      startOpen.current = true;
      setStage("open");
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  // the 3D scene, loaded after first paint
  useEffect(() => {
    let alive = true;
    const el = canvas.current;
    if (!el) return;
    const fallback = () => {
      setNoGL(true);
      const place = () => setLayout(fitLayout(el.clientWidth || innerWidth, el.clientHeight || innerHeight));
      place();
      addEventListener("resize", place);
      return () => removeEventListener("resize", place);
    };
    let undo: (() => void) | undefined;
    import("./garland-scene")
      .then(({ createGarlandScene }) => {
        if (!alive) return;
        try {
          scene.current = createGarlandScene(el, { reduced: reduce, onLayout: setLayout });
          if (startOpen.current) scene.current.joined();
        } catch {
          undo = fallback();
        }
      })
      .catch(() => alive && (undo = fallback()));
    return () => {
      alive = false;
      undo?.();
      scene.current?.dispose();
      scene.current = null;
    };
    // the scene is built once; reduced motion is read when it is
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-sealed", stage !== "open");
    return () => document.documentElement.classList.remove("is-sealed");
  }, [stage]);

  async function open() {
    if (stage !== "sealed") return;
    setStage("opening");
    window.scrollTo({ top: 0, behavior: "smooth" });
    const s = scene.current;
    if (!s || reduce) {
      s?.joined();
    } else {
      await s.join();
    }
    setStage("open");
  }

  const sealed = stage === "sealed";
  const isOpen = stage === "open";
  const inner = layout?.inner;

  return (
    <MotionConfig reducedMotion="user">
      {isOpen && <SiteChrome />}

      <section
        id="invitation"
        aria-label={t.chrome.invitation}
        className="silk relative h-[100svh] overflow-hidden"
        onClick={sealed ? open : undefined}
      >
        {/* a fine gold double frame, like a card's deckled edge */}
        <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold/30 md:inset-5">
          <div className="absolute inset-1.5 rounded-[2px] border border-gold/15" />
        </div>

        <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />

        {/* without WebGL: a drawn gold oval stands in for the wreath */}
        {noGL && inner && (
          <div
            aria-hidden
            className="pointer-events-none absolute rounded-[50%] border-[6px] border-double border-gold/70"
            style={{ left: inner.cx - inner.w / 2 - 14, top: inner.cy - inner.h / 2 - 14, width: inner.w + 28, height: inner.h + 28 }}
          />
        )}

        {/* before opening: the welcome above, the button below */}
        <AnimatePresence>
          {sealed && (
            <motion.div
              key="welcome"
              className="pointer-events-none absolute inset-x-0 top-[7%] flex flex-col items-center px-8 text-center"
              variants={stagger(0.12, 0.3)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.5, ease: EASE } }}
            >
              <motion.p variants={fadeUp} className="label-caps text-gold-deep">
                {t.landing.invited}
              </motion.p>
              <motion.p variants={fadeUp} className="mt-3 max-w-[20ch] text-balance font-script text-[clamp(1.6rem,7vw,2.2rem)] leading-tight text-maroon">
                {t.landing.celebrateVarmala}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {sealed && (
            <motion.div
              key="button"
              className="absolute inset-x-0 bottom-[8%] flex flex-col items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.9, ease: EASE } }}
              exit={{ opacity: 0, y: 10, transition: { duration: 0.4, ease: EASE } }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  open();
                }}
                className="min-h-12 rounded-full bg-gradient-to-b from-[#8a3442] to-[#6a2230] px-8 py-3 font-sans font-medium text-ivory shadow-[0_12px_26px_-14px_rgba(74,15,28,0.9)] ring-1 ring-gold/60 transition-[filter] hover:brightness-110"
              >
                {t.landing.open}
              </button>
              <p className="mt-3 text-sm text-ink-soft">{t.landing.tapGarlands}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* once joined: the invitation inside the wreath… */}
        {inner && layout && (
          <motion.div
            className="absolute flex flex-col items-center justify-center text-center [container-type:size]"
            style={{ left: inner.cx - inner.w / 2, top: inner.cy - inner.h / 2, width: inner.w, height: inner.h }}
            variants={stagger(0.14, 0.05)}
            initial="hidden"
            animate={isOpen ? "show" : "hidden"}
            aria-hidden={!isOpen}
          >
            <motion.p variants={fadeUp} className={`label-caps max-w-[74cqw] text-balance !leading-snug text-gold-deep ${hi ? "!text-[max(0.8rem,4.2cqh)] !tracking-normal" : "!text-[max(0.62rem,3.4cqh)] !tracking-[0.18em]"}`}>
              {t.card.families}
            </motion.p>
            <motion.h1 variants={fadeUp} className={`mt-[3.5cqh] flex flex-col items-center font-display font-semibold text-maroon ${hi ? "leading-[1.3]" : "leading-[0.95]"}`}>
              <span className={hi ? "text-[min(11.5cqh,22cqw)]" : "text-[min(14cqh,26cqw)]"}>{t.couple.bride}</span>
              <span className={`font-display font-normal text-gold ${hi ? "text-[min(6cqh,11cqw)] leading-[1.4]" : "my-[0.4cqh] text-[min(8cqh,15cqw)] italic leading-none"}`}>{t.couple.amp}</span>
              <span className={hi ? "text-[min(11.5cqh,22cqw)]" : "text-[min(14cqh,26cqw)]"}>{t.couple.groom}</span>
            </motion.h1>
            <motion.div variants={fadeUp} className="mt-[3cqh]">
              <Divider className="!h-[4.5cqh] !w-[60cqw]" />
            </motion.div>
            <motion.p
              variants={fadeUp}
              className={`mt-[2.5cqh] max-w-[92cqw] text-balance font-display leading-snug text-ink ${hi ? "text-[min(4.6cqh,8.4cqw)]" : "text-[min(5.4cqh,9.6cqw)] italic"}`}
            >
              {t.card.requestVarmala}
            </motion.p>
          </motion.div>
        )}

        {/* …and the date, muhurat and venue beneath it */}
        {layout && (
          <motion.div
            className="absolute inset-x-0 flex flex-col items-center px-6 text-center"
            style={{ top: layout.bottom + Math.min(26, layout.ppu * 0.22) }}
            variants={stagger(0.12, 0.6)}
            initial="hidden"
            animate={isOpen ? "show" : "hidden"}
            aria-hidden={!isOpen}
          >
            <motion.p variants={fadeUp} className="font-display text-[clamp(1.5rem,3.6svh,2rem)] font-semibold leading-none text-maroon">
              {t.dates.day2}
            </motion.p>
            <motion.p variants={fadeUp} className="label-caps mt-2 text-gold-deep">
              {t.events.varmala.timeLabel} · {t.events.varmala.time}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-3 font-display text-[clamp(1rem,2.3svh,1.2rem)] leading-tight text-ink">
              {t.venue.name}
              <span className="text-ink-soft">, {t.venue.place}</span>
            </motion.p>
          </motion.div>
        )}

        <AnimatePresence>
          {isOpen && (
            <motion.a
              key="cue"
              href="#venue"
              className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center text-gold-deep"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.8, delay: 1.4 } }}
            >
              <span className="label-caps !text-[0.7rem]">{t.card.scroll}</span>
              <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
                <ChevronDown className="size-5" strokeWidth={1.5} aria-hidden />
              </motion.span>
            </motion.a>
          )}
        </AnimatePresence>
      </section>

      <main inert={!isOpen}>
        <LocationSection tone="silk" />
        <ClosingFooter tone="silk" />
      </main>
    </MotionConfig>
  );
}
