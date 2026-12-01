---
number: 11
type: devlog
title: Fossils, chopsticks and the outer core
date: 2026-10-14
excerpt: Part 2 of digging through a real-scale Earth with a spoon. Layers get weird on the way down.
cover: /images/dig-title.webp
coverAlt: Dig to Japan with a Spoon title screen
tags: [game dev]
series: dig-to-japan
part: 2
---

Part 1 got the spoon moving. Part 2 is about what you find on the way down, and why the Earth's layers turned out to be a content problem, not a rendering one.

## Layers as data

Each layer is a row in a table: depth range, colour, hardness and a list of things you can dig up. Adding a layer is adding a row.

```ts title="src/layers.ts"
export const layers = [
  { name: "crust", from: 0, to: 35, hardness: 1 },
  { name: "fossils", from: 35, to: 60, hardness: 2 },
  { name: "mantle", from: 60, to: 2890, hardness: 4 },
  { name: "outer core", from: 2890, to: 5150, hardness: 8 },
];
```

## Upgrades

The spoon becomes chopsticks, then a ladle. Every upgrade is a joke first and a mechanic second, which keeps the scope honest.

> If a feature isn't funny, it has to be really useful to stay in a spoon-digging game.

Next part: what happens when the spoon reaches the other side.
