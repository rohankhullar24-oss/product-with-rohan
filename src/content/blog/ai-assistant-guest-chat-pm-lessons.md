---
title: "Nine Travel Questions, Zero Answers: What One Guest Chat Teaches About AI Assistants"
seoTitle: "AI Assistant UX: 9 Questions, 0 Answers (PM Lessons)"
description: "An AI assistant was asked nine real travel questions as seven kinds of customer. What it said back, the moment that broke trust, and five fixes in order."
seoDescription: "Nine real questions, seven kinds of customer, no useful answer. What a travel site's guest chat got wrong, five fixes in order, and the metrics to track."
date: "2026-12-27"
image: "https://productwithrohan.online/blog/ai-assistant-guest-chat-pm-lessons/cover.png"
---

"Plan a 3 day trip to Udaipur for 2 people from Delhi, 22 to 25 January 2027, total budget 25000 rupees, hotel must have a lake view."

Dates, city, budget, one fussy condition. It's the kind of message every travel assistant is built for.

The assistant asked for a login first.

> **What was tested, and what wasn't**
>
> I asked Claude, an AI assistant, to use a travel booking site's own AI assistant the way different customers would. Claude ran the test on 26 December 2026, in the site's guest chat on the web, without logging in. The company also has a newer version in its app, which wasn't tested and may do much better. I'm leaving the company's name out, because the lesson isn't about one company. That also means you can't check this one yourself, so read it as a worked example, not as proof.

## Seven customers, nine questions

"Our users" is never one group. A couple planning a weekend and someone with a cancelled flight want very different things. So the test split them into seven.

| Customer | What they asked for | What the assistant did |
| --- | --- | --- |
| Weekend couple | Udaipur, two people, ₹25,000, lake view | Asked for a login |
| Family with parents | Hinglish: a Varanasi hotel near the ghat, with a lift | Asked for a login |
| Business flyer | Delhi to Bengaluru, landing before 10 am, GST invoice | Pointed to existing bookings |
| Couple going abroad | Thailand visa rule and a 5 night plan | Pointed to existing bookings |
| Two friends on a budget | Hinglish: the cheapest bus to Manali | Pointed to existing bookings |
| First-time booker | Refund rules, then a human agent | Pointed to existing bookings, twice |
| Traveller with a cancelled flight | Hindi: when will the money come back? | Pointed to existing bookings, in English |

The ninth message changed the Udaipur plan and said there was no booking yet. It was pointed to existing bookings again.

For the cancelled flight, that page might help. For the other six messages that got the same line, there was no booking to look at.

![A full trip request is met with a login ask. Redrawn, names removed](https://productwithrohan.online/blog/ai-assistant-guest-chat-pm-lessons/login-ask.png)

There was a way to carry on as a guest. When Claude took it, the Udaipur request was gone and the line about existing bookings came back.

Claude tried three of the requests again the next day in a fresh chat, and got the same two replies.

## The moment that matters most

It isn't the login. It's this one.

![A visa question and a request for a person get the same reply. Redrawn, names removed](https://productwithrohan.online/blog/ai-assistant-guest-chat-pm-lessons/same-reply.png)

Someone says they have no booking and asks for a person. They get the same sentence they got for a visa question.

A bot that says "I can't help with that here" loses a task. A bot that repeats itself loses trust, because now the user knows nobody is listening.

## Why the dashboard may not show it

"People who use our assistant book more than people who don't." If you work on an AI feature, you've probably seen a slide like that.

It can be true and still prove nothing. People who stop to ask about a flight they've already picked were probably going to book. People who hit a login and left may never be counted as users at all.

One experiment settles it: hide the assistant from a small random group and compare bookings.

## What I'd fix, in this order

1. **One useful answer before the login.** Show three hotels with prices, then ask for the account at booking. A new user judges the assistant on its first reply.
2. **"New trip or existing booking?"** Ask it when unsure, and never send the same reply twice in a row.
3. **A person when someone asks for one.** Pass the chat along, so they don't start again.
4. **The user's own language.** A Hindi question about money shouldn't get an English link.
5. **One assistant, not two.** If the app version can help and the web version can't, send people to the one that can.

Fix 1 has a cost. Free answers attract bots and burn money, so it needs a limit per visitor.

## The metrics I'd track

- **First useful answer rate:** the share of guest chats where the first reply moves the task forward.
- **Repeat reply rate:** the share of chats where the bot says the same thing twice. The target is close to zero.
- **Human request success:** of the people who ask for a person, how many reach one.
- **True lift:** bookings with the assistant against a random group without it.
- **Resolved and stayed resolved:** questions closed without a person, minus those that come back within 7 days.

## Try it on your own product

Open your assistant in a private window, logged out. Then send three messages:

1. A full request, the way your best customer would write it.
2. The same request with one detail changed.
3. "I want to talk to a person."

If any two replies are the same, you've found your next sprint.

## What I'm not confident about

Nine questions in one chat show how it behaved, not how often it fails. The first nine went into a single thread, because starting a new chat reopened the old one. It may also be an older support chat, and a logged-in customer may get a very different assistant.

So here's my question for you: does your assistant give a guest one useful answer before it asks for anything?

## Go deeper

"How would you improve this AI assistant?" is a fair question to expect in a PM interview. The Product With Rohan Handbook has product sense cases, frameworks and mock interviews to practise with: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
