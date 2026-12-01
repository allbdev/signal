---
number: 10
type: post
title: "Markdown twins: making a site readable by AI assistants"
date: 2026-10-24
excerpt: llms.txt, a Markdown copy of every page, and why it matters when recruiters use AI.
tldr:
  - Publish a Markdown copy of every page next to the HTML.
  - Add an llms.txt that indexes all of them.
  - It costs almost nothing when your content is already Markdown.
linkedin: |
  More recruiters paste your site into an AI assistant before they read it themselves.

  So every page on my sites now has a Markdown twin, plus an llms.txt that lists them all. It took an afternoon, and the answers those assistants give about me got noticeably better.
tags: [ai]
---

More and more people read your site through an assistant. They paste a URL and ask "is this person a fit?". HTML full of navigation and scripts is a poor input for that.

## The twin

Every page gets a plain Markdown copy at a predictable URL. On Signal that's `/md/en/014-shipping-a-saas-solo`, and every post links to its twin in the footer.

## The index

`/llms.txt` lists every twin with a one-line summary, so an assistant can find the right page without crawling.

> [!TIP]
> If your content already lives in Markdown, serving the source file is the whole feature.

That's it. No new infrastructure, and a better first impression for anyone who meets you through a chatbot.
