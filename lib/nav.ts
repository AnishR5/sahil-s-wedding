import { DATES, withYear } from "./config";
import { events, type EventId } from "./events";

/** One entry in the menu and the timeline rail. `id` is the section's element id. */
export type NavItem = { id: string; label: string; time?: string };

/** Short names for the menu; the pages themselves keep the full titles. */
const MENU_LABEL: Record<EventId, string> = {
  engagement: "Engagement",
  haldi: "Haldi",
  sangeet: "Sangeet",
  varmala: "Varmala",
  mayra: "Mayra",
  phere: "Phere",
};

const item = (day: 1 | 2): NavItem[] =>
  events.filter((e) => e.day === day).map((e) => ({ id: e.id, label: MENU_LABEL[e.id], time: e.time }));

export const NAV = {
  start: { id: "invitation", label: "Invitation" } as NavItem,
  days: [
    { day: 1, date: withYear(DATES.day1), items: item(1) },
    { day: 2, date: withYear(DATES.day2), items: item(2) },
  ],
  end: { id: "venue", label: "Venue" } as NavItem,
};

/** Every section in page order. */
export const NAV_ORDER: NavItem[] = [NAV.start, ...NAV.days.flatMap((d) => d.items), NAV.end];
