import { DATES, VENUE } from "./config";
import type { ArtKey } from "./assets";

export type EventId = "engagement" | "haldi" | "sangeet" | "varmala" | "mayra" | "phere";

export type WeddingEvent = {
  id: EventId;
  title: string;
  day: 1 | 2;
  date: string;
  time: string;
  venue: string;
  art: ArtKey | null;
  /**
   * Optional fields: not provided by the family, so they are empty and render
   * nothing. Fill one in and it appears on that event's page.
   */
  subVenue?: string;
  dressCode?: string;
  note?: string;
  /** small caption above the time, e.g. for an auspicious muhurat */
  timeLabel?: string;
  /** where the text block sits, in % of the art box (top/left/width/height) */
  textBox: { top: number; left: number; width: number; height: number };
  /** light text for dark art */
  tone: "ink" | "ivory";
  palette: {
    /** colour of the desktop side extension and section background */
    wash: string;
    /** day label, small details */
    accent: string;
  };
};

export const events: WeddingEvent[] = [
  {
    id: "engagement",
    title: "Engagement Ceremony",
    day: 1,
    date: DATES.day1,
    time: "11:00 AM",
    venue: VENUE.full,
    art: "03-engagement",
    // inside the painted arch, below the hanging ornament, above the clouds
    textBox: { top: 15.5, left: 17, width: 66, height: 40 },
    tone: "ink",
    palette: { wash: "#F1DCC2", accent: "#9B4A49" },
  },
  {
    id: "haldi",
    title: "Dior Haldi",
    day: 1,
    date: DATES.day1,
    time: "4:00 PM",
    venue: VENUE.full,
    art: "04-haldi",
    // in the open cream under the faint scalloped arch; clear of the right-edge bleed
    textBox: { top: 24, left: 23, width: 61, height: 40 },
    tone: "ink",
    palette: { wash: "#F7EBCB", accent: "#B7862A" },
  },
  {
    id: "sangeet",
    title: "Glitz & Glam",
    day: 1,
    date: DATES.day1,
    time: "8:00 PM",
    venue: VENUE.full,
    art: "05-sangeet",
    // open sky between the hanging lanterns and the pergola
    textBox: { top: 23, left: 12, width: 76, height: 32 },
    tone: "ivory",
    palette: { wash: "#4E3A6E", accent: "#F2C46D" },
  },
  {
    id: "varmala",
    title: "Shubh Arambh",
    day: 2,
    date: DATES.day2,
    time: "12:38 PM",
    timeLabel: "Muhurat",
    venue: VENUE.full,
    art: "08-varmala",
    // the open pastel sky between the jasmine strings, above the mandap
    textBox: { top: 17, left: 19, width: 62, height: 35 },
    tone: "ink",
    palette: { wash: "#EDE7E6", accent: "#B0506E" },
  },
  {
    id: "mayra",
    title: "Mayra",
    day: 2,
    date: DATES.day2,
    time: "3:00 PM",
    venue: VENUE.full,
    art: "07-mayra",
    // sage wall inside the arch, between the hanging lotuses and the foliage
    textBox: { top: 37, left: 17, width: 66, height: 31 },
    tone: "ink",
    palette: { wash: "#E9D9C9", accent: "#B4583F" },
  },
  {
    id: "phere",
    title: "Twirls of Togetherness",
    day: 2,
    date: DATES.day2,
    time: "6:00 PM",
    venue: VENUE.full,
    art: "10-phere",
    // open sunset sky between the garlands and the mandap's dome
    textBox: { top: 21, left: 15, width: 70, height: 29 },
    tone: "ivory",
    palette: { wash: "#5A1E36", accent: "#F4C97A" },
  },
];

export function getEvent(id: EventId): WeddingEvent {
  const e = events.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown event ${id}`);
  return e;
}
