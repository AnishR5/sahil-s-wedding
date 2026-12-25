import type { EventId } from "./events";

/**
 * Every word a guest reads, in English and Hindi. Pages pick the language and
 * the invitation variant by route:
 *
 *   /            English, full invitation       /hi            Hindi, full invitation
 *   /varmala     English, Varmala only (scroll) /hi/varmala    Hindi, Varmala only
 *
 * Facts that are not words (times of day as numbers, the maps link) stay in
 * lib/config.ts and lib/events.ts.
 */

export type Lang = "en" | "hi";
export type Variant = "full" | "varmala";

type EventWords = { title: string; menu: string; time: string; timeLabel?: string };

export type Dict = {
  couple: { bride: string; groom: string; amp: string; names: string };
  dates: { day1: string; day2: string; range: string };
  venue: { name: string; place: string };
  day: (n: 1 | 2) => string;
  events: Record<EventId, EventWords>;
  landing: { invited: string; celebrate: string; celebrateVarmala: string; open: string; tapEnvelope: string; tapScroll: string; tapGarlands: string };
  card: { families: string; request: string; requestVarmala: string; scroll: string };
  location: { kicker: string; heading: string; addressPending: string; openMaps: string; directions: string; mapTitle: string };
  closing: { line: string };
  chrome: { openMenu: string; closeMenu: string; sections: string; timeline: string; invitation: string; venue: string; play: string; pause: string };
};

const en: Dict = {
  couple: { bride: "Vedika", groom: "Sahil", amp: "&", names: "Vedika & Sahil" },
  dates: { day1: "26 January", day2: "27 January", range: "26 & 27 January" },
  venue: { name: "The Silk Routee Resort and Spa", place: "Manchar, Pune" },
  day: (n) => `Day ${n}`,
  events: {
    engagement: { title: "Engagement Ceremony", menu: "Engagement", time: "11:00 AM" },
    haldi: { title: "Dior Haldi", menu: "Dior Haldi", time: "4:00 PM" },
    sangeet: { title: "Glitz & Glam", menu: "Glitz & Glam", time: "8:00 PM" },
    varmala: { title: "Shubh Arambh", menu: "Shubh Arambh", time: "12:38 PM", timeLabel: "Muhurat" },
    mayra: { title: "Mayra", menu: "Mayra", time: "3:00 PM" },
    phere: { title: "Twirls of Togetherness", menu: "Twirls of Togetherness", time: "6:00 PM" },
  },
  landing: {
    invited: "You are invited",
    celebrate: "to celebrate Vedika & Sahil",
    celebrateVarmala: "to the Shubh Arambh of Vedika & Sahil",
    open: "Open invitation",
    tapEnvelope: "or tap the envelope",
    tapScroll: "or tap the scroll",
    tapGarlands: "or tap the garlands",
  },
  card: {
    families: "Together with their families",
    request: "request the pleasure of your company at the celebrations of their wedding",
    requestVarmala: "request the pleasure of your company at their Shubh Arambh",
    scroll: "Scroll",
  },
  location: {
    kicker: "Where to find us",
    heading: "Venue",
    addressPending: "Full address to be added",
    openMaps: "Open in Google Maps",
    directions: "Get Directions",
    mapTitle: "Map showing the venue",
  },
  closing: { line: "We look forward to celebrating with you." },
  chrome: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sections: "Sections",
    timeline: "Timeline",
    invitation: "Invitation",
    venue: "Venue",
    play: "Play music",
    pause: "Pause music",
  },
};

const hi: Dict = {
  couple: { bride: "वेदिका", groom: "साहिल", amp: "संग", names: "वेदिका संग साहिल" },
  dates: { day1: "26 जनवरी", day2: "27 जनवरी", range: "26 एवं 27 जनवरी" },
  // the resort's name stays as written, so it matches the map and the signboard
  venue: { name: "The Silk Routee Resort and Spa", place: "मंचर, पुणे" },
  day: (n) => (n === 1 ? "प्रथम दिवस" : "द्वितीय दिवस"),
  events: {
    engagement: { title: "सगाई समारोह", menu: "सगाई", time: "सुबह 11:00 बजे" },
    haldi: { title: "डियोर हल्दी", menu: "डियोर हल्दी", time: "शाम 4:00 बजे" },
    sangeet: { title: "ग्लिट्ज़ एंड ग्लैम", menu: "ग्लिट्ज़ एंड ग्लैम", time: "रात 8:00 बजे" },
    varmala: { title: "शुभ आरंभ", menu: "शुभ आरंभ", time: "दोपहर 12:38 बजे", timeLabel: "शुभ मुहूर्त" },
    mayra: { title: "मायरा", menu: "मायरा", time: "दोपहर 3:00 बजे" },
    phere: { title: "ट्वर्ल्स ऑफ़ टुगेदरनेस", menu: "ट्वर्ल्स ऑफ़ टुगेदरनेस", time: "शाम 6:00 बजे" },
  },
  landing: {
    invited: "सादर आमंत्रण",
    celebrate: "वेदिका संग साहिल के शुभ विवाह में",
    celebrateVarmala: "वेदिका संग साहिल के शुभ आरंभ में",
    open: "निमंत्रण खोलें",
    tapEnvelope: "या लिफ़ाफ़े पर टैप करें",
    tapScroll: "या पत्र पर टैप करें",
    tapGarlands: "या मालाओं पर टैप करें",
  },
  card: {
    families: "परिवारजनों सहित",
    request: "अपने शुभ विवाह के मंगल उत्सवों में आपकी गरिमामयी उपस्थिति के अभिलाषी हैं",
    requestVarmala: "अपने शुभ आरंभ के मंगल अवसर पर आपकी गरिमामयी उपस्थिति के अभिलाषी हैं",
    scroll: "आगे देखें",
  },
  location: {
    kicker: "कैसे पहुँचें",
    heading: "विवाह स्थल",
    addressPending: "पूरा पता शीघ्र ही",
    openMaps: "Google Maps में खोलें",
    directions: "रास्ता देखें",
    mapTitle: "विवाह स्थल का नक्शा",
  },
  closing: { line: "आपके आगमन की प्रतीक्षा रहेगी।" },
  chrome: {
    openMenu: "मेनू खोलें",
    closeMenu: "मेनू बंद करें",
    sections: "अनुभाग",
    timeline: "समय-सारणी",
    invitation: "निमंत्रण",
    venue: "स्थल",
    play: "संगीत चलाएँ",
    pause: "संगीत रोकें",
  },
};

export const STRINGS: Record<Lang, Dict> = { en, hi };

