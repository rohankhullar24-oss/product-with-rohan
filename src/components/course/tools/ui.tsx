// Small shared pieces for the course's interactive tools.
import type { ReactNode } from "react";

export function ToolCard({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-accent/40 bg-accent-light/30 p-6 dark:bg-slate-900">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Try it</p>
      <h3 className="mt-1 text-lg font-semibold text-navy dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">{intro}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

export const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-accent dark:border-slate-700 dark:bg-slate-950 dark:text-white";

export const button =
  "rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50";

export const ghost =
  "rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white";

export function download(name: string, text: string, type = "text/markdown") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
