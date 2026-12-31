export type PMNotesData = {
  users?: string;
  approach: string;
  metric: string;
  status?: string;
};

export type Project = {
  title: string;
  description: string;
  fullDescription?: string;
  tags: string[];
  href?: string;
  external?: boolean;
  linkLabel?: string;
  featured?: boolean;
  slug: string;
  pm?: PMNotesData;
};

export const projects: Project[] = [
  {
    title: "Product Shots: Finshots for Product Managers",
    description:
      "Daily product management practice inspired by Finshots. Get bite-sized PM questions daily, curated news (AI, corporate, hiring), and weekly articles, all designed to sharpen your product thinking.",
    fullDescription:
      "Product Shots brings the Finshots approach to product management learning. The app combines three core features: (1) Daily rotating product-sense questions across 8 types (guesstimate, behavioral, prioritization, metrics, root cause, strategy, critique, analysis) with full written answers; (2) Curated PM-relevant news auto-pulled daily (AI, corporate, hiring); (3) Weekly articles from Rohan's blog on applied product thinking. Built with Next.js + Supabase, email-only authentication, and persistent sessions. Users can browse past questions via the archive and explore news by category. Features a Finshots-inspired UI with dark mode, sidebar navigation, and category filters. Deployed to Vercel with automated daily content generation.",
    tags: ["Side Project", "PM Tool", "Learning"],
    href: "/productshot/dashboard",
    external: false,
    linkLabel: "Open the live app →",
    featured: true,
    slug: "product-shots",
    pm: {
      users:
        "Early-career and transitioning PMs who treat interview prep as a project, not a scramble — the same segment that buys a prep course and churns out of it by week two.",
      approach:
        "Bet: habit beats intensity. A 3-minute daily rep across 8 question types compounds faster than binge-reading a guide the weekend before a loop. News and weekly articles exist to keep the habit sticky, not to be the core loop.",
      metric:
        "North star: D7 return rate on the daily question. Guardrail: archive/news browsing shouldn't cannibalize it — if people start reading news instead of answering the question, the core loop has already broken.",
      status: "Live, in active use — not yet instrumented well enough to know if the D7 number is actually good.",
    },
  },
  {
    title: "SMS Sorter: An SMS Organizer App That Files Your Inbox",
    description:
      "An Android SMS app that sorts every message into Personal, Transactions and Promotions, pulls bill due dates and train trips into Reminders, and adds up your month in Finance. Built to replace Microsoft SMS Organizer before it shuts down in January 2027.",
    fullDescription:
      "Microsoft is retiring SMS Organizer on 17 January 2027, and nothing else on Android does the same job for Indian inboxes, where most SMS come from banks, billers and brands, not people. SMS Sorter reads the TRAI suffix on every commercial sender ID (-P promotional, -S service, -T transactional, -G government) and files messages into Personal, Transactions and Promotions tabs. Older headers without a suffix are sorted by their text. Parsers pull bill due dates (mobile, credit card, utilities) and IRCTC journeys into a Reminders tab with Upcoming and History, and bank credits and debits into a monthly Finance view of money in and out, per account. OTPs get a one-tap copy button. Starred messages are protected: deleting a conversation keeps its starred messages unless you explicitly turn on 'Delete starred messages'. It works as a full default SMS app (receive, notify, reply, compose), with promotions on a silent notification channel. Everything runs on the phone and no message leaves the device. Built in Kotlin and Jetpack Compose, with the sorting and parsing logic in a plain Kotlin module covered by unit tests built from real Indian SMS formats. The download link always serves the newest build, and the app tells you when an update is out.",
    tags: ["Side Project", "Android App", "AI-Built"],
    href: "https://productwithrohan.online/downloads/SmsSorter.apk",
    external: true,
    linkLabel: "Download the app →",
    featured: true,
    slug: "sms-sorter",
    pm: {
      users:
        "SMS Organizer users in India about to lose the app in January 2027. They already rely on auto-sorting and bill reminders, so the bar is: nothing they use today goes missing.",
      approach:
        "Don't guess with ML where the regulator already labels the data. The TRAI sender suffix sorts most messages with zero ambiguity, and text heuristics cover only the long tail. Starred messages are kept safe on delete, because losing a message you meant to keep is the one mistake users won't forgive.",
      metric:
        "North star: share of messages a user never re-files by hand. Guardrail: zero starred messages lost to a delete.",
      status: "Parsers unit-tested; Android app CI-built, not yet tested on a real phone.",
    },
  },
  {
    title: "AI-Powered Document Verification for Merchant Onboarding",
    description:
      "Led the design and rollout of an AI-driven document-verification workflow for partner KYC, cutting manual verification effort by 60% while strengthening fraud and RBI compliance controls.",
    fullDescription:
      "I designed and implemented an AI-powered document verification system to automate merchant KYC (Know Your Customer) processes. Using machine learning for document classification and extraction, I reduced manual verification effort by 60%, improved compliance with RBI regulations, and built a more robust fraud detection system. This became a foundational component of the broader merchant onboarding revamp.",
    tags: ["Product Case Study", "AI/ML"],
    href: "/projects/ai-doc-verification",
    linkLabel: "View detailed case study →",
    featured: true,
    slug: "ai-doc-verification",
    pm: {
      users:
        "Retailer onboarding ops and compliance teams who were manually reviewing shop photos, plus the retailers whose applications waited on that review.",
      approach:
        "Replace a mostly-manual spot-check with an ML triage layer trained on two years of the company's own review calls, phased in circle by circle rather than switched on nationally.",
      metric:
        "Share of submissions auto-cleared without a human touch, without loosening the fraud/RBI KYC bar — tracked alongside the manual-review rejection rate to make sure triage wasn't just deferring bad cases.",
      status: "Shipped, live in production.",
    },
  },
  {
    title: "Reminders: The Android App That Won't Let You Forget",
    description:
      "A native Android app for birthdays, anniversaries and tasks that rings like an alarm clock, as many times a day as you want, and keeps coming back until you confirm you've actually done it.",
    fullDescription:
      "Most reminder apps fire one notification you swipe away and forget. Reminders is built around a single idea: it doesn't stop until you tap Done. Set a birthday, anniversary, bill, or habit, choose how many times a day it should reach you (four or five times on the day itself is the point), and it rings your alarm tone on loop with a full-screen Done/Snooze screen over the lock screen. Ignore it and it comes back every 30 minutes, at your choice of interval, indefinitely. Supports one-time, daily, weekly, monthly and yearly reminders, with exact alarms that survive reboots, time changes and timezone changes. Optional email sign-in syncs your reminders across devices so they're waiting on any phone you log into, plus automatic Google backup and manual export/import so nothing is lost if you reinstall. It also pairs with a Noise ColorFit Pulse 2 Max smartwatch over Bluetooth to push notifications to your wrist, read its battery and stream live heart rate — the watch speaks no standard Bluetooth services, so that runs on its private protocol, reverse-engineered from the official app. Built in Kotlin with AlarmManager exact alarms and a Supabase backend; APK built and published automatically on every commit.",
    tags: ["Side Project", "Android App", "AI-Built"],
    href: "https://productwithrohan.online/downloads/Reminders.apk",
    external: true,
    linkLabel: "Download the app →",
    featured: true,
    slug: "reminders-app",
    pm: {
      users:
        "People who've already been burned by a normal reminder app once — they don't need convincing that reminders matter, they need convincing this one won't let them off the hook.",
      approach:
        "The whole bet is one behavior change: make ignoring a reminder more annoying than doing the thing. Alarm-style looping notification instead of a dismissible one. Sync, backup, and watch support are retention plumbing around that core bet, not the bet itself.",
      metric:
        "North star: reminders marked Done vs. left to expire or snoozed indefinitely. Notifications-sent is a vanity metric here — completion is the only number that proves the core bet worked.",
      status: "Live on Android, in active development.",
    },
  },
  {
    title: "Lead-Generation & Assignment Tool",
    description:
      "Built a lead-generation and assignment tool that routes 25K leads/month into the onboarding funnel, and used activation-trend analysis to expand the retailer services catalog.",
    fullDescription:
      "Designed and launched a lead-generation and intelligent assignment tool that processes 25,000 leads monthly into the merchant onboarding pipeline. Used activation-trend analysis to identify untapped service opportunities (micro-ATM, biometric authentication) and expanded the retailer services catalog through third-party provider integrations. This tool became a key driver of merchant acquisition growth.",
    tags: ["Product Case Study"],
    href: "/projects/lead-gen-prd",
    linkLabel: "View detailed PRD →",
    featured: true,
    slug: "lead-gen-prd",
    pm: {
      users:
        "Field sales agents drowning in low-intent leads, and prospective retailers who wanted a faster path in than waiting for outbound contact.",
      approach:
        "Gate the funnel earlier (OTP + qualifying fields), route leads geographically to the right agent without a central dispatcher, then later add a refundable fee to filter intent further.",
      metric:
        "Lead-to-onboarding conversion, the PRD's own headline number: 17% baseline, 40% target (reached).",
      status: "Shipped; now routes ~25K leads/month.",
    },
  },
  {
    title: "Individual & Sole Proprietorship Shopkeeper Onboarding Journey",
    description:
      "Reworked the onboarding flow end-to-end: face-auth, shop-photo fixes, UI cleanup, pre-filled business details, and API-based document verification to cut TAT. Raised conversion from 50% to 73%.",
    fullDescription:
      "The Aadhaar-based onboarding flow had several failure points: state mismatches, unclear category options, and success screens shown even after failures, all of which were dropping users before completion. I drove a set of fixes across the flow: face-authentication to replace a weak verification step, shop-photo capture fixes, general UI cleanup, pre-filling of business details to cut manual entry, and API-based verification of business documents to reduce turnaround time. Together these took conversion from 50% to 73%.",
    tags: ["Product Case Study"],
    featured: true,
    slug: "individual-onboarding-journey",
    pm: {
      users:
        "Individual and sole-proprietorship shopkeepers going through Aadhaar-based onboarding — mostly first-time digital-onboarding users with low tolerance for an ambiguous error state.",
      approach:
        "Not a redesign — a funnel audit. Instrument every screen, find where people actually drop, fix the highest-leverage failure first (face-auth), then work down the list. Classic conversion triage, not a rebuild.",
      metric:
        "North star: end-to-end conversion (50% → 73%). Each screen-level fix was a leading indicator; conversion was the only number that mattered at the review.",
      status: "Shipped.",
    },
  },
  {
    title: "RE-KYC Funnel Improvement",
    description:
      "Improved a broken re-KYC flow that was failing on nearly every screen, lifting conversion from 5% to 50% and cutting shop-photo rejections from 50% to 2%.",
    fullDescription:
      "The re-KYC flow was new and riddled with bugs: blank pages, generic errors, and a shop-photo review step rejecting half of all submissions. Most cases only completed after manual intervention from sales and support. I diagnosed the failure points across the journey, resolved the underlying issues, and re-stitched the flow so users could complete it unassisted. Conversion rose from 5% to 50%, and shop-photo rejections dropped from 50% to 2% through SOP changes and better visibility for the review team.",
    tags: ["Product Case Study"],
    href: "/projects/rekyc-funnel",
    featured: true,
    slug: "rekyc-funnel",
    pm: {
      users:
        "Existing retailers due for re-KYC, most of whom couldn't complete it without a support agent stepping in.",
      approach:
        "Diagnose failure points screen by screen in a flow that was new and breaking almost everywhere, then re-stitch it so it completes unassisted.",
      metric:
        "Unassisted completion rate (5% → 50%) and shop-photo rejection rate (50% → 2%) — the two numbers that showed whether people could actually get through without help.",
      status: "Shipped.",
    },
  },
  {
    title: "Journey: Journal Your Life, Plan Your Trips",
    description:
      "A journal and trip-itinerary planner that shares its account and data with the Reminders Android app — log an entry or plan a trip on your phone and it's there on the web too.",
    fullDescription:
      "Journey is the web counterpart to features already built into the Reminders Android app: free-form journal entries (with an optional place name) and trip itineraries (a trip plus a day-by-day list of stops with time, title, location and notes). It signs in with the same email-code login and reads/writes the exact same Supabase data the Android app syncs, so a journal entry or itinerary stop created on either platform shows up on the other. Built with Next.js and Supabase, directed end-to-end via Claude.",
    tags: ["Side Project", "Journal", "Travel Tool", "AI-Built"],
    href: "/journey",
    linkLabel: "Open Journey →",
    featured: true,
    slug: "journey",
    pm: {
      users:
        "Reminders-app users who already trust the product with their data and want the journal/itinerary features from a browser too — a retention play on an existing base, not new-user acquisition.",
      approach:
        "Don't build a second product. Build a second surface on the same data model. Shared auth, shared Supabase rows — the web app is a thin client, so there's no sync logic to get wrong and no second source of truth to maintain.",
      metric:
        "North star: cross-device continuation rate — an entry started on one platform and finished or reopened on the other. Near zero, and this is just a redundant app.",
      status: "Live.",
    },
  },
  {
    title: "IMS: End-to-End Device Ordering Platform",
    description:
      "Built and launched IMS, an end-to-end ordering platform now underpinning ~₹7 Cr in monthly GMV, letting retailers order devices (micro-ATMs, thermal printers, biometric devices, passbook printers, soundboxes, note-counting machines) directly through a self-serve flow.",
    fullDescription:
      "Led the launch of IMS (Inventory/Item Management System), a platform that took device ordering for retailers from a manual, offline process to a self-serve digital flow. Started with micro-ATM ordering, then expanded coverage to thermal printers, biometric devices, passbook printers, soundboxes, and note-counting machines. Also built employer registration into the flow and drove the security sign-off and compliance addendum work needed to get it fully live. The platform now underpins ~₹7 Cr in monthly GMV and is the backbone for how retailers procure the hardware they need to operate.",
    tags: ["Product Case Study"],
    featured: true,
    slug: "ims-device-ordering",
    pm: {
      users:
        "Retailers who previously ordered hardware (micro-ATMs, printers, biometric devices) through a manual, offline process with a real cycle-time cost.",
      approach:
        "Land-and-expand: prove the self-serve flow on one device category before generalizing across six. Sequencing mattered more than scope — compliance and security sign-off were the actual bottleneck, not the UI.",
      metric:
        "North star: monthly GMV through the platform (~₹7 Cr/month today). Category-by-category attach rate is the leading indicator I'd watch before GMV moves.",
      status: "Shipped, in production.",
    },
  },
  {
    title: "Retailer & Business KPI Visibility for Distributors",
    description:
      "A business-led initiative giving distributors visibility into business KPIs and retailer status, targeting retention of ~₹80 Cr out of ~₹200 Cr in at-risk retailer business.",
    fullDescription:
      "Started as a business-led initiative to give distributors visibility into the KPIs of the retailers and sub-distributors under them, since they had no way to track or push performance. I built downloadable KPI and status visibility, including flagging which retailers had gone inactive. Roughly 55-58K retailers (₹200 Cr in business) had gone dormant with no way for distributors to see it. Modeled to retain ~40% of at-risk retailers (~₹80 Cr in business) by closing the visibility gap.",
    tags: ["Product Case Study"],
    slug: "retailer-kpi-visibility",
    pm: {
      users:
        "Distributors managing retailers and sub-distributors beneath them — an internal B2B2B user with no visibility into who under them was going dormant.",
      approach:
        "This was a visibility problem before it was a retention problem — you can't act on churn you can't see. Ship the dashboard and the dormancy flag first; let distributors self-serve the save motion rather than centralizing it.",
      metric:
        "North star: at-risk business retained (modeled ~₹80 Cr of ~₹200 Cr). Dormancy-flag click-through is the leading indicator that visibility is converting into action, not just being viewed.",
      status: "Shipped.",
    },
  },
  {
    title: "Nearby Outlets & Market View for Field Rangers",
    description:
      "A nearby merchant and retailer system plus a market view for Rangers (field sales), so they can see the outlets around them and work each one through a full task-based checklist.",
    fullDescription:
      "Built a nearby merchant and retailer system and a market view for Rangers (field sales), so they could see the outlets near them and work the market in a structured way. Each Ranger had a full task-based checklist: some tasks were system-driven, and others were manual, with the sales team uploading data so each Ranger's work could be calculated.",
    tags: ["Product Case Study"],
    slug: "ranger-nearby-outlets",
  },
  {
    title: "CarBecho: Used-Car Inspection Co-Pilot",
    description:
      "A field-inspector tool for used-car checklists. Voice, text, and photo answers get logged straight to a 200-point inspection via an AI co-pilot, no code written manually.",
    fullDescription:
      "CarBecho is an interactive inspection flow for used-car field inspectors: job list → verify & pair → a 200-point checklist (8 sections, 40 rows, Yes/No only) → report. An AI chat co-pilot (Gemini) is available from every row, accepting text, voice, or photo answers and fuzzy-matching replies straight onto the checklist row with a one-tap Mark button. A companion voice-only mode lets an inspector just ask a question and get a spoken answer. Findings feed a shared log with search and severity/section/photo filters. Built with Next.js and Supabase, directed end-to-end via Claude.",
    tags: ["Side Project", "AI-Built"],
    href: "/carbecho",
    slug: "carbecho",
    pm: {
      users:
        "Field inspectors running used-car inspections against a 200-point checklist, usually one-handed, often mid-conversation with the seller — UI friction here isn't an annoyance, it's the reason the checklist doesn't get finished.",
      approach:
        "Bet that a multimodal co-pilot (voice/text/photo, fuzzy-matched to checklist rows) beats a faster form. The cheaper alternative — just speed up the form — doesn't fix the real constraint: inspectors can't type mid-inspection.",
      metric:
        "North star: time to complete a full inspection. Guardrail: co-pilot match accuracy — if inspectors correct the AI more than they'd have just tapped manually, the bet is wrong.",
      status: "Live prototype.",
    },
  },
  {
    title: "Prototype Merchant App",
    description:
      "A working merchant-facing app prototype built entirely with Claude, no code written manually. Demonstrates how product thinking translates directly into a functional UI.",
    fullDescription:
      "Built a fully functional merchant-facing mobile app prototype using Claude without writing any code manually. The prototype demonstrates core merchant workflows including transaction history, settlement tracking, and merchant profile management. It showcases how clear product thinking and detailed specifications can be directly translated into a working UI/UX experience.",
    tags: ["Side Project", "AI-Built"],
    href: "https://claude.ai/public/artifacts/3cbc7699-4172-43fd-9aad-a97f1f3634da",
    external: true,
    slug: "prototype-merchant-app",
    pm: {
      users:
        "Internal stakeholders evaluating whether a detailed spec can substitute for an engineering handoff — this one's a capability demo, not a user-facing product.",
      approach:
        "Write the spec with the same rigor as a real PRD, then see how much survives translation into a working prototype with zero developer in the loop. The interesting output isn't the app — it's where the spec had to be more precise than a normal PRD gets away with.",
      metric:
        "Spec-to-shipped fidelity — how much of the intended behavior held up without a human translating intent along the way.",
      status: "Prototype, not in production use.",
    },
  },
  {
    title: "Indian Stock Analyzer",
    description:
      "A fundamental analysis tool for Indian stocks with comprehensive metrics (P/E, ROE, debt ratios, profit margins) and AI-powered scoring to help identify investment opportunities. Analyzes 8+ major Indian stocks with detailed financial insights.",
    fullDescription:
      "Built an interactive stock analysis platform for Indian equities that uses fundamental metrics to score and rank stocks. The tool evaluates companies across 7 key financial dimensions (P/E ratio, ROE, debt-to-equity, revenue growth, profit margin, liquidity, and ROA), generating a composite investment score (0-100). Features include detailed metric breakdowns, trend analysis, investment ratings (Strong Buy to Avoid), and sector comparisons. Covers blue-chip stocks like Reliance, TCS, Infosys, and HDFC. Designed as an educational tool to help retail investors understand fundamental analysis without requiring financial expertise.",
    tags: ["Side Project", "Finance Tool"],
    href: "/projects/stock-analyzer",
    slug: "stock-analyzer",
    pm: {
      users:
        "Retail investors who want to sanity-check a stock's fundamentals without already knowing how to read a balance sheet.",
      approach:
        "Score stocks across 7 standard fundamental metrics into one composite 0–100 score and a plain-language rating, so the output reads as a verdict, not a spreadsheet.",
      metric:
        "Whether a user's self-reported confidence in a fundamental call goes up after seeing the score — the tool only earns its keep if it actually demystifies the numbers.",
      status: "Prototype.",
    },
  },
  {
    title: "AI Passport Photo Maker",
    description:
      "Upload a selfie and get an Indian passport photo: AI white background, an optional suit or blazer, an exact 35 × 45 mm crop under 50 KB, and a 6 × 4 in print sheet. Free preview, ₹79 to download via Razorpay.",
    fullDescription:
      "A paid micro-tool built from one Instagram reel's pitch. A Gemini image model replaces the selfie's background with plain white and, optionally, dresses the person in formal wear while keeping their face unchanged. The user lines their head up inside an oval guide drawn to the passport's chin-to-crown rule, sees a watermarked preview for free, and pays ₹79 through Razorpay to unlock the upload-ready JPEG (exact pixel size, 300 DPI, compressed under 50 KB) and a print sheet any cyber cafe can print. Also does 2 × 2 in for US visa / OCI. Nothing is stored: the clean photo is sealed with AES-GCM and handed back to the browser, and the payment is bound to that one photo through the Razorpay order's notes.",
    tags: ["Side Project", "Tool", "AI/ML"],
    href: "/passport-photo",
    linkLabel: "Make a passport photo →",
    slug: "passport-photo",
    pm: {
      users:
        "People filling passport, visa, exam and job forms on a phone who would otherwise visit a photo studio or a cyber cafe, plus the cyber cafe operators who do it for them.",
      approach:
        "Charge at the moment of value: the preview is free and the paywall sits on the download, so the user has already seen the result before being asked for ₹79. Stateless by design, so there's no account, no storage and no selfie to leak.",
      metric:
        "Preview-to-payment conversion. Guardrail: AI cost per paid download, since every preview costs an image generation whether or not anyone pays.",
      status: "Live, untested with real payments. Not a substitute for checking the passport office's current photo rules.",
    },
  },
  {
    title: "Resume Builder: A Resume Tailored to the Role",
    description:
      "Upload your resume, pick the PM role and company you're applying to, and get back a rewritten resume as a ready-to-send PDF.",
    fullDescription:
      "Resume Builder takes an existing resume (PDF or DOCX), extracts its text, and asks Gemini to rewrite it for a specific target: a PM role level from APM to VP of Product, plus an optional company and industry. The model returns structured JSON (summary, skills, experience bullets, education, certifications) against a strict schema, so the output is always a well-formed resume rather than free text, and the page renders it as a downloadable PDF with @react-pdf/renderer. The rewrite reframes and sharpens what's already there; it is told not to invent employers, dates or metrics. Nothing is stored after the PDF is generated.",
    tags: ["Side Project", "Tool", "AI/ML"],
    href: "/resume-builder",
    linkLabel: "Tailor your resume →",
    slug: "resume-builder",
    pm: {
      users:
        "Job-seeking PMs sending many applications who know each one deserves a tailored resume but won't hand-edit ten versions.",
      approach:
        "Constrain the model to a fixed resume schema instead of asking for prose, so every output is printable as-is, and keep the input to what the user already has: their current resume and a target.",
      metric:
        "Download rate per submission. Guardrail: users regenerating the same resume repeatedly, a sign the rewrite isn't trustworthy enough to send.",
      status: "Live.",
    },
  },
  {
    title: "The Product Manager Handbook",
    description:
      "A five-volume PM handbook of 93 chapters covering foundations, product sense, execution, AI product management and company interview guides. Sold as a ₹499 PDF and Word download.",
    fullDescription:
      "The Product Manager Handbook is a paid digital product: five volumes and 93 chapters spanning PM foundations, product sense (20+ worked case studies), product execution, AI product management (LLMs, RAG, agents, evals), and company-specific interview playbooks, plus appendices of frameworks, templates, KPI libraries and SQL cheat sheets. The funnel is built into this site: a landing page, Razorpay checkout (card and UPI), server-side signature verification, and a success page that unlocks the PDF, a compressed PDF and the Word edition, with an emailed copy sent through Resend.",
    tags: ["Side Project", "Product", "Learning"],
    href: "/handbook",
    linkLabel: "Get the handbook →",
    slug: "pm-handbook",
    pm: {
      users:
        "Aspiring and early-career PMs preparing for interviews who want one structured reference instead of fifty bookmarked blog posts.",
      approach:
        "One-time ₹499 price, low enough to be an impulse buy in India, with delivery fully automated (pay, verify, download, email) so it runs with no manual fulfilment.",
      metric:
        "Landing-page-to-payment conversion. Guardrail: payment failures and 'paid but didn't get it' support requests, which would mean the automated delivery is leaking.",
      status: "Live, taking payments.",
    },
  },
  {
    title: "Issue Check: Photo In, Car Part and Issue Out",
    description:
      "A phone tool for used-car inspectors: send a photo or short video of a car part and get back which part it is and which issue to mark, chosen only from the inspection company's own part and issue list.",
    fullDescription:
      "Issue Check started as a Google Apps Script prototype and was rebuilt as a phone-first web page. An inspector snaps a photo or records up to two minutes of video; the browser downsizes photos and turns video into 6 to 20 frames so every request stays small. Gemini (with Claude as a fallback) identifies the part and the issue, but may only answer from a fixed list of 379 parts and 1,479 issues, and anything it invents is dropped. Findings draw boxes on the frame they point at. Every finding has Right/Wrong buttons, so each check also builds an accuracy log, and a shareable history page shows every check with its photos, boxes, answers and verdicts, searchable and filterable. The part/issue list is company data, so it lives in the database, not in the public code.",
    tags: ["Side Project", "Tool", "AI/ML"],
    href: "/issue-check",
    linkLabel: "Open Issue Check →",
    slug: "issue-check",
    pm: {
      users:
        "Field inspectors who know a part looks wrong but lose time finding the exact checklist item for it among nearly 1,500 issues.",
      approach:
        "Constrain the model to the company's own taxonomy instead of letting it describe damage freely, so its answer maps one-to-one onto what the inspector has to mark, and log every verdict so accuracy is measured rather than assumed.",
      metric:
        "Share of findings rated Right. Guardrail: time per check, since a correct answer that is slower than scrolling the list doesn't help.",
      status: "Live as an internal tool. Access may be gated by a shared code.",
    },
  },
  {
    title: "Claude Limits: A Widget That Rings When Your Limit Resets",
    description:
      "An Android home-screen widget showing your Claude subscription's 5-hour and weekly usage limits, which rings like an alarm clock the moment a window resets.",
    fullDescription:
      "Anthropic publishes no API for subscription usage limits, so Claude Limits reads the same data claude.ai's own usage page does: you sign in to claude.ai inside the app once, and it replays the usage request with that session. The widget shows the 5-hour session window and the weekly cap as two bars, each with a percentage, a countdown and the reset time, and refreshes every 15 minutes in the background. At each rollover it plays the alarm ringtone on loop with a full-screen Dismiss screen over the lock screen, the same alarm stack as the Reminders app. It survives reboots and time-zone changes, keeps showing the last good reading if a refresh fails, and silently re-solves Cloudflare challenges when you switch networks. Built in Kotlin with WorkManager, exact alarms and Keystore-backed session storage; the APK is built and published automatically on every commit.",
    tags: ["Side Project", "Android App", "AI-Built"],
    href: "https://productwithrohan.online/downloads/ClaudeLimits.apk",
    external: true,
    linkLabel: "Download the app →",
    slug: "claude-limits",
    pm: {
      users:
        "Heavy Claude subscribers who hit the 5-hour limit and either keep checking the usage page or miss the moment it resets.",
      approach:
        "Turn a number you have to go and look up into an alarm that comes to you. No computer and no token to copy: the session lives on the phone.",
      metric:
        "Time from a reset to the next Claude session. Guardrail: how often the widget shows stale data, since the source is undocumented and can break without notice.",
      status: "Live as an APK. Depends on an undocumented endpoint, so it can break whenever claude.ai changes.",
    },
  },
  {
    title: "Open Studio: A Free Creative and Work Suite in the Browser",
    description:
      "Thirteen apps in one browser suite: stand-ins for Photoshop, Illustrator, Premiere Pro, Lightroom, After Effects, InDesign and Acrobat, plus Word, Excel and PowerPoint editors, an Office viewer, OCR and zip tools. Files are never uploaded.",
    fullDescription:
      "Inspired by ArtCraft's open-source push to replace Adobe's subscriptions, Open Studio covers the everyday workflow of each app in Adobe's core suite. Photo: layers with blend modes, brush, eraser, text, crop and editable adjustments. Vector: pen and pencil, shapes, gradients, alignment and pathfinder booleans, exported as clean SVG. Video: a multi-track timeline with overlays, titles and music, trims, splits, ripple delete, fades and WebM rendering. Develop: a photo library with ratings and picks, plus white balance, tone, a tone curve, an HSL mixer, a histogram and batch export. Motion: keyframed text, shape and image layers with easing and one-click presets. Design: multi-page layouts with margins, columns and snapping, exported as a real text PDF. PDF: merge, reorder, rotate, split, compress, unlock, password-protect, annotate and sign, convert to Word. The work suite ports the Reminders app's Android Works Enabler toolkit to the web: Docs (.docx paragraphs, PDF conversion), Sheets (.xlsx grid that keeps other sheets, formulas and formatting), Slides (.pptx titles and bullets with themes), a read-only Office viewer, Scan (on-device OCR in 12 languages, searchable PDF out) and Zip (browse, preview, extract password-protected zips, create AES zips). No backend, no account, no AI credits.",
    tags: ["Side Project", "Tool", "AI-Built"],
    href: "/projects/studio",
    linkLabel: "Open the studio →",
    slug: "open-studio",
    pm: {
      users:
        "Students, freelancers and small-business owners who need a creative tool a few times a month: too occasional to justify a Creative Cloud subscription, too private to upload to a random web app.",
      approach:
        "Seven apps that share one shell and one set of controls, each scoped to the 80% workflow of its Adobe counterpart and built only on what a browser does well (canvas, SVG, Web Audio, MediaRecorder). No RAW, CMYK or plugins rather than half-built versions of them.",
      metric:
        "Export rate per app: the share of sessions that open a file and download a result. An app people open but don't export from is failing the job it was opened for.",
      status: "Live. Prototype quality: work isn't saved between visits, and each app is a subset of the original.",
    },
  },
  {
    title: "Decision Dice",
    description:
      "A lightweight tool for beating analysis paralysis: enter the options you're torn between, answer a couple of quick questions about your priorities, and get a ranked recommendation with a one-line rationale.",
    fullDescription:
      "Decision Dice solves the problem of analysis paralysis by systematically evaluating your options against your stated priorities. The tool uses a simple questionnaire approach to understand what matters most to you, then applies weighted scoring to provide a clear recommendation. It's available at /projects/decision-dice with a fully interactive interface.",
    tags: ["Side Project", "Tool"],
    href: "/projects/decision-dice",
    slug: "decision-dice",
    pm: {
      users:
        "Anyone stuck between two or three options and going in circles — the tool is built around indecision itself, not a specific domain.",
      approach:
        "Turn vague priorities into a short questionnaire, then apply weighted scoring so the recommendation is explainable, not a coin flip.",
      metric:
        "Whether people who get a recommendation actually go with it — repeat use on the same decision would be a sign the tool isn't trusted yet.",
      status: "Live.",
    },
  },
  {
    title: "Survive as a PM: An Office Comedy Game",
    description:
      "A free phone game about being the only product manager at an invented startup that delivers dhaniya in 7 minutes. Get through 30 days of chats, late calls, sprints and tiny games, and see which of 17 endings you earn.",
    fullDescription:
      "The whole game happens inside the product manager's own phone. Every day brings messages, voice notes, an 11 PM call, a calendar that keeps filling up and a sprint that never fits. Each choice moves four things: users, money, team mood and your own battery, and some choices come back days later. There are about 120 scenes, six tiny games and 17 endings, and every run closes with a performance review card you can share. The company and everyone in it are invented. Some scenes are inspired by true office stories people have shared online, retold in new words. It runs in the browser with no login, keeps sound off until you turn it on, and saves your progress only on your device.",
    tags: ["Side Project", "Game", "AI-Built"],
    href: "/survive-as-a-pm",
    linkLabel: "Play the game →",
    slug: "survive-as-a-pm",
    pm: {
      users:
        "Product managers and the people who work with them, playing on a phone in a five-minute break, plus anyone who has wondered what a PM does all day.",
      approach:
        "Make the phone the whole game. No tutorial and no map: people already know how to open a chat, miss a call and decline an invite, so the first choice comes within seconds.",
      metric:
        "Share of players who start day 1 and reach any ending. Guardrail: second runs, because a comedy that plays the same way twice isn't funny twice.",
      status: "Live.",
    },
  },
  {
    title: "The Chladni Plate: A Physics Toy You Have to Tune",
    description:
      "An interactive simulation of the 1787 experiment where sand on a vibrating steel plate arranges itself into geometric figures. Hunt the dial for 21 hidden resonances, and hear each one as its own musical interval.",
    fullDescription:
      "In 1787 Ernst Chladni sprinkled sand on a metal plate and bowed the edge. At most frequencies nothing happens. At a resonance, the grains flee the parts that are shaking and pile up along the lines that stay perfectly still: a different geometric figure at every resonant frequency. This is that experiment, simulated honestly: 22,000 grains each take a random hop every frame, hop harder where the plate moves more, and only keep the hop if they land somewhere calmer. Nothing draws the pattern. The pattern is what's left over once the grains stop moving. Twenty-one resonances are hidden between 100 and 2200 Hz, and the plate only responds near one, so finding them is the game. Each figure you land on gets logged in a register with a tick mark on the dial so you can return to it. It is also audible: pitch follows the dial and loudness follows the plate's real response, so the tone goes quiet between resonances and blooms about nine times louder as a figure forms. Each figure carries its own interval, derived from the same two whole numbers that determine its shape: 2,1 is an octave, 3,2 a fifth, 4,3 a fourth, and the crowded high modes come out dissonant. Built as a canvas simulation with a cosine lookup table, Metropolis-style acceptance, and a Web Audio voice, holding 60fps in a browser tab.",
    tags: ["Side Project", "AI-Built"],
    href: "/projects/chladni-plate",
    linkLabel: "Open the plate →",
    slug: "chladni-plate",
    pm: {
      users:
        "People curious about physics or generative art who'll spend a few minutes hunting for a hidden pattern, not students needing a rigorous teaching tool.",
      approach:
        "Simulate the real physics (22,000 grains, Metropolis-style acceptance) instead of drawing pre-baked figures, so the shapes are actually earned by tuning the dial.",
      metric:
        "Time on page and how many of the 21 resonances a visitor finds before leaving — a proxy for whether the hunt is actually fun.",
      status: "Live.",
    },
  },
  {
    title: "AI for PMs: From PRD to Prototype",
    description:
      "A self-paced, animated course that teaches product managers how AI products really work, in English and Hindi. Week 1 is free, and the full course is on sale.",
    fullDescription:
      "A six-week course for product managers: how LLMs work, prompting and designing for when the AI is wrong, using your own data, agents and tools, evals, safety and cost, and shipping. Every lesson is a short animated video in English and in Hindi, and each week adds to one build, a support chatbot, so learners finish with a working prototype, an AI PRD and an eval plan. Week 1 is free, and the full course is on sale, with payment and access that run without me.",
    tags: ["Side Project", "AI Education"],
    href: "/course",
    slug: "free-ai-course",
    pm: {
      users:
        "People who want a hands-on, practical way into applied AI/agents without committing to a paid bootcamp upfront — evaluating the format before they'd pay for depth.",
      approach:
        "Give week 1 away in full, so people judge the teaching before they pay, and open the paid weeks one at a time.",
      metric:
        "North star: week-over-week completion curve. A steep drop after week 1 means the format is wrong before the content even gets tested.",
      status: "Live and on sale. Week 1 is free.",
    },
  },
  {
    title: "Commission Payout Automation",
    description:
      "Led automation of commission payouts at a fintech organization across four threads: automated ₹117L+ in monthly payouts plus ₹8.5L+ more across nine products, cut onboarding TAT for new use cases from 30+ to 10 days (67% faster), unlocked ₹5-6L/month by automating reconciliation, and shipped API-based GST invoicing and real-time commission visibility.",
    fullDescription:
      "Led commission-platform automation at a fintech organization across four threads, each taken from pain point to an executed roadmap. Automation — pain point: manual commission processing across products, cross-team payout delays, calculation-error risk, and a ~30-day setup time for new use cases. Executed: automated payouts for kids' savings account, AEPS Mini Statement, Current A/c, DBT, IDC and UPI CWW (₹117L+ a month), then Soundbox (₹8L/mo), BBPS (₹50K/mo) and a new Debit Card for Minor product (₹8.5L+ a month more); a new self-serve setup flow cut onboarding TAT for a new use case from 30+ days to 10 (67% faster). Reconciliation — pain point: FULFILMENT_PENDING transactions required manual reconciliation and delayed payouts. Executed: automated that reconciliation, unlocking ₹5-6L in monthly payouts. GST & Invoicing — pain point: manual GST invoice upload with limited commission-tracking visibility. Executed: API-based invoice upload on the partner portal plus invoice status and reference-number visibility in the partner app, covering 14K+ users and ₹114.5Cr+ in payout records. Visibility — pain point: limited commission visibility for RET/DIST users. Executed: real-time commission visibility at the moment of transaction, with bonus earnings surfaced, so users see projected, normal and extra commissions before payout instead of after.",
    tags: ["Product Case Study"],
    href: "/projects/commission-payout-automation",
    linkLabel: "View detailed case study →",
    featured: true,
    slug: "commission-payout-automation",
    pm: {
      users:
        "Retailers and distributors receiving commission payouts, plus the internal ops team that was hand-processing calculations and payouts before automation.",
      approach:
        "Track the work as four parallel threads (Automation, Reconciliation, GST & Invoicing, Visibility), sequenced by dependency — automate the highest-payout products first, since the GST and visibility work downstream was only worth building once the payout numbers under it were trustworthy.",
      metric:
        "North star: share of monthly commission payouts processed without manual intervention. Guardrail: onboarding TAT for a new product (30+→10 days) — automation that takes a month to extend to the next product isn't actually solving the manual-effort problem.",
      status:
        "Delivered. All four threads shipped: automation across nine products, FULFILMENT_PENDING reconciliation, API-based GST invoicing, and real-time commission visibility.",
    },
  },
  {
    title: "This Portfolio Site: Built with AI, No Code Written",
    description:
      "Designed and shipped this entire site (Next.js + Tailwind) by directing Claude end-to-end, from spec and content to layout, styling, and deployment, without writing a single line of code myself.",
    fullDescription:
      "This entire portfolio site was built without writing any code myself. I used Claude to design the spec, create the layout, implement styling with Tailwind, and deploy to Vercel. This demonstrates how product managers can leverage AI to ship functional products independently, from concept to production: a hands-on look at how PMs can use AI to ship product themselves.",
    tags: ["Side Project", "AI-Built"],
    slug: "portfolio-site",
  },
];
