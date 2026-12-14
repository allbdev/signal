---
number: 28
type: devlog
title: "Manda, part 1: the same code on the computer and the phone"
date: 2026-12-16
excerpt: One Rust core that runs on both sides, files that go straight from device to device, and pairing by QR code.
tags: [engineering]
series: building-manda
part: 1
related: 24
---

In #024 I told what Manda does and why it was made for an agent to use. This series is about how it's made. The first commit is from December 2, and by the 10th there were 539.

## One core

There are five pieces: a Rust core, the computer app (which bundles the MCP server), the phone app, a hosted service and a relay. Both apps share the same core: device keys, P2P transport, the media index and the sync engine. On the computer it's Tauri 2. On Android it's Kotlin with Jetpack Compose, calling the Rust through uniffi. Sync was written once and runs on both.

## No media on servers

Files go from device to device over iroh, end-to-end encrypted. When there's no direct path, a relay forwards bytes it can't read and keeps nothing. The server knows the e-mail, the subscription and which devices exist. Photos and videos, never.

The index, with metadata and thumbnails, syncs all the time. A full file only travels when the agent or I ask for it.

## Pairing without accounts

The phone and the computer pair with a QR code and from then on trust each other's keys. Only the computer signs in. The phone has no account at all.

## Where it is

Still cooking: it runs on my Mac and my Android phone, iOS is in progress, and nobody else has it.

Next part: what the agent sees of the phone.
