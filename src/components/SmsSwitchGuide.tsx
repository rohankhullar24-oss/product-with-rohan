import Link from "next/link";
import SupportBox from "@/components/SupportBox";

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

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
      {children}
    </a>
  );
}

const CARRIES: [string, string][] = [
  [
    "Your old messages",
    "Yes. They're saved on your phone, not inside either app. SMS Sorter shows the newest 20,000.",
  ],
  [
    "Personal, Transactions, Promotions",
    "Sorted again from scratch, so some may land in a different tab. You can't move them by hand yet.",
  ],
  ["Starred messages", "No. You'll need to star them again."],
  [
    "Bills and train trips",
    "Found again from your messages and shown in a list. SMS Sorter doesn't send an alert before the date.",
  ],
  ["Money in and out", "Worked out again from your bank messages."],
  [
    "Your SMS Organizer backup",
    "No. SMS Sorter can't read it. Microsoft's own listing says you restore it by reinstalling SMS Organizer.",
  ],
];

export default function SmsSwitchGuide() {
  return (
    <section className="bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link href="/projects/sms-sorter" className="text-sm text-accent hover:underline">
          ← Back to SMS Sorter
        </Link>

        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent">Switching guide</p>
        <h1 className="mt-2 text-3xl font-bold text-navy dark:text-white sm:text-4xl">
          SMS Organizer is closing: how to switch to SMS Sorter
        </h1>

        <div className="mt-6 space-y-4 leading-relaxed text-slate dark:text-slate-400">
          <p>
            SMS Organizer now shows a notice saying it will shut down on 17 January 2027, as{" "}
            <Out href="https://www.androidauthority.com/microsoft-sms-organizer-app-shutdown-date-3743548/">
              Android Authority reported
            </Out>
            . I built SMS Sorter to take over from it. It&apos;s a free Android app that keeps personal
            messages, bank messages and promotions apart.
          </p>
          <p>
            Your old messages stay on your phone when you switch. Your stars, reminders and settings from SMS
            Organizer don&apos;t come across.
          </p>
        </div>

        <Section title="Read this first: your phone may block it">
          <p>
            SMS Sorter isn&apos;t on Google Play. You download it from this site. In India, Google Play Protect{" "}
            <Out href="https://blog.google/intl/en-in/products/launching-enhanced-fraud-protection-pilot-in-india/">
              blocks apps
            </Out>{" "}
            that come from a browser and ask to read SMS, because fraud apps use the same permission to steal
            OTPs.
          </p>
          <p>
            <B>If your phone says the app is blocked, please stop there.</B> Don&apos;t turn Play Protect off to
            get past it. Make Google Messages your SMS app instead. Your messages will be there, without the
            sorting.
          </p>
          <p>
            Only download SMS Sorter from productwithrohan.online. If someone sends you the file on WhatsApp or
            SMS, don&apos;t install it.
          </p>
        </Section>

        <Section title="Is it right for you?">
          <p>Stay with another SMS app for now if any of these matter to you:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <B>You&apos;re on Android 12 or older.</B> The app opens on Android 10 and later, but today&apos;s
              version may not alert you to new messages before Android 13.
            </li>
            <li>
              <B>You need an alert before a bill is due.</B> SMS Sorter lists due dates. You have to open the
              app to see them.
            </li>
            <li>
              <B>People send you picture messages (MMS).</B> They won&apos;t reach you while SMS Sorter is your
              SMS app.
            </li>
            <li>
              <B>You block senders, or choose a SIM for each message.</B> SMS Sorter can&apos;t do either yet.
            </li>
          </ul>
        </Section>

        <Section title="What carries over">
          <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-700">
            {CARRIES.map(([what, answer]) => (
              <div key={what} className="p-4">
                <dt className="font-semibold text-navy dark:text-white">{what}</dt>
                <dd className="mt-1 text-sm">{answer}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Step 1: save what won't move">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Open SMS Organizer and copy out any starred message you can&apos;t lose.</li>
            <li>Note the bills and trips it&apos;s reminding you about this month.</li>
            <li>
              Back up your phone in <B>Settings → Google → Backup</B>, and check that SMS messages are
              included.
            </li>
          </ol>
        </Section>

        <Section title="Step 2: download and install">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              On your phone, <Out href={APK_URL}>download SMS Sorter</Out>. It&apos;s about 57 MB.
            </li>
            <li>
              Open the file. Android asks whether your browser may install apps. Allow it, go back, and tap{" "}
              <B>Install</B>.
            </li>
            <li>
              Once it&apos;s installed, turn that permission off again in{" "}
              <B>Settings → Apps → Special app access → Install unknown apps</B>.
            </li>
          </ol>
        </Section>

        <Section title="Step 3: let it read your messages">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              Open SMS Sorter and tap <B>Allow access</B>.
            </li>
            <li>
              Allow SMS, which it needs to work. Contacts lets it show names instead of numbers, and
              notifications let it tell you about new messages.
            </li>
          </ol>
          <p>
            On Android 15 and later, your phone may call SMS a &quot;restricted setting&quot;. To allow it, open{" "}
            <B>Settings → Apps → SMS Sorter</B>, tap the three dots, and choose <B>Allow restricted settings</B>.
            Only do this for an app whose source you trust.
          </p>
          <p>
            <B>Just looking?</B> You can stop here. SMS Sorter will show your sorted inbox while SMS Organizer
            stays your SMS app.
          </p>
        </Section>

        <Section title="Step 4: make it your SMS app">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              In SMS Sorter, tap <B>Set</B> on the banner at the top.
            </li>
            <li>
              Choose <B>SMS Sorter</B> when Android asks. If Android opens its default apps screen instead, tap{" "}
              <B>SMS app</B> and choose it there.
            </li>
          </ol>
          <p>
            New messages now come to SMS Sorter, and it can send replies. From here on, deleting a conversation
            in SMS Sorter deletes it from your phone, so it goes from every other SMS app too.
          </p>
        </Section>

        <Section title="Step 5: test it before you remove SMS Organizer">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Search for an old bank message and check that it&apos;s there.</li>
            <li>Ask someone to text you, and reply to them.</li>
            <li>Ask for an OTP from an app you use, and check that your phone alerts you.</li>
            <li>
              Open <B>Reminders</B> and compare it with the bills and trips you noted in step 1.
            </li>
          </ol>
          <p>
            When all four work, you can uninstall SMS Organizer. Your messages stay on the phone. If something
            doesn&apos;t work, switch back.
          </p>
        </Section>

        <Section title="How to go back">
          <p>
            Open <B>Settings → Apps → Default apps → SMS app</B> and choose another app, such as Google Messages.
            Messages you got while using SMS Sorter will be there too. Stars stay in SMS Sorter, and you can lose
            them if you uninstall it.
          </p>
          <p>Menu names differ a little between phones. Searching your settings for &quot;default apps&quot; is quickest.</p>
        </Section>

        <Section title="What happens to your messages">
          <p>
            SMS Sorter doesn&apos;t send your messages to me or anyone else. It uses the internet for one thing,
            which is to check this site for a newer version. When there is one, you&apos;ll see an{" "}
            <B>Update</B> button in the app.
          </p>
        </Section>

        <SupportBox />

        <p className="mt-12 leading-relaxed text-slate dark:text-slate-400">
          Replacing an app people rely on comes down to choosing what to build first. There&apos;s a full volume on
          product execution in{" "}
          <Link href="/handbook" className="text-accent hover:underline">
            The Product Manager Handbook
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
