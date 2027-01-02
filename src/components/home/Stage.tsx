import type { View } from "./rails";

/** One wire run: the back wire, a canvas for the marbles, and the front wire over them. */
function Run({ v, size }: { v: View; size: "s" | "l" }) {
  const box = `0 0 ${v.w} ${v.h}`;
  const fixed = [v.rails.a, v.rails.b].filter(Boolean).join(" ");
  const drop = v.r * 0.34;
  return (
    <div className={`hp-run hp-run-${size}`} style={{ aspectRatio: `${v.w}/${v.h}` }} data-run={size} data-w={v.w} data-h={v.h} data-r={v.r} data-floor={v.floor}
      data-lanes={v.lanes ? v.lanes.x.join(",") : undefined} data-lane-top={v.lanes?.top}>
      <svg viewBox={box} aria-hidden="true" focusable="false">
        <g className="hp-cast">
          <path d={fixed} />
          {v.rails.ext && <path className="hp-ext" d={v.rails.ext} style={ext(v)} />}
          {v.rails.plain && <path d={v.rails.plain.join(" ")} />}
        </g>
        {v.pins.map(([x, y]) => (
          <g key={`${x}-${y}`} className="hp-pin">
            <circle cx={x} cy={y} r={v.r * 0.42} />
            <circle cx={x - 0.8} cy={y - 1} r={v.r * 0.26} />
          </g>
        ))}
        <g className="hp-wire hp-wire-back">
          <path d={fixed} />
          {v.rails.ext && <path className="hp-ext" d={v.rails.ext} style={ext(v)} />}
          {v.rails.plain && <path d={v.rails.plain.join(" ")} />}
        </g>
        {v.rails.a && <path data-rail="a" d={v.rails.a} fill="none" />}
        {v.rails.ext && <path data-rail="ext" className="hp-ext" d={v.rails.ext} style={ext(v)} fill="none" />}
        {v.rails.b && <path data-rail="b" d={v.rails.b} fill="none" />}
      </svg>
      <canvas aria-hidden="true" />
      <svg viewBox={box} aria-hidden="true" focusable="false">
        <g className="hp-wire hp-wire-front" transform={`translate(0 ${drop})`}>
          <path d={fixed} />
          {v.rails.ext && <path className="hp-ext" d={v.rails.ext} style={ext(v)} />}
          {v.rails.plain && <path d={v.rails.plain.join(" ")} />}
        </g>
      </svg>
    </div>
  );
}

const ext = (v: View) =>
  ({ "--bx": `${v.back?.[0] ?? 0}px`, "--by": `${v.back?.[1] ?? 0}px` }) as React.CSSProperties;

export default function Stage({
  mode,
  views,
  from,
  to,
  colours,
}: {
  mode: "jump" | "sort" | "queue" | "heap";
  views: { s: View; l: View };
  from?: number;
  to?: number;
  colours?: number[];
}) {
  return (
    <div className="hp-stage" data-stage={mode} data-from={from} data-to={to} data-colours={colours?.join(",")}>
      <Run v={views.s} size="s" />
      <Run v={views.l} size="l" />
    </div>
  );
}

/** Before and after as a plain pair of radio buttons, so it works without scripts. */
export function Switch({ name, legend, start = "before" }: { name: string; legend: string; start?: "before" | "after" }) {
  return (
    <fieldset className="hp-switch">
      <legend>{legend}</legend>
      <label>
        <input type="radio" name={name} value="before" defaultChecked={start === "before"} />
        <span>Before</span>
      </label>
      <label>
        <input type="radio" name={name} value="after" defaultChecked={start === "after"} />
        <span>After</span>
      </label>
    </fieldset>
  );
}

/** A painted number whose letters are as wide as its value. */
export function Count({ from, to, label }: { from: number; to: number; label: string }) {
  return (
    <p className="hp-count">
      <span className="hp-count-n">
        <span className="hp-before" style={{ "--w": width(from) } as React.CSSProperties}>{from}%</span>
        <span className="hp-after" style={{ "--w": width(to) } as React.CSSProperties}>{to}%</span>
      </span>
      <span className="hp-count-l">{label}</span>
    </p>
  );
}
const width = (v: number) => `${Math.round(75 + v * 0.5)}%`;
