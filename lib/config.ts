/**
 * Every fact on the invitation lives here (events live in lib/events.ts).
 * Change a value here and it changes everywhere.
 */

export const COUPLE = {
  bride: { first: "Vedika", full: "Vedika Khade", initial: "V" },
  groom: { first: "Sahil", full: "Sahil Kothari", initial: "S" },
  /** bride first, everywhere (the couple's choice) */
  displayNames: "Vedika & Sahil",
} as const;

/** The two partners in display order (bride first): names, card and monogram follow this. */
export const PARTNERS = [COUPLE.bride, COUPLE.groom] as const;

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
  name: "The Silk Routee Resort and Spa",
  place: "Manchar, Pune",
  full: "The Silk Routee Resort and Spa, Manchar, Pune",
  /**
   * TODO: full street address and pincode have not been provided.
   * Set to the real address; while null the Venue page shows a labelled placeholder.
   */
  address: null as string | null,
  mapsUrl: "https://maps.app.goo.gl/wNd7C2zUBPwXtBjQ8",
  /**
   * Keyless Google Maps embed. Uses the resort's coordinates from the client's maps link,
   * so the pin lands exactly on it. Set to null to hide the map and keep only the buttons.
   */
  embedQuery: "19.0291444,73.951019" as string | null,
} as const;

export const SITE = {
  /** the live address; link previews use it to find the share image */
  url: "https://sahil-vedika-invitation.vercel.app" as string | null,
  title: "Vedika & Sahil: Wedding Invitation",
  description:
    "You are warmly invited to the wedding celebrations of Vedika & Sahil on 26 & 27 January at The Silk Routee Resort and Spa, Manchar, Pune.",
  themeColor: "#4A0F1C",
} as const;

/**
 * Background music for the full invitations (/ and /hi): the client's chosen song,
 * "Mangal Rang", from 0:48 of the original, with a short fade in and out, 128 kbps.
 * It starts (fading in) when the guest taps Open invitation, loops, and the music
 * button pauses it. Not used on the Varmala-only
 * invitation. The site works without the file: the button hides itself.
 */
export const MUSIC_SRC = "/audio/theme.mp3";
