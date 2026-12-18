"use client";

import { useState } from "react";

/** A template the learner can copy in one tap. */
export default function CopyBlock({ title, body }: { title: string; body: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        <p className="text-sm font-semibold text-navy dark:text-white">{title}</p>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(body).catch(() => undefined);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="rounded-full border border-slate-300 px-3 py-1 text-xs text-navy hover:border-accent dark:border-slate-700 dark:text-white"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-3 text-xs leading-relaxed text-slate dark:text-slate-300">
        {body}
      </pre>
    </div>
  );
}
