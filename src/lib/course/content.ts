// Course content for "From PRD to Prototype: AI for Product Managers".
// Week 1 is free and fully written. Weeks 2-6 are planned and shown as
// "coming soon" with a waitlist, so nothing unbuilt is sold as ready.

export type Lang = "en" | "hi";

export type Lesson = {
  id: string; // e.g. "1.2"
  title: string;
  titleHi: string;
  minutes: number;
  summary: string;
  summaryHi: string;
  // Animated video files under /public/course/videos. Missing means "being animated".
  video?: { en: string; hi: string };
};

export type Week = {
  number: number;
  title: string;
  titleHi: string;
  outcome: string;
  build: string;
  status: "free" | "coming-soon";
  lessons: Lesson[];
};

export const COURSE = {
  name: "From PRD to Prototype: AI for Product Managers",
  short: "AI for PMs",
  tagline:
    "A self-paced, animated course for product managers. Learn how LLMs really work, then build a working AI prototype, an AI PRD and an eval plan.",
  taglineHi:
    "Product managers के लिए self-paced, animated course. LLMs असल में कैसे काम करते हैं, ये समझिए, फिर एक चलता हुआ AI prototype, AI PRD और eval plan बनाइए.",
  languages: ["English", "हिंदी"],
  // Prices shown on the landing page. The full course is not on sale yet:
  // the button joins the waitlist, and the founding price is a promise to waitlist members.
  priceInr: 4999,
  foundingPriceInr: 2999,
  priceUsd: 79,
};

export const WEEKS: Week[] = [
  {
    number: 1,
    title: "How LLMs work, for PMs",
    titleHi: "PMs के लिए: LLMs कैसे काम करते हैं",
    outcome: "Explain tokens, context and model choice to your team, and know where LLMs fail.",
    build: "A support chatbot for a made-up shoe store, with a system prompt and 10 test questions.",
    status: "free",
    lessons: [
      {
        id: "1.1",
        title: "Welcome, and what you'll build",
        titleHi: "स्वागत है, और आप क्या बनाएँगे",
        minutes: 4,
        summary: "The three things you leave with: a prototype, an AI PRD and an eval plan.",
        summaryHi: "आप तीन चीज़ें लेकर जाएँगे: एक prototype, एक AI PRD और एक eval plan.",
      },
      {
        id: "1.2",
        title: "What an LLM actually does",
        titleHi: "LLM असल में करता क्या है",
        minutes: 3,
        summary:
          "An LLM predicts the next token, again and again. Why that matters for cost, speed and testing.",
        summaryHi:
          "LLM अगला token predict करता है, बार-बार. Cost, speed और testing के लिए इसका मतलब.",
        video: {
          en: "/course/videos/lesson-1-2-en.mp4",
          hi: "/course/videos/lesson-1-2-hi.mp4",
        },
      },
      {
        id: "1.3",
        title: "Context windows, and why chats forget",
        titleHi: "Context window, और chats क्यों भूल जाती हैं",
        minutes: 4,
        summary: "What fits in a model's memory for one request, and how products work around it.",
        summaryHi: "एक request में model कितना याद रख सकता है, और products इसे कैसे संभालते हैं.",
      },
      {
        id: "1.4",
        title: "Picking a model",
        titleHi: "Model कैसे चुनें",
        minutes: 4,
        summary: "Quality, speed and cost: how to choose, and how to test the choice.",
        summaryHi: "Quality, speed और cost: कैसे चुनें, और अपनी पसंद को कैसे test करें.",
      },
      {
        id: "1.5",
        title: "Where LLMs fail, and this week's build",
        titleHi: "LLMs कहाँ गलती करते हैं, और इस हफ़्ते का build",
        minutes: 5,
        summary: "Four ways LLMs fail, the product fix for each, and your shoe store chatbot.",
        summaryHi: "LLMs की चार गलतियाँ, हर एक का product fix, और आपका shoe store chatbot.",
      },
    ],
  },
  {
    number: 2,
    title: "Prompting, and designing for when the AI is wrong",
    titleHi: "Prompting, और AI गलत हो तब के लिए design",
    outcome: "Write prompts that hold up, and design the screens users see when the AI gets it wrong.",
    build: "Improve your chatbot's answers and add a clear hand-off to a human.",
    status: "coming-soon",
    lessons: [],
  },
  {
    number: 3,
    title: "Using your own data",
    titleHi: "अपने data का इस्तेमाल",
    outcome: "Know when to give the model your documents, and how retrieval works.",
    build: "Let the chatbot answer from the shoe store's real policies.",
    status: "coming-soon",
    lessons: [],
  },
  {
    number: 4,
    title: "Agents and tools",
    titleHi: "Agents और tools",
    outcome: "Understand when an agent is worth it, and how tool use works.",
    build: "Let the bot look up an order's status with a tool.",
    status: "coming-soon",
    lessons: [],
  },
  {
    number: 5,
    title: "Evals, safety and cost",
    titleHi: "Evals, safety और cost",
    outcome: "Measure quality before launch, and plan for safety and cost.",
    build: "An eval plan with test cases and a pass bar for your bot.",
    status: "coming-soon",
    lessons: [],
  },
  {
    number: 6,
    title: "Ship it",
    titleHi: "Ship कीजिए",
    outcome: "Write the AI PRD and present the prototype like a launch review.",
    build: "Your AI PRD, your prototype and your eval plan, ready for a portfolio.",
    status: "coming-soon",
    lessons: [],
  },
];

export function getWeek(n: number): Week | undefined {
  return WEEKS.find((w) => w.number === n);
}
