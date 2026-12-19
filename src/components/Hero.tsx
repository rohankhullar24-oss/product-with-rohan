"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FunStickers = dynamic(() => import("@/components/FunStickers"), { ssr: false });

const IMPACT = [
  { value: "600K+", label: "merchant partners on a platform I owned" },
  { value: "₹7 Cr", label: "monthly GMV through a platform I launched" },
  { value: "50% → 73%", label: "onboarding conversion" },
  { value: "3 days → 15 min", label: "verification time with AI checks" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 dark:bg-slate-950 dark:border-slate-700"
    >
      <FunStickers />
      <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <p
          className={`text-sm font-semibold uppercase tracking-widest text-accent transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Product Manager · Monetization, Growth & Platforms · AI & Automation
        </p>
        <h1
          className={`mt-4 max-w-2xl text-4xl font-bold tracking-tight text-navy dark:text-white sm:text-5xl transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            transitionDelay: mounted ? "100ms" : "0ms",
          }}
        >
          Hi, I&apos;m Rohan Khullar.
        </h1>
        <p
          className={`mt-4 max-w-2xl text-lg text-slate dark:text-slate-400 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            transitionDelay: mounted ? "200ms" : "0ms",
          }}
        >
          Product Manager at an automotive marketplace, where I own
          monetization for its car and bike research platform. Before that, I
          spent four years on a payments bank&apos;s B2B platform for 600K+
          merchant partners. I also build AI agents and apps myself.
        </p>

        <div
          className={`mt-8 flex flex-wrap gap-4 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            transitionDelay: mounted ? "300ms" : "0ms",
          }}
        >
          <a
            href="#projects"
            className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent dark:bg-slate-700 dark:hover:bg-accent"
          >
            See my work
          </a>
          <a
            href="#experience"
            className="rounded-full border border-navy px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent dark:border-slate-500 dark:text-white dark:hover:border-accent"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="rounded-full border border-navy px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent dark:border-slate-500 dark:text-white dark:hover:border-accent"
          >
            Get in Touch
          </a>
        </div>

        <dl
          className={`mt-12 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            transitionDelay: mounted ? "400ms" : "0ms",
          }}
        >
          {IMPACT.map((item) => (
            <div key={item.label}>
              <dt className="text-2xl font-bold text-navy dark:text-white">{item.value}</dt>
              <dd className="mt-1 text-sm text-slate dark:text-slate-400">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
