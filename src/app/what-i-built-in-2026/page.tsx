import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const TITLE = "What I built in 2026";
const DESCRIPTION =
  "What Rohan Khullar worked on in 2026: launches at an automotive marketplace, onboarding and re-KYC at a payments bank, and five products of his own, built with AI.";
const PATH = "/what-i-built-in-2026";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: `${TITLE} | Rohan Khullar`,
  description: DESCRIPTION,
  openGraph: {
    images: ["/og"],
    type: "website",
    url: `https://productwithrohan.online${PATH}`,
    title: TITLE,
    description: DESCRIPTION,
  },
};

type Item = {
  when: string;
  title: string;
  what: string;
  part: string;
  stands: string;
  stats?: { value: string; label: string }[];
  links: { href: string; label: string }[];
  image?: { src: string; alt: string };
};

// Rules for this page: no employer or competitor names, no prices, and only
// work numbers that are already public on this site.
const AT_WORK: Item[] = [
  {
    when: "Since September 2026",
    title: "Leads, ads and AI for a car and bike research platform",
    what: "I joined an automotive marketplace in September and now own how its research platform earns. Buyers use it to choose a car or bike. Carmakers, dealers and advertisers pay to reach them.",
    part: "I shipped behavioural leads, an upgraded lead form, an Ask AI assistant, click-to-call with IVR, a bot that helps buyers convert, and ad slots. Before that, on the inspection team, I shipped the pre-delivery inspection report and AI inspection automation.",
    stands: "Live. It's too early for results I can share.",
    links: [{ href: "/#experience", label: "See the role" }],
  },
  {
    when: "July 2022 to September 2026",
    title: "Onboarding and re-KYC for 600K+ merchants and retailers",
    what: "I finished four years at a payments bank this September. I owned the platform that brings merchants and retailers on board and keeps their KYC up to date. These results cover my whole time there, not only 2026.",
    stats: [
      { value: "5% → 50%", label: "finished re-KYC without help" },
      { value: "50% → 2%", label: "shop photos rejected" },
      { value: "50% → 73%", label: "onboarding conversion" },
    ],
    part: "I led the diagnosis and the fixes with engineering, design and operations. We repaired the broken screens first and left the redesign for later.",
    stands: "Shipped. Half of retailers still needed help with re-KYC, so I don't call it solved.",
    links: [
      { href: "/projects/rekyc-funnel", label: "Read the re-KYC case study" },
      { href: "/projects/individual-onboarding-journey", label: "See the onboarding work" },
    ],
  },
];

const ON_MY_OWN: Item[] = [
  {
    when: "October 2026",
    title: "Open Studio",
    what: "Thirteen free apps that run in your browser. You can edit photos, video, PDFs, Word files and spreadsheets, with no account. Your files never leave your device.",
    part: "I kept each app to the everyday jobs, and left out what a browser can't do well, like RAW photos and plugins.",
    stands: "Live and free. Your work isn't saved between visits, so export before you close the tab.",
    links: [{ href: "/projects/studio", label: "Open the studio" }],
  },
  {
    when: "Since June 2026",
    title: "Product With Rohan",
    what: "This site, where I teach product management. It has 17 company teardowns, a five-volume handbook with 93 chapters, and a six-week AI course with 30 short lessons in English and Hindi.",
    part: "I planned the site, the handbook and the course, and set up payments and delivery so a buyer doesn't have to wait for me.",
    stands: "Live. The teardowns and week 1 of the course are free. The last three course weeks open by 15 January 2027.",
    links: [
      { href: "/productshot/teardowns", label: "Read the teardowns" },
      { href: "/course", label: "Try the free lessons" },
      { href: "/handbook", label: "See the handbook" },
    ],
  },
  {
    when: "November 2026",
    title: "SMS Sorter",
    what: "An Android app that files your SMS into Personal, Transactions and Promotions, and turns bills and train tickets into reminders. I made it because Microsoft's SMS Organizer closes on 17 January 2027.",
    part: "I chose to sort by the sender code that Indian telecom rules already put on business messages, so most of the sorting needs no guessing. Everything stays on the phone.",
    stands: "Free to download. The sorting rules pass their automated tests, but the app still needs a full test on real phones.",
    links: [{ href: "/projects/sms-sorter", label: "See SMS Sorter" }],
  },
  {
    when: "Since July 2026",
    title: "Reminders",
    what: "An Android app that rings like an alarm and keeps coming back until you tap Done.",
    part: "I built it around one idea: ignoring a reminder should be more work than doing the thing. It also sends notifications to a Noise smartwatch, which meant working out the watch's private Bluetooth protocol.",
    stands: "Live on Android. The watch link is tested on one model, the ColorFit Pulse 2 Max.",
    links: [{ href: "/projects/reminders-app", label: "See Reminders" }],
  },
  {
    when: "December 2026",
    title: "Survive as a PM",
    what: "A free phone game about being the only product manager at a startup that delivers dhaniya in 7 minutes. You get 30 days, and 17 ways it can end.",
    part: "I made the phone the whole game. You already know how to open a chat and miss a call, so there's no tutorial.",
    stands: "Live. It runs in the browser with no login.",
    links: [{ href: "/survive-as-a-pm", label: "Play the game" }],
    image: {
      src: "/survive-as-a-pm/card.png",
      alt: "Title card of the game Survive as a PM: a startup office, a chai stall and a giant pot of dhaniya",
    },
  },
];

function ItemBlock({ item }: { item: Item }) {
  return (
    <article className="border-t border-slate-200 py-10 dark:border-slate-700">
      <p className="text-sm text-slate dark:text-slate-400">{item.when}</p>
      <h3 className="mt-1 text-xl font-bold text-navy dark:text-white sm:text-2xl">{item.title}</h3>
      <p className="mt-3 leading-relaxed text-slate dark:text-slate-400">{item.what}</p>

      {item.stats && (
        <dl className="mt-6 grid gap-4 rounded-xl border border-slate-200 p-5 dark:border-slate-700 sm:grid-cols-3">
          {item.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-slate dark:text-slate-400">{s.label}</dt>
              <dd className="whitespace-nowrap text-2xl font-bold text-navy dark:text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {item.image && (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          width={1200}
          height={630}
          sizes="(min-width: 768px) 720px, 100vw"
          className="mt-6 h-auto w-full rounded-xl"
        />
      )}

      <p className="mt-5 leading-relaxed text-slate dark:text-slate-400">
        <strong className="font-semibold text-navy dark:text-white">My part:</strong> {item.part}
      </p>
      <p className="mt-3 leading-relaxed text-slate dark:text-slate-400">
        <strong className="font-semibold text-navy dark:text-white">Where it stands:</strong> {item.stands}
      </p>

      <ul className="mt-4 flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-x-6">
        {item.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-2 font-semibold text-accent hover:underline">
              {l.label} →
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function BuiltIn2026Page() {
  return (
    <main className="flex-1 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-navy dark:text-white sm:text-4xl">{TITLE}</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate dark:text-slate-400">
          I&apos;m Rohan Khullar, a product manager in Gurugram. In 2026 I moved from a payments
          bank to an automotive marketplace, and used AI to build five products of my own. You can open all five.
        </p>

        <section className="mt-14">
          <h2 className="mb-6 text-2xl font-bold text-navy dark:text-white">At work</h2>
          {AT_WORK.map((item) => (
            <ItemBlock key={item.title} item={item} />
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-navy dark:text-white">On my own, with AI</h2>
          <p className="mb-6 mt-3 leading-relaxed text-slate dark:text-slate-400">
            Claude wrote most of the code in this section. I decided what to make, directed the build
            and chose what to ship. The handbook, the teardowns and the lessons were written with AI help too,
            and the lesson voices are AI-generated.
          </p>
          {ON_MY_OWN.map((item) => (
            <ItemBlock key={item.title} item={item} />
          ))}
        </section>

        <div className="border-t border-slate-200 pt-10 dark:border-slate-700">
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects/all"
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent dark:bg-slate-700 dark:hover:bg-accent"
            >
              See all my projects
            </Link>
            <Link
              href="/#contact"
              className="rounded-full border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent dark:border-slate-500 dark:text-white dark:hover:border-accent"
            >
              Get in touch
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate dark:text-slate-400">
            Counts and status are as of 31 December 2026.
          </p>
        </div>
      </div>
    </main>
  );
}
