---
title: "Does Google's AI Know Your Product Exists? How to Check, Free"
seoTitle: "Does Google's AI Show Your Product? Check It Free"
description: "Google now reports how often its AI answers show your pages. I checked my own site: the real numbers, what was wrong, what I changed and when I'll know if it worked."
seoDescription: "How to see if Google's AI answers show your product, using free Search Console reports. My own site's real numbers, the gaps I found and the fix I'm testing."
date: "2027-01-03"
---

A post on Instagram told me that one command could make Google's AI name my business first. I run a small site that teaches product management, so I tried the useful half of that idea: check what Google's AI shows today, find the gaps, fix them.

Nobody can promise the other half. [Google's own guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says that meeting every requirement still doesn't guarantee that a page is shown.

Here's the check, my numbers and the test I've started.

## Step 1: See how often you're shown

Search Console is Google's free tool for site owners. Since August 2026 it has had a [report on AI answers](https://support.google.com/webmasters/answer/16984139) for every site. It counts how often AI Overviews and AI Mode showed a link to you, and how often someone clicked.

My site, December 4 to 31, 2026:

| | Times shown | Clicks |
|---|---|---|
| All Google web results | 286 | 15 |
| AI answers only (part of the row above) | 49 | 3 |

Two things surprised me. I was already in AI answers without trying. And 12 of my 15 clicks still came from ordinary results, so "nobody scrolls past the AI answer" isn't true for my site.

If you don't see the report, Google says you may not have been shown often enough yet.

## Step 2: See which pages it shows

This is where the gap was.

| Page | Times shown in AI answers |
|---|---|
| Home page | 17 |
| [My article on AI token costs](/blogs/tokenization-in-ai-2026) | 13 |
| My other articles | 13 |
| Free tools and project pages | 5 |
| Handbook | 1 |
| Course | 0 |
| Free AI PM test | 0 |

Google's AI knew what I write about. It had almost no idea what I've made for people to use.

## Step 3: Ask if Google has read the page

I expected to rewrite my pages. The reason was duller than that.

Paste a page's address into the box at the top of Search Console. It tells you whether Google has the page, and when it last read it.

- **The free test:** found, never read.
- **The shop page:** found, never read.
- **The course:** last read on August 28. I've rebuilt the page since then, so Google was working from an old version.

A page has to be in Google's index before an AI answer can show it. No clever wording fixes a page that hasn't been read.

## Step 4: Fix the dull thing first

What I changed on January 3:

1. **Linked the missing pages from pages Google already reads.** My test was linked from two places. Google had never read one, and had an old copy of the other. Now every article links to it.
2. **Tried to ask Google to read them.** In Search Console, check the page's address, then choose Request indexing. On January 3 mine came back with an error, so for now the links have to do the work.
3. **Wrote something only I could write.** You're reading it. Google's guide says that first-hand, original work matters more in the long run than any other tip in it.

And what I left alone, because the same guide says Google Search doesn't need it: special files for AI, special code, and pages rewritten to sound good to a machine.

## Step 5: Pick one number before you start

If you don't choose the number first, you'll find one that went up.

- **The number:** how often AI answers show my course, test, shop or Handbook pages.
- **Before:** 1 time in 28 days.
- **It worked if:** 10 or more times from January 5 to February 1.
- **I'll check on:** February 4, and I'll put the result here, good or bad.

Even 10 would be small, and it wouldn't prove that my changes caused it. Google may simply get round to a page by itself. But it would tell me that the pages can be found, which comes before anything else.

## Do this for your product

1. Open the AI report in Search Console and note the last 28 days.
2. Sort by page. Is the page you care about there?
3. If it isn't, check whether Google has read it.
4. If it hasn't, link to it from a page that Google has read, and request indexing.
5. Write down one number and one date. Then wait.

No product of your own? It's still a good answer to "how would you measure this?" in an interview: a baseline, one metric, a threshold and a date, all set before the change.

[The Product Manager Handbook](/handbook) has a full volume on execution, including metrics and experiments. You can [read one solved case free](/handbook#sample) first, or try the [free AI PM test](/ai-pm-test).
