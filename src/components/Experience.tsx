"use client";

import { useScrollAnimation } from "@/lib/use-scroll-animation";
import { headings, roles } from "@/components/home/content";

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-700"
      ref={ref}
    >
      <div
        className={`mx-auto max-w-5xl px-6 py-20 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          {headings.experience.label}
        </h2>
        <h3 className="mt-2 text-3xl font-bold text-navy dark:text-white">
          {headings.experience.title}
        </h3>

        <div className="mt-10 space-y-10">
          {roles.map((role, i) => (
            <div
              key={`${role.company}-${role.title}`}
              className={`group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 sm:p-8 transition-all duration-500 hover:shadow-lg hover:border-accent dark:hover:border-accent hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: isVisible ? `${i * 150}ms` : "0ms",
              }}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h4 className="text-xl font-bold text-navy dark:text-white">
                    {role.title}
                  </h4>
                  <p className="text-sm font-medium text-accent">{role.company}</p>
                </div>
                <p className="text-sm font-medium text-slate dark:text-slate-400">
                  {role.dates}
                </p>
              </div>

              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm text-slate dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {role.awards && (
                <div className="mt-4 rounded-lg bg-accent-light dark:bg-accent/20 p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-navy dark:text-accent">
                    Awards
                  </p>
                  <ul className="mt-2 space-y-1">
                    {role.awards.map((award) => (
                      <li
                        key={award}
                        className="text-sm text-slate dark:text-slate-300"
                      >
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
