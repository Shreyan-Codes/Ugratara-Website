import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Ugratara Infrastructure — Engineering Progress. Building the Future.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social preview card. Generated at build time so every share surface gets a
 * consistent, branded image without a design hand-off per page.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fff9ed",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Structural rule */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="46" height="46" viewBox="0 0 32 32" fill="none">
            <path d="M4 28V8L16 4l12 4v20" stroke="#203033" strokeWidth="2.2" />
            <path d="M4 18h24" stroke="#b64028" strokeWidth="2.2" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#203033",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              UGRATARA
            </span>
            <span style={{ color: "#68706a", fontSize: 12, letterSpacing: 6, marginTop: 4 }}>
              INFRASTRUCTURE
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ color: "#b64028", fontSize: 18, letterSpacing: 5, marginBottom: 22 }}>
            INTEGRATED CONSTRUCTION &amp; INFRASTRUCTURE
          </span>
          <span
            style={{
              color: "#203033",
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            Engineering Progress. Building the Future.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #d8c5a5",
            paddingTop: 26,
            color: "#68706a",
            fontSize: 20,
          }}
        >
          <span>Buildings · Roads · Bridges · Energy · Industrial · Water</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
