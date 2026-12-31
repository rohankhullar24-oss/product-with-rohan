---
title: "Acceptance Criteria Examples: 8 User Stories Written So Nobody Has to Guess"
seoTitle: "Acceptance Criteria Examples for 8 Common User Stories"
description: "What good acceptance criteria look like, with eight worked user stories (login, search, payments, refunds, an AI feature and more) you can copy and change."
seoDescription: "Acceptance criteria examples you can copy: 8 user stories covering login, search, coupons, payments, refunds, settings and an AI feature, with edge cases."
date: "2026-12-31"
---

Acceptance criteria are the conditions a feature must meet before anyone calls it finished. They belong to one user story, they're written from the user's side, and each one can be checked with a yes or a no.

Here's the difference in one line.

- **Weak:** The coupon feature should work properly and be easy to use.
- **Strong:** When I apply a coupon that expired yesterday, the total doesn't change and I'm told the coupon has expired.

Two people can argue about the first. Nobody can argue about the second.

## The two formats

**A list of rules.** Short, quick to write, good for limits and settings. "The code has 6 digits. It expires after 10 minutes."

**Given, When, Then.** Good when the result depends on what happened before.

- **Given** is the situation at the start.
- **When** is the one thing the user does.
- **Then** is what must be true afterwards.

Daniel Terhorst-North and Chris Matts [came up with this format](https://martinfowler.com/bliki/GivenWhenThen.html) as part of behaviour-driven development. Cucumber, a tool that turns these sentences into automated tests, suggests [3 to 5 steps for each example](https://cloud.r-project.org/web/packages/cucumber/vignettes/reference-gherkin.html). If yours runs to ten, it's probably two stories.

Use both. Rules for the limits, Given, When, Then for the moments where something can go wrong.

## Eight examples

The numbers here are examples. Swap in your own.

### 1. Log in with a code

*As a returning customer, I want to log in with a code sent to my phone, so that I don't have to remember a password.*

- The code has 6 digits and works for 10 minutes.
- **Given** I asked for a second code, **when** I enter the first one, **then** I'm told to use the newest code.
- **Given** I've entered a wrong code 5 times, **when** I try again, **then** I must wait 15 minutes, and the screen says so.
- **Given** the code hasn't arrived after 30 seconds, **when** I look at the screen, **then** I can ask for it again.

*Easy to miss:* the second code. People tap "resend", and then the first message turns up.

### 2. Search with no results

*As a shopper, I want help when my search finds nothing, so that I don't leave.*

- **Given** I typed "tshrt", **when** nothing matches, **then** I see results for "tshirt" and a line saying the spelling was changed.
- **Given** nothing matches even after that, **when** the page loads, **then** I see my search words, still editable, and three popular categories.
- The page never shows an empty screen.

*Easy to miss:* keeping the words the user typed, so they can fix them.

### 3. Apply a coupon

*As a shopper, I want to use a coupon, so that I pay the lower price I was promised.*

- One coupon for each order.
- **Given** a coupon needs a ₹600 cart and mine is ₹550, **when** I apply it, **then** I'm told to add ₹50 more.
- **Given** I've applied it, **when** I remove an item and drop below ₹600, **then** the coupon comes off and I'm told why before I pay.

*Easy to miss:* the cart that changes after the coupon goes in.

### 4. A payment that's still pending

*As a buyer, I want to know where my money is when a payment is slow, so that I don't pay twice.*

- **Given** my bank hasn't confirmed, **when** I return to the app, **then** I see "Payment pending", the amount and the time I paid.
- **Given** my payment is pending, **when** I tap Pay again, **then** I'm warned that the first one may still go through.
- **Given** the first payment is confirmed after I've paid a second time, **when** both succeed, **then** one is refunded without my asking.

*Easy to miss:* the third one. If it isn't written down, somebody finds out from a support ticket.

### 5. Cancel an order

*As a customer, I want to cancel before the order ships, so that I don't have to return it.*

- **Given** my order hasn't shipped, **when** I cancel, **then** I see the refund amount, where it goes and by which date.
- **Given** the order ships while the cancel screen is open, **when** I confirm, **then** I'm told it has shipped and offered a return instead.
- A cancelled order stays in my order history.

*Easy to miss:* the order that ships while the user is deciding.

### 6. Change notification settings

*As a user, I want to turn off offers but keep order updates, so that I don't miss a delivery.*

- Offers and order updates have separate switches.
- **Given** I turned offers off, **when** the next campaign goes out, **then** I don't get it on any channel I switched off.
- **Given** I log in on a new phone, **when** I open settings, **then** my choices are the same.

*Easy to miss:* the campaign that was already scheduled when the user switched it off.

### 7. Download a report

*As a store owner, I want to download last month's sales, so that my accountant can use them.*

- The file is a CSV with one row for each order, and the columns are listed in the story.
- **Given** I had no sales, **when** I download, **then** I get a file with headings and no rows, not an error.
- **Given** the file takes longer than 10 seconds, **when** I leave the page, **then** I get it by email.
- The total in the file matches the total on the dashboard.

*Easy to miss:* that last line. The day the two totals differ is the day people stop trusting both.

### 8. An AI answer

*As a customer, I want the assistant to answer questions about my order, so that I don't wait for a person.*

An AI feature can word the same answer differently each time, so "the answer is correct" can't be ticked. Set a pass mark on a fixed set of test questions, and keep hard rules for what must never happen.

- On our 200 test questions, at least 95% of answers match the order record.
- **Given** the assistant can't find my order, **when** I ask about it, **then** it says so and offers a person. It never guesses a date.
- It never shows one customer's details to another. One failure blocks the launch.

*Easy to miss:* the difference between a pass mark and a hard rule. Here's [how to build the test set](/blogs/choose-ai-model-for-your-product-pm-eval-test-set).

## Acceptance criteria and the definition of done

People mix these up, in teams and in interviews.

| | Acceptance criteria | Definition of done |
|---|---|---|
| Covers | One story | Every story |
| Answers | Does this feature do what the user needs? | Is this work up to our standard? |
| Example | An expired coupon doesn't change the total | Code reviewed, tests passing, help page updated |

The [2020 Scrum Guide](https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf) defines the definition of done and never mentions acceptance criteria or user stories. They're good habits teams have added, not rules of Scrum.

## How to write them in ten minutes

1. Write the path where everything goes right. One or two lines.
2. Ask what the user could do in the wrong order, twice, or too late.
3. Ask what happens when something you depend on is slow or down.
4. Ask what the screen shows when there's nothing to show.
5. Read them aloud to one engineer and one tester. Every "it depends" is a missing line.

Don't skip step 5. It takes a few minutes, and it's where you hear about the cases you can't see from your side.

## Mistakes to avoid

- **Describing the design.** "A blue button on the right" stops the designer finding something better. Say what the user can do. The UK government's digital team [gives the same advice](https://technology.blog.gov.uk/2015/03/04/creating-better-acceptance-criteria-for-user-stories/): leave the solution out.
- **Words you can't test.** Fast, easy, friendly, properly. Replace each one with a number or something you can see.
- **Only the happy path.** If every line starts with things going well, you've written a demo script.
- **Too many.** More than about eight usually means the story should be split.

## Questions

**Who writes acceptance criteria?** Usually the product manager or product owner drafts them. They get good when engineers and testers push back.

**When should they be written?** Before the team commits to the work, and changed in the open if you learn something while building.

**How many should a story have?** Three to eight suits most stories. The examples above have three or four each.

**Do they replace a PRD?** No. A PRD explains why and for whom. Acceptance criteria say when one piece of it is finished. You can start with this [free PRD template](/blogs/prd-template-free).

[The Product Manager Handbook](/handbook) has a full chapter on user stories, acceptance criteria and behaviour-driven development, next to chapters on PRDs, roadmaps and sprint planning. You can [read a solved case free](/handbook#sample) to see how it's written.
