/**
 * Every fact on the invitation lives here (events live in lib/events.ts).
 * Change a value here and it changes everywhere.
 */

export const COUPLE = {
  bride: { first: "Vedika", full: "Vedika Khade", initial: "V" },
  groom: { first: "Sahil", full: "Sahil Kothari", initial: "S" },
  /** groom first, everywhere (the couple's choice) */
  displayNames: "Sahil & Vedika",
} as const;

/** The two partners in display order (groom first): names, card and monogram follow this. */
export const PARTNERS = [COUPLE.groom, COUPLE.bride] as const;

/**
 * TODO: the year has not been confirmed. Leave null until it is.
 * When set (e.g. 2027) the year is appended to visible dates.
 */
export const WEDDING_YEAR: number | null = null;

export const DATES = {
  day1: "26 January",
  day2: "27 January",
  /** short form used on the card and footer */
  range: "26 & 27 January",
} as const;

/** Appends the year only when WEDDING_YEAR is set. */
export function withYear(date: string): string {
  return WEDDING_YEAR ? `${date} ${WEDDING_YEAR}` : date;
}

export const VENUE = {
  name: "Osara Agri Tourism",
  place: "Narayangaon, Pune",
  full: "Osara Agri Tourism, Narayangaon, Pune",
  /**
   * TODO: full street address and pincode have not been provided.
   * Set to the real address; while null the Venue page shows a labelled placeholder.
   */
  address: null as string | null,
  mapsUrl: "https://maps.app.goo.gl/YCY1fxpmfKGJkP3N7?g_st=iw",
  /**
   * Keyless Google Maps embed, by text search.
   * TODO: verify the pin lands on Osara Agri Tourism before going live.
   * Set to null to hide the map and keep only the buttons.
   */
  embedQuery: "Osara Agri Tourism Narayangaon" as string | null,
} as const;

export const SITE = {
  /**
   * TODO: the live address once deployed (e.g. "https://vedika-sahil.example").
   * Link previews need it to find the share image. On Vercel the project's
   * production URL is used automatically while this is null.
   */
  url: null as string | null,
  title: "Sahil & Vedika: Wedding Invitation",
  description:
    "You are warmly invited to the wedding celebrations of Sahil & Vedika on 26 & 27 January at Osara Agri Tourism, Narayangaon, Pune.",
  themeColor: "#F3E7D2",
} as const;

/**
 * TODO: add an audio file at this path (e.g. a soft shehnai or instrumental, mp3).
 * The site works without it; the music toggle hides itself if the file can't load.
 */
export const MUSIC_SRC = "/audio/theme.mp3";
