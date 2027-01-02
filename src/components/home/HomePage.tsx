import Link from "next/link";
import { homeHighlights, type HomeHighlight } from "@/lib/home-highlights";
import { projects } from "@/lib/projects";
import { COURSE } from "@/lib/course/content";
import { coursePriceInr, getKit, handbookPriceInr, kitOffer, kitPage } from "@/lib/kits-catalog";
import { anek, rupee } from "./fonts";
import Motion from "./Motion";
import "./home.css";
import Stage, { Count, Switch } from "./Stage";
import { HEAP, HERO, LEADS, PAYOUTS, REKYC, TEST } from "./rails";
import { anchorLinks, contacts, externalLinks, pageLinks, roles, SHORT_NAMES, skillGroups } from "./content";
import MarbleSwitch from "@/components/MarbleSwitch";

const MENU = [...anchorLinks, ...pageLinks, ...externalLinks];

const nameOf = new Map(projects.map((p) => [p.slug, SHORT_NAMES[p.slug] ?? p.title.split(":")[0]]));
const highlight = (id: string) => homeHighlights.find((h) => h.id === id) as HomeHighlight;
const inr = (v: number) => `₹${v.toLocaleString("en-IN")}`;

function To({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>;
  const out = href.startsWith("http");
  return (
    <a href={href} className={className} target={out ? "_blank" : undefined} rel={out ? "noopener noreferrer" : undefined}>
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="hp-head">
      <a href="#top" className="hp-logo">Product <span>with Rohan</span></a>
      <nav className="hp-nav" aria-label="Main">
        {MENU.map((m) => <To key={m.href} href={m.href}>{m.label}</To>)}
      </nav>
      <MarbleSwitch on className="hp-look" />
      <details className="hp-menu">
        <summary aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </summary>
        <nav aria-label="Main, phone">
          {MENU.map((m) => <To key={m.href} href={m.href}>{m.label}</To>)}
        </nav>
      </details>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hp-hero hp-scene">
      <i className="hp-leaf hp-leaf-1" aria-hidden="true" />
      <i className="hp-leaf hp-leaf-2" aria-hidden="true" />
      <div className="hp-hero-stage">
        <div className="hp-hero-count"><Count from={50} to={73} label="in 100 finished signing up" /></div>
        <Stage mode="jump" views={HERO} from={50} to={73} colours={[0, 3, 2, 4, 1, 5]} />
        <div className="hp-hero-switch"><Switch name="signup" legend="The sign-up journey" /></div>
      </div>
      <div className="hp-hero-text">
        <p className="hp-name">Rohan Khullar, product manager</p>
        <h1>I find where people drop off and close the <span className="hp-gapword">gap</span>.</h1>
        <p className="hp-lead">
          Each marble is a shopkeeper signing up with a payments bank. Half fell out before the end. I rebuilt the
          journey, and 73 in 100 made it.
        </p>
        <div className="hp-cta">
          <Link href="/ai-pm-test" className="hp-btn">Take the free AI PM test</Link>
          <a href="#projects" className="hp-link">See my work</a>
        </div>
      </div>
    </section>
  );
}

function Cases({ h }: { h: HomeHighlight }) {
  return (
    <ul className="hp-cases">
      {h.includes.map((slug) => (
        <li key={slug}><Link href={`/projects/${slug}`}>{nameOf.get(slug) ?? slug}</Link></li>
      ))}
    </ul>
  );
}

function Facts({ items }: { items: string[] }) {
  return <ul className="hp-facts">{items.map((m) => <li key={m}>{m.replace(" → ", " to ")}</li>)}</ul>;
}

/** 288 painted strokes: three days, counted in quarter-hours. */
function Tally() {
  const strokes: string[] = [];
  let seed = 5;
  const j = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296 - 0.5) * 2;
  for (let i = 1; i < 288; i++) {
    const col = i % 36, row = Math.floor(i / 36), x = 6 + col * 9.6 + Math.floor(col / 4) * 4.5, y = 8 + row * 24;
    strokes.push(`M${(x + j()).toFixed(1)} ${(y + j()).toFixed(1)}L${(x + j() * 1.4).toFixed(1)} ${(y + 16 + j()).toFixed(1)}`);
  }
  return (
    <div className="hp-tally hp-scene">
      <svg viewBox="0 0 390 204" role="img" aria-label="288 small strokes, one for each quarter-hour in three days. One of them is red.">
        <path className="hp-tally-old" d={strokes.join("")} />
        <path className="hp-tally-one" d="M6.4 8.2L5.8 24" />
      </svg>
      <p>
        Getting a new shop verified took <b>3 days</b>, which is all 288 quarter-hours on this wall. I brought it down
        to <b className="hp-red">one of them</b>: 15 minutes.
      </p>
    </div>
  );
}

function Work() {
  const a = highlight("onboarding"), b = highlight("growth"), c = highlight("payments"), d = highlight("monetization");
  return (
    <section id="projects" className="hp-work">
      <div className="hp-wrap hp-intro">
        <h2>My work, drawn to scale</h2>
      </div>

      <article className="hp-wrap hp-now">
        <div>
          <p className="hp-tag">{d.label.replace("Work · ", "").replace(" · ", ", ").toLowerCase().replace(/^a/, "A")}</p>
          <h3>{d.title}</h3>
        </div>
        <div>
          <p>{d.outcome}</p>
          <Facts items={d.metrics} />
          <a href="#experience" className="hp-link">See the role</a>
        </div>
      </article>

      <p className="hp-wrap hp-scale">
        In fintech, each gap is as wide as the share of people who were lost. Switch between before and after to see
        what changed.
      </p>

      <article className="hp-row hp-scene">
        <div className="hp-row-stage">
          <div className="hp-row-count"><Count from={5} to={50} label="in 100 finished re-KYC alone" /></div>
          <Stage mode="jump" views={REKYC} from={5} to={50} colours={[1, 5, 0, 2]} />
        </div>
        <div className="hp-row-text">
          <Switch name="rekyc" legend="Re-KYC" />
          <h3>{a.title}</h3>
          <p>{a.outcome}</p>
          <Facts items={a.metrics.filter((m) => !/^(5%|50%|3 days)/.test(m))} />
          <Cases h={a} />
        </div>
      </article>
      <div className="hp-wrap"><Tally /></div>

      <article className="hp-row hp-row-flip hp-scene">
        <div className="hp-row-stage">
          <div className="hp-row-count"><Count from={17} to={40} label="in 100 leads were onboarded" /></div>
          <Stage mode="jump" views={LEADS} from={17} to={40} colours={[3, 2, 4, 0]} />
        </div>
        <div className="hp-row-text">
          <Switch name="leads" legend="Leads" />
          <h3>{b.title}</h3>
          <p>{b.outcome}</p>
          <Facts items={b.metrics.filter((m) => !m.startsWith("17%"))} />
          <Cases h={b} />
        </div>
      </article>

      <article className="hp-row hp-scene">
        <div className="hp-row-stage"><Stage mode="sort" views={PAYOUTS} /></div>
        <div className="hp-row-text">
          <h3>{c.title}</h3>
          <p>{c.outcome} Commission payouts for nine products run on their own.</p>
          <Facts items={c.metrics} />
          <Cases h={c} />
        </div>
      </article>

      <p className="hp-wrap hp-all">
        <Link href="/projects/all" className="hp-btn hp-btn-line">Browse all {projects.length} projects</Link>
        <Link href="/what-i-built-in-2026" className="hp-link">What I built in 2026</Link>
      </p>
    </section>
  );
}

function Test() {
  return (
    <section className="hp-test hp-scene">
      <div className="hp-test-in">
        <Stage mode="queue" views={TEST} />
        <div>
          <h2>Ten decisions. What would you do?</h2>
          <p>
            Real choices product managers make on AI features, from prompts to launch. You see what I&apos;d choose and
            why, then your score by topic. It takes about three minutes, with no sign-up.
          </p>
          <Link href="/ai-pm-test" className="hp-btn">Start the free test</Link>
        </div>
      </div>
    </section>
  );
}

type Jar = { img: string; href: string; name: string; holds: string; price: string; was?: string; alt: string };

function shelf(): Jar[] {
  const kit = (slug: string) => {
    const k = getKit(slug)!;
    const offer = kitOffer(slug);
    return { href: kitPage(k), price: inr(k.priceInr), was: offer ? inr(offer.usualInr) : undefined };
  };
  const was = (slug: string) => { const o = kitOffer(slug); return o ? inr(o.usualInr) : undefined; };
  return [
    { img: "shots", href: "/productshot", name: "Product Shots", holds: "1 new question a week, with a worked answer", price: "Free", alt: "One large blue glass marble on a shelf" },
    { img: "course", href: "/course", name: `${COURSE.short} course`, holds: "30 lessons. Week 1 is free, and it comes with the Handbook and all four kits", price: inr(coursePriceInr()), was: was("ai-pm-course"), alt: "A glass jar with 30 blue marbles" },
    { img: "handbook", href: "/handbook", name: "The PM Handbook", holds: "93 chapters in five volumes", price: inr(handbookPriceInr()), was: was("handbook"), alt: "A glass jar filled with 93 amber and red marbles" },
    { img: "bundle", name: "The PM Career Bundle", holds: "The Handbook and all four kits together", ...kit("pm-career-bundle"), alt: "Five small glass jars of marbles" },
    { img: "prompts", name: "AI Prompt Pack", holds: "50 prompts to copy", ...kit("ai-prompt-pack"), alt: "A glass jar with 50 green marbles" },
    { img: "prd", name: "AI PRD and Eval Kit", holds: "20 worked test cases, with a blank PRD and test plan", ...kit("ai-prd-eval-kit"), alt: "A glass jar with 20 violet marbles" },
    { img: "interview", name: "AI PM Interview Pack", holds: "60 practice questions", ...kit("ai-pm-interview-pack"), alt: "A glass jar with 60 red marbles" },
    { img: "resume", name: "Resume and Portfolio Kit", holds: "40 before-and-after bullets, with Word templates", ...kit("pm-resume-kit"), alt: "A glass jar with 40 aqua and green marbles" },
  ];
}

function Shelf() {
  const pwr = highlight("pwr"), apps = highlight("apps");
  return (
    <section id="shop" className="hp-shop">
      <div className="hp-wrap hp-intro">
        <h2>The shop, counted in marbles</h2>
        <p>Every jar holds the exact count: one marble for each lesson, chapter, prompt or question inside.</p>
      </div>
      <ul className="hp-shelf">
        {shelf().map((j) => (
          <li key={j.img}>
            <Link href={j.href}>
              <span className="hp-tile">
              {/* eslint-disable-next-line @next/next/no-img-element -- small, already sized and compressed */}
              <img src={`/home/${j.img}-360.webp`} srcSet={`/home/${j.img}-360.webp 360w, /home/${j.img}-640.webp 640w`}
                sizes="(min-width: 900px) 25vw, 50vw" width={640} height={840} loading="lazy" decoding="async" alt={j.alt} />
              </span>
              <span className="hp-jar">
                <b>{j.name}</b>
                <span>{j.holds}</span>
                <span className="hp-price">{j.price}{j.was && <s>{j.was}</s>}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="hp-wrap hp-all"><Link href="/products" className="hp-btn">Open the shop</Link></p>
      <div className="hp-wrap hp-more">
        <article>
          <h3>{pwr.title}</h3>
          <p>{pwr.outcome}</p>
          <Cases h={pwr} />
        </article>
        <article>
          <h3>{apps.title}</h3>
          <p>{apps.outcome}</p>
          <Cases h={apps} />
        </article>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="hp-exp">
      <div className="hp-wrap">
        <h2>Where I&apos;ve worked</h2>
        <div className="hp-line">
          <i className="hp-bead" aria-hidden="true" />
          {roles.map((r) => (
            <article key={`${r.company}-${r.title}`}>
              <header>
                <h3>{r.title}</h3>
                <p>{r.company}</p>
                <p>{r.dates}</p>
              </header>
              <div>
                <ul>{r.bullets.slice(0, 2).map((b) => <li key={b}>{b}</li>)}</ul>
                {r.bullets.length > 2 && (
                  <details>
                    <summary>{r.bullets.length - 2} more</summary>
                    <ul>{r.bullets.slice(2).map((b) => <li key={b}>{b}</li>)}</ul>
                  </details>
                )}
                {r.awards && <ul className="hp-awards">{r.awards.map((w) => <li key={w}>{w}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div id="skills" className="hp-wrap hp-skills">
        <h2>What I bring</h2>
        <dl>
          {skillGroups.map((g) => (
            <div key={g.title}><dt>{g.title}</dt><dd>{g.skills.join(", ")}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="hp-night hp-scene">
      <div className="hp-wrap">
        <h2>Let&apos;s talk</h2>
        <p>Or push the marbles around first. They don&apos;t mind.</p>
        <dl>
          {contacts.map((c) => (
            <div key={c.label}><dt>{c.label}</dt><dd>{c.href ? <To href={c.href}>{c.value}</To> : c.value}</dd></div>
          ))}
        </dl>
      </div>
      <Stage mode="heap" views={HEAP} />
      <footer className="hp-foot">
        <p>© {new Date().getFullYear()} Rohan Khullar, Product with Rohan</p>
        <nav aria-label="Footer">
          <Link href="/products">Shop</Link>
          <Link href="/course">AI for PMs course</Link>
          <Link href="/handbook">PM Handbook</Link>
          <Link href="/services">AI Automation Services</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/refund-policy">Refund Policy</Link>
        </nav>
      </footer>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className={`hp ${anek.variable} ${rupee.variable}`}>
      <Header />
      <main>
        <Hero />
        <Work />
        <Test />
        <Shelf />
        <Experience />
        <Contact />
      </main>
      <Motion />
    </div>
  );
}
