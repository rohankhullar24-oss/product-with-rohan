---
title: "Run a Premortem Before You Launch. Here Is the 45-Minute Version."
description: "A premortem asks your team to imagine the launch already failed and write down why. Here is a 45-minute format, a worked example and the template to copy."
date: "2026-12-27"
image: "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/blogs/run-a-premortem-before-product-launch/cover.png"
---

Picture this. You ship a self-serve refund button on Thursday. The readiness review on Wednesday went well. Engineering is done, support has a macro, and everyone says some version of "feels good."

By Friday afternoon the button has been used 400 times, finance cannot match half the partial refunds to orders, and support is answering "where is my money?" in three languages. Nobody in Wednesday's meeting was careless. Nobody was asked to be worried.

A readiness review asks "are we ready?" and rewards the answer "yes." A premortem asks a different question, and it gets different answers.

> **The short version**
>
> 1. Tell the team the launch has already failed, then have everyone write down why, alone and in silence.
> 2. Turn the top five reasons into a changed plan, a tripwire (a number, a threshold and an owner) or an accepted risk.
> 3. Run it two weeks before launch, while you can still change something.

![A timeline comparing a postmortem, which looks back after a failed launch, with a premortem, which looks back from an imagined failure while the plan can still change.](https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/blogs/run-a-premortem-before-product-launch/cover.png)

## What a premortem is

Psychologist Gary Klein described the method in the [September 2007 Harvard Business Review](https://hbr.org/2007/09/performing-a-project-premortem). He calls it the hypothetical opposite of a postmortem. A postmortem tells you why the patient died. A premortem asks you to assume the patient died and work out why, while there is still time to treat them.

Klein cites a 1989 study by Deborah Mitchell, Jay Russo and Nancy Pennington. It found that imagining an event has already happened increases the ability to correctly identify the reasons for it by 30%.

You do not need the statistic to feel the effect. Compare two sentences. "What could go wrong?" invites a shrug. "It is January and this launch was a mess. What happened?" invites stories.

## Why your readiness review misses it

In a readiness review, raising a risk sounds like blocking the launch. The person who speaks up carries the cost, and the room moves on.

In a premortem, raising a risk is the assignment. The failure is already imagined, so nobody is being negative. They are being useful.

That shift matters most for the people who see problems first and say them last: the support lead, the finance analyst and the engineer who noticed an edge case in code review.

## The 45-minute format

Book 45 minutes and invite the people closest to the work. Add someone from support and someone from finance or operations, because they will describe failures your product team cannot see.

| Minutes | What happens |
|---|---|
| 0 to 5 | You say: "It is three months after launch and it failed badly. Write down why." |
| 5 to 15 | Everyone writes reasons alone, in silence, one per sticky note |
| 15 to 30 | Go around the room, one reason per person per round, no debate |
| 30 to 40 | Group duplicates, then each person votes for the three that worry them most |
| 40 to 45 | Assign an owner and a next step to the top five |

Two rules keep it honest.

First, the silent writing is not optional. If people speak first, the most senior voice sets the list. Klein's version has the project manager read first. I prefer going last, because the person who built the plan tends to anchor everyone else. Pick one order and stay consistent.

Second, no defending. If you hear yourself saying "that won't happen because," stop. You are not judging the risk yet. You are collecting it.

## Turn risks into decisions

A list of worries is not a result. Each of the top five risks needs one of three outcomes:

1. **Change the plan.** Cut scope, add a limit, delay a market, or add a step before launch.
2. **Set a tripwire.** Name the metric, the number that means trouble and the person who checks it.
3. **Accept it on purpose.** Write it down with the reason. A risk you chose to carry is different from one you missed.

Here is what the refund button board might look like after one session:

![A premortem board for a refund button with five risks. Each row shows the risk, the change or tripwire, and an owner.](https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/blogs/run-a-premortem-before-product-launch/board.png)

Notice what the tripwires look like. "Watch refund volume" is not one. "If refunds per 1,000 orders pass 25 in week one, pause the button and call the owner" is one. It has a number, a trigger and a name.

## Four ways it goes wrong

- **Too late.** A premortem the day before launch is a ritual, because nothing can change. Two weeks out is a plan.
- **Generic risks.** "Scope creep" and "timeline" appear in every project. Push for specifics: "support cannot tell which refunds are partial."
- **No owners.** A risk without a name beside it is a wish. Leave the room with five names.
- **Gloom.** End by asking what you feel better about now. The goal is a stronger launch, not a quieter one.

If your launch involves a decision that still needs a final call, pair this with [a review that ends in a decision](https://productwithrohan.online/blogs/run-a-stakeholder-review-that-ends-in-a-decision). And if the risks you uncover depend on what customers actually do, check your assumptions first with [interviews that can prove you wrong](https://productwithrohan.online/blogs/customer-discovery-interviews-that-can-prove-you-wrong).

## A template to steal

Copy this into any doc and fill it in during the session:

- **The launch:** one sentence.
- **The imagined failure:** one sentence, dated three months out.
- **Top five reasons:** each with a vote count.
- **For each:** plan change, tripwire, or accepted. Owner. Date.
- **Review date:** a calendar slot two days after launch to check every tripwire.

My position: run one before every launch that touches money, data or a large share of your users. Skip it for a copy change. The cost is 45 minutes, and what you buy is the Wednesday meeting where somebody finally gets to say the thing they were thinking.

Which launch on your calendar right now has never had someone write down how it fails?

## Keep going with the Handbook

For more templates like this one for the meetings and documents a PM runs every week, the Product With Rohan Handbook (278 pages across five volumes) is here: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
