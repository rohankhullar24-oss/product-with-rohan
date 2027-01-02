import Link from "next/link";
import { homeHighlights, type HomeHighlight } from "@/lib/home-highlights";
import { projects } from "@/lib/projects";
import { anek, rupee } from "./fonts";
import Motion from "./Motion";
import "./home.css";
import Stage, { Count, Switch } from "./Stage";
import { HEAP, HERO, LEADS, PAYOUTS, QUEUE, REKYC } from "./rails";
import { anchorLinks, contacts, externalLinks, headings, hero, pageLinks, roles, SHORT_NAMES, workIntro } from "./content";
import SkillList from "./SkillList";
import MarbleSwitch from "@/components/MarbleSwitch";

const MENU = [...anchorLinks, ...pageLinks, ...externalLinks];

const nameOf = new Map(projects.map((p) => [p.slug, SHORT_NAMES[p.slug] ?? p.title.split(":")[0]]));
const highlight = (id: string) => homeHighlights.find((h) => h.id === id) as HomeHighlight;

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

function Head({ of }: { of: { label: string; title: string } }) {
  return (
    <>
      <p className="hp-tag">{of.label}</p>
      <h2>{of.title}</h2>
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="hp-hero hp-scene">
      <i className="hp-leaf hp-leaf-1" aria-hidden="true" />
      <i className="hp-leaf hp-leaf-2" aria-hidden="true" />
      <div className="hp-hero-stage">
        <Stage mode="jump" views={HERO} from={100} to={100} colours={[0, 3, 2, 4, 1, 5]} />
      </div>
      <div className="hp-hero-text">
        <p className="hp-name">{hero.role}</p>
        <h1>{hero.hello}</h1>
        <p className="hp-lead">{hero.lead}</p>
        <div className="hp-cta">
          <a href="#projects" className="hp-btn">{hero.work}</a>
          <a href="#contact" className="hp-btn hp-btn-line">{hero.contact}</a>
        </div>
      </div>
    </section>
  );
}

/** A project group: the same words as its card on the normal page. */
function Group({ h }: { h: HomeHighlight }) {
  return (
    <>
      <p className="hp-tag">{h.label}</p>
      <h3>{h.title}</h3>
      <p>{h.outcome}</p>
      <Facts items={h.metrics} />
      <Cases h={h} />
      <Cta h={h} />
    </>
  );
}

function Cta({ h }: { h: HomeHighlight }) {
  return h.cta ? <To href={h.cta.href} className="hp-link">{h.cta.label.replace(" →", "")}</To> : null;
}

function Cases({ h }: { h: HomeHighlight }) {
  if (!h.includes.length) return null;
  return (
    <div className="hp-cases">
      <p>Case studies</p>
      <ul>
        {h.includes.map((slug) => (
          <li key={slug}><Link href={`/projects/${slug}`}>{nameOf.get(slug) ?? slug}</Link></li>
        ))}
      </ul>
    </div>
  );
}

const plain = (t: string) => t.replace(" → ", " to ");

function Facts({ items }: { items: string[] }) {
  return <ul className="hp-facts">{items.map((m) => <li key={m}>{plain(m)}</li>)}</ul>;
}

/** 288 painted strokes: three days, counted in quarter-hours. One is red: 15 minutes. */
function Tally({ label }: { label: string }) {
  const strokes: string[] = [];
  let seed = 5;
  const j = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296 - 0.5) * 2;
  for (let i = 1; i < 288; i++) {
    const col = i % 36, row = Math.floor(i / 36), x = 6 + col * 9.6 + Math.floor(col / 4) * 4.5, y = 8 + row * 24;
    strokes.push(`M${(x + j()).toFixed(1)} ${(y + j()).toFixed(1)}L${(x + j() * 1.4).toFixed(1)} ${(y + 16 + j()).toFixed(1)}`);
  }
  return (
    <div className="hp-tally">
      <svg viewBox="0 0 390 204" aria-hidden="true">
        <path className="hp-tally-old" d={strokes.join("")} />
        <path className="hp-tally-one" d="M6.4 8.2L5.8 24" />
      </svg>
      <p>{plain(label)}</p>
    </div>
  );
}

function Work() {
  const [auto, a, b, c, pwr, apps] = ["monetization", "onboarding", "growth", "payments", "pwr", "apps"].map(highlight);
  return (
    <section id="projects" className="hp-work">
      <div className="hp-wrap hp-intro">
        <Head of={headings.projects} />
        <p>{workIntro}</p>
      </div>

      <article className="hp-wrap hp-now">
        <div>
          <p className="hp-tag">{auto.label}</p>
          <h3>{auto.title}</h3>
        </div>
        <div>
          <p>{auto.outcome}</p>
          <Facts items={auto.metrics} />
          <Cases h={auto} />
          <Cta h={auto} />
        </div>
      </article>

      <article className="hp-row hp-scene">
        <div className="hp-row-stage">
          <div className="hp-row-count"><Count from={5} to={50} label="re-KYC completion" /></div>
          <Stage mode="jump" views={REKYC} from={5} to={50} colours={[1, 5, 0, 2]} />
        </div>
        <div className="hp-row-text">
          <Switch name="rekyc" legend="Re-KYC completion" />
          <Group h={a} />
        </div>
      </article>
      <div className="hp-wrap"><Tally label={a.metrics.find((m) => m.startsWith("3 days")) ?? ""} /></div>

      <article className="hp-row hp-row-flip hp-scene">
        <div className="hp-row-stage">
          <div className="hp-row-count"><Count from={17} to={40} label="lead conversion" /></div>
          <Stage mode="jump" views={LEADS} from={17} to={40} colours={[3, 2, 4, 0]} />
        </div>
        <div className="hp-row-text">
          <Switch name="leads" legend="Lead conversion" />
          <Group h={b} />
        </div>
      </article>

      <article className="hp-row hp-scene">
        <div className="hp-row-stage"><Stage mode="sort" views={PAYOUTS} /></div>
        <div className="hp-row-text"><Group h={c} /></div>
      </article>

      <div className="hp-built hp-scene">
        <div className="hp-built-stage"><Stage mode="queue" views={QUEUE} /></div>
        <div className="hp-wrap hp-more">
          <article><Group h={pwr} /></article>
          <article><Group h={apps} /></article>
        </div>
        <p className="hp-wrap hp-all">
          <Link href="/projects/all" className="hp-btn">Browse all {projects.length} projects</Link>
          <Link href="/what-i-built-in-2026" className="hp-link">What I built in 2026</Link>
        </p>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="hp-exp">
      <div className="hp-wrap">
        <Head of={headings.experience} />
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
                <ul>{r.bullets.map((t) => <li key={t}>{t}</li>)}</ul>
                {r.awards && (
                  <div className="hp-awards">
                    <p>Awards</p>
                    <ul>{r.awards.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="hp-skills">
      <div className="hp-wrap">
        <Head of={headings.skills} />
        <SkillList />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="hp-night hp-scene">
      <div className="hp-wrap">
        <Head of={headings.contact} />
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
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Motion />
    </div>
  );
}
