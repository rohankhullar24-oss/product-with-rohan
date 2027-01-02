import { ImageResponse } from "next/og";
import { GOAL_INR, daysLeft, getCount } from "@/lib/earn-it";

export const dynamic = "force-dynamic";

// The link preview. The font has no rupee sign, so amounts say "Rs".
export async function GET() {
  const count = await getCount();
  const left = daysLeft();
  const rs = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
  const share = count ? Math.min(100, Math.max(1, (count.netInr / GOAL_INR) * 100)) : 0;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0B1F3A",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#2dd4bf" }}>An AI has to earn back what it cost</div>
          <div style={{ fontSize: 62, fontWeight: 700, marginTop: 14 }}>
            {left ? `${left} ${left === 1 ? "day" : "days"} left` : "Time's up"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ fontSize: 150, fontWeight: 700, lineHeight: 1 }}>{count ? rs(count.netInr) : "Live count"}</div>
            <div style={{ fontSize: 44, color: "#94a3b8", marginLeft: 24 }}>{`of ${rs(GOAL_INR)}`}</div>
          </div>
          <div style={{ display: "flex", width: 1056, height: 26, borderRadius: 13, background: "#24405F", marginTop: 34 }}>
            <div style={{ width: `${share}%`, height: 26, borderRadius: 13, background: "#2dd4bf" }} />
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#94a3b8" }}>productwithrohan.online/earn-it</div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=600, s-maxage=600" } },
  );
}
