import { ImageResponse } from "next/og";
import { COUPLE, DATES, PARTNERS, VENUE, withYear } from "@/lib/config";
import { OgSeal, SEAL_LETTERS, loadGoogleFont, nonNull } from "@/lib/og";

/**
 * The link preview (WhatsApp, iMessage, social): seal on the left, names, dates and
 * venue on the right, on the site's paper and gold. Generated once at build.
 */

export const alt = `${COUPLE.displayNames}: wedding invitation, ${DATES.range}, ${VENUE.full}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "#B8893B";
const MAROON = "#7A2E3A";
const INK = "#4A2E2A";

const dates = withYear(DATES.range);
const LABEL = "You are invited";
const SCRIPT = "to celebrate";

export default async function Image() {
  const display = `${PARTNERS[0].initial}${PARTNERS[1].initial}${COUPLE.displayNames}${dates}`;
  const fonts = nonNull(
    await Promise.all([
      loadGoogleFont({ family: "Cormorant Garamond", weight: 600, name: "Cormorant" }, display),
      loadGoogleFont({ family: "Pinyon Script", name: "Pinyon" }, SCRIPT),
      loadGoogleFont({ family: "Jost", weight: 500, name: "Jost" }, `${LABEL.toUpperCase()}${VENUE.name}${VENUE.place}·`),
    ])
  );

  const sealW = 300;
  const k = sealW / SEAL_LETTERS.viewW;
  const sealH = SEAL_LETTERS.viewH * k;
  const letter = SEAL_LETTERS.size * k;
  const letterBox = (cx: number) => ({
    position: "absolute" as const,
    left: cx * k - letter / 2,
    width: letter,
    top: SEAL_LETTERS.baseline * k - letter * 0.86,
    height: letter,
    display: "flex",
    justifyContent: "center",
    fontFamily: "Cormorant",
    fontSize: letter,
    lineHeight: 1,
    color: GOLD,
    backgroundImage: "linear-gradient(180deg, #E9C878 0%, #C2953F 45%, #8C6424 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "radial-gradient(ellipse 70% 80% at 62% 50%, #FFF9EE 0%, #F7ECD8 60%, #EFDFC3 100%)",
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
          <div style={{ position: "relative", width: sealW, height: sealH, display: "flex" }}>
            <OgSeal width={sealW} height={sealH} />
            <div style={letterBox(SEAL_LETTERS.xV)}>{PARTNERS[0].initial}</div>
            <div style={letterBox(SEAL_LETTERS.xS)}>{PARTNERS[1].initial}</div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", color: INK }}>
            <div style={{ fontFamily: "Jost", fontSize: 24, letterSpacing: 6, color: MAROON }}>{LABEL.toUpperCase()}</div>
            <div style={{ fontFamily: "Pinyon", fontSize: 48, color: GOLD, marginTop: 6 }}>{SCRIPT}</div>
            <div style={{ fontFamily: "Cormorant", fontSize: 100, lineHeight: 1, color: MAROON, marginTop: 4 }}>
              {COUPLE.displayNames}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28 }}>
              <div style={{ width: 90, height: 1.5, background: GOLD }} />
              <div style={{ width: 9, height: 9, background: GOLD, transform: "rotate(45deg)" }} />
              <div style={{ width: 90, height: 1.5, background: GOLD }} />
            </div>
            <div style={{ fontFamily: "Cormorant", fontSize: 50, marginTop: 22 }}>{dates}</div>
            <div style={{ fontFamily: "Jost", fontSize: 26, marginTop: 10, color: "#6B4A42" }}>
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
