import Link from "next/link";
import { Metadata } from "next";
import EnquiryLossCalculator from "@/components/EnquiryLossCalculator";

const pageTitle = "AI & WhatsApp Automation Services, Gurugram | Rohan Khullar";
const pageDescription =
  "WhatsApp automation, AI chatbots and lead follow-up for clinics, coaching institutes, real estate brokers and D2C brands in Gurugram and Delhi NCR. Fixed prices from ₹14,999.";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "AI automation services",
    "AI automation agency Gurugram",
    "WhatsApp automation",
    "WhatsApp chatbot for business",
    "WhatsApp Business API setup",
    "AI chatbot for clinics",
    "WhatsApp automation for coaching institutes",
    "real estate lead follow-up automation",
    "lead management automation",
    "WhatsApp payment reminder automation",
    "WhatsApp appointment reminders",
    "n8n automation",
    "small business automation India",
    "Delhi NCR",
  ],
  openGraph: {
    images: [{ url: "/og/services", width: 1200, height: 630, alt: "AI and WhatsApp automation for small businesses" }],
    type: "website",
    url: "https://productwithrohan.online/services",
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og/services"],
  },
};

const enquiryHref =
  "mailto:rohankhullar24@gmail.com?subject=" + encodeURIComponent("Free Missed-Enquiry Check");

const whatsappHref =
  "https://wa.me/918982305748?text=" +
  encodeURIComponent("Hi Rohan, I saw your AI automation services page and want to know more.");

const segments = [
  {
    name: "Clinics",
    detail: "WhatsApp booking for dental, skin and physio clinics",
    leak: "Missed calls, late replies and no-show appointments.",
    fix: "Instant replies, booking, reminders and review requests.",
  },
  {
    name: "Coaching institutes",
    detail: "Admission enquiries for tuition, test prep and skill classes",
    leak: "Admission-season enquiries that nobody has time to answer.",
    fix: "Answers on fees and batches, demo-class booking and follow-ups.",
  },
  {
    name: "Real estate brokers",
    detail: "Lead follow-up for portal, ad and walk-in leads",
    leak: "Leads go cold within hours of the first enquiry.",
    fix: "A reply in minutes, qualifying questions and site-visit booking.",
  },
  {
    name: "D2C brands",
    detail: "WhatsApp support for brands selling online and on Instagram",
    leak: "Order questions and abandoned carts pile up.",
    fix: "Order updates, a FAQ assistant, and cart and review nudges.",
  },
  {
    name: "Salons, gyms and cafes",
    detail: "Businesses that live on repeat customers",
    leak: "Regulars drift away without anyone noticing.",
    fix: "Reminders, renewals and offers to past customers.",
  },
];

const packages = [
  {
    name: "Lead Catcher",
    price: "₹29,999",
    founding: "₹17,999",
    time: "Live in 7 to 10 days",
    bestFor: "Your first automation, for one lead source.",
    items: [
      "Leads from WhatsApp, your website form and one ad or portal source, collected in one sheet or CRM",
      "An instant WhatsApp reply from templates you approve",
      "A 3-step follow-up for leads who don't reply",
      "A daily lead summary on WhatsApp",
      "14 days of fixes after launch",
    ],
  },
  {
    name: "AI Front Desk",
    price: "₹74,999",
    founding: "₹44,999",
    time: "Live in 3 weeks",
    bestFor: "Businesses with daily enquiries and bookings.",
    featured: true,
    items: [
      "Everything in Lead Catcher, for up to 3 lead sources",
      "An AI assistant trained on your prices, timings and FAQs, with handoff to your staff",
      "Qualifying questions and lead scoring",
      "Appointments, demos or site visits booked into Google Calendar, with reminders",
      "A Google review request after each visit",
      "A weekly report on leads, replies and bookings",
      "30 days of fixes after launch",
      "First month of the Care plan free (₹7,999)",
    ],
  },
  {
    name: "Business Autopilot",
    price: "₹1,49,999",
    founding: "₹89,999",
    time: "Live in 5 weeks",
    bestFor: "Owners who want leads, bookings and reporting handled.",
    items: [
      "Everything in AI Front Desk, for all your lead sources",
      "An AI assistant that replies in English, Hindi and Hinglish",
      "Rescheduling and no-show follow-up",
      "Re-engagement of old leads and past customers",
      "Weekly posting to Instagram and your Google Business Profile from a calendar you approve",
      "A weekly owner report from your sales and leads data",
      "2 custom workflows of your choice",
      "30 days of fixes, then the first month of the Grow plan free",
    ],
  },
];

const quickStarts = [
  {
    name: "WhatsApp Lead Reply Bot",
    price: "₹14,999",
    time: "Live in 5 working days",
    bestFor: "Brokers, coaching institutes and clinics whose enquiries arrive on WhatsApp.",
    items: [
      "An instant reply to every new WhatsApp enquiry, from templates you approve",
      "Quick-reply buttons for your 5 most common questions, like prices, timings and location",
      "Each lead's name, need and number saved to one Google Sheet",
      "One follow-up 24 hours later to leads who go quiet",
      "An after-hours reply that says when your team will call back",
      "14 days of fixes after launch",
    ],
    provide: "Your WhatsApp Business number, your 5 common questions and answers, and your business hours.",
  },
  {
    name: "Appointment Reminder and Review Booster",
    price: "₹17,999",
    time: "Live in 7 working days",
    bestFor: "Clinics, salons, gyms and coaching institutes that lose money to no-shows.",
    items: [
      "Bookings read from your Google Calendar or a Google Sheet",
      "A WhatsApp reminder 24 hours before, with Confirm and Reschedule buttons",
      "A second reminder 2 hours before, with your address and map link",
      "Reschedule requests sent straight to your staff",
      "A message to no-shows offering a new slot",
      "A Google review request after each visit",
      "A weekly summary of visits, no-shows and review requests",
      "14 days of fixes after launch",
    ],
    provide: "Your WhatsApp Business number, where your bookings live today, and your Google review link.",
  },
  {
    name: "Payment Reminder Flow",
    price: "₹19,999",
    time: "Live in 7 working days",
    bestFor: "Coaching institutes, gyms, salons and service firms that chase dues every month.",
    items: [
      "A Google Sheet of who owes what and when, or an export from Tally, Vyapar or Zoho Books",
      "WhatsApp reminders 3 days before the due date, on the day, and 3 and 7 days after",
      "Each reminder carries the customer's name, the amount and your own UPI or Razorpay link",
      "Reminders stop as soon as your staff mark a payment as received",
      "A Monday summary of who is overdue and by how much",
      "Up to 500 customers on the list",
      "14 days of fixes after launch",
    ],
    provide: "Your WhatsApp Business number, your dues list, and your own payment link. Payments go straight to you.",
  },
];

const carePlans = [
  {
    name: "Care",
    price: "₹7,999 / month",
    items: [
      "Monitoring, with fixes within 2 working days",
      "Up to 2 small changes a month, such as a new reply, FAQ or price update",
      "A monthly health check",
    ],
  },
  {
    name: "Grow",
    price: "₹19,999 / month",
    items: [
      "Everything in Care",
      "One new automation or major change each month",
      "AI reply tuning from your real chats",
      "A monthly results report with one improvement idea",
    ],
  },
];

const steps = [
  {
    title: "A free Missed-Enquiry Check",
    body: "On a 20-minute call we look at your last 30 days of WhatsApp chats together and count the enquiries that waited more than an hour or got no reply. Then I suggest the smallest setup that fixes it.",
  },
  {
    title: "A fixed quote",
    body: "You get one price, one scope and one go-live date in writing. You pay 50% to start and the other 50% only after you've seen it work.",
  },
  {
    title: "Build and test",
    body: "I build on your own WhatsApp number and accounts, and test every reply with you before customers see it.",
  },
  {
    title: "Go live",
    body: "Your team gets a short walkthrough, and I watch the first weeks closely and fix anything that needs it.",
  },
];

const proof = [
  {
    title: "Automated content pages",
    body: "My own Instagram and YouTube pages research, create and post every day on a schedule, with no manual work.",
    href: "https://www.instagram.com/product.with.rohan/",
    linkLabel: "See @product.with.rohan",
  },
  {
    title: "SMS Sorter",
    body: "An Android app I built solo that sorts bank alerts, OTPs and promotions, and turns bills and train trips into reminders.",
    href: "/projects/sms-sorter",
    linkLabel: "Read the case study",
  },
  {
    title: "Daily research digests",
    body: "Scheduled jobs that search the web, filter what matters and email a ready-to-read digest every morning.",
  },
  {
    title: "Product background",
    body: "4+ years as a product manager on a merchant platform serving 600K+ businesses, so I start from your process, not the tech.",
  },
];

const faqs = [
  {
    q: "What else will I pay for?",
    a: "The WhatsApp Business platform (about ₹1,000 to ₹3,000 a month on entry plans), Meta's message fees, and AI usage, which is usually under ₹2,000 a month for a small business. These go on your own accounts, so you always own your number, your data and your bills.",
  },
  {
    q: "Do I need a new WhatsApp number?",
    a: "Usually not. Your existing business number can be moved to the WhatsApp Business Platform. I'll tell you on the first call if anything about your number needs to change.",
  },
  {
    q: "Will the AI say something wrong to my customers?",
    a: "It answers only from the prices, timings and FAQs you approve, and hands the chat to your staff when it isn't sure. You review its replies before launch.",
  },
  {
    q: "Who owns the setup?",
    a: "You do. Everything runs on your accounts, and you get the logins and a written handover at go-live.",
  },
];

const priceNumber = (price: string) => price.replace(/[^0-9]/g, "");

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Product with Rohan: AI and WhatsApp automation",
  url: "https://productwithrohan.online/services",
  description: pageDescription,
  email: "rohankhullar24@gmail.com",
  telephone: "+91-8982305748",
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
  areaServed: [
    { "@type": "City", name: "Gurugram" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" },
  ],
  founder: { "@type": "Person", name: "Rohan Khullar", url: "https://productwithrohan.online" },
  priceRange: "₹7,999 to ₹1,49,999",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI automation packages and care plans",
    itemListElement: [
      ...packages.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.bestFor,
        price: priceNumber(p.price),
        priceCurrency: "INR",
      })),
      ...quickStarts.map((q) => ({
        "@type": "Offer",
        name: q.name,
        description: q.bestFor,
        price: priceNumber(q.price),
        priceCurrency: "INR",
      })),
      ...carePlans.map((c) => ({
        "@type": "Offer",
        name: `${c.name} care plan`,
        price: priceNumber(c.price),
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: priceNumber(c.price),
          priceCurrency: "INR",
          unitCode: "MON",
        },
      })),
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-white dark:bg-slate-950 px-6 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          AI and WhatsApp automation services · Gurugram and Delhi NCR
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          Never miss an enquiry again
        </h1>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">
          Your AI front desk on WhatsApp answers every enquiry in under a minute, books visits
          into your calendar and follows up, day and night. Live in 3 weeks. Fixed price. You own
          it.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={enquiryHref}
            className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Book a free Missed-Enquiry Check
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
          <a
            href="#packages"
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-5 py-3 text-sm font-semibold text-navy dark:text-white transition-colors hover:border-accent"
          >
            See packages
          </a>
        </div>

        <section id="offer" className="mt-16 scroll-mt-24 rounded-xl border border-accent bg-white p-6 dark:bg-slate-900 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">The main offer</p>
          <h2 className="mt-1 text-2xl font-semibold text-navy dark:text-white">AI Front Desk</h2>
          <p className="mt-2 text-navy dark:text-white">
            <span className="text-2xl font-semibold">₹44,999</span>{" "}
            <span className="text-slate line-through dark:text-slate-500">₹74,999</span>{" "}
            <span className="text-sm text-slate dark:text-slate-400">
              founding price for the first 3 businesses · live in 3 weeks
            </span>
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy dark:text-white">
                Everything you get
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                <li>An AI assistant that knows your prices, timings and FAQs, and hands over to your staff when it&apos;s unsure</li>
                <li>Up to 3 enquiry sources in one place</li>
                <li>Bookings straight into your Google Calendar, with reminders</li>
                <li>A Google review request after every visit</li>
                <li>A weekly report of every enquiry</li>
                <li>30 days of free fixes</li>
                <li>You own it: your accounts, your logins and a written handover</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy dark:text-white">Bonuses</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                <li>A free Missed-Enquiry Check on our first call</li>
                <li>30 ready replies written for your business, for you to approve</li>
                <li>A Google review QR poster for your counter</li>
                <li>A staff training video on taking over a chat</li>
                <li>First month of the Care plan free (₹7,999)</li>
              </ul>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-navy dark:text-white">
                My promise
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                <li>You pay half to start, and the second half only after you&apos;ve watched it answer enquiries on your own number.</li>
                <li>
                  If it isn&apos;t live by the date in your quote because of a delay on my side, your next month of
                  Care is free. Delays from late information or Meta&apos;s approval don&apos;t count.
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate dark:text-slate-400">
            <b className="text-navy dark:text-white">Why only 3:</b> the founding price is for my first 3
            clients, and I take on only 2 new builds a month.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={enquiryHref}
              className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Book a free Missed-Enquiry Check
            </a>
            <a
              href="#quick-start"
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-5 py-3 text-sm font-semibold text-navy dark:text-white transition-colors hover:border-accent"
            >
              Just starting? See the ₹14,999 Lead Reply Bot
            </a>
          </div>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            The Lead Reply Bot&apos;s full price counts toward AI Front Desk if you move up within 60 days.
          </p>
        </section>

        <section className="mt-10">
          <EnquiryLossCalculator />
          <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
            If the yearly number is bigger than the one-time price, the setup pays for itself.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Who I build WhatsApp automation for
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-400">
            Owner-run businesses in Gurugram and Delhi NCR that get 50 or more enquiries a month on
            WhatsApp, Instagram or their website, and lose some because nobody replies fast enough.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <h3 className="text-base font-semibold text-navy dark:text-white">{s.name}</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">{s.detail}</p>
                <p className="mt-3 text-sm text-slate dark:text-slate-400">
                  <b className="text-navy dark:text-white">The leak:</b> {s.leak}
                </p>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">
                  <b className="text-navy dark:text-white">The fix:</b> {s.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="packages" className="mt-16 scroll-mt-24">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            AI automation packages and pricing
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-400">
            One-time, fixed prices in INR. You pay 50% to start and 50% only after you&apos;ve seen it
            work on your own number.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-xl border bg-white dark:bg-slate-900 p-6 ${
                  p.featured
                    ? "border-accent"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {p.featured && (
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    Most popular fit
                  </p>
                )}
                <h3 className="mt-1 text-lg font-semibold text-navy dark:text-white">{p.name}</h3>
                <p className="mt-2 text-2xl font-semibold text-navy dark:text-white">{p.price}</p>
                <p className="text-xs text-accent">
                  Founding price {p.founding} for the first 3 clients
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{p.time}</p>
                <p className="mt-3 text-sm text-slate dark:text-slate-400">{p.bestFor}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl bg-slate-50 dark:bg-slate-900 p-4 text-sm text-slate dark:text-slate-400">
            <b className="text-navy dark:text-white">Founding clients:</b> my first 3 clients get
            40% off Lead Catcher, AI Front Desk or Business Autopilot, in return for a written
            testimonial, permission to share results and a 15-minute feedback call.
          </p>
        </section>

        <section id="quick-start" className="mt-16 scroll-mt-24">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Quick Start automations: one job, done well
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-400">
            Not ready for a full package? Start with one automation at a fixed price, with the same
            terms: 50% to start and 50% when it goes live, on your own accounts. If you move up to
            any package within 60 days of go-live, the full Quick Start price counts toward it.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {quickStarts.map((q) => (
              <div
                key={q.name}
                className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <h3 className="text-lg font-semibold text-navy dark:text-white">{q.name}</h3>
                <p className="mt-2 text-2xl font-semibold text-navy dark:text-white">{q.price}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{q.time}</p>
                <p className="mt-3 text-sm text-slate dark:text-slate-400">{q.bestFor}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                  {q.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
                  <b className="text-navy dark:text-white">You provide:</b> {q.provide}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
            Live times count from when your WhatsApp number and message templates are approved.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Monthly care plans</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-400">
            Keep things running and improving after launch. Care plans start after the free fixes
            period, with a 3-month minimum, and are optional on Quick Start automations.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {carePlans.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <h3 className="text-lg font-semibold text-navy dark:text-white">{c.name}</h3>
                <p className="mt-1 text-xl font-semibold text-navy dark:text-white">{c.price}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-lg font-semibold text-navy dark:text-white">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-navy dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="text-lg font-semibold text-navy dark:text-white">What I&apos;ve built</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-400">
            I build and run automations like these for myself every day.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {proof.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <h3 className="text-base font-semibold text-navy dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">{p.body}</p>
                {p.href &&
                  (p.href.startsWith("/") ? (
                    <Link href={p.href} className="mt-3 inline-block text-sm text-accent hover:underline">
                      {p.linkLabel} →
                    </Link>
                  ) : (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm text-accent hover:underline"
                    >
                      {p.linkLabel} →
                    </a>
                  ))}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Common questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-sm font-semibold text-navy dark:text-white">{f.q}</h3>
                <p className="mt-1 max-w-3xl text-sm text-slate dark:text-slate-400">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="mt-16 rounded-xl bg-navy dark:bg-slate-900 p-8 text-center"
        >
          <h2 className="text-2xl font-semibold text-white">Let&apos;s fix your enquiry leak</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Tell me what your business does and where your enquiries come from. I reply within
            one working day. I take on 2 new builds a month.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href={enquiryHref} className="text-slate-300 hover:text-accent">
              <span className="block text-xs uppercase tracking-widest text-slate-500">Email</span>
              rohankhullar24@gmail.com
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-accent"
            >
              <span className="block text-xs uppercase tracking-widest text-slate-500">WhatsApp</span>
              +91-8982305748
            </a>
            <a href="tel:+918982305748" className="text-slate-300 hover:text-accent">
              <span className="block text-xs uppercase tracking-widest text-slate-500">Phone</span>
              +91-8982305748
            </a>
            <a
              href="https://www.linkedin.com/in/rohankhullar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-accent"
            >
              <span className="block text-xs uppercase tracking-widest text-slate-500">LinkedIn</span>
              linkedin.com/in/rohankhullar
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
