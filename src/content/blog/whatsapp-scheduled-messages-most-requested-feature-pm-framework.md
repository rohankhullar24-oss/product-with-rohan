---
title: "Telegram Shipped Scheduled Messages in 2019. WhatsApp Just Did. Here Is How to Decide When a Most-Requested Feature Is Ready."
seoTitle: "WhatsApp Scheduled Messages: When to Ship a Top Request"
description: "WhatsApp is rolling out scheduled messages to everyone, years after Telegram. The launch is a clean case study in feature-request triage, and this post gives you a five-question method for deciding whether the feature your users keep asking for is worth building now."
seoDescription: "WhatsApp shipped scheduled messages years after Telegram. A five-question method for deciding when a most-requested feature is worth building now."
date: "2026-11-29"
---

WhatsApp began rolling out scheduled messages to all users on iOS and Android this week. You type a message, long-press the send button, and pick a delivery time between 10 minutes and 14 days ahead. TechCrunch [reported the launch on November 25](https://techcrunch.com/2026/11/25/whatsapp-now-lets-you-schedule-messages-in-group-and-individual-chats/) and noted that Telegram and Signal have offered the feature for a while.

Telegram's own history page [lists scheduled messages and reminders](https://telegram.org/blog/6-years) among its 2019 releases. So WhatsApp is about seven years behind.

I am not here to dunk on WhatsApp. I want the question it raises, because every PM hits it sooner or later. A feature has sat on the request list for years. A competitor has had it for ages. Your team keeps pushing it down the roadmap. When is it finally the right time to build it?

WhatsApp left enough evidence in public to work through that properly. This is the method I would use.

## The timeline

Start with what happened, because the dates tell most of the story.

In February 2026, [9to5Mac reported](https://9to5mac.com/2026/02/23/whatsapp-is-finally-working-on-scheduled-messages/) that WABetaInfo had found references to scheduled messages in a WhatsApp TestFlight build. The feature could not be tested yet. 9to5Mac called it "one of the app's most-requested features" and noted that users had been working around the gap with Shortcuts.

In October, [9to5Mac wrote](https://9to5mac.com/2026/10/22/whatsapp-starts-testing-long-awaited-scheduled-messages-on-iphone/) that select iOS beta testers had it, less than two weeks after it showed up in the Android beta. The limits were already visible. Messages could be scheduled at least 10 minutes and at most two weeks ahead. Only one photo or video could be scheduled at a time. In groups, only people who were members when the message was scheduled would receive it.

On November 25, the global rollout began.

So the code surfaced in late February, testing started in October, and the public launch landed about five weeks after the iOS test. From first public sign to launch is roughly nine months.

I do not know why WhatsApp waited. The TechCrunch piece quotes no one at the company. What I can do is read the design decisions in the shipped version, because they show what the feature costs to build well. That is the useful lens for your own roadmap.

## Question 1: What job is the request hiring for?

"Scheduled messages" is a solution. The job underneath is closer to "get the right message to this person at the right moment, without me being awake or present."

Several solutions fit that job: send later, remind me to send, a quiet-hours mode that delivers in the morning, an auto-reply. Build exactly what was requested and you ship one of them, while users keep complaining about the rest.

Test it with ten recent requests. For each one, finish the sentence "I want this because ___." If the blanks mostly match, the request is clean. If they split into three different jobs, you have three features hiding under one name.

TechCrunch lists birthday messages, time zones, customer updates and team coordination as use cases. Birthdays and time zones are about timing. Customer updates are about running a business. Those are different customers with different tolerance for limits.

## Question 2: Is this demand or noise?

A request count is a weak signal. People ask for what they have seen elsewhere, and the loudest segment can drown out the one you care about.

Behavior is stronger. The 9to5Mac report mentions a Shortcuts workaround, and a workaround is a vote cast with effort. Someone who builds a clumsy automation for something your product does not do has paid a real cost to get it.

Ask three things of your own data. Are users already working around the gap, with a spreadsheet, a second app, a manual reminder or a support ticket? Do people mention it when they cancel or switch, or only when you ask? Does the gap show up in the segment you care most about, or only in the one that talks most?

If the first answer and the third are both yes, the demand is real. A pile of requests with none of those signals is a hypothesis, not a mandate.

## Question 3: What does it commit you to?

Teams skip this one, and it is where WhatsApp's shipped limits teach the most.

TechCrunch says scheduled messages send even if your phone is off or has no coverage. That implies the service holds the message and delivers it, not your handset. It is a bigger commitment than a local reminder. It needs a queue, a delivery guarantee, and a plan for the minute thousands of people have scheduled birthday greetings at once.

The group rule hides another commitment. A message goes only to members present at scheduling time, even if someone joins before it sends. That is a decision about who the message was for. It looks like an edge case until a user is surprised by it.

The limits themselves, 10 minutes to 14 days and one media item at a time, are decisions about how much to promise at launch. A smaller promise ships sooner and is easier to keep.

Write down what any feature commits you to in four places:

1. Infrastructure: what has to keep running when the user is not there?
2. Edge cases: who is affected when the context changes between creating the thing and delivering it?
3. Support: what will the first angry email say?
4. Reversal: if it goes wrong, can you turn it off without breaking trust?

The more of these are expensive, the stronger the case for a deliberately small first version. For the reversal question, I wrote about [how to sunset a feature without burning the users who depend on it](https://productwithrohan.online/blogs/sunset-a-feature-without-burning-users).

## Question 4: What does waiting cost now?

Waiting is a decision, and its price changes over time.

When a competitor ships a feature, your gap starts as a loss of the users who care most. Years later it becomes table stakes, and the loss is a first-time user who assumes every app in the category does this, finds nothing, and decides yours is behind.

Being first is worth less over time too. WhatsApp was never going to be first with scheduled messages in any way that mattered. The question was whether it could stop paying the cost of absence, which is a lower bar than differentiation.

A table-stakes feature does not need to be clever. It needs to be reliable and unsurprising. Look at what WhatsApp shipped: a long-press on the send button, a time picker, and a list of scheduled messages you can review and delete.

Ask yourself which kind of feature you are weighing. A differentiator needs a point of view and a launch to match. Table stakes needs reliability, and the goal is to close the gap quietly.

## Question 5: How will you learn from the release?

The rollout path is the part I would copy outright.

Android beta first. iOS beta under two weeks later. Global launch about five weeks after that. Three stages, each small enough to reverse, and by the time most users saw the feature, opted-in testers had been using it for weeks.

Before you start, decide what each stage is meant to teach you. With internal or friendly users, you want to know whether it works and whether anyone is confused in the first ten seconds. In a small public beta, you want to see whether the people who asked for it use it, and what they do that you did not expect. At full rollout, you want to know whether it changes the behavior you built it for, and whether support volume stays flat.

Then write down the number that would make you stop. A launch without a stop condition is a launch you cannot take back.

## A worked example you can steal

Here is the method applied to a made-up feature: bulk export for a project management tool, requested for two years. Every number below is invented for illustration.

| Question | What you find | Verdict |
|---|---|---|
| Job behind the request | Eight of ten requests say "I need to send this to my client." Two say "I need a backup." | Two jobs; build for the first |
| Real demand | 40 support tickets last quarter, and users copying data into spreadsheets by hand | Strong |
| Commitment | Large exports need a background job and email delivery; permissions must apply per row | Medium to high |
| Cost of waiting | Two competitors have it; sales reports it as a checkbox in evaluations | Rising |
| Learning plan | Beta with 50 accounts, then rollout; stop if export failures pass 2% | Clear |

The decision is not "build" or "do not build." It is "build the client-sharing export, cap it at one project at a time, and ship to a small group first." That is smaller than the request, and more honest about what you can deliver.

If the ranking step is where your team gets stuck, I covered [why prioritization frameworks fail in practice](https://productwithrohan.online/blogs/prioritization-frameworks-dont-work), and the skill of [saying no without burning trust](https://productwithrohan.online/blogs/pm-skill-of-saying-no) belongs next to it.

## Try it this week

Find the oldest request on your list, the one everyone nods at in planning and nobody schedules. Give it an hour. Write the ten "I want this because" sentences, find the workarounds in your support data, and list what it would commit you to.

You may still decide not to build it. But you will be deciding on evidence instead of habit, and the answer will fit on a page the team can read.

## Practice this with the Handbook

If you want to practice applying frameworks like this to interview-style product questions, the Product With Rohan Handbook (278 pages across five volumes) is built for that: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
