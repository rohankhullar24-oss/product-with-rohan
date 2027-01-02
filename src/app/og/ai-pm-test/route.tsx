import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Link-preview card for the free AI PM test.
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
          background: "#0B1F3A",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 32, color: "#2dd4bf" }}>Free test, about 3 minutes</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1 }}>Ten AI product decisions.</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.1, color: "#2dd4bf" }}>What would you do?</div>
        </div>
        <div style={{ fontSize: 30, color: "#94a3b8" }}>productwithrohan.online</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
