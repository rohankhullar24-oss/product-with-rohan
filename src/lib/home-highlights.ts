// Home page project groups. Each group clubs related projects for impact;
// every project still has its own card on /projects/all.
// Rule (Dec 2026): no company names anywhere on the site.

export type HomeHighlight = {
  id: string;
  label: string;
  title: string;
  outcome: string;
  metrics: string[];
  // slugs from src/lib/projects.ts, shown as links to each separate case study
  includes: string[];
  cta?: { href: string; label: string };
};

export const homeHighlights: HomeHighlight[] = [
  {
    id: "monetization",
    label: "Work · Automotive · Current role",
    title: "Leads, ads and AI for a car and bike research platform",
    outcome:
      "At an automotive marketplace, I own how its research platform earns. Shipped behavioural leads, an upgraded lead form, Ask AI, click-to-call with IVR, a conversion bot and ad slots across the platform. Earlier, on the inspection team, I shipped the PDI report and AI inspection automation.",
    metrics: ["Behavioural leads", "Ask AI", "Click-to-call + IVR", "AI inspection"],
    includes: [],
    cta: { href: "#experience", label: "See the role →" },
  },
  {
    id: "onboarding",
    label: "Work · Fintech",
    title: "Merchant onboarding for 600K+ partners",
    outcome:
      "Rebuilt onboarding, re-KYC and document checks so shopkeepers could finish on their own, without a support call.",
    metrics: [
      "50% → 73% onboarding conversion",
      "5% → 50% re-KYC completion",
      "3 days → 15 min verification",
      "60% less manual review",
    ],
    includes: ["individual-onboarding-journey", "rekyc-funnel", "ai-doc-verification"],
  },
  {
    id: "growth",
    label: "Work · Fintech",
    title: "Retailer growth and retention",
    outcome:
      "Routed leads to the right field agent, showed field teams the outlets around them, and showed distributors which retailers were going quiet.",
    metrics: [
      "17% → 40% lead conversion",
      "25K leads a month",
      "~₹80 Cr at-risk business targeted",
    ],
    includes: ["lead-gen-prd", "ranger-nearby-outlets", "retailer-kpi-visibility"],
  },
  {
    id: "payments",
    label: "Work · Fintech",
    title: "Payments and payouts platform",
    outcome:
      "Moved device ordering and commission payouts from manual work to self-serve and automated flows.",
    metrics: [
      "~₹7 Cr monthly GMV",
      "₹1.17 Cr+ monthly payouts automated",
      "30+ → 10 days to add a payout",
    ],
    includes: ["ims-device-ordering", "commission-payout-automation"],
  },
  {
    id: "pwr",
    label: "Built & run by me",
    title: "Product With Rohan: a PM learning business",
    outcome:
      "This site, a weekly practice app, a handbook and a course that I built and run myself, with payments and delivery that work without me.",
    metrics: ["Paid products live", "Built end to end with AI"],
    includes: ["product-shots", "pm-handbook", "free-ai-course"],
    cta: { href: "/ai-pm-test", label: "Take the free AI product manager test →" },
  },
  {
    id: "apps",
    label: "Built & run by me",
    title: "Apps I built and shipped alone with AI",
    outcome:
      "Android and web apps taken from idea to release: an SMS organizer, an alarm-style reminder app with a web journal, a paid passport-photo tool and a resume tailor.",
    metrics: ["2 Android apps", "Paid web tool", "Kotlin, Next.js, Supabase"],
    includes: ["sms-sorter", "reminders-app", "journey", "passport-photo", "resume-builder"],
  },
];
