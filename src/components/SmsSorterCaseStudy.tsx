import Image from "next/image";
import Link from "next/link";

const APK_URL = "https://productwithrohan.online/downloads/SmsSorter.apk";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-navy dark:text-white">{title}</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-slate dark:text-slate-400">{children}</div>
    </div>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-navy dark:text-white">{children}</strong>;
}

export default function SmsSorterCaseStudy() {
  return (
    <section className="bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link href="/projects/all" className="text-sm text-accent hover:underline">
          ← Back to all projects
        </Link>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent">
          Product Case Study
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy dark:text-white sm:text-4xl">
          SMS Sorter: replacing an app people relied on
        </h1>

        <ul className="mt-6 space-y-1 text-sm text-slate dark:text-slate-400">
          <li><B>Role:</B> solo product manager, designer and builder</li>
          <li><B>Platform:</B> Android 10 and later</li>
          <li><B>Status:</B> free to download, and running on my own phone</li>
        </ul>

        <a
          href={APK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center text-sm font-semibold text-accent hover:underline"
        >
          Download the app →
        </a>
        <Link href="/projects/sms-sorter/switch" className="mt-3 block text-sm font-semibold text-accent hover:underline">
          Coming from SMS Organizer? Read the switching guide first →
        </Link>

        <Section title="The problem">
          <p>
            Microsoft is shutting down SMS Organizer on 17 January 2027. For its users in India, that app
            did quiet, daily work. It kept bank alerts, OTPs and promotions apart, and it reminded people
            about bills and trains. I wanted a replacement that kept all of that.
          </p>
        </Section>

        <Section title="The bet">
          <p>
            When you replace a product people depend on, the bar isn&apos;t new features. It&apos;s that
            nothing they use today goes missing. People notice what they rely on once it&apos;s gone, so I
            built that first.
          </p>
        </Section>

        <Section title="What I built">
          <ul className="list-disc space-y-2 pl-5">
            <li><B>Three inboxes:</B> Personal, Transactions and Promotions, sorted automatically.</li>
            <li>
              <B>Reminders from messages:</B> bill due dates and train trips become reminders without any
              typing.
            </li>
            <li>
              <B>Money in and out:</B> a monthly view of what came in and what went out, read from bank
              messages.
            </li>
            <li><B>Private by design:</B> messages never leave the phone.</li>
          </ul>
          <figure>
            <Image
              src="/projects/sms-sorter/inboxes.png"
              alt="Two screens of SMS Sorter side by side. Personal holds one conversation. Transactions holds a full list of messages from banks and billers. Names and messages are covered."
              width={1600}
              height={1532}
              className="h-auto w-full rounded-xl border border-slate-200 dark:border-slate-700"
            />
          </figure>
        </Section>

        <Section title="How it sorts">
          <p>
            There&apos;s no AI guessing in the sorting. Business senders in India carry a label from the
            telecom regulator that says whether a message is a promotion, a service or a transaction. The
            app reads that label first, and looks at the words in the message only when there&apos;s no
            label.
          </p>
          <p>
            The app is written in Kotlin with Jetpack Compose. The sorting logic sits in its own module
            with no Android code in it, so it can be tested without a phone. The tests use real Indian
            message formats, like salary credits, card statements, train tickets and OTPs.
          </p>
        </Section>

        <Section title="Key decisions">
          <ol className="list-decimal space-y-4 pl-5">
            <li>
              <B>Keep everything on the phone.</B> Bank messages are about as personal as data gets.
              Keeping them on the phone answers the trust question before anyone has to ask it.
            </li>
            <li>
              <B>Match the old app before adding to it.</B> I listed what SMS Organizer users relied on
              every day and built those things first.
            </li>
            <li>
              <B>Ship in small steps.</B> In one week at the end of November 2026, copy, share and links
              you can tap all went in.
            </li>
            <li>
              <B>Use one download link that never goes stale.</B> It always points to the newest version,
              so a link in an old post still gets people the current build.
            </li>
          </ol>
        </Section>

        <Section title="What my own inbox showed me">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>The split works where it matters most.</B> The one conversation with a person wasn&apos;t
              buried under bank and bill messages.
            </li>
            <li>
              <B>One bank can show up twice.</B> The first two letters of a sender ID can change from one
              message to the next, so the same bank appears as two conversations. Joining them is the next
              fix.
            </li>
            <li>
              <B>Promotions works too.</B> It was empty the day I took these screenshots, but I&apos;ve
              seen it sort real promotions on my phone.
            </li>
          </ul>
        </Section>

        <Section title="What I'd measure next">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>Sorting accuracy:</B> how many messages land in the wrong inbox.
            </li>
            <li>
              <B>Reminder usefulness:</B> how many reminders made from messages are kept, and how many are
              dismissed.
            </li>
            <li>
              <B>Switch-over:</B> how many people download it in the weeks around 17 January.
            </li>
          </ul>
        </Section>

        <Section title="What I learned">
          <p>
            People judge a replacement by what&apos;s missing, not by what&apos;s new. Building the boring
            list first is what earns the right to build anything else.
          </p>
          <p>
            There&apos;s a full volume on product execution in{" "}
            <Link href="/handbook" className="text-accent hover:underline">The Product Manager Handbook</Link>.
          </p>
        </Section>
      </div>
    </section>
  );
}
