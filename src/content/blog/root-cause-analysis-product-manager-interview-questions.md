---
title: "Root Cause Analysis Questions in PM Interviews: One Worked Answer and 12 to Practise"
seoTitle: "Root Cause Analysis Questions for PM Interviews, Solved"
description: "A metric dropped and the interviewer wants to know why. A six-step method for RCA questions, one answer worked through with numbers, and 12 questions to practise."
seoDescription: "How to answer root cause analysis (RCA) questions in product manager interviews: a six-step method, a full worked answer and 12 practice questions."
date: "2026-12-31"
---

A root cause analysis question gives you a number that moved and asks you why. "Orders fell 20% this week. What happened?"

You don't have the data, and the interviewer knows it. They are not waiting for the right cause. They are watching how you get from a hundred possible causes to one you could test this afternoon. A calm order beats a clever guess.

Candidates in India report it often. There are RCA questions in accounts from [Flipkart](https://www.glassdoor.co.in/Interview/Flipkart-Product-Manager-Interview-Questions-EI_IE300494.0,8_KO9,24.htm) and [Swiggy](https://www.ambitionbox.com/interviews/question/what-is-the-root-cause-analysis-rca-of-the-5-drop-in-google-docs-usage-QuP0Hy82), and NextLeap keeps [a whole section](https://nextleap.app/interview-preparation/product-management/questions/topic/rca) of them, six pages long.

## The six steps

1. **Pin down the metric.** What exactly is counted, and what is it divided by? "Conversion" can mean orders per visit, per user or per cart.
2. **Get the size and the shape.** How big is the change, since when, and compared with what? Ask if it was sudden or gradual.
3. **Check that it's real.** A tracking change, a late data load or a new definition can all look like a drop.
4. **Find where it lives.** Split by platform, app version, city, new or returning user, and category. Stop when one slice explains most of the change.
5. **Break the metric into its parts.** Write it as a formula or a funnel and find the part that moved.
6. **List causes, then test one.** Inside causes first (a release, an experiment, a price change, stock), then outside ones (a festival, a rival's sale, an outage at a partner). Say what you'd check for the likeliest one, what you'd fix, and how you'd know it worked.

Step 2 does more work than people expect, because the shape narrows the list before you've opened a dashboard.

| Shape of the change | Look here first |
|---|---|
| Falls off a cliff in an hour or a day | A release, an outage, a payment partner, broken tracking |
| Slides over days, in steps | A release being rolled out in stages, stock running out |
| Drifts down over months | A competitor, a weaker mix of new users, a tired product |
| Drops and comes back on its own | A holiday, the weather, a one-off event |
| Same dip at the same time last year | Season, not a problem |

## A worked answer

**The question:** "Items added to cart on a shopping app are down 10% over three days. Why?"

NextLeap lists a version of this under [Flipkart](https://nextleap.app/interview-preparation/product-management/questions/company/flipkart). The answers and numbers below are invented so you can follow the logic.

**You:** "When we say items added to cart, is that the total count, or the rate per product page viewed?"

**Interviewer:** "Total count per day. It was 2,00,000. It's now 1,80,000."

**You:** "Did it fall in one go, or step by step?"

**Interviewer:** "Step by step, over three days."

**You:** "Has anything changed in how we record it? And do orders show the same fall?"

**Interviewer:** "Tracking is unchanged. Orders are down too."

So it's real, and it came in steps. Hold on to that, because a staged release looks exactly like this.

**You:** "I'd break the number into three parts: visits, times product pages viewed per visit, times the share of those views that end in an add to cart."

| Part | Before | Now |
|---|---|---|
| Visits a day | 10,00,000 | 10,00,000 |
| Product pages per visit | 4 | 4 |
| Views that end in an add | 5.0% | 4.5% |
| **Items added a day** | **2,00,000** | **1,80,000** |

People still come and still look. Something on the product page is stopping them, so search, home and marketing are off the list.

**You:** "Is the add rate down everywhere, or on one platform or version?"

**Interviewer:** "iPhone and web are flat at 5.0%. Older Android versions too. The newest Android version, which now has 35% of all views, is at 3.6%."

Check it out loud: 35% of views at 3.6%, plus 65% at 5.0%, gives 4.5%. That one version explains the whole drop, and you can stop splitting by platform.

**You:** "On that version, is every category down?"

**Interviewer:** "Fashion, which is 40% of its views, is down to 1.5%. Everything else is still at 5.0%."

Check that too: 40% at 1.5% and 60% at 5.0% gives 3.6%. The whole drop now sits in one category on one version.

**You:** "Fashion is where you must pick a size before adding to cart. So my first guess is that the new version changed the size picker. I'd open the product page on a small Android phone and look. If the picker has moved below the first screen, shoppers see a grey button and no reason for it."

**You:** "I'd switch the old product page back on for that version today, because we lose about 20,000 adds a day while we discuss it. If I'm right, the fashion add rate on that version goes back to 5% within a day. Then I'd fix the picker, test it on a small group, and add a size check to our release list."

That's a complete answer. It names one cause, proves it covers the full drop, says what happens today, and says what would prove it wrong.

## 12 questions to practise

The first six have been reported by candidates or listed on question banks. The rest are mine, picked because the metric alone can fool you.

| Question | A good first move |
|---|---|
| [YouTube's ad revenue in India has fallen for three months](https://www.glassdoor.co.in/Interview/Flipkart-Product-Manager-Interview-Questions-EI_IE300494.0,8_KO9,24.htm) | Split revenue into ads shown and price per ad |
| [Swiggy orders are down 20% on last week](https://prachub.com/interview-questions/diagnosing-a-sudden-20percent-week-over-week-fall-in-swiggy-orders-with-metrics) | Compare with the same week last year |
| [Google Docs usage is down 5%](https://www.ambitionbox.com/interviews/question/what-is-the-root-cause-analysis-rca-of-the-5-drop-in-google-docs-usage-QuP0Hy82) | Define usage: opens, edits or time spent |
| [YouTube has more monthly users, but less time per user](https://nextleap.app/interview-preparation/product-management/questions/topic/rca) | Check whether new users pull the average down |
| [Swiggy's average order value went up. Is that bad?](https://nextleap.app/interview-preparation/product-management/questions/topic/rca) | Look at order count. Small orders may have gone |
| [Escalations for wrong items delivered are up 15%](https://nextleap.app/interview-preparation/product-management/questions/topic/rca) | Divide by orders before you worry |
| Sign-ups doubled, first orders didn't move | Split sign-ups by where they came from |
| The app rating fell from 4.4 to 4.0 in a week | Read the newest one-star reviews by version |
| Average delivery time is up, but only at dinner | Compare riders on duty with orders by hour |
| Support tickets are up 30%, orders are flat | Find the one ticket reason that grew |
| Refunds are down 40% | Check the refund flow still works |
| An experiment won, but the total didn't move | Check how many users ever saw it |

The refunds one catches people. A number going the "right" way can still be a fault.

## Where good candidates lose marks

- **Listing causes before asking anything.** Ten causes in the first minute tells the interviewer you guess for a living.
- **Splitting forever.** Each cut should remove something. If it doesn't, say so and move to the funnel.
- **Skipping the sum.** When you find a slice, show that it's big enough to explain the drop. It takes one line.
- **Stopping at the cause.** Finish with today's action, the longer fix and the number you'd watch.

## Questions

**What is root cause analysis in product management?** It's finding why a product metric changed, by checking the data, narrowing down where the change happened, and testing the likeliest cause.

**How long should an RCA answer take?** I'd plan for 15 to 20 minutes, with the first few spent on questions. Follow the interviewer if they push you to move faster.

**Is it fine to ask for data?** Yes. Ask for one thing at a time and say what you'd conclude from each answer.

**Is RCA the same as the 5 whys?** No. The 5 whys digs down from one known problem. A metric drop needs you to find the problem first, then dig.

Related: [Product metrics every PM should know](/blogs/product-metrics-every-pm-should-know) and [50 product manager interview questions](/blogs/product-manager-interview-questions-answers).

If you want more worked answers in this style, [The Product Manager Handbook](/handbook) has 19 solved cases and five full mock interviews. You can [read one solved case free](/handbook#sample) before you decide.
