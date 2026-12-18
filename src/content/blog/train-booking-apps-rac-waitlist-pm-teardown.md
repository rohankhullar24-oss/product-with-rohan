---
title: "WL20/WL15 Is Not an Answer: What Indian Train Apps Really Sell"
seoTitle: "RAC and Waitlist on Indian Train Apps: A PM Teardown"
description: "A PM teardown of the RAC and waiting list flow in Indian train booking: earlier charts, waitlist caps, ConfirmTkt's refund guarantee, and the five metrics I'd track."
seoDescription: "A PM teardown of RAC and waitlist in Indian train booking: charting times, waitlist caps, refund guarantees and five metrics to track."
date: "2026-12-16"
image: "https://productwithrohan.online/blog/train-booking-apps-rac-waitlist-pm-teardown/cover.png"
---

*Nobody books a waitlisted ticket for the seat. They book it for a decision.*

My train home last weekend was RAC when I booked it. For days, I had one question. Will I get my own berth, or will I share one? Every app I opened gave me a code instead of an answer.

That code is where this teardown starts.

## What the screen says, and what I want to know

An Indian train ticket can sit in a status most of the world has never seen. [RAC means Reservation Against Cancellation](https://en.wikipedia.org/wiki/Reservation_against_Cancellation). You can board and travel in a reserved coach, usually sharing a side lower berth with another passenger until a berth frees up. A waitlisted ticket is worse. You can't travel in a reserved coach unless it confirms.

The status itself is written like WL20/WL15. The first number is where you were when you booked. The second is where you are now.

That's system language. It tells me where I sit in a queue. It doesn't tell me the thing I actually need, which is whether to book a backup bus tonight.

It also hands the user a maths problem. People see WL15, guess how many will cancel before the chart, and make up their own odds. The app already has better data than their guess.

## The reframe: the product is certainty, not a seat

When a ticket is confirmed, the app's job is done. When it's RAC or waitlisted, the app's job starts. The user is now buying a decision: wait, or make another plan.

Every feature worth studying in this flow is about that decision. Three changes stand out.

**1. Railways moved the moment of truth earlier.** On 30 June 2025, the ministry said [reservation charts would be prepared eight hours before departure instead of four](https://www.business-standard.com/india-news/indian-railways-passenger-reservation-chart-departure-booking-rules-125063000537_1.html). In December 2025 it went further. [Trains leaving between 5:01 am and 2:00 pm now get their chart by 8:00 pm the previous day](https://www.republicworld.com/india/ticket-still-in-wl-or-rac-you-can-now-check-its-status-10-hours-before-train-departure). The rest get it 10 hours ahead.

That's the biggest UX change in this whole flow. It shipped as a policy, not an app release.

**2. Railways capped how much hope it sells.** An order on 17 April 2025 limited waitlisted tickets to 25% of capacity. After pushback, a fresh order in June 2025 [set the cap at 60% for AC classes and 30% for non-AC classes](https://www.deccanherald.com/india/railway-ministry-enhances-passengers-waiting-list-cap-from-25-to-60-for-ac-classes-3608051). Fewer people end up holding a ticket that was never going to confirm.

**3. Private apps put a price on the uncertainty.** ConfirmTkt shows a confirmation chance and sells an opt-in [Alternate Travel Plan](https://www.confirmtkt.com/alternate-travel-plan). If your train ticket is still fully waitlisted when the chart comes out, you get 2X the fare back. Half goes to your original payment method. The other half comes as a coupon, valid for 7 days and one booking.

## The moat

The railway owns the truth. The chart is the final answer, and nobody else can produce it.

A private app's moat is prediction. Years of waitlist movement, per train, per class, per season, is hard to copy. But it cuts both ways. A prediction that says "likely" and turns out wrong costs more trust than no prediction at all.

The guarantee is the clever part. It's a small insurance product, and it only works if the app predicts better than the fee it charges. Look at how it pays out, too. Half the money comes back as a coupon for another booking on the same app within a week. So the refund doubles as a retention feature.

## The threat

The first threat is the middle nobody insures: RAC. ConfirmTkt's plan doesn't pay out on RAC or partly confirmed bookings. Yet RAC is exactly where I felt the most doubt. I knew I'd travel. I didn't know if I'd sleep.

The second threat comes from the railway itself. Every time the chart moves earlier, the window in which a prediction is worth paying for gets shorter. If you learn the answer the night before, a guess made three days earlier matters less.

The third is trust. Different apps can show different chances for the same ticket. The user has no way to tell which one is right until the chart settles it.

## What I'd build

- **Odds from history, not a bare number:** next to WL15, a line like "70% of tickets at this position on this train and class got confirmed." The 70% is only an example. The real figure should come from past confirmations for that exact train, class and waitlist position. A WL number makes people do the maths. A confirmation rate gives them the answer.
- **One plain line in place of the code:** "You will travel. You may share a berth until someone cancels."
- **The answer time, not just the status:** "You'll know by 8:00 pm tonight."
- **The backup on the same screen:** at chart time, if the ticket didn't confirm, show the next bus or train right there.
- **RAC explained with a picture:** two people, one side lower berth, and what happens when a berth frees up.

## The metrics I'd instrument

These lean toward catching damage early, because a broken prediction looks fine on a revenue chart for months.

1. **Decision lead time:** hours between a user getting a final status and departure. Earlier charts should push this up.
2. **Backup conversion at chart time:** the share of unconfirmed users who book another option within an hour of the chart.
3. **Prediction calibration:** of tickets shown as "likely", how many actually confirmed. Check it per route, not as one average.
4. **Status checks per booking:** if people refresh the same ticket again and again, the screen isn't answering their question.
5. **Guarantee loss ratio:** payouts against fees collected, by route and season.

## What I'm not confident about

I haven't seen any app's internal data, so the build ideas and metrics are my own construction.

ConfirmTkt's page doesn't state the fee for its plan, so I can't say whether it's good value. The December 2025 chart timing comes from news reports of the Railway Board decision. I couldn't find the circular itself. And "RAC is the anxious middle" is my reading as a passenger, not a measured number.

## Go deeper

Flows like this make great product sense cases in PM interviews. I've worked through 19 of them, with frameworks and mock interviews, in the PM Handbook at [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
