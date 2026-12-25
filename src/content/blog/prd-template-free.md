---
title: "A Free PRD Template You Can Copy Today (Plus a Version for AI Coding Tools)"
seoTitle: "PRD Template (Free): Google Docs, Notion and AI Version"
description: "A copy-paste PRD template with every section explained, a filled-in example, and a shorter version written for AI coding tools like Claude Code, Cursor and Lovable."
seoDescription: "Free PRD template to copy into Google Docs or Notion, with a worked example and a shorter PRD template for AI coding and vibe coding tools."
date: "2026-12-25"
---

Most PRD templates fail for the same reason: they ask you to fill in twenty boxes, and the one that matters (what problem are we solving, for whom, and how will we know it worked) gets the same space as "Appendix". The template below is short on purpose. Every section earns its place by answering a question an engineer, designer or reviewer will ask you anyway.

Copy it into Google Docs or Notion, delete the guidance in italics, and fill it in. If you want the reasoning behind each section, read [How to Write a PRD Engineers Actually Read](/blogs/how-to-write-a-prd-engineers-actually-read).

## The PRD template

Copy everything in the block below.

```
# [Feature name]: PRD

Owner: [your name]   Status: Draft / In review / Approved   Last updated: [date]
Reviewers: [eng lead], [design lead], [data], [other]

## 1. Problem
What is broken or missing, for whom, and how do we know?
- Who has the problem: [segment, size]
- Evidence: [data, support tickets, research quotes, with links]
- What happens if we do nothing: [cost of not acting]

## 2. Goal and success metric
- Primary metric: [one metric] moves from [baseline] to [target] by [date]
- Guardrail metrics: [what must not get worse]
- How we will measure it: [event, dashboard, experiment]

## 3. Users and key scenarios
- Scenario 1: As a [user], when [situation], I want to [action] so that [outcome]
- Scenario 2:
- Scenario 3:

## 4. Scope
In scope:
-
Out of scope (and why):
-

## 5. Requirements
| # | Requirement | Priority (Must/Should/Could) | Notes |
|---|-------------|------------------------------|-------|
| 1 |             |                              |       |

## 6. Edge cases and open questions
- Edge case: [what happens when ...]
- Open question: [question] (owner, decide by [date])

## 7. Design and technical notes
- Links to designs: [Figma]
- Known constraints: [performance, privacy, platform, dependencies]

## 8. Launch plan
- Rollout: [percentage, regions, feature flag]
- Who needs to know: [support, sales, marketing]
- Rollback trigger: [metric or incident that makes us turn it off]

## 9. Decision log
| Date | Decision | Why | Who |
|------|----------|-----|-----|
```

## What each section is for

**Problem.** This is the section engineers return to when the spec doesn't cover a case. If the problem is clear, they can make the call themselves. Put evidence here, not adjectives: a support-ticket count beats "users are frustrated".

**Goal and success metric.** One primary metric, with a baseline and a target. If you can't name the baseline, the first task in the project is to measure it. Guardrails stop you from "winning" by breaking something else, for example raising sign-ups while support tickets double.

**Users and key scenarios.** Three scenarios is usually enough. They become your test cases and your demo script.

**Scope.** The out-of-scope list prevents more arguments than any other section. Write down what you are deliberately not doing, and why, so nobody adds it back in week three.

**Requirements.** Keep them testable. "Fast" is not a requirement; "search results appear within 1 second for 95% of queries" is. Must/Should/Could tells the team what to cut first if time runs short.

**Edge cases and open questions.** Give every open question an owner and a date. An open question with no owner is a decision that will be made by default, usually by whoever writes the code.

**Launch plan and decision log.** The launch plan makes rollback a decision you made in advance, not in a panic. The decision log is what keeps the PRD trustworthy after review: when something changes, add a row instead of silently editing the requirements.

## A filled-in example

Here is section 1 and 2 for a made-up feature, so you can see the level of detail that works.

> **Feature: Save search filters (job board app)**
>
> **Problem.** Returning users re-apply the same filters on almost every visit. In the last 30 days, [X]% of sessions from returning users applied three or more filters, and "save my filters" is the most-requested feature in app reviews. Each repeat costs about 20 seconds and is a common point where users leave.
>
> **Goal.** Increase the share of returning users who view at least one job detail page per session from [baseline] to [target] within 6 weeks of launch. Guardrail: filter-apply errors stay below [current rate].

Replace the bracketed numbers with your own. If you don't have them yet, that is your first finding.

## A shorter PRD template for AI coding tools

If you are building with Claude Code, Cursor, Lovable, Bolt or a similar tool, a full PRD is more than the tool needs, and the parts it does need are different. An AI coding tool can't ask your eng lead what you meant. It needs the constraints spelled out, the definition of done, and what not to touch.

```
# Build brief: [feature name]

## What to build
[2 to 3 sentences: what it does and who uses it]

## Done means
- [ ] [observable behaviour 1, e.g. "User can save up to 5 filter sets"]
- [ ] [observable behaviour 2]
- [ ] [tests or checks that must pass]

## Constraints
- Stack and libraries to use: [...]
- Do not change: [files, APIs, database tables]
- Data and privacy rules: [...]

## Edge cases to handle
- [empty state]
- [error state]
- [limits]

## Out of scope
- [...]
```

Paste it as the first message of a new session, and ask the tool to restate the plan before it writes code. Most of the value comes from the "Done means" and "Do not change" lines: they turn a vague request into something you can check.

## Common mistakes

- **Writing the solution first.** Start with the problem. The solution section is easier, and safer, once everyone agrees on what you're solving.
- **Five success metrics.** Pick one. The rest are guardrails or nice-to-haves.
- **No out-of-scope list.** Scope creep usually enters through things nobody said no to.
- **Editing decisions silently.** Use the decision log, so readers can trust the current version.
- **Treating approval as the finish line.** A PRD is useful for as long as the project runs. Update it when reality changes.

## Questions

**What should a PRD include?** At minimum: the problem and evidence, one success metric with a baseline, the main user scenarios, what is in and out of scope, prioritised requirements, open questions with owners, and a launch and rollback plan.

**How long should a PRD be?** Long enough to answer the team's questions and no longer. For most features that is two to four pages. Large, risky projects need more; small changes may only need the AI-tool brief above.

**Can I use this PRD template in Notion or Google Docs?** Yes. Paste the template into a new page or document. In Notion, the tables become Notion tables when pasted; in Google Docs, use Insert → Table for the requirements and decision log.

**What is the difference between a PRD and a spec?** A PRD explains the problem, goal and requirements: what and why. A technical spec, usually written by engineering, explains how it will be built. Keep them separate but linked.
