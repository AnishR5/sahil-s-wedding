"use client";

import { MUSIC_SRC } from "./config";

/**
 * One background-music player for the page, shared by the envelope (which starts it
 * when the guest opens the invitation) and the music button (which pauses and
 * resumes it). Browsers only allow sound after a tap, so `startMusic` must be called
 * from inside the guest's tap, as the envelope's open handler does.
 */

const VOLUME = 0.55;
type State = { playing: boolean; failed: boolean };
let audio: HTMLAudioElement | null = null;
let state: State = { playing: false, failed: false };
const listeners = new Set<() => void>();
let fade = 0;

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function player() {
  if (audio) return audio;
  audio = new Audio(MUSIC_SRC);
  audio.loop = true;
  audio.preload = "auto";
  audio.addEventListener("play", () => set({ playing: true }));
  audio.addEventListener("pause", () => set({ playing: false }));
  audio.addEventListener("error", () => set({ playing: false, failed: true }));
  // pause while the tab is hidden; the guest resumes with the button
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio?.pause();
  });
  return audio;
}

/** play, easing the volume up over a couple of seconds */
export async function startMusic(): Promise<void> {
  const a = player();
  if (!a.paused) return;
  cancelAnimationFrame(fade);
  a.volume = 0;
  try {
    await a.play();
  } catch {
    // blocked or missing: the button stays, so the guest can still start it
    a.volume = VOLUME;
    return;
  }
  const t0 = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / 2200);
    a.volume = VOLUME * k * k;
    if (k < 1) fade = requestAnimationFrame(step);
  };
  fade = requestAnimationFrame(step);
}

export function pauseMusic() {
  cancelAnimationFrame(fade);
  audio?.pause();
}

export function subscribeMusic(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const musicState = () => state;
const SERVER_STATE: State = { playing: false, failed: false };
export const musicServerState = () => SERVER_STATE;
