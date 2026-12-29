---
title: "Claude Tested MakeMyTrip's Myra as Seven Travellers. The Guest Chat Answered None."
seoTitle: "MakeMyTrip Myra AI Teardown: 9 Questions, 0 Answers"
description: "A PM teardown of MakeMyTrip's AI assistant: nine real travel questions, what the web guest chat said back, five fixes in order, and why 1.7x conversion isn't proof."
seoDescription: "A PM teardown of MakeMyTrip's Myra: nine travel questions, what the web guest chat said, five fixes in order, and what 1.7x conversion doesn't prove."
date: "2026-12-29"
image: "https://productwithrohan.online/blog/makemytrip-myra-ai-assistant-pm-teardown/cover.png"
---

"Plan a 3 day trip to Udaipur for 2 people from Delhi, 22 to 25 January 2027, total budget 25000 rupees, hotel must have a lake view."

Dates, city, budget, one fussy condition. It's the kind of message every travel assistant is built for.

Myra, MakeMyTrip's AI assistant, replied: "Could you please login to your MakeMyTrip account so that I can assist you with this?"

> **What was tested, and what wasn't**
>
> I asked Claude, an AI assistant, to use Myra the way different travellers would. Claude ran the test on 26 December 2026, in Myra's guest chat on the web, without logging in. It did not test the newer Myra, the one in the MakeMyTrip app, which can do much more. This web page may be an older support chat. So this is a teardown of one entrance, not of the whole house.

## Seven travellers, nine questions

"MakeMyTrip users" isn't one group. A couple planning a weekend and someone with a cancelled flight want very different things. So the test split them into seven.

| Traveller | What they asked for | What Myra did |
| --- | --- | --- |
| Weekend couple | Udaipur, two people, ₹25,000, lake view | Asked for a login |
| Family with parents | Hinglish: a Varanasi hotel near the ghat, with a lift | Asked for a login |
| Business flyer | Delhi to Bengaluru, landing before 10 am, GST invoice | Pointed to My Trips |
| Couple going abroad | Thailand visa rule and a 5 night plan | Pointed to My Trips |
| Two friends on a budget | Hinglish: the cheapest bus to Manali | Pointed to My Trips |
| First-time booker | Refund rules, then a human agent | Pointed to My Trips, twice |
| Traveller with a cancelled flight | Hindi: when will the money come back? | Pointed to My Trips, in English |

The ninth message changed the Udaipur plan and said there was no booking yet. Myra pointed to My Trips again.

"My Trips" is where you manage a booking you already have. For the cancelled flight, that link might help. For the other six messages that got it, there was no booking to manage.

![Myra asks for a login after a full Udaipur trip request](https://productwithrohan.online/blog/makemytrip-myra-ai-assistant-pm-teardown/login-ask.png)

You can tap "Continue chatting in guest mode". When Claude did, the Udaipur request was gone and the My Trips line came back.

Claude tried three of the requests again on 27 and 29 December, in fresh chats, and got the same two replies. The screenshots here are from 27 December.

On the 29th, the chat opened by sending a "Hi!" on the visitor's behalf. Even that got the My Trips line.

## The moment that matters most

It isn't the login. It's this one.

![Myra gives the same reply to a visa question and to a request for a human agent](https://productwithrohan.online/blog/makemytrip-myra-ai-assistant-pm-teardown/same-reply.png)

Someone says they have no booking and asks for a person. They get the same sentence they got for a visa question.

A bot that says "I can't help with that here" loses a task. A bot that repeats itself loses trust, because now the user knows nobody is listening.

## What the newer Myra seems to do better

This part comes from other people, not from this test.

MakeMyTrip says Myra 2.0 can [search, book and take payment in one chat](https://www.thehansindia.com/business/makemytrip-unveils-myra-20-end-to-end-conversational-travel-booking-assistant-1075926), by voice in eight languages. One user who tested it in July and again in September 2026 found it [had stopped forgetting the request](https://secondopinion.karandeepgrover.com/p/you-cant-just-slap-a-chatbot-on-it), though it still lost track at times. In a test [reported from a Jefferies note](https://www.freepressjournal.in/business/ai-powered-travel-planning-gains-momentum-jefferies-warns-of-growing-threat-to-traditional-booking-platforms), Myra compared flights better than a rival agent but needed separate instructions for each part of the trip.

The person who tested it twice couldn't find Myra on the website's home page. On their laptop, it showed up only after a flight search.

So there may be two Myras: a capable one in the app and beside your search results, and one on its own web page that can't answer. They share a name, and a new user can't tell which one they've met.

## The reframe: 1.7x is not lift

On its October 2026 earnings call, MakeMyTrip said customers who use Myra [convert at around 1.7 times the rate](https://www.fool.com/earnings/call-transcripts/2026/10/26/makemytrip-mmyt-q2-2027-earnings-call-transcript/) of those who don't. In smaller cities it's over 2.1 times.

It's a good number. It doesn't show that Myra caused the bookings.

On the same call, the CEO described these users as people already in their booking journey who stop to ask a question. Someone asking about baggage on a flight they've picked was probably going to book anyway.

He also said new users are coming in through the chat. They're the ones who need an answer before a login.

In May, the company compared Myra with [people using filters](https://www.deccanherald.com/business/companies/makemytrip-boosts-ai-travel-assistant-myra-to-handle-full-travel-bookings-4003970), and the gap was 10%. The product improved in between, but the comparison changed too.

One experiment would settle it: hide Myra from a small random group and compare bookings.

## What I'd fix, in this order

1. **One useful answer before the login.** Show three hotels with prices, then ask for the account at booking. A new user judges the assistant on its first reply.
2. **"New trip or existing booking?"** Ask it when unsure, and never send the same reply twice in a row.
3. **A person when someone asks for one.** Pass the chat along, so they don't start again.
4. **The user's own language.** A Hindi question about money shouldn't get an English link. The company says about 55% of Myra's conversations come from smaller cities.
5. **One Myra.** Until this page can help, send people to the version that can.

Fix 1 has a cost. Free answers attract bots and burn money, so it needs a limit per visitor.

## The metrics I'd track

- **First useful answer rate:** the share of guest chats where the first reply moves the trip forward.
- **Repeat reply rate:** the share of chats where the bot says the same thing twice. The target is close to zero.
- **Human request success:** of the people who ask for a person, how many reach one.
- **True lift:** bookings with Myra against a random group without it.
- **Resolved and stayed resolved:** questions closed without a person, minus those that come back within 7 days. MakeMyTrip says Myra resolves over 53% of flight and hotel questions after booking. I'd want to know how many came back.

## Try it on your own product

Open your assistant in a private window, logged out. Then send three messages:

1. A full request, the way your best customer would write it.
2. The same request with one detail changed.
3. "I want to talk to a person."

If any two replies are the same, you've found your next sprint.

## What I'm not confident about

Nine questions on one web page show how this chat behaved, not how often it fails. The first nine went into a single thread, because "Start new chat" reopened the old one. I haven't seen MakeMyTrip's data, and it may already run a control group. A logged-in user may get a very different Myra.

If you've used Myra in the app, I'd like to know: did it answer your first question, or ask you for something first?

## Go deeper

"How would you improve this AI assistant?" is a fair question to expect in a PM interview. The Product With Rohan Handbook has product sense cases, frameworks and mock interviews to practise with: [productwithrohan.online/handbook](https://productwithrohan.online/handbook).
