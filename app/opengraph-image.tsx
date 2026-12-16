import { ImageResponse } from "next/og";
import { COUPLE, DATES, VENUE, withYear } from "@/lib/config";
import { loadGoogleFont, loadSealDataUrl, nonNull } from "@/lib/og";

/**
 * The link preview (WhatsApp, iMessage, social): seal on the left, names, dates and
 * venue on the right, on the site's paper and gold. Generated once at build.
 */

export const alt = `${COUPLE.displayNames}: wedding invitation, ${DATES.range}, ${VENUE.full}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "#D9B46A";
const CHAMPAGNE = "#F3DFAE";
const MOON = "#E8DCC4";

const dates = withYear(DATES.range);
const LABEL = "You are invited";
const SCRIPT = "to celebrate";

export default async function Image() {
  const display = `${COUPLE.displayNames}${dates}`;
  const seal = await loadSealDataUrl();
  const fonts = nonNull(
    await Promise.all([
      loadGoogleFont({ family: "Cormorant Garamond", weight: 600, name: "Cormorant" }, display),
      loadGoogleFont({ family: "Pinyon Script", name: "Pinyon" }, SCRIPT),
      loadGoogleFont({ family: "Jost", weight: 500, name: "Jost" }, `${LABEL.toUpperCase()}${VENUE.name}${VENUE.place}·`),
    ])
  );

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
        {/* gold double hairline frame */}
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

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", color: MOON }}>
            <div style={{ fontFamily: "Jost", fontSize: 24, letterSpacing: 6, color: GOLD }}>{LABEL.toUpperCase()}</div>
            <div style={{ fontFamily: "Pinyon", fontSize: 48, color: GOLD, marginTop: 6 }}>{SCRIPT}</div>
            <div style={{ fontFamily: "Cormorant", fontSize: 100, lineHeight: 1, color: CHAMPAGNE, marginTop: 4 }}>
              {COUPLE.displayNames}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28 }}>
              <div style={{ width: 90, height: 1.5, background: GOLD }} />
              <div style={{ width: 9, height: 9, background: GOLD, transform: "rotate(45deg)" }} />
              <div style={{ width: 90, height: 1.5, background: GOLD }} />
            </div>
            <div style={{ fontFamily: "Cormorant", fontSize: 50, marginTop: 22 }}>{dates}</div>
            <div style={{ fontFamily: "Jost", fontSize: 26, marginTop: 10, color: MOON }}>
              {`${VENUE.name} · ${VENUE.place}`}
            </div>
          </div>
        </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
