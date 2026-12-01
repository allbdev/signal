---
number: 8
type: post
title: On-device chat with Gemini Nano, and a graceful fallback
date: 2026-10-09
excerpt: Feature-detect the browser model, ground it, fall back to an API route.
tldr:
  - Feature-detect the built-in model; never assume it exists.
  - Ground it with a small, fixed context. It is not a search engine.
  - Keep an API route as the fallback so everyone gets an answer.
linkedin: |
  Chrome ships a small language model in the browser. I used it for a chat on my portfolio, with zero API cost for visitors who have it.

  The rule that made it work: feature-detect, ground it with a tiny fixed context, and always keep a server fallback.
tags: [ai, frontend]
---

Some browsers now ship a small language model. For a chat about my own work, that means answers with no server round trip and no API bill, when it's available.

## Detect, don't assume

```ts title="lib/chat.ts"
export async function getModel() {
  if ("LanguageModel" in self) {
    const status = await LanguageModel.availability();
    if (status === "available") return LanguageModel.create();
  }
  return null; // fall back to /api/chat
}
```

## Ground it

The on-device model is small. Give it a short, fixed context about the topic and tell it to say "I don't know" outside of it.

## Fall back quietly

When the model isn't there, the same UI calls an API route. Users never see the difference, only the speed.
