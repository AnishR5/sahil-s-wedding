"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useT } from "@/lib/i18n";
import { musicServerState, musicState, pauseMusic, startMusic, subscribeMusic } from "@/lib/music";

/**
 * The music button. The song starts by itself when the guest opens the invitation
 * (see lib/music.ts); this pauses and resumes it. Hidden if the file can't load.
 */
export default function MusicToggle({ className = "" }: { className?: string }) {
  const t = useT();
  const { playing, failed } = useSyncExternalStore(subscribeMusic, musicState, musicServerState);
  if (failed) return null;

  const Icon = playing ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      onClick={() => (playing ? pauseMusic() : startMusic())}
      aria-pressed={playing}
      aria-label={playing ? t.chrome.pause : t.chrome.play}
      className={className}
    >
      <Icon className="size-5" strokeWidth={1.6} />
    </button>
  );
}
