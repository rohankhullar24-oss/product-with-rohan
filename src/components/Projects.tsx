"use client";

import Link from "next/link";
import { useScrollAnimation } from "@/lib/use-scroll-animation";
import { projects } from "@/lib/projects";
import { homeHighlights } from "@/lib/home-highlights";

const SHORT_NAMES: Record<string, string> = {
  "individual-onboarding-journey": "Shopkeeper onboarding journey",
  "rekyc-funnel": "Re-KYC funnel",
  "ai-doc-verification": "AI document verification",
  "lead-gen-prd": "Lead generation and assignment",
  "ranger-nearby-outlets": "Nearby outlets for field sales",
  "retailer-kpi-visibility": "Distributor KPI visibility",
  "ims-device-ordering": "Device ordering platform",
  "commission-payout-automation": "Commission payout automation",
  "product-shots": "Product Shots",
  "pm-handbook": "PM Handbook",
  "free-ai-course": "AI for PMs course",
  "sms-sorter": "SMS Sorter",
  "reminders-app": "Reminders",
  journey: "Journey",
  "passport-photo": "Passport Photo Maker",
  "resume-builder": "Resume Builder",
};

const titleBySlug = new Map(
  projects.map((p) => [p.slug, SHORT_NAMES[p.slug] ?? p.title.split(":")[0]])
);

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-700"
      ref={ref}
    >
      <div
        className={`mx-auto max-w-5xl px-6 py-20 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Selected work
        </h2>
        <h3 className="mt-2 text-3xl font-bold text-navy dark:text-white">
          Impact I&apos;ve delivered
        </h3>
        <p className="mt-4 max-w-2xl text-slate dark:text-slate-400">
          My automotive work first, then fintech, then the products I build and
          run myself. Each card groups related projects, and most have their own
          case study.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeHighlights.map((h) => (
            <div
              key={h.id}
              className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 transition-all duration-300 hover:shadow-xl hover:border-accent dark:hover:border-accent hover:-translate-y-1"
            >
              <span className="w-fit rounded-full bg-accent-light dark:bg-accent/20 px-3 py-1 text-xs font-semibold text-navy dark:text-accent">
                {h.label}
              </span>
              <h4 className="mt-4 text-lg font-bold text-navy dark:text-white">{h.title}</h4>
              <p className="mt-2 text-sm text-slate dark:text-slate-400">{h.outcome}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {h.metrics.map((m) => (
                  <li
                    key={m}
                    className="rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-navy dark:text-slate-200"
                  >
                    {m}
                  </li>
                ))}
              </ul>

              {h.includes.length > 0 && (
                <div className="mt-auto pt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate dark:text-slate-500">
                    Case studies
                  </p>
                  <ul className="mt-2 space-y-1">
                    {h.includes.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={`/projects/${slug}`}
                          className="text-sm font-semibold text-accent hover:underline"
                        >
                          {titleBySlug.get(slug) ?? slug} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {h.cta && (
                <a
                  href={h.cta.href}
                  className={`${h.includes.length > 0 ? "pt-3" : "mt-auto pt-5"} text-sm font-semibold text-accent hover:underline`}
                >
                  {h.cta.label}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href="/projects/all"
            className="inline-flex items-center rounded-full border border-navy px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent dark:border-slate-500 dark:text-white"
          >
            Browse all {projects.length} projects →
          </Link>
          <Link
            href="/what-i-built-in-2026"
            className="inline-flex items-center py-3 text-sm font-semibold text-accent hover:underline"
          >
            What I built in 2026 →
          </Link>
        </div>
      </div>
    </section>
  );
}
