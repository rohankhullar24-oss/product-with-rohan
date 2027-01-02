import { ImageResponse } from "next/og";
import { TOPICS, parseShareCode } from "@/lib/ai-pm-test";

export const dynamic = "force-static";
export const dynamicParams = false;

// Every possible result is drawn at build time: 243 scores by topic, each in
// two shapes. "22102" is wide for link previews, "22102-tall" is to post.
export function generateStaticParams() {
  return Array.from({ length: 3 ** 5 }, (_, n) => n.toString(3).padStart(5, "0")).flatMap((code) => [
    { code },
    { code: `${code}-tall` },
  ]);
}

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const tall = code.endsWith("-tall");
  const score = parseShareCode(tall ? code.slice(0, -5) : code);
  if (!score) return new Response("Not found", { status: 404 });
  const size = tall ? { width: 1080, height: 1350 } : { width: 1200, height: 630 };
  const k = tall ? 1 : 0.62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: tall ? "column" : "row",
          justifyContent: "space-between",
          padding: tall ? "88px 84px" : "64px 72px",
          background: "#0B1F3A",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: tall ? "100%" : 470 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: tall ? 38 : 28, color: "#2dd4bf" }}>AI product manager test</div>
            <div style={{ display: "flex", alignItems: "baseline", marginTop: tall ? 20 : 12 }}>
              <div style={{ fontSize: 260 * k, fontWeight: 700, lineHeight: 1 }}>{score.total}</div>
              <div style={{ fontSize: 84 * k, color: "#94a3b8", marginLeft: 18 }}>/ 10</div>
            </div>
          </div>
          {!tall && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 700 }}>What would you get?</div>
              <div style={{ fontSize: 24, color: "#94a3b8", marginTop: 8 }}>productwithrohan.online/ai-pm-test</div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: tall ? "100%" : 530 }}>
          {TOPICS.map((t, i) => (
            <div key={t.key} style={{ display: "flex", flexDirection: "column", marginTop: i ? (tall ? 34 : 20) : 0 }}>
              <div style={{ fontSize: tall ? 40 : 27 }}>{t.name}</div>
              <div style={{ display: "flex", marginTop: tall ? 14 : 8 }}>
                {[0, 1].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: tall ? 449 : 258,
                      height: tall ? 24 : 16,
                      marginRight: n ? 0 : 14,
                      borderRadius: 12,
                      background: n < score.points[i] ? "#2dd4bf" : "#24405F",
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        {tall && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 50, fontWeight: 700 }}>What would you get?</div>
            <div style={{ fontSize: 34, color: "#94a3b8", marginTop: 12 }}>productwithrohan.online/ai-pm-test</div>
          </div>
        )}
      </div>
    ),
    size,
  );
}
