"use client";

import { useRef, useState } from "react";

const COLORS = ["#0d9488", "#6366f1", "#f59e0b", "#ec4899", "#0ea5e9", "#84cc16", "#f97316", "#8b5cf6"];
const MAX_OPTIONS = 12;
const SPIN_MS = 4000;

// A fair random integer in [0, n), using the browser's crypto source.
function randomIndex(n: number): number {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / n) * n;
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % n;
}

function slicePath(i: number, n: number, r: number): string {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2;
  const a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (a: number) => `${r + r * Math.cos(a)} ${r + r * Math.sin(a)}`;
  return `M ${r} ${r} L ${p(a0)} A ${r} ${r} 0 ${large} 1 ${p(a1)} Z`;
}

export default function DecisionWheel({ initial = "Yes\nNo" }: { initial?: string }) {
  const [text, setText] = useState(initial);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const options = text
    .split("\n")
    .map((o) => o.trim())
    .filter(Boolean)
    .slice(0, MAX_OPTIONS);
  const n = options.length;
  const R = 150;

  function spin() {
    if (n < 2 || spinning) return;
    const pick = randomIndex(n);
    const slice = 360 / n;
    // Land the pointer (at the top) inside the picked slice, away from its edges.
    const within = slice * (0.2 + 0.6 * (randomIndex(1000) / 1000));
    const target = 360 - (pick * slice + within);
    const current = ((rotation % 360) + 360) % 360;
    const delta = 360 * 5 + ((target - current + 360) % 360);
    setResult(null);
    setSpinning(true);
    setRotation(rotation + delta);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSpinning(false);
      setResult(options[pick]);
    }, SPIN_MS);
  }

  return (
    <div className="grid items-start gap-8 md:grid-cols-[1fr_340px]">
      <div className="flex flex-col items-center">
        <div className="relative" style={{ width: 2 * R, height: 2 * R }}>
          <div
            aria-hidden
            className="absolute left-1/2 top-[-6px] z-10 h-0 w-0 -translate-x-1/2 border-x-[12px] border-t-[22px] border-x-transparent border-t-slate-900 dark:border-t-white"
          />
          <svg
            viewBox={`0 0 ${2 * R} ${2 * R}`}
            width={2 * R}
            height={2 * R}
            role="img"
            aria-label={n >= 2 ? `Wheel with ${n} options` : "Add at least two options"}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? `transform ${SPIN_MS}ms cubic-bezier(0.15, 0.85, 0.25, 1)` : "none",
            }}
          >
            {n < 2 ? (
              <circle cx={R} cy={R} r={R} fill="#e2e8f0" />
            ) : (
              options.map((o, i) => {
                const mid = ((i + 0.5) / n) * 360;
                return (
                  <g key={`${i}-${o}`}>
                    <path d={slicePath(i, n, R)} fill={COLORS[i % COLORS.length]} stroke="#fff" strokeWidth={2} />
                    <text
                      x={R}
                      y={R - R * 0.6}
                      fill="#fff"
                      fontSize={n > 8 ? 11 : 14}
                      fontWeight={600}
                      textAnchor="middle"
                      transform={`rotate(${mid} ${R} ${R})`}
                    >
                      {o.length > 14 ? `${o.slice(0, 13)}…` : o}
                    </text>
                  </g>
                );
              })
            )}
            <circle cx={R} cy={R} r={14} fill="#fff" />
          </svg>
        </div>
        <button
          onClick={spin}
          disabled={n < 2 || spinning}
          className="mt-6 rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:opacity-50"
        >
          {spinning ? "Spinning…" : "Spin the wheel"}
        </button>
        <p aria-live="polite" className="mt-4 min-h-[2rem] text-center text-2xl font-bold text-slate-900 dark:text-white">
          {result}
        </p>
      </div>

      <div>
        <label htmlFor="wheel-options" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Options, one per line (up to {MAX_OPTIONS})
        </label>
        <textarea
          id="wheel-options"
          rows={8}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setResult(null);
          }}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm text-slate-900 outline-none focus:border-accent dark:border-slate-700 dark:text-white"
        />
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          {[
            ["Yes or no", "Yes\nNo"],
            ["Yes, no, maybe", "Yes\nNo\nMaybe"],
            ["1 to 6", "1\n2\n3\n4\n5\n6"],
          ].map(([label, value]) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setText(value);
                setResult(null);
              }}
              className="rounded-full border border-slate-300 px-3 py-1 text-slate-600 hover:border-accent dark:border-slate-700 dark:text-slate-300"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
