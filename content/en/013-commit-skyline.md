---
number: 13
type: post
title: Building a 3D skyline from my real git history
date: 2026-11-12
excerpt: commits.json in, instanced towers out, 60fps on a phone.
tldr:
  - Pre-aggregate commits at build time. The browser should only draw.
  - One instanced mesh beats hundreds of meshes, every time.
  - Test on the slowest phone you own before you call it done.
linkedin: |
  I turned the last 12 months of my git history into a 3D city. One tower per day, height = commits.

  The trick to keeping it at 60fps on a phone: aggregate at build time, draw everything with one instanced mesh, and test on the slowest device you own.

  Write-up on Signal.
tags: [frontend, 3d]
---

My portfolio has a little city where every tower is a day of commits. People ask how it stays smooth on a phone, so here's the short version.

## Aggregate before the browser sees it

A script walks `git log` across every repository and writes a small `commits.json`: one entry per day, with a count. The browser never parses raw history.

```ts title="scripts/commits.ts"
const days = groupBy(commits, (c) => startOfDay(c.date));
const towers = Object.entries(days).map(([day, list]) => ({
  day,
  height: Math.log2(list.length + 1),
}));
```

## One mesh, many towers

Each tower is a scaled box, and all of them share one `InstancedMesh`. That's one draw call for the whole skyline instead of hundreds.

![An animated 3D skyline of green towers, one per day, with 3,076 commits in the last 12 months](/images/commit-skyline.gif "The skyline: one tower per day, drag to rotate, hover a day")

> Performance work on the web is mostly deciding what the browser doesn't have to do.

The result runs at 60fps on a four-year-old Android phone, which is the only benchmark I trust.
