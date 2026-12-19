import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { reviewBuild, reviewConfigured } from "@/lib/course/review";

export const dynamic = "force-dynamic";
export const maxDuration = 90;

// Health check for the automatic build review. On the live site it only says
// whether the reviewer is switched on. On preview builds it also runs one
// review of a fixed sample capstone, so the reviewer can be tested end to end.
const SAMPLE = `AI PRD: Stride & Co. support assistant
Problem: 40% of support chats ask where an order is or how to return shoes. Agents spend about 6 minutes each.
Users: online shoppers in India, mostly on phones.
What it does: answers order status, sizing and return questions from our policy files, with the source shown. It never promises refunds; it hands those to a human.
When unsure: it says "I'm not sure" and offers a human agent.
Evals: 30 test questions, pass = correct answer with the right source, launch at 90% pass.
Cost: about Rs 0.60 per conversation.
Rollout: 10% of chats for 2 weeks, then 50%.
Portfolio case: I cut the test set failures from 9 to 2 by adding source checks. Next I'd add Hindi.`;

export async function GET(request: NextRequest) {
  const configured = reviewConfigured();
  if (process.env.VERCEL_ENV !== "preview") return NextResponse.json({ configured });
  if (isRateLimited(request, "review-check", 3, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }
  if (!configured) return NextResponse.json({ configured, error: "ANTHROPIC_API_KEY is not set for preview builds." });
  try {
    const started = Date.now();
    const review = await reviewBuild({ week: 6, text: SAMPLE });
    return NextResponse.json({ configured, ms: Date.now() - started, review });
  } catch (err) {
    return NextResponse.json({ configured, error: err instanceof Error ? err.message : "failed" }, { status: 502 });
  }
}
