"use client";

import { useState } from "react";

const URL = "https://productwithrohan.online/ai-pm-test";

export default function ShareTest({ total }: { total: number }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const text = `I got ${total} out of 10 on this AI product manager test. Try it:`;
    if (navigator.share) {
      await navigator.share({ text, url: URL }).catch(() => {});
      return;
    }
    await navigator.clipboard?.writeText(`${text} ${URL}`).then(() => setCopied(true), () => {});
  }

  return (
    <button
      type="button"
      onClick={share}
      className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
    >
      {copied ? "Copied. Paste it anywhere." : "Send the test to a friend"}
    </button>
  );
}
