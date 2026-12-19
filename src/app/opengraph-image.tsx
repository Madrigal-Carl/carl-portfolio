import { ImageResponse } from "next/og";
import { profile } from "@/lib/site";

export const alt = `${profile.name} — Full-Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default font: next/og can't read the site's woff2 fonts.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: 80,
          background: "#121212",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "#c9c9c9", letterSpacing: 2 }}>{profile.role.toUpperCase()}</div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#c9c9c9", maxWidth: 1000 }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}
