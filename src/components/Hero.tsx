"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FunStickers = dynamic(() => import("@/components/FunStickers"), { ssr: false });

const IMPACT = [
  { value: "600K+", label: "partners served" },
  { value: "₹7 Cr", label: "monthly GMV" },
  { value: "50% → 73%", label: "conversion" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fade = `transition-all duration-700 ${
    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
  }`;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50 dark:bg-slate-950 dark:border-slate-700"
    >
      <FunStickers />
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-24">
        <p className={`text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm ${fade}`}>
          Product Manager · AI & Automation
        </p>
        <h1
          className={`mt-3 text-3xl font-bold tracking-tight text-navy dark:text-white sm:text-5xl ${fade}`}
          style={{ transitionDelay: mounted ? "100ms" : "0ms" }}
        >
          Hi, I&apos;m Rohan Khullar.
        </h1>
        <p
          className={`mt-3 max-w-xl text-base text-slate dark:text-slate-400 sm:text-lg ${fade}`}
          style={{ transitionDelay: mounted ? "200ms" : "0ms" }}
        >
          I lead platform, growth and automation products at scale,
          delivering measurable business impact through improved conversion,
          operational efficiency and AI-led automation.
        </p>

        <div
          className={`mt-6 flex flex-wrap gap-3 ${fade}`}
          style={{ transitionDelay: mounted ? "300ms" : "0ms" }}
        >
          <a
            href="#projects"
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent dark:bg-slate-700 dark:hover:bg-accent"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent dark:border-slate-500 dark:text-white dark:hover:border-accent"
          >
            Get in Touch
          </a>
        </div>

        <dl
          className={`mt-8 flex flex-wrap gap-x-8 gap-y-3 ${fade}`}
          style={{ transitionDelay: mounted ? "400ms" : "0ms" }}
        >
          {IMPACT.map((item) => (
            <div key={item.label}>
              <dt className="text-lg font-bold text-navy dark:text-white">{item.value}</dt>
              <dd className="text-xs text-slate dark:text-slate-400">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
