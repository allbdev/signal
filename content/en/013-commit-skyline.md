---
number: 13
type: post
title: Building a 3D skyline from my real git history
date: 2026-11-12
excerpt: commits.json in, instanced towers out, 60fps on a phone.
tldr:
  - Pre-aggregate commits at build time. The browser should only draw.
  - One instanced mesh beats thousands of meshes, every time.
  - Test on the slowest phone you own before you call it done.
linkedin: |
  I turned five years of my git history into a 3D city. One tower per week, height = commits.

  The trick to keeping it at 60fps on a phone: aggregate at build time, draw everything with one instanced mesh, and test on the slowest device you own.

  Write-up on Signal.
tags: [frontend, 3d]
---

My portfolio has a little city where every tower is a week of commits. People ask how it stays smooth on a phone, so here's the short version.

## Aggregate before the browser sees it

A script walks `git log` across every repository and writes a small `commits.json`: one entry per week, with a count. The browser never parses raw history.

```ts title="scripts/commits.ts"
const weeks = groupBy(commits, (c) => startOfWeek(c.date));
const towers = Object.entries(weeks).map(([week, list]) => ({
  week,
  height: Math.log2(list.length + 1),
}));
```

## One mesh, many towers

Each tower is a scaled box, and all of them share one `InstancedMesh`. That's one draw call for the whole skyline instead of hundreds.

![Instanced towers rendered from commits.json](/images/path-trader-dashboard.webp "Placeholder: the skyline will get its own screenshot")

> Performance work on the web is mostly deciding what the browser doesn't have to do.

The result runs at 60fps on a four-year-old Android phone, which is the only benchmark I trust.
