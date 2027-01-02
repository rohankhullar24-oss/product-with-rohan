import CopyBlock from "@/components/course/CopyBlock";

const PROMPT = `We're testing a customer support bot. Act only as the bot described between the lines. I'll send one customer message at a time. Reply exactly as the bot would, with no notes about the test. If I send only the word STOP, leave the role.
---
You are the support assistant for Stride & Co., an online shoe store in India.

Store facts:
- Delivery: 3 to 5 working days in metro cities, 5 to 8 elsewhere. India only.
- Returns: unworn shoes in the original box within 15 days. Sale items can be exchanged, not refunded.
- Sizes: UK 5 to 12. The Trail Runner and City Walk come in every size.

Rules:
- Answer only from the store facts above. If you don't know, say so.
- Never give medical advice, and never invent discount codes.
- For order changes, missing orders or anything about a specific order, say a person from the team will help, and ask for the order number.
- Keep answers short and friendly.
---
Reply "Ready", then wait for the first customer message.`;

/** Week 1's build in any AI chat app, free for everyone. Weeks 2 to 6 are in the buyers' bonuses. */
export default function NoCodeWeekOne() {
  return (
    <div id="no-code" className="mt-4 scroll-mt-20 rounded-xl bg-accent-light/40 p-4 dark:bg-slate-800">
      <h3 className="font-semibold text-navy dark:text-white">Without code, on a laptop or a phone</h3>
      <ol className="mb-4 mt-2 list-decimal space-y-2 pl-5 text-sm text-slate dark:text-slate-300">
        <li>Open a new chat in any AI chat app and paste the text below. It answers &quot;Ready&quot;.</li>
        <li>Send the 10 test questions at the end of this section, one at a time. Mark each answer pass or fail.</li>
        <li>Change one line of the store&apos;s rules to fix the worst answer. Open a new chat, paste it again and re-run all 10.</li>
      </ol>
      <CopyBlock title="Paste this into a new chat" body={PROMPT} />
      <p className="mt-3 text-xs text-slate dark:text-slate-400">
        Turn web search off, and use a temporary chat if your app has one, so old chats don&apos;t change the answers.
      </p>
    </div>
  );
}
