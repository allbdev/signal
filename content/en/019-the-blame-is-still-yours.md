---
number: 19
type: post
title: "AI writes the code. The blame is still yours."
date: 2026-12-05
excerpt: AI can write all of the code. But when something goes wrong in production, it isn't the one answering for it.
tldr:
  - If a payment gets charged on the wrong day, the blame isn't on the AI that wrote the code. It's on whoever shipped it.
  - Speed with AI only counts if it turns into progress, and progress needs someone who decides.
  - On Tavi, decisions are written down and agents follow rules. That's what lets me say yes to their work.
linkedin: |
  AI can write all of the code. But if a payment gets charged to a customer's account on the wrong day, the blame isn't on the AI. It's on you.

  A machine has no autonomy to own its mistakes. You need to be sure the whole workflow works as expected, not wait for it to fail before fixing it.

  The full write-up is on Signal.
tags: [ai]
related: 3
---

AI can write all of the code. But if a payment gets charged to a customer's account on the wrong day, the blame isn't on the AI. It's on you.

A machine has no autonomy to own its mistakes. Whoever ships the code answers for what it does.

## Speed isn't progress

In one week in November I made more than 500 commits to Tavi, most of them written with agents. The speed is real. But it doesn't matter how fast you code with AI if it doesn't turn into progress, and progress needs someone who decides.

## Be sure before it breaks

You need to be sure the whole workflow works as expected, not wait for it to fail before fixing it.

On Tavi that's written down. `DECISIONS.md` holds 98 decisions, each with its reasoning, and `AGENTS.md` tells every agent to read it before proposing a change to the stack, the models or the architecture. One logical change per commit. Every task in its own worktree. Typecheck and lint before anything counts as done, and the tests when the API changes.

None of that slows the agents down. It's what lets me say yes to their work.

## Why the call is mine

A model will argue any side with the same confidence. If I haven't thought it through first, I can't tell the good answer from the one that only sounds good.
