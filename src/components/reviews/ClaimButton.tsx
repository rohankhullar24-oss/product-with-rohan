"use client";

import Link from "next/link";
import { useState } from "react";

type Result = { state?: "ok" | "gone" | "already" | "network"; url?: string; error?: string };

export default function ClaimButton({ token, isCourse }: { token: string; isCourse: boolean }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function claim() {
    setBusy(true);
    const res = await fetch("/api/free-copies/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as Result | null;
    setResult(data ?? { error: "That didn't work. Please try again." });
    setBusy(false);
    if (data?.state === "ok" && data.url && !isCourse) window.location.href = data.url;
  }

  const box = "mt-6 rounded-lg bg-accent-light px-4 py-4 text-navy";
  if (result?.state === "ok") {
    return (
      <p className={box} role="status">
        {isCourse
          ? "It's yours. The link that opens the course is in your email now. Check spam if you don't see it."
          : "It's yours. Opening your files. The link is in your email too."}
      </p>
    );
  }
  if (result?.state === "gone") {
    return (
      <p className={box} role="status">
        Someone took the last copy of this one.{" "}
        <Link href="/free-copies" className="font-semibold underline">
          See what&apos;s left
        </Link>
      </p>
    );
  }
  if (result?.state === "already") {
    return (
      <p className={box} role="status">
        You already have a free copy. It&apos;s one for each person, so more people can try them.
      </p>
    );
  }
  if (result?.state === "network") {
    return (
      <p className={box} role="status">
        Two free copies have already gone to this internet connection, and that&apos;s the most I give, so more people
        can try them. On mobile data it may still work.
      </p>
    );
  }
  return (
    <>
      <button
        type="button"
        onClick={claim}
        disabled={busy}
        className="mt-6 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {busy ? "One moment…" : "Get my copy"}
      </button>
      {result?.error && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {result.error}
        </p>
      )}
    </>
  );
}
