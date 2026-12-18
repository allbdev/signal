---
number: 29
type: post
title: "I asked Claude for a Tavi widget. It said no."
date: 2026-12-18
excerpt: Claude's widgets won't read health and fitness connectors, not even from your own app. What that says about UI, data and agents.
tldr:
  - Claude's widgets don't use connectors that carry health or fitness data.
  - That holds even for your own app and your own MCP server.
  - For a health app, the native widget still has a job.
linkedin: |
  I asked Claude for the same widget Tavi already has, through Tavi's own MCP connector. It said no: widgets don't use connectors that carry health or fitness data, not even from your own app.

  I think that's the right call for a beta. And it makes my bet sharper.
tags: [ai]
related: 27
---

On December 14, Tavi went live on the App Store. The same day, Claude got Home Screen widgets: you describe what you want and it builds it, pulling data from a connected app.

Tavi already has a native widget on both platforms, SwiftUI on iOS and RemoteViews on Android: water with a +250 ml button, the next tasks and the workout in progress. And everything Tavi does is also an MCP tool. The obvious test was to ask Claude for the same widget.

## The request

I sent it from the Claude app on Android, with the Tavi connector on:

```text title="prompt"
Make me a Home Screen widget using my Tavi connector.

Show:
- Water today vs my daily goal, as a progress ring, with a +250 ml button
- My next 3 open tasks
- Today's workout (name and whether it's done)

Keep it clean and compact, dark background with a lime accent (#C6F432). Use English labels.
```

## The answer

In about a minute, a no:

![Claude's answer: it can't build the widget with the Tavi connector, because widgets can't use connectors that carry health or fitness data, even for your own app](/images/claude-widget-recusa.webp "The answer, in the Claude app on Android")

Home Screen widgets can't use connectors that carry health or fitness data, and Tavi's water, workout and diet tracking falls in that category. Even though Tavi is mine. A scheduled task can't fill the widget from Tavi either. What it offered instead was a standalone widget with the same look, keeping its own data and syncing with nothing.

The help page already said most health and finance connectors aren't supported. What I didn't know is that it covers your own connector too.

## Why I think it's right

It's a beta. A widget sits on your Home Screen, in plain view of whoever picks up your phone, and refreshes on its own in the background. Health data is exactly where a conservative default belongs. I'd rather have a rule that's too wide than one that lets the wrong thing through.

## What it changes in the bet

Tavi's bet from day one is that everything the app does is also an MCP tool, because agents will draw more and more of the screen. The UI stops being the moat; the data and the tools behind it don't.

The test doesn't change that. But it shows where the real line is: not what an agent can do, but what it's allowed to touch. For a health app, the native widget still has a job.
