---
number: 24
type: post
title: "Manda: a marketing app built to be driven by an agent"
date: 2026-12-08
excerpt: Everything it does is an MCP tool first. The screens come after, and it never posts.
tldr:
  - My videos went phone → Google Photos → Mac → agent → Photos → phone. Since March 2025 the Google Photos API won't let an app browse the library.
  - Manda keeps one folder on my computer in sync with my phone, and everything it does is an MCP tool any agent can call.
  - None of the tools posts or deletes anything. The agent creates, I post.
linkedin: |
  Every video I posted used to go around the same loop: phone, Google Photos, Mac, agent, Photos again, phone, post. The agent did the interesting part. I did the courier work.

  So I'm building Manda the other way around. It keeps one folder on my computer in sync with my phone, and everything it does is an MCP tool: see what's on the phone, pull a video to the computer, send the finished post back with its caption. The screens came after.

  And there's one thing none of the tools does: post. The agent creates, I post.

  It's still cooking. The full write-up is on Signal.
tags: [ai]
related: 20
---

Before Manda, every video I posted went around the same loop: record on the phone, wait for Google Photos to upload it, download it on the Mac, let the agent edit it, upload it to Photos again, download it on the phone, post. The agent did the interesting part and I did the courier work. And since March 2025 the Google Photos API doesn't let an app browse your library, so there was no shortcut there.

## Agent first

So I built it the other way around. Manda keeps one folder on my computer in sync with my phone, and everything the app does is an MCP tool. `list_media` shows what's on the phone. `pull_to_inbox` brings a video to the computer. `push_to_device` sends the finished post back with its caption. `outbox_status` tells the agent whether I posted it. The screens came after: if an agent can't do it, the feature isn't done.

It doesn't care which agent. Claude, Cursor, any MCP client works. And the folder is plain files, so I can open it, back it up and version it with git.

## What it doesn't do

None of the tools posts or deletes anything. The finished post lands in an outbox on the phone, I open it, tap share and post it myself. That line was the first decision, before any code.

The files don't go through a cloud either. They move device to device, end-to-end encrypted, and the server only helps the devices find each other. The phone and the computer pair with a QR code.

## Where it is

On December 3rd I typed "send P30 to my phone" into Claude Code and the post showed up on my phone with the caption ready (that story is in #020). My marketing runs on it now.

It's still cooking: it runs on my Mac and my Android phone, and nobody else has it yet.
