import { ImageResponse } from "next/og";
import { starPoints } from "@/lib/star";

/** Home-screen icon for iPhones and iPads (180×180 PNG, generated at build). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161815",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 24 24">
          <polygon points={starPoints(12, 12.9, 9)} fill="#38D6F5" />
        </svg>
      </div>
    ),
    size,
  );
}
