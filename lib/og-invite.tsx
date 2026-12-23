import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { withYear } from "./config";
import { loadGoogleFont, loadSealDataUrl, nonNull } from "./og";
import { STRINGS, type Lang, type Variant } from "./strings";

/**
 * The link preview (WhatsApp, iMessage, social) for each invitation: seal on the
 * left; who is invited to what, names, date and venue on the right, on oxblood
 * maroon and gold. Generated once at build per route.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const GOLD = "#D9B46A";
const CHAMPAGNE = "#F3DFAE";
const MOON = "#E8DCC4";

function words(lang: Lang, variant: Variant) {
  const t = STRINGS[lang];
  const varmala = variant === "varmala";
  return {
    label: lang === "en" ? t.landing.invited.toUpperCase() : t.landing.invited,
    // the line above the names (the Hindi previews are drawn from scripts/og-hindi.py)
    script: varmala ? "to the Shubh Arambh of" : "to celebrate",
    names: t.couple.names,
    date: varmala ? `${withYear(t.dates.day2)} · ${t.events.varmala.time}` : withYear(t.dates.range),
    venue: `${t.venue.name} · ${t.venue.place}`,
  };
}

export function inviteAlt(lang: Lang, variant: Variant) {
  const w = words(lang, variant);
  return `${w.names}: ${variant === "varmala" ? STRINGS[lang].events.varmala.title : "wedding invitation"}, ${w.date}, ${w.venue}`;
}

/**
 * One Hindi line, pre-rendered by scripts/og-hindi.py (the renderer here can't
 * shape Devanagari), as an img at its natural size (the PNGs are drawn at 2x).
 */
async function hindiLine(key: string) {
  const png = await readFile(join(process.cwd(), "art-src/og-hi", `${key}.png`));
  const w = png.readUInt32BE(16) / 2;
  const h = png.readUInt32BE(20) / 2;
  // eslint-disable-next-line @next/next/no-img-element -- the image renderer takes plain img
  return <img src={`data:image/png;base64,${png.toString("base64")}`} width={w} height={h} alt="" />;
}

async function hindiImage(variant: Variant) {
  const [seal, label, names, after, date, venue] = await Promise.all([
    loadSealDataUrl(),
    hindiLine("label"),
    hindiLine("names"),
    hindiLine(`after-${variant}`),
    hindiLine(`date-${variant}`),
    hindiLine("venue"),
  ]);
  return frame(
    seal,
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {label}
      <div style={{ display: "flex", marginTop: 4 }}>{names}</div>
      {after}
      <Rule />
      <div style={{ display: "flex", marginTop: 14 }}>{date}</div>
      <div style={{ display: "flex", marginTop: 4 }}>{venue}</div>
    </div>
  );
}

function Rule() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22 }}>
      <div style={{ width: 90, height: 1.5, background: GOLD }} />
      <div style={{ width: 9, height: 9, background: GOLD, transform: "rotate(45deg)" }} />
      <div style={{ width: 90, height: 1.5, background: GOLD }} />
    </div>
  );
}

/** the maroon ground, gold double frame and seal, with `words` on the right */
function frame(seal: string, words: React.ReactNode, fonts: NonNullable<Awaited<ReturnType<typeof loadGoogleFont>>>[] = []) {
  const sealW = 320;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "radial-gradient(ellipse 75% 85% at 50% 48%, #7A1E30 0%, #4A0F1C 72%)",
          padding: 28,
        }}
      >
        <div style={{ flex: 1, height: "100%", display: "flex", border: `1.5px solid ${GOLD}`, borderRadius: 6, padding: 6 }}>
          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              border: `1px solid ${GOLD}`,
              borderRadius: 3,
              padding: "0 60px 0 80px",
              gap: 64,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- the image renderer takes plain img */}
            <img src={seal} width={sealW} height={sealW} alt="" style={{ borderRadius: sealW / 2, boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", color: MOON }}>{words}</div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}

export async function inviteImage(lang: Lang, variant: Variant) {
  if (lang === "hi") return hindiImage(variant);
  const w = words(lang, variant);
  const seal = await loadSealDataUrl();
  const fonts = nonNull(
    await Promise.all([
      loadGoogleFont({ family: "Cormorant Garamond", weight: 600, name: "Display" }, `${w.names}${w.date}`),
      loadGoogleFont({ family: "Pinyon Script", name: "Script" }, `${w.script}`),
      loadGoogleFont({ family: "Jost", weight: 500, name: "Sans" }, `${w.label}${w.venue}`),
    ])
  );
  return frame(
    seal,
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontFamily: "Sans", fontSize: 24, letterSpacing: 6, color: GOLD }}>{w.label}</div>
      <div style={{ fontFamily: "Script", fontSize: 48, color: GOLD, marginTop: 6 }}>{w.script}</div>
      <div style={{ fontFamily: "Display", fontSize: 100, lineHeight: 1, color: CHAMPAGNE, marginTop: 4 }}>{w.names}</div>
      <Rule />
      <div style={{ fontFamily: "Display", fontSize: 50, marginTop: 22 }}>{w.date}</div>
      <div style={{ fontFamily: "Sans", fontSize: 26, marginTop: 10, color: MOON }}>{w.venue}</div>
    </div>,
    fonts
  );
}
