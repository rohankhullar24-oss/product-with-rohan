import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Default 1200x630 link-preview card, used wherever a page or post has no
// image of its own, so shared links show a large card instead of bare text.
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #312e81 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: "#a5b4fc" }}>
          productwithrohan.online
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Product with Rohan</div>
          <div style={{ fontSize: 38, marginTop: 24, color: "#cbd5e1" }}>
            Product management, AI, teardowns and free browser tools
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#94a3b8" }}>Rohan Khullar · Product Manager</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
