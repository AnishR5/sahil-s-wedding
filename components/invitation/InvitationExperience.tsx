"use client";

import { useEffect, useState } from "react";
import { startMusic } from "@/lib/music";
import { MotionConfig } from "motion/react";
import EnvelopeLanding from "./EnvelopeLanding";
import InvitationCard from "./InvitationCard";
import SiteChrome from "@/components/chrome/SiteChrome";

type Stage = "sealed" | "opening" | "open";

/**
 * Owns the one piece of state the site has: is the envelope still sealed?
 * The pages are always rendered (good for SEO and no-JS), but inert and
 * unscrollable until the envelope has been opened.
 */
export default function InvitationExperience({ children }: { children: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>("sealed");

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // a shared deep link (e.g. …/#venue) skips the envelope and lands on that page
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) {
      setStage("open");
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-sealed", stage !== "open");
    return () => document.documentElement.classList.remove("is-sealed");
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      {stage !== "open" && (
        <EnvelopeLanding
          onOpening={() => {
            // still inside the guest's tap, so the browser allows the song to start
            startMusic();
            setStage("opening");
          }}
          onOpened={() => setStage("open")}
        />
      )}
      {stage === "open" && <SiteChrome />}
      <main inert={stage !== "open"}>
        <InvitationCard revealed={stage !== "sealed"} />
        {children}
      </main>
    </MotionConfig>
  );
}
