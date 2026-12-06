---
number: 23
type: post
title: "I asked Claude how my shoulder press was going. It went and read my training."
date: 2026-12-06
excerpt: What had to exist for an assistant to answer with my numbers instead of a guess.
tldr:
  - I asked Claude how my shoulder press was going and it answered with my own sets, read straight from Tavi.
  - Tavi has an MCP server. The assistant signs in with OAuth, with my authorization, and calls tools like one exercise's history.
  - Reading is direct. Changing or deleting anything is proposed first and only applies after I confirm.
linkedin: |
  I asked Claude how my shoulder press was going. It didn't guess. It went to Tavi, the app I'm building, read my training and answered with my numbers: a record on November 27, 32 kg × 8.

  For that to work, Tavi needed an MCP server: OAuth sign-in with my authorization, tools with clear descriptions, and one simple rule for writes. Reading is direct. Changes and deletions are proposed, and I confirm.

  The full write-up is on Signal.
tags: [ai]
---

On December 1st I opened the Claude app on my phone and typed, in Portuguese, "how is my shoulder press going?". It didn't guess. "Using Tavi: Exercise history" showed up on screen, then a chart, then the answer: a record in the November 27 session, 32 kg × 8 and an estimated 1RM of 40.5 kg.

Tavi is the app I'm building to log training, food, water and tasks. What made that question work is a part of it almost nobody will ever see.

## What it read

The answer came with the history since March, not just the last session:

- My best set went from 24 kg × 5 to 32 kg × 8, and the estimated 1RM from about 28 kg to 40.5 kg.
- From September to early November I was stuck between 30 and 32 kg, for 5 to 7 reps.
- In the three weeks before I asked, the estimated 1RM went from 37 to 38.4 and then 40.5.
- Suggested next step: 34 kg, after closing 3×8 at 32.

In Claude Code the same question showed "Called tavi 7 times" and came back with about four months of logs. It also noticed my lateral raise has been parked at 18 kg since September. I hadn't asked.

On Friday the 4th I did 34 kg × 5.

## What had to exist

**An MCP server inside Tavi.** The app's API has an `/mcp` endpoint. That's how the assistant talks to my data, with no spreadsheet export and nothing pasted into the chat.

**Real sign-in.** Access goes through OAuth 2.1, with Tavi's own authorization server. I sign in with my account, see a consent screen and authorize. Claude never sees my password.

**Tools with clear descriptions.** The assistant picks what to call by reading each tool's description. The one it used here returns every session of one exercise, with the sets, the best set, the estimated 1RM and the volume. The 1RM math comes ready from Tavi. Claude only interprets it.

**One rule for writes.** Reading is direct, and so is logging something new, like "I drank 500 ml of water". Changing or deleting is different: it builds a proposal, shows me exactly what will change and only applies it after I confirm. If I regret it, I can undo it within a day.

## Why I liked this

I didn't open the app, look up the exercise or build a chart. I asked the way I'd ask a training partner, and the answer came from my own logs.

Tavi is still in closed testing, and MCP access is part of the Pro plan. For now it's something I use. When it opens, I'll say so here.
