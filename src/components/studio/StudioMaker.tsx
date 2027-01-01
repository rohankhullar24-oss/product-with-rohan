"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";

/** Who made the free tools, and where to go next. Nothing in Open Studio itself is paid. */
export default function StudioMaker({ where }: { where: "home" | "tool" }) {
  const tap = (to: string) => () => track("studio_maker_link", { to, where });
  return (
    <section id="maker" className="scroll-mt-16 rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm leading-relaxed text-slate-400">
      <h2 className="text-lg font-semibold text-white">Who makes this</h2>
      <p className="mt-2 max-w-2xl">
        I&apos;m Rohan, a product manager in India. Every tool in Open Studio is free, and nothing in it is locked. I
        also teach product managers to build with AI, and that&apos;s what I charge for.
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        <li>
          <Link
            href="/course/week/1/lesson/1.1"
            onClick={tap("free_lesson")}
            className="font-medium text-accent hover:underline"
          >
            Watch the first lesson →
          </Link>
          <span className="block">
            From PRD to Prototype, my AI course for product managers. Week 1 is free, with no sign-up.
          </span>
        </li>
        <li>
          <Link href="/handbook" onClick={tap("handbook")} className="font-medium text-accent hover:underline">
            The Product Manager Handbook →
          </Link>
          <span className="block">19 solved cases, 100 frameworks and templates. One full case is free to read.</span>
        </li>
      </ul>
      <p className="mt-4 text-xs text-slate-500">
        Outside India, both are also on{" "}
        <a
          href="https://topmate.io/rohan_khullar"
          target="_blank"
          rel="noopener"
          onClick={tap("topmate")}
          className="text-slate-300 underline hover:text-white"
        >
          Topmate
        </a>
        , priced in your own currency.
      </p>
    </section>
  );
}
