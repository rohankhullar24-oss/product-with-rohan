---
title: "How to Run Customer Discovery Interviews That Can Prove You Wrong"
description: "A practical interview method for PMs: decide what would change your mind, recruit people who can disagree, ask for stories instead of predictions, and score what you heard before you fall in love with it."
date: "2026-12-13"
---

Most discovery interviews go well. That is the problem.

You describe the idea. The customer nods. They say it sounds useful, and they would definitely try it. You write "strong interest" in the notes and take it to planning. Three months later the feature ships and the same person has not opened it.

Nobody lied to you. You asked a question that has only one polite answer, about a future the other person cannot see, and they answered it kindly. An interview that could never have told you "no" did not tell you "yes" either.

This is a method for running interviews where "no" is a possible result. It takes a little more preparation and about the same time in the room.

## Why "would you use this?" fails

A stated intention is a weak forecast of behaviour. In 2006, Thomas Webb and Paschal Sheeran [pooled 47 experiments](https://pubmed.ncbi.nlm.nih.gov/16536643/) that had successfully changed what people intended to do, then measured what they did. A medium-to-large change in intention produced only a small-to-medium change in behaviour. The effect on intention was 0.66 and the effect on action was 0.36, in standard deviation units.

Those studies were not about software, so do not turn the numbers into a conversion rate. Take the direction. Moving what someone says they will do is much easier than moving what they do, and a warm interview moves what they say.

User researchers have been blunt about this for years. Nielsen Norman Group's [guidance on interviewing users](https://www.nngroup.com/articles/interviewing-users/) warns that people are poor at predicting how they would use something they have not tried, and also unreliable when they recall how they used something before. Teresa Torres [advises against spending interview time on reactions to solutions](https://www.producttalk.org/story-based-customer-interviews/) at all, because "Would you use this?" invites polite or hopeful answers. Her alternative is to ask for a specific past instance.

So the interview has one job: collect what happened. Testing whether your solution works belongs to a prototype or an experiment, later.

## Step 1: Write down what would change your mind

Do this before you recruit anyone. Take the belief behind your idea and split it into claims that a story could contradict.

Say you want to build automatic payment reminders for small distributors who sell on credit. The belief is "they struggle to collect payments." That cannot be contradicted, because everyone who sells on credit will agree with it. Break it down:

- Chasing late payments takes the owner or a staff member real time every week.
- The delay comes from the buyer forgetting, more than from the buyer disputing the bill or lacking cash.
- The distributor has already tried to fix it in some way.
- The distributor is willing to let software message their buyers.

Now write the result that would sink each one. "Fewer than half can describe a chase from the past two weeks." "Most late payments in the stories turn out to be disputes or cash shortages." "Nobody has tried anything." "Owners refuse to automate messages to their biggest buyers."

Show this list to your designer and your engineering lead. You want them to hold you to it when the notes start to look good. If you cannot write a single result that would stop the project, you are collecting support for a decision already made. Say so, and save everyone the calls. A [decision memo](https://productwithrohan.online/blogs/how-to-write-product-decision-memo) is the honest format for that.

## Step 2: Recruit people who can disagree with you

The easiest people to reach are the ones who already like you: beta users, the customer who replies to every email, the account your sales lead calls friendly. They are useful for usability and poor for discovery.

Screen on behaviour. For the distributor example, ask a short question by phone or form: "In the last month, did any buyer pay you more than a week late?" Then make sure the sample includes people who should not have the problem much, such as distributors who sell mostly for cash, and people who solved it another way, such as those who employ a collections person. Their answers show where the problem stops.

Sample size depends on how varied the group is. A widely cited [experiment by Guest, Bunce and Johnson](https://doi.org/10.1177/1525822X05279903) analysed 60 interviews with women in two West African countries and found that themes largely stopped being new within the first 12, with the broadest ones visible by six. That was a fairly similar group answering focused questions. Treat it as a starting point: run five or six within one segment, look at whether the last two told you anything new, and keep going if they did. If you have three segments, you need that for each.

## Step 3: Ask for the last time it happened

Your discussion guide can fit on half a page. Start with one story prompt:

"Tell me about the last time a payment came in late. Start from when you noticed."

Then follow the story in order. What did you do first? Then what? Who else got involved? What were you looking at? How did it end?

When the person drifts into generalities ("usually we just call them"), bring them back gently: "And that particular time, did you call?" The general version is tidier than what happened. The specific version contains the spreadsheet they keep on the side, the cousin who does the calling, and the buyer they never chase because he is too big to annoy. Those details are what you came for.

A few swaps cover most of the damage:

| Instead of | Ask |
| --- | --- |
| Would you use automatic reminders? | What did you do the last time someone was late? |
| How often does this happen? | How many are overdue today? Can we look? |
| Is this a big problem for you? | What have you tried to fix it? |
| Would you pay for this? | What does it cost you now, in money or hours? |
| What features do you want? | Where did you get stuck that day? |

For frequency, use data wherever you have it. Your logs, their ledger and their message history beat memory.

## Step 4: Keep your idea out of the room

The moment you describe your solution, the interview changes. The person starts helping you. They suggest features, soften complaints that your idea does not address, and agree more.

Keep the pitch to the last five minutes, or leave it out of the discovery round. If you do show something, mark that point in your notes and treat everything after it as feedback on a concept, a different kind of evidence.

Watch your own reactions too. "Oh, that's great" after an answer that supports you teaches the person what you want. Use the same neutral follow-up whether the story helps you or hurts you: "What happened next?"

One more habit helps. When you hear the thing that contradicts your belief, stay on it longer than feels comfortable. "You said the buyer had not forgotten. What was going on?" Most interviewers move past this moment. It is often the most valuable thing in the hour.

## Step 5: Score it the same day

Within an hour of each call, fill one row against the claims from Step 1. Use three values only: the story supported the claim, contradicted it, or did not touch it. Add one sentence of evidence in the customer's words and note whether it came from a past event or from an opinion.

Only past events count toward the decision. "I think it would save time" goes in a separate column and stays there.

This takes ten minutes and prevents the usual failure, where the team remembers the two vivid quotes and forgets the six calls that showed nothing. Engineers who were not on the calls can read the table and argue with it, which is what you want. The same discipline that makes a [postmortem change what you ship](https://productwithrohan.online/blogs/how-to-run-a-product-postmortem) applies here: write down what happened before you write down what it means.

## Step 6: Decide, then test what people do

At the end of the round, read the sinking results you wrote in Step 1. Did any of them happen?

There are three reasonable outcomes. The problem is real and shaped the way you thought: build a small test. The problem is real and shaped differently: in our example, buyers are holding payment over disputed invoices, so reminders would irritate them and a dispute tracker is the better bet. Or the problem is mild and people have a workaround they are content with: stop.

Stopping is a result. Report it as one, with the table attached.

If you continue, the next test should ask for something that costs the customer. Time, data, money, or a risk to a relationship. For reminders, that could be uploading this week's overdue list and letting you send messages by hand to five real buyers. A yes there is worth more than twenty yeses on a call. It is also cheap: no software, one person, one week.

## A half-page template

Copy this before your next round.

- **Belief we are testing:** one sentence.
- **Claims:** three or four, each one a story could contradict.
- **What would stop us:** one result per claim.
- **Who we need:** people with the problem, people who should not have it, people who solved it another way.
- **Opening prompt:** "Tell me about the last time..."
- **Follow-ups:** what happened first, then what, who else, what were you looking at, how did it end.
- **Same-day scoring:** supported, contradicted, not touched, plus the quote.
- **Next test if we pass:** what the customer has to give up.

The point of the page is that it is written before the first call. After the calls, you will be able to explain any result as encouraging. Before them, you cannot.

## Practice this with the Handbook

If you want more practice on the same kind of product thinking, for interviews or for the job, the Product With Rohan Handbook (337 pages across five volumes) is here: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
