// Public outline of the paid weeks: titles and summaries only.
// Full lessons, tutorials, quizzes, cases and builds load from the database
// for buyers (see paid.ts). Do not add week content here: this repo is public.

import type { WeekOutlineData } from "./content";

export const PAID_OUTLINE: WeekOutlineData[] = [
  {
    "number": 2,
    "title": "Prompting, and designing for when the AI is wrong",
    "titleHi": "Prompting, और जब AI गलत हो तब के लिए design",
    "outcome": "Write a system prompt you can test and version, and design the screens a user sees when the AI is unsure or wrong.",
    "build": "Improve the Stride & Co. bot's answers with a structured prompt, then add an 'I'm not sure' reply and a hand-off to a human.",
    "tool": "prompt-builder",
    "lessons": [
      {
        "id": "2.1",
        "title": "The six parts of a prompt that works",
        "titleHi": "काम करने वाले prompt के छह हिस्से",
        "minutes": 4,
        "summary": "Role, objective, context, constraints, output and how you'll judge it. A template you can reuse for every AI feature.",
        "summaryHi": "Role, objective, context, constraints, output और उसे कैसे judge करेंगे. हर AI feature के लिए एक reusable template."
      },
      {
        "id": "2.2",
        "title": "Write and test a system prompt, step by step",
        "titleHi": "System prompt लिखना और test करना, step by step",
        "minutes": 5,
        "summary": "A hands-on loop: version 1, ten test questions, read the failures, fix one thing, run again.",
        "summaryHi": "एक hands-on loop: version 1, दस test सवाल, failures पढ़िए, एक चीज़ ठीक कीजिए, फिर चलाइए."
      },
      {
        "id": "2.3",
        "title": "Examples and output formats",
        "titleHi": "Examples और output formats",
        "minutes": 4,
        "summary": "Show the model two or three good answers, and fix the shape of the output so your app can use it.",
        "summaryHi": "Model को दो-तीन अच्छे जवाब दिखाइए, और output का आकार तय कीजिए ताकि आपका app उसे इस्तेमाल कर सके."
      },
      {
        "id": "2.4",
        "title": "Designing for when the AI is wrong",
        "titleHi": "जब AI गलत हो, तब के लिए design",
        "minutes": 5,
        "summary": "Four screens every AI feature needs: unsure, wrong, can't do it, and broken. How to write them.",
        "summaryHi": "हर AI feature को चार screens चाहिए: unsure, गलत, नहीं कर सकता, और टूटा हुआ. इन्हें कैसे लिखें."
      },
      {
        "id": "2.5",
        "title": "Hand-offs to a person, and this week's build",
        "titleHi": "इंसान को hand-off, और इस हफ्ते का build",
        "minutes": 5,
        "summary": "When to route to a person, how to make the hand-off feel good, and how to measure it. Then the build.",
        "summaryHi": "कब किसी इंसान को route करें, hand-off को अच्छा कैसे बनाएँ, और उसे कैसे नापें. फिर build."
      }
    ]
  },
  {
    "number": 3,
    "title": "Using your own data",
    "titleHi": "अपने data का इस्तेमाल",
    "outcome": "Decide when to use retrieval, prepare documents so the right facts are found, and measure whether answers come from the right source.",
    "build": "Make the Stride & Co. bot answer from a folder of store policy files, with the source shown under every answer.",
    "tool": "chunk-picker",
    "lessons": [
      {
        "id": "3.1",
        "title": "Retrieval or fine-tuning?",
        "titleHi": "Retrieval या fine-tuning?",
        "minutes": 4,
        "summary": "Why you usually look facts up rather than train them in, and the five questions that tell you which you need.",
        "summaryHi": "आमतौर पर facts को train करने की जगह look up क्यों करते हैं, और वो पाँच सवाल जो बताते हैं कि आपको क्या चाहिए."
      },
      {
        "id": "3.2",
        "title": "How retrieval works, step by step",
        "titleHi": "Retrieval कैसे काम करता है, step by step",
        "minutes": 5,
        "summary": "Chunks, embeddings, search and the prompt, in six steps, with a PM decision at each step.",
        "summaryHi": "Chunks, embeddings, search और prompt, छह steps में, हर step पर एक PM decision के साथ."
      },
      {
        "id": "3.3",
        "title": "Preparing your documents",
        "titleHi": "अपने documents तैयार करना",
        "minutes": 4,
        "summary": "Owners, dates, duplicates and old versions. The document clean-up that decides answer quality.",
        "summaryHi": "Owners, dates, duplicates और पुराने versions. Documents की वो सफाई जो जवाब की quality तय करती है."
      },
      {
        "id": "3.4",
        "title": "Measuring retrieval and answers",
        "titleHi": "Retrieval और जवाबों को नापना",
        "minutes": 4,
        "summary": "Two separate questions: did it find the right chunk, and did it answer from it? How to test each.",
        "summaryHi": "दो अलग सवाल: क्या सही chunk मिला, और क्या जवाब उसी से दिया? हर एक को कैसे test करें."
      },
      {
        "id": "3.5",
        "title": "Failure modes, and this week's build",
        "titleHi": "Failure modes, और इस हफ्ते का build",
        "minutes": 4,
        "summary": "Five ways retrieval fails, how to spot each in your logs, and the build: answers from policy files with sources.",
        "summaryHi": "Retrieval के fail होने के पाँच तरीके, logs में हर एक को कैसे पहचानें, और build: policy files से sources के साथ जवाब."
      }
    ]
  },
  {
    "number": 4,
    "title": "Agents and tools",
    "titleHi": "Agents और tools",
    "outcome": "Decide when a feature should be an agent, design its tools and permissions, and set how much it may do without asking.",
    "build": "Give the Stride & Co. bot an order-status tool, and an approval step before it can start a return.",
    "tool": "autonomy-ladder",
    "lessons": [
      {
        "id": "4.1",
        "title": "Assistant, workflow or agent?",
        "titleHi": "Assistant, workflow या agent?",
        "minutes": 4,
        "summary": "Three shapes of AI feature, and why the simplest one that works is usually the right one.",
        "summaryHi": "AI feature के तीन रूप, और क्यों जो सबसे simple काम कर जाए वही आमतौर पर सही है."
      },
      {
        "id": "4.2",
        "title": "Tools, and how agents use them",
        "titleHi": "Tools, और agents उन्हें कैसे इस्तेमाल करते हैं",
        "minutes": 5,
        "summary": "What a tool is, how an agent calls one, why tool descriptions are product copy, and what MCP changes.",
        "summaryHi": "Tool क्या है, agent उसे कैसे call करता है, tool descriptions product copy क्यों हैं, और MCP क्या बदलता है."
      },
      {
        "id": "4.3",
        "title": "How much can it do without asking?",
        "titleHi": "बिना पूछे वो कितना कर सकता है?",
        "minutes": 5,
        "summary": "The autonomy ladder, three questions that set the rung, and what a good approval screen shows.",
        "summaryHi": "Autonomy ladder, rung तय करने वाले तीन सवाल, और एक अच्छी approval screen क्या दिखाती है."
      },
      {
        "id": "4.4",
        "title": "Permissions, logs and failure states",
        "titleHi": "Permissions, logs और failure states",
        "minutes": 4,
        "summary": "Least access, a log you can audit, and what the user sees when an agent fails halfway.",
        "summaryHi": "कम से कम access, एक log जिसे audit किया जा सके, और जब agent बीच में fail हो तब user को क्या दिखे."
      },
      {
        "id": "4.5",
        "title": "Build an order-status tool",
        "titleHi": "एक order-status tool बनाइए",
        "minutes": 4,
        "summary": "Give the shoe store bot a read-only order tool and a 'create return' tool that asks first.",
        "summaryHi": "Shoe store bot को एक read-only order tool और एक 'create return' tool दीजिए जो पहले पूछे."
      }
    ]
  },
  {
    "number": 5,
    "title": "Evals, safety and cost",
    "titleHi": "Evals, safety और cost",
    "outcome": "Decide whether an AI feature is good enough to launch, keep it safe after launch, and know what each successful task costs.",
    "build": "Write a 30-example test set and a pass definition for the Stride & Co. bot, grade it, and fill in a one-page launch readiness sheet.",
    "tool": "eval-grader",
    "lessons": [
      {
        "id": "5.1",
        "title": "What does 'good enough' mean?",
        "titleHi": "'Good enough' का मतलब क्या है?",
        "minutes": 5,
        "summary": "Write a pass definition, collect 50 real inputs, and grade pass or fail instead of 1 to 10.",
        "summaryHi": "Pass definition लिखिए, 50 असली inputs इकट्ठा कीजिए, और 1 से 10 की जगह pass या fail से grade कीजिए."
      },
      {
        "id": "5.2",
        "title": "Grading before and after launch",
        "titleHi": "Launch से पहले और बाद grading",
        "minutes": 4,
        "summary": "Offline tests, human review, model graders, and the signals real users give you after launch.",
        "summaryHi": "Offline tests, human review, model graders, और launch के बाद असली users से मिलने वाले signals."
      },
      {
        "id": "5.3",
        "title": "Safety, trust and incident response",
        "titleHi": "Safety, trust और incident response",
        "minutes": 4,
        "summary": "The risks to plan for, five trust principles, and a six-step plan for the day something goes wrong.",
        "summaryHi": "जिन risks के लिए plan करना है, पाँच trust principles, और जिस दिन कुछ गलत हो उस दिन के लिए छह steps का plan."
      },
      {
        "id": "5.4",
        "title": "What each answer really costs",
        "titleHi": "हर जवाब की असली कीमत",
        "minutes": 5,
        "summary": "Cost per successful task, the drivers of cost, and six ways to cut it without hurting quality.",
        "summaryHi": "Cost per successful task, cost के drivers, और quality बिगाड़े बिना cost घटाने के छह तरीके."
      },
      {
        "id": "5.5",
        "title": "Dashboards, and your launch readiness sheet",
        "titleHi": "Dashboards, और आपकी launch readiness sheet",
        "minutes": 4,
        "summary": "A north star and supporting metrics for AI, a review rhythm, and this week's build.",
        "summaryHi": "AI के लिए एक north star और supporting metrics, review का rhythm, और इस हफ्ते का build."
      }
    ]
  },
  {
    "number": 6,
    "title": "Capstone: the AI PRD and your portfolio case",
    "titleHi": "Capstone: AI PRD और आपका portfolio case",
    "outcome": "Write a complete AI PRD, plan a safe rollout, and turn your course work into a one-page case you can use in interviews.",
    "build": "A 10-section AI PRD for the Stride & Co. assistant, a rollout plan, and a one-page portfolio case with the scores from your own tests.",
    "tool": "prd-builder",
    "lessons": [
      {
        "id": "6.1",
        "title": "The AI PRD, section by section",
        "titleHi": "AI PRD, एक एक section",
        "minutes": 5,
        "summary": "Ten sections that turn a normal PRD into one engineering, legal and support can all build from.",
        "summaryHi": "दस sections जो एक normal PRD को ऐसा बनाते हैं जिससे engineering, legal और support सब काम कर सकें."
      },
      {
        "id": "6.2",
        "title": "Rolling out safely",
        "titleHi": "सुरक्षित तरीके से roll out करना",
        "minutes": 4,
        "summary": "Five-user pilot, staged rollout, and rollback rules written before launch.",
        "summaryHi": "पाँच users का pilot, धीरे धीरे rollout, और launch से पहले लिखे गए rollback rules."
      },
      {
        "id": "6.3",
        "title": "After launch: reading the signals",
        "titleHi": "Launch के बाद: signals पढ़ना",
        "minutes": 4,
        "summary": "The first 30 days: what to watch, how to turn complaints into tests, and when to change the model.",
        "summaryHi": "पहले 30 दिन: क्या देखें, complaints को tests में कैसे बदलें, और model कब बदलें."
      },
      {
        "id": "6.4",
        "title": "Your portfolio case and interview answers",
        "titleHi": "आपका portfolio case और interview answers",
        "minutes": 5,
        "summary": "A one-page case with real numbers and an honest failure, and a structure for AI PM interview answers.",
        "summaryHi": "असली numbers और एक ईमानदार failure के साथ एक page का case, और AI PM interview answers का structure."
      },
      {
        "id": "6.5",
        "title": "Capstone walkthrough",
        "titleHi": "Capstone walkthrough",
        "minutes": 5,
        "summary": "One problem, start to finish: from a CEO's request to a launch plan you can defend.",
        "summaryHi": "एक problem, शुरू से अंत तक: CEO की request से लेकर एक launch plan तक जिसे आप defend कर सकें."
      }
    ]
  }
];
