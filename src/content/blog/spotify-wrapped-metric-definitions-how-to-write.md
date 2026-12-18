---
title: "Spotify Wrapped Publishes Its Counting Rules. Here Is How to Write a Metric Definition Your Team Cannot Misread"
seoTitle: "How to Write a Metric Definition: A Spotify Wrapped Lesson"
description: "Spotify Wrapped 2026 spells out its date window, thresholds, exclusions and ranking units. Use it as a template to write metric definitions that engineering, analytics and leadership read the same way."
seoDescription: "Spotify Wrapped spells out its date window, thresholds and exclusions. Use it as a template for metric definitions your whole team reads the same way."
date: "2026-12-06"
---

Spotify Wrapped arrived on December 2, and millions of people did what they do every year. They looked at their top song and argued with it.

"I played that other one far more." Maybe. Spotify published [a page explaining how each Wrapped story is counted](https://newsroom.spotify.com/2026-12-02/wrapped-explained-listening-receipts/), and it settles a good share of those arguments. Your year, for Wrapped purposes, ran from January 1 to November 15. Anything you looped after November 15 is not in it.

I like that page for a reason that has nothing to do with music. It is a set of metric definitions written for people who will fight about the result. Your dashboard has the same audience. It just fights in meetings.

## What the page actually specifies

Read it as a PM and the choices stand out.

There is a window: January 1 through November 15, 2026.

There is an entry bar. To get a personal Wrapped you need at least 30 different tracks streamed for more than 30 seconds each, outside private mode, and at least five different artists.

There are exclusions, and they are split. Listening in a private session, or to things you excluded from your Taste Profile, still counts toward your total minutes. It does not shape the stories about your taste. Background sounds such as white noise work the same way.

There is a unit for each ranking, and the units differ. Top Songs are ranked by how many times you streamed each track. Top Artists use weighted streams, where the primary artist on a collaboration gets more weight than the others. Top Podcasts are ranked by listening time. Top Albums use a score that looks at how often you streamed the tracks and how your listening spread across them.

And there are thresholds. An album qualifies if you heard at least 70% of its tracks or at least 15 of them, and singles, EPs and compilations are left out. A podcast needs at least 60 minutes across three or more episodes.

Every one of those lines is a decision somebody had to make. Each could reasonably have gone the other way, and the numbers on your screen would have changed.

## Why "active users" starts so many arguments

Now think about the metric your team quotes most. Say it is weekly active users.

Does a user who opened the app from a push notification and closed it after two seconds count? What about an internal test account? A week that starts on Monday, or any rolling seven days? Which time zone? If one person uses a phone and a laptop without logging in on one of them, is that one user or two?

Most teams have answers. They live in a SQL file, in an analyst's head, and in a slightly different form in the marketing dashboard. Then two people bring two numbers to the same review, and the meeting turns into a hunt for whose query is wrong. Usually neither is. They answered different questions and gave them the same name.

I have written before about [metrics that mislead even when they are computed correctly](https://productwithrohan.online/blogs/product-metrics-every-pm-should-know). This is the step before that. You cannot judge whether a number misleads until you know what it counts.

## The seven lines a metric definition needs

I would write every important metric as a short card with seven lines. If a line is blank, the definition is not finished.

### 1. The question it answers

Start with one plain sentence. "How many people got value from the product this week?" is a question. "WAU" is a label. The sentence is what lets a new joiner tell whether the rest of the card is right. If your activity rule counts a two-second open, and the question is about getting value, the card contradicts itself and you can see it.

### 2. The unit

What is one thing being counted? A person, an account, a device, an order, a stream? Spotify counts streams for songs and time for podcasts. A three-minute song played ten times and a ninety-minute episode played once are not comparable by plays, so the unit changes with the content. Write yours down, and write why.

### 3. The qualifying action and threshold

State what has to happen, and how much of it. "More than 30 seconds" is a threshold. "At least 60 minutes across three episodes" is two thresholds joined together, which stops one long accidental play from making something your top podcast.

Pick the action closest to the value the user came for. For a payments product that might be a successful transaction, not a login. For a document tool it might be an edit or a comment, not a view.

### 4. The window

Give the start, the end, the time zone, and whether it rolls or sits on the calendar. Say when late data stops being accepted. Wrapped stops at November 15, well before it ships, and tells you so. A monthly number that keeps moving for a week after month end needs the same note, or someone will screenshot it on the first and challenge you on the eighth.

### 5. Inclusions and exclusions

List test accounts, employees, bots, refunds, reversed transactions, free trials and anything else that has caused a dispute. Then look for the split case, which teams often miss. Spotify does not simply include or drop private listening. It keeps it in one measure and removes it from another.

You will have cases like this. A refunded order may belong in "orders placed" and not in "revenue". Write both rules, on both cards.

### 6. The tie to a decision

Name who looks at the number and what they would do if it moved. If nobody can say, it is a report, and it should not sit on the main dashboard.

This line also protects you from improving the number without improving anything. Lower a threshold and active users go up overnight with no change in behaviour. That is a close cousin of [the product dilution trap](https://productwithrohan.online/blogs/metric-improved-nothing-better-dilution-trap), where the headline gets better and the thing underneath does not.

### 7. The owner and the change log

One named person approves changes. Every change gets a date, the old rule, the new rule and the expected effect on the history. Without this, a chart can step up in March and nobody remembers by August that the definition moved.

## A filled-in example

Here is the card for a made-up grocery delivery app.

**Name:** Weekly ordering households.

**Question:** How many households relied on us for a shop this week?

**Unit:** Household, identified by delivery address plus account. Two family members ordering to one address count once.

**Qualifying action:** At least one order delivered, with a net value above the minimum basket after refunds.

**Window:** Monday 00:00 to Sunday 23:59 India time. Final on the following Wednesday, once refunds have settled.

**Excluded:** Employee accounts, test orders, fully refunded orders. Partially refunded orders count if they stay above the minimum.

**Decision:** The growth lead reviews it weekly. Two falling weeks in a city trigger a check on delivery slots and stock availability there.

**Owner and log:** One analyst. Changes recorded on the card with date and restated history.

It fits on half a page. Notice how many arguments it settles in advance, and how many you could still pick. Is address plus account the right way to identify a household? Perhaps not in shared flats. Good. That disagreement is now visible and can be settled once.

## Where Wrapped stops short, and what to copy anyway

The page is not complete. Each artist card carries a "Listening Power" score from 1 to 1,000, and Spotify does not explain how it is calculated. The same cards place you among an artist's listeners by total minutes, while your Top Artists list uses weighted streams. Both are defensible. A user who sees a high rank for an artist who is not their number one could still be puzzled.

That is the lesson for internal metrics too. A composite score hides its choices, so publish the parts or expect people to distrust the total. And when two measures on one screen use different units, say so next to them, not in a document three clicks away.

Spotify does one more thing worth stealing. Behind several stories there are "Listening Receipts", which show up to your top 20 items with a month-by-month breakdown. Someone who doubts the headline can look underneath. Give your own readers the same door: one click from the number to the rows, or at least to the breakdown by segment and week.

## How to roll this out without starting a project

Do not try to define every metric. You will produce a spreadsheet nobody opens.

Take the three numbers that appeared in your last leadership review. For each, ask the analyst, the engineering lead and one business partner to fill in the seven lines separately, without talking. Give them fifteen minutes. Then put the three versions side by side.

The differences are your agenda. Settle them in one meeting, record the decision and the reason, and link the card from the dashboard tile itself. A [short decision memo](https://productwithrohan.online/blogs/how-to-write-product-decision-memo) works well for the contested ones, because someone will want to reopen them in six months.

Then restate history where you can. If you cannot, mark the date on the chart. A visible break is better than a trend line that quietly compares two different things.

## Do this on Monday

Pick the one number you are most likely to be asked about next week. Write the seven lines. Send it to the person who most often disputes it and ask which line they would change.

If they change nothing, you have a definition. If they change two lines, you have just saved the argument from happening in front of your director.

## Practice this with the Handbook

If you want more practice defining and diagnosing metrics the way interviewers and reviewers ask for it, the Product With Rohan Handbook (337 pages across five volumes) covers it: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
