---
number: 27
type: devlog
title: "Tavi, part 1: an app you use by talking"
date: 2026-12-15
excerpt: Training, water, food, weight and tasks in one app, logged the way I talk. And why AI is a layer, not the app.
tags: [ai]
series: building-tavi
part: 1
related: 25
---

I wanted one app for my day: training, water, food, weight and tasks. And I wanted to log it all the way I talk: "drank 500 ml, did 5 rounds of pads, weighed 84.2". The first commit is from November 10.

## My Claude subscription doesn't work here

The first question was whether my Claude subscription could power the app. It can't: Anthropic's terms keep the subscription to Claude itself and Claude Code. So the in-app assistant uses the API and pays per token.

There is a proper way to use the subscription, though: Tavi's backend is also an MCP server. You connect it to Claude, or any app that speaks MCP, and talk to Tavi from there, on your own subscription.

## A layer, not the core

Training, water, weight and tasks are plain records, fast and working offline. AI is there to understand the sentence, plan and summarize. If the AI goes down, the app still stands.

And the tools are written once. The same schemas validate the API, become the in-app assistant's tools and the MCP server's.

## What it costs

The first estimate, with Haiku and prompt caching, came to US$ 2 to 3 a month for a heavy user like me. An earlier guess said US$ 1, but it forgot how big the tool definitions are and the several calls behind each message. Bringing that number down became ongoing work, and it's the next part.

## The name

It started as Pocket Helper. On November 16 it became Tavi: a person's name, because the product is someone you talk to, like Siri or Alexa. Two syllables, sounds the same in Portuguese and English, and it had a single filing at INPI, Brazil's trademark office, outside the software classes.

## Where it is

Five weeks and almost 700 commits later, Tavi went live on the App Store for iPhone on December 14. Android is in closed testing on Google Play.

Next part: how the assistant got cheaper.
