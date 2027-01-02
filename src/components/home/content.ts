// Words and facts for the home page that aren't kept elsewhere. Both versions
// of the page (normal and marbles) read them from here.
// Rule (Dec 2026): no company names anywhere on the site.

export const anchorLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const pageLinks = [
  { href: "/blogs", label: "Blogs" },
  { href: "/productshot", label: "Product Shots" },
  { href: "/products", label: "Shop" },
];

export const externalLinks = [
  { href: "https://github.com/rohankhullar24-oss", label: "GitHub" },
];

export const hero = {
  role: "Product Manager · AI & Automation",
  hello: "Hi, I'm Rohan Khullar.",
  lead: "I lead platform, growth and automation products at scale, delivering measurable business impact through improved conversion, operational efficiency and AI-led automation.",
  work: "See my work",
  contact: "Get in Touch",
};

export const headings = {
  projects: { label: "Selected work", title: "Impact I've delivered" },
  experience: { label: "Experience", title: "Where I've made an impact" },
  skills: { label: "Skills", title: "What I bring to the table" },
  contact: { label: "Contact", title: "Let's talk" },
};

export const workIntro =
  "My automotive work first, then fintech, then the products I build and run myself. Each card groups related projects, and most have their own case study.";

export const skillSearchHint = "Search skills (e.g., 'fintech', 'analytics', 'leadership')";

export const SHORT_NAMES: Record<string, string> = {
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

export type Role = {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  awards?: string[];
};

export const roles: Role[] = [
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

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Product Management",
    skills: [
      "Product strategy",
      "Roadmapping",
      "Opportunity sizing & prioritization",
      "Product discovery",
      "GTM strategy",
      "Product analytics",
      "A/B testing",
      "Agile / Scrum",
    ],
  },
  {
    title: "Growth & User Experience",
    skills: [
      "Funnel optimization",
      "User acquisition",
      "Activation",
      "Conversion optimization",
      "Retention strategy",
      "Experimentation",
      "User research",
    ],
  },
  {
    title: "Platform Products",
    skills: [
      "Workflow automation",
      "Self-service platforms",
      "API integrations",
      "Platform modernization",
      "Business process automation",
      "Internal tools",
    ],
  },
  {
    title: "AI & Automation",
    skills: [
      "AI agents (LangGraph, LangChain)",
      "LLM workflows",
      "Prompt engineering",
    ],
  },
  {
    title: "Leadership",
    skills: [
      "RBI compliance & audit closure",
      "Cross-functional collaboration",
      "Stakeholder management",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["SQL", "Power BI", "Google Analytics", "Jira", "Figma", "Claude", "ChatGPT", "Cursor", "VS Code"],
  },
];

export const contacts: { label: string; value: string; href?: string }[] = [
  {
    label: "Email",
    value: "rohankhullar24@gmail.com",
    href: "mailto:rohankhullar24@gmail.com",
  },
  {
    label: "Phone",
    value: "+91-8982305748",
    href: "tel:+918982305748",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rohankhullar",
    href: "https://www.linkedin.com/in/rohankhullar/",
  },
  {
    label: "Instagram",
    value: "@product.with.rohan",
    href: "https://www.instagram.com/product.with.rohan/",
  },
  {
    label: "GitHub",
    value: "github.com/rohankhullar24-oss",
    href: "https://github.com/rohankhullar24-oss",
  },
  {
    label: "Location",
    value: "Gurugram, India",
  },
];
