import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { starPoints } from "@/lib/star";

/**
 * The share picture used by Facebook, WhatsApp, LinkedIn, X and others
 * (1200×630). Generated once at build time. The headline font is a local
 * copy of Space Grotesk Bold (src/assets/fonts, SIL Open Font License), so
 * building needs no network access.
 */
export const alt =
  "Grain Coast Labs: Engineering Intelligence. Building Solutions. Transforming Liberia.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const spaceGroteskBold = await readFile(
  join(process.cwd(), "src/assets/fonts/SpaceGrotesk-Bold.ttf"),
);

// Design-system colours (src/app/globals.css); CSS variables don't exist here.
const PAPER = "#E7E7DB";
const INK = "#161815";
const LINE = "#C8C7B6";
const LEAD = "#4A4C45";
const ACCENT = "#0B6576"; // deep signal teal (on paper)
const SIGNAL_CYAN = "#38D6F5"; // the star, on its ink tile

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: PAPER,
          color: INK,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 80,
              height: 80,
              borderRadius: 3,
              background: INK,
            }}
          >
            <svg width="52" height="52" viewBox="0 0 24 24">
              <polygon points={starPoints(12, 12.9, 9)} fill={SIGNAL_CYAN} />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            GRAIN COAST LABS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            Engineering Intelligence.
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            Building Solutions.
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1,
              color: ACCENT,
            }}
          >
            Transforming Liberia.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: `2px solid ${LINE}`,
            paddingTop: 22,
            fontSize: 24,
            letterSpacing: 2,
            color: LEAD,
          }}
        >
          LIBERIAN-BORN · BUILDING FOR AFRICA AND THE WORLD
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Space Grotesk", data: spaceGroteskBold, weight: 700, style: "normal" }],
    },
  );
}
