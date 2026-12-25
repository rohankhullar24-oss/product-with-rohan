// One full case from Volume II, chapter 3, so people can judge the Handbook
// before they pay. The text matches the book: update both together.

const h = "mt-5 text-sm font-semibold text-navy dark:text-white";
const p = "mt-2 text-sm leading-relaxed text-slate dark:text-slate-400";
const list = "mt-2 list-disc space-y-1 pl-5 text-sm text-slate dark:text-slate-400";

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm text-slate dark:text-slate-400">
        <thead>
          <tr className="border-b border-slate-200 text-navy dark:border-slate-700 dark:text-white">
            {head.map((c) => (
              <th key={c} className="py-2 pr-4 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-slate-100 dark:border-slate-800">
              {r.map((c) => (
                <td key={c} className="py-2 pr-4 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className={list}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function SampleCase() {
  return (
    <section
      id="sample"
      className="mt-14 scroll-mt-20 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 className="text-lg font-semibold text-navy dark:text-white">Read one full case before you buy</h2>
      <p className={p}>
        This is chapter 3 of Volume II, one of the 19 solved cases, with the full text from the book.
      </p>
      <p className="mt-4 rounded-lg bg-accent-light px-4 py-3 text-sm font-medium text-navy dark:bg-slate-800 dark:text-white">
        You are the Product Manager for a food delivery application. How would you improve it?
      </p>
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-accent">Show the solved case</summary>

        <h3 className={h}>Learning objectives</h3>
        <List
          items={[
            "Structure an end-to-end product sense answer.",
            "Identify user segments and competing needs.",
            "Prioritize opportunities using impact and frequency.",
            "Choose success metrics and guardrails.",
          ]}
        />

        <h3 className={h}>Step 1: Clarify</h3>
        <p className={p}>
          Clarify whether the goal is growth, retention, profitability, customer satisfaction, or operational
          efficiency. For this case, assume the objective is to improve customer retention.
        </p>

        <h3 className={h}>Step 2: Identify users</h3>
        <Table
          head={["User", "Primary need", "Priority"]}
          rows={[
            ["Busy professionals", "Fast, reliable meals", "High"],
            ["Families", "Group ordering and value", "Medium"],
            ["Students", "Affordable food", "Medium"],
            ["Occasional users", "Simple ordering", "Low"],
          ]}
        />

        <h3 className={h}>Step 3: User journey</h3>
        <p className={p}>
          Open the app, search or browse, select a restaurant, customize items, pay, track delivery, receive the order,
          rate the experience.
        </p>

        <h3 className={h}>Step 4: Pain points</h3>
        <List
          items={[
            "Difficult to decide what to order.",
            "Inaccurate delivery estimates.",
            "Hidden fees discovered late in checkout.",
            "Reordering favourites requires too many steps.",
          ]}
        />

        <h3 className={h}>Step 5: Solution exploration</h3>
        <List
          items={[
            "Smart reorder: one-tap reorder based on history and time of day.",
            "Transparent pricing: display the final payable amount earlier in the journey.",
            "Reliable ETA: improve confidence by communicating ETA ranges and updates.",
            "Decision assistant: recommend meals based on preferences, dietary needs and past orders.",
          ]}
        />

        <h3 className={h}>Step 6: Prioritization</h3>
        <p className={p}>
          Recommend transparent pricing first. Pricing surprises directly affect trust and checkout completion, while
          requiring less behavioral change than recommendation features.
        </p>

        <h3 className={h}>Trade-offs</h3>
        <List
          items={[
            "Earlier price disclosure may reduce initial clicks but increase trust.",
            "Recommendation features need careful personalization to avoid irrelevant suggestions.",
            "ETA improvements may require operational changes beyond the product team.",
          ]}
        />

        <h3 className={h}>Success metrics</h3>
        <Table
          head={["Metric", "Why it matters"]}
          rows={[
            ["30-day retention", "Primary outcome"],
            ["Checkout conversion", "Customer trust"],
            ["Repeat orders", "Long-term engagement"],
            ["Average rating", "Customer satisfaction"],
            ["Support contacts", "Guardrail"],
          ]}
        />

        <h3 className={h}>Interviewer follow-up</h3>
        <List
          items={[
            "Why did you prioritize retention instead of acquisition?",
            "How would you validate the pricing hypothesis?",
            "What experiment would you run first?",
            "How would you measure unintended consequences?",
          ]}
        />

        <h3 className={h}>Excellent vs weak answer</h3>
        <p className={p}>
          Excellent answers begin with objectives and users, evaluate several opportunities, justify prioritization,
          discuss trade-offs, and define measurable outcomes.
        </p>
        <p className={p}>
          Weak answers immediately suggest AI features or discounts without understanding the underlying customer
          problem.
        </p>

        <h3 className={h}>Practice variations</h3>
        <List
          items={[
            "Improve the experience for delivery partners.",
            "Improve the restaurant onboarding experience.",
            "Increase profitability without increasing prices.",
          ]}
        />
      </details>
    </section>
  );
}
