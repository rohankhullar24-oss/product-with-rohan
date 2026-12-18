"use client";

import { useState } from "react";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const field =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-accent dark:border-slate-700 dark:bg-slate-950 dark:text-white";

/** Lets an owner work out what late or missed enquiries cost them, with their own numbers. */
export default function EnquiryLossCalculator() {
  const [missed, setMissed] = useState("");
  const [share, setShare] = useState("");
  const [value, setValue] = useState("");

  const m = Number(missed);
  const s = Number(share);
  const v = Number(value);
  const ready = m > 0 && s > 0 && v > 0 && s <= 10;
  const loss = ready ? m * (s / 10) * v : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-base font-semibold text-navy dark:text-white">What are missed enquiries costing you?</h3>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">Put in your own numbers. Nothing is saved or sent.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="text-sm text-slate dark:text-slate-400">
          Enquiries you miss or answer late each month
          <input inputMode="numeric" value={missed} onChange={(e) => setMissed(e.target.value.replace(/\D/g, ""))} className={field} />
        </label>
        <label className="text-sm text-slate dark:text-slate-400">
          Out of 10 of those, how many would have booked with a fast reply
          <input inputMode="numeric" value={share} onChange={(e) => setShare(e.target.value.replace(/\D/g, ""))} className={field} />
        </label>
        <label className="text-sm text-slate dark:text-slate-400">
          What one customer is worth to you (₹)
          <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))} className={field} />
        </label>
      </div>
      <p className="mt-4 text-sm text-navy dark:text-white" aria-live="polite">
        {ready ? (
          <>
            Money lost each month: <b>{inr(loss)}</b>. Over a year: <b>{inr(loss * 12)}</b>.
          </>
        ) : s > 10 ? (
          "The middle box is out of 10, so use a number from 1 to 10."
        ) : (
          "Fill in all three boxes to see your number."
        )}
      </p>
    </div>
  );
}
