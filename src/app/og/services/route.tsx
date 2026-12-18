import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// 1200x630 link-preview card for /services, so a shared link to the services
// page shows what it offers instead of the site's general card.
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
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #134e4a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: "#5eead4" }}>
          productwithrohan.online/services
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            AI and WhatsApp automation for small businesses
          </div>
          <div style={{ fontSize: 36, marginTop: 24, color: "#cbd5e1" }}>
            Answer, follow up and book every enquiry, automatically
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#94a3b8" }}>
          Gurugram and Delhi NCR · Fixed prices from ₹14,999
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
