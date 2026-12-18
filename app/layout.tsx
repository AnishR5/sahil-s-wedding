import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Jost, Mukta, Noto_Serif_Devanagari, Pinyon_Script, Tiro_Devanagari_Hindi } from "next/font/google";
import { SITE } from "@/lib/config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
/** Phere page headings (after the inspiration site's Phere design) */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cinzel",
  display: "swap",
});
const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

/*
 * Hindi pages (/hi, /hi/varmala). Devanagari glyphs only, and not preloaded, so the
 * English pages never download them; Latin text and digits fall back to the fonts above.
 */
const devaDisplay = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600"],
  variable: "--font-deva-display",
  display: "swap",
  preload: false,
});
const devaScript = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-deva-script",
  display: "swap",
  preload: false,
});
const devaSans = Mukta({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-deva-sans",
  display: "swap",
  preload: false,
});

const siteUrl =
  SITE.url ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.title,
  description: SITE.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SITE.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${pinyon.variable} ${jost.variable} ${cinzel.variable} ${devaDisplay.variable} ${devaScript.variable} ${devaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
