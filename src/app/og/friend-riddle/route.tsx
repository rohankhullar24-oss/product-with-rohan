import { ImageResponse } from "next/og";

// The link preview. It never shows a name.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 76px",
          background: "#FFF8EC",
          color: "#1F2340",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, color: "#C2410C" }}>Mind Fables</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Somebody hid a name</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>in this riddle.</div>
        </div>
        <div style={{ display: "flex" }}>
          {["?", "?", "?", "?", "?"].map((q, i) => (
            <div
              key={i}
              style={{
                width: 110,
                height: 130,
                marginRight: 20,
                borderRadius: 20,
                background: "#1F2340",
                color: "#FFD166",
                fontSize: 74,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {q}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } },
  );
}
