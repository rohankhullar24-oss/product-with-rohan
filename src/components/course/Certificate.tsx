"use client";

import { useState } from "react";

export default function Certificate({ course, id, date }: { course: string; id: string; date: string }) {
  const [name, setName] = useState("");
  return (
    <>
      <section className="mt-6 print:hidden">
        <h1 className="text-3xl font-semibold text-navy dark:text-white">Your certificate of completion</h1>
        <p className="mt-2 text-sm text-slate dark:text-slate-400">
          Type your name as you want it shown, then save it as a PDF with Print. Add it to LinkedIn under Licenses
          &amp; certifications, with the certificate number below.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder="Your full name"
            aria-label="Your full name"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="button"
            disabled={!name.trim()}
            onClick={() => window.print()}
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            Print or save as PDF
          </button>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border-4 border-double border-accent bg-white p-10 text-center text-navy print:mt-0 print:border-accent">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Certificate of completion</p>
        <p className="mt-8 text-sm text-slate">This certifies that</p>
        <p className="mt-2 min-h-[2.5rem] text-3xl font-semibold">{name.trim() || "Your name"}</p>
        <p className="mt-6 text-sm text-slate">has completed the six-week course</p>
        <p className="mt-2 text-xl font-semibold">{course}</p>
        <p className="mx-auto mt-4 max-w-xl text-sm text-slate">
          Covering how LLMs work, prompting, retrieval, agents and tools, evals, safety and cost, and an AI PRD with a
          portfolio case.
        </p>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <div className="text-left">
            <p className="font-semibold">Rohan Khullar</p>
            <p className="text-slate">Product With Rohan · productwithrohan.online</p>
          </div>
          <div className="text-right">
            <p className="font-semibold">{date}</p>
            <p className="text-slate">Certificate no. {id}</p>
          </div>
        </div>
      </section>
    </>
  );
}
