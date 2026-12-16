import { ImageResponse } from "next/og";

// Default social preview for every page that doesn't set its own image.
export const alt = "Rohan Khullar: Product Manager, AI & Growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0f172a",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 30, color: "#2dd4bf", letterSpacing: 4, textTransform: "uppercase" }}>
          Product with Rohan
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>Rohan Khullar</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#cbd5e1" }}>
          Product Manager · Growth, Platform & AI Automation
        </div>
        <div style={{ fontSize: 28, marginTop: 48, color: "#94a3b8" }}>productwithrohan.online</div>
      </div>
    ),
    size,
  );
}
