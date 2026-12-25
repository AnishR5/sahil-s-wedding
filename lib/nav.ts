"use client";

import { events } from "./events";
import { useT, useVariant, type Dict, type Variant } from "./i18n";

/** One entry in the menu and the timeline rail. `id` is the section's element id. */
export type NavItem = { id: string; label: string; time?: string };
export type Nav = {
  start: NavItem;
  days: { day: 1 | 2; label: string; date: string; items: NavItem[] }[];
  end: NavItem;
};

/** The menu for one invitation: the full one lists every event, the Varmala one just that. */
export function buildNav(t: Dict, variant: Variant): Nav {
  // the Varmala-only invitation carries its one event on the invitation itself
  const shown = variant === "varmala" ? [] : events;
  const days = ([1, 2] as const)
    .map((day) => ({
      day,
      label: t.day(day),
      date: day === 1 ? t.dates.day1 : t.dates.day2,
      items: shown.filter((e) => e.day === day).map((e) => ({ id: e.id, label: t.events[e.id].menu, time: t.events[e.id].time })),
    }))
    .filter((d) => d.items.length > 0);
  return { start: { id: "invitation", label: t.chrome.invitation }, days, end: { id: "venue", label: t.chrome.venue } };
}

export function useNav(): Nav {
  return buildNav(useT(), useVariant());
}

/** Every section in page order. */
export const navOrder = (nav: Nav): NavItem[] => [nav.start, ...nav.days.flatMap((d) => d.items), nav.end];
