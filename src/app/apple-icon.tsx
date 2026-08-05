import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Generated at build time — keeps a single source of truth for the mark. */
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
          background: "#f4b41a",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32" fill="none">
          <path d="M4 28V8L16 4l12 4v20" stroke="#203033" strokeWidth="2.4" />
          <path d="M4 18h24" stroke="#b64028" strokeWidth="2.4" />
          <path d="M4 28 16 18l12 10M16 4v14" stroke="#203033" strokeWidth="1.6" strokeOpacity="0.45" />
        </svg>
      </div>
    ),
    size,
  );
}
