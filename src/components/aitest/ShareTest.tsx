"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";

const SITE = "https://productwithrohan.online";
const quiet =
  "rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white";

/** The result as a picture, with ways to share it. The link holds the score by topic and nothing about the person. */
export default function ShareTest({ total, code }: { total: number; code: string }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const url = `${SITE}/ai-pm-test/s/${code}`;
  const picture = `/og/ai-pm-test/${code}?tall=1`;
  const text = `I got ${total} out of 10 on this AI product manager test. What would you get?`;

  async function sharePicture() {
    setBusy(true);
    setNote("");
    track("test_share", { way: "picture" });
    try {
      const blob = await (await fetch(picture)).blob();
      const file = new File([blob], "my-ai-pm-test-result.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text} ${url}` });
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
        setNote("Saved. You can post the picture anywhere.");
      }
    } catch (err) {
      if (!(err instanceof Error && err.name === "AbortError")) setNote("That didn't work. Try the link instead.");
    }
    setBusy(false);
  }

  async function copy() {
    track("test_share", { way: "link" });
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setNote("Copied. Paste it anywhere.");
    } catch {
      setNote(url);
    }
  }

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900">
      <h2 className="font-semibold text-navy dark:text-white">Share your result</h2>
      <div className="mt-4 flex flex-col gap-5 sm:flex-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={picture}
          alt={`Result card: ${total} out of 10 on the AI product manager test, with a score for each topic`}
          width={1080}
          height={1350}
          className="mx-auto h-auto w-48 rounded-xl sm:mx-0"
        />
        <div className="flex flex-1 flex-col gap-3">
          <button
            type="button"
            onClick={sharePicture}
            disabled={busy}
            className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {busy ? "Getting it ready…" : "Share the picture"}
          </button>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
              target="_blank"
              rel="noopener"
              onClick={() => track("test_share", { way: "whatsapp" })}
              className={`${quiet} text-center`}
            >
              WhatsApp
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
              target="_blank"
              rel="noopener"
              onClick={() => track("test_share", { way: "linkedin" })}
              className={`${quiet} text-center`}
            >
              LinkedIn
            </a>
          </div>
          <button type="button" onClick={copy} className={quiet}>
            Copy the link
          </button>
          <p aria-live="polite" className="break-words text-sm text-slate dark:text-slate-400">
            {note || "The card shows your score by topic. Your name and answers aren't on it."}
          </p>
        </div>
      </div>
    </section>
  );
}
