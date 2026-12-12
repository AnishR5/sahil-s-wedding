import { ImageResponse } from "next/og";
import { PARTNERS } from "@/lib/config";
import { loadGoogleFont, nonNull } from "@/lib/og";

/** The S V monogram (groom first) on maroon with a gold ring: favicon and home-screen icon. */
export async function monogramIcon(px: number, rounded: boolean) {
  const text = `${PARTNERS[0].initial}${PARTNERS[1].initial}`;
  const fonts = nonNull([await loadGoogleFont({ family: "Cormorant Garamond", weight: 600, name: "Cormorant" }, text)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#7A2E3A",
          borderRadius: rounded ? "50%" : 0,
        }}
      >
        <div
          style={{
            width: "88%",
            height: "88%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: rounded ? "50%" : px * 0.12,
            border: `${Math.max(1, px * 0.03)}px solid #D9B46A`,
            fontFamily: "Cormorant",
            fontSize: px * 0.5,
            letterSpacing: -px * 0.02,
            color: "#F3D79A",
            paddingBottom: px * 0.06,
          }}
        >
          {text}
        </div>
      </div>
    ),
    { width: px, height: px, fonts }
  );
}
