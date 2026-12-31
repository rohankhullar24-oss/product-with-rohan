---
title: "Kano Model Example: The Survey, the Scoring Table and One Case Worked to the End"
seoTitle: "Kano Model Example With Survey and Scoring Table"
description: "How to run a Kano study on your own features: the two survey questions, the table that scores them, a worked example with numbers and how to read the result."
seoDescription: "Kano model example for product managers: the two survey questions, the 25-cell scoring table, a worked case with numbers, and the mistakes to avoid."
date: "2026-12-31"
---

The Kano model sorts features by how people feel when a feature is there, and how they feel when it's missing. The two are not opposites, and that's the whole idea.

Nobody thanks you for a payment page that works. They leave if it doesn't. A live map of the delivery rider is the other way round: lovely to have, and hardly missed if you never offered it.

Noriaki Kano and three co-authors published it in Japan [in 1984](https://en.wikipedia.org/wiki/Kano_model). It's still useful, because "would you like this feature?" gets a yes to almost everything.

## The five types

| Type | If you have it | If you don't | Also called |
|---|---|---|---|
| Must-be | Nobody notices | They're angry | Basic |
| One-dimensional | The better it is, the happier they are | They're unhappy | Performance |
| Attractive | They're delighted | Nobody minds | Delighter |
| Indifferent | Nobody cares | Nobody cares | |
| Reverse | It annoys them | They're glad | |

## The two questions

Ask about each feature twice.

1. How would you feel if the app **had** this?
2. How would you feel if the app **did not have** this?

Both get the same five answers. This is [the wording taught by the Center for Quality of Management](https://www.walden-family.com/public/cqm-journal/2-4-Whole-Issue.pdf) in 1993, and most versions since are close to it.

- I like it that way
- It must be that way
- I am neutral
- I can live with it that way
- I dislike it that way

Describe what the user gets, not the feature's name. "You can see where your rider is on a map" beats "live tracking".

## The scoring table

Find the answer to question 1 on the left, and the answer to question 2 along the top.

| Has it ↓ / Doesn't have it → | Like | Must be | Neutral | Live with | Dislike |
|---|---|---|---|---|---|
| **Like** | Q | A | A | A | O |
| **Must be** | R | I | I | I | M |
| **Neutral** | R | I | I | I | M |
| **Live with** | R | I | I | I | M |
| **Dislike** | R | R | R | R | Q |

A is attractive, O is one-dimensional, M is must-be, I is indifferent and R is reverse. Q means the two answers contradict each other. A few are normal. If one feature gets a lot of them, your question was confusing.

Someone who likes having a feature and dislikes not having it lands on O. Someone who's neutral about having it but dislikes not having it lands on M.

## A worked example

You run a grocery delivery app, and there's room for two of four ideas this quarter. You ask 100 regular customers. The counts are invented.

| Feature | A | O | M | I | R | Q | Type |
|---|---|---|---|---|---|---|---|
| Items shown are really in stock | 6 | 27 | **58** | 7 | 0 | 2 | Must-be |
| Choose a replacement before packing | 22 | **38** | 28 | 10 | 1 | 1 | One-dimensional |
| Live map of the rider | **46** | 24 | 11 | 17 | 1 | 1 | Attractive |
| Recipe ideas for your cart | 19 | 6 | 2 | **64** | 8 | 1 | Indifferent |

The biggest count gives the type. But look at the second row: 38 say one-dimensional, 28 say must-be. The label hides that, so work out two more numbers for each feature.

- **Better** = (A + O) ÷ (A + O + M + I). How much having it can please people. Closer to 1 is stronger.
- **Worse** = −(O + M) ÷ (A + O + M + I). How much lacking it can upset them. Closer to −1 is stronger.

For the replacement feature, Better is (22 + 38) ÷ 98 = 0.61, and Worse is −(38 + 28) ÷ 98 = −0.67.

| Feature | Better | Worse |
|---|---|---|
| Items shown are really in stock | 0.34 | −0.87 |
| Choose a replacement before packing | 0.61 | −0.67 |
| Live map of the rider | 0.71 | −0.36 |
| Recipe ideas for your cart | 0.27 | −0.09 |

**The decision:** fix stock first, since it hurts most when it's wrong. Do replacements second, because they score well both ways. The map waits, even though it has the highest Better score. It would please people who are still annoyed about missing milk. Drop the recipes.

If you'd asked "which of these would you like?", there's a fair chance the map would have won.

## A real result that turned on one person

Check how close the counts are before you trust a label. In [a 2025 study of walking aids for older people](https://pmc.ncbi.nlm.nih.gov/articles/PMC11751321/), 93 people filled in a Kano survey. Structural stability came out as a must-be, with 25.81% of answers. Indifferent had 24.73%.

Out of 93 people, that's 24 against 23. If one person had answered differently, it might have been labelled as something nobody cares about. For a walking aid.

So when the top two are close, say so, and split the answers by type of customer. You'll often find two groups who want different things. When two types tie, the 1993 guide suggests taking the more serious one, in this order: must-be, one-dimensional, attractive, indifferent.

## What to do with each type

- **Must-be:** build it to a solid level and stop. Extra polish won't be noticed.
- **One-dimensional:** keep improving it. This is where rivals get compared.
- **Attractive:** pick one or two. They're what people tell friends about.
- **Indifferent:** drop it, or find out if the few who care are the ones who pay.
- **Reverse:** make it optional, or don't build it.

Then ask again in a year. Delighters turn into basics once everybody has them.

## Mistakes to avoid

- **Testing twenty features.** Each one costs two questions. Keep it under ten, or people stop reading.
- **Asking people who've never used the product.** They'll guess.
- **Treating the type as a priority list.** Kano knows nothing about cost or strategy. It tells you what kind of feature you have, and [deciding is still your job](/blogs/prioritization-frameworks-dont-work).
- **Skipping the interviews.** The survey says that people dislike something. It won't say why. [Talk to a few of them](/blogs/customer-discovery-interviews-that-can-prove-you-wrong).

## Questions

**What is the Kano model in simple words?** A way to sort features into ones people expect, ones where more is better, ones that delight, and ones nobody cares about, using two questions for each feature.

**How many people do I need?** There's no fixed number. [A Microsoft guide](https://microsoft.com/en-us/research/uploads/prod/2022/01/KANO-Best-Practices.pdf) passes on advice to ask 50 to 300 people. With under 100 answers, expect close calls like the one above, and more so once you split by group.

**What's the difference between Kano and RICE?** Kano tells you how customers feel about a feature. RICE estimates its value against the effort. Use Kano to decide what's worth scoring.

**Can I use it in an interview?** Yes, for "how would you prioritise these features?" Name the type of each feature and say why. Don't recite the table.

[The Product Manager Handbook](/handbook) sets Kano beside RICE, ICE, MoSCoW and the rest in a list of 100 frameworks, with a chapter on when to use which. You can [read one solved case free](/handbook#sample) first.
