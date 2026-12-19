"use client";

import { useScrollAnimation } from "@/lib/use-scroll-animation";

type Role = {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  awards?: string[];
};

const roles: Role[] = [
  {
    title: "Product Manager",
    company: "Automotive marketplace",
    dates: "Sep 2026 – Present",
    bullets: [
      "Own monetization for the company's car and bike research platform, which serves buyers (B2C) and carmakers, dealers and advertisers (B2B).",
      "Drive the roadmap that turns buying intent into qualified leads for brands and dealers, improving lead capture, lead quality and the buyer experience.",
      "Shipped behavioural leads, an upgraded lead form, an Ask AI assistant, click-to-call with IVR and a bot that helps buyers convert.",
      "Grow advertising and earn more from existing traffic; launched ad slots across the platform.",
      "Started on the vehicle inspection team, where I shipped the PDI (pre-delivery inspection) report and AI-powered inspection automation.",
      "Work with design, engineering, SEO, editorial and sales from discovery to launch.",
    ],
  },
  {
    title: "Product Manager",
    company: "Payments bank",
    dates: "Jul 2022 – Sep 2026",
    bullets: [
      "Owned strategy, roadmap and execution for a B2B merchant onboarding and lifecycle platform serving 600K+ merchant and retailer partners and ₹7 Cr monthly GMV.",
      "Built AI-powered document verification and image checks, cutting onboarding turnaround from 3 days to 15 minutes and manual effort by ~60%.",
      "Rebuilt onboarding journeys and automation, lifting onboarding conversion from 50% to 73% and lead conversion from 17% to 40%; raised re-KYC completion from 5% to 50% under RBI KYC rules.",
      "Launched lifecycle interventions that cut inactive partners by ~15% and helped re-activate high-value segments.",
      "Automated commission payouts across nine products and cut the time to launch a new payout use case from 30+ days to 10.",
    ],
    awards: [
      "Highflyer Award: Recognized for driving high-impact platform transformation initiatives",
      "Certificate of Appreciation: launched the lead-generation flow driving higher conversion",
    ],
  },
  {
    title: "Assistant Product Manager",
    company: "Payments bank",
    dates: "Part of tenure",
    bullets: [
      "Built and launched an end-to-end device ordering platform with catalog, order tracking, fulfillment and third-party integrations, now carrying ~₹7 Cr in monthly GMV.",
      "Improved self-onboarding conversion from 50% to 85% through authentication enhancements, journey optimization and error reduction.",
      "Built a lead-management platform processing 25K+ leads per month, using user research and market insights to shape launches and roadmap priorities.",
    ],
  },
  {
    title: "Performance Marketing Executive (Internship)",
    company: "Performance marketing agency",
    dates: "Aug 2021 – Feb 2022",
    bullets: [
      "Ran paid-media campaigns for D2C brands across marketplaces; built media plans and ROAS models, and benchmarked competitors to lift engagement.",
    ],
  },
];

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
          Experience
        </h2>
        <h3 className="mt-2 text-3xl font-bold text-navy dark:text-white">
          Where I&apos;ve made an impact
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
