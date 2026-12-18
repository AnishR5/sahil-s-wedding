"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { MUSIC_SRC } from "@/lib/config";
import { useT } from "@/lib/i18n";

/**
 * Background music, off until the guest turns it on. Checks the file exists first and
 * renders nothing if it doesn't, so the site works without an audio file.
 * Pauses when the tab is hidden.
 */
export default function MusicToggle({ className = "" }: { className?: string }) {
  const t = useT();
  const audio = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(MUSIC_SRC, { method: "HEAD" })
      .then((r) => alive && setAvailable(r.ok && (r.headers.get("content-type") ?? "").startsWith("audio")))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) audio.current?.pause();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  if (!available) return null;

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.volume = 0.55;
      try {
        await a.play();
      } catch {
        setAvailable(false);
      }
    } else {
      a.pause();
    }
  };

  const Icon = playing ? Volume2 : VolumeX;
  return (
    <>
      <audio
        ref={audio}
        src={MUSIC_SRC}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? t.chrome.pause : t.chrome.play}
        className={className}
      >
        <Icon className="size-5" strokeWidth={1.6} />
      </button>
    </>
  );
}
