---
number: 11
type: devlog
title: The way down is the game
date: 2026-10-14
excerpt: Part 2 of Dig to Japan. A Brazilian joke, layers as data, and why you come back with chopsticks.
cover: /images/dig-title.webp
coverAlt: Dig to Japan with a Spoon title screen
tags: [game dev]
series: dig-to-japan
part: 2
---

Part 1 got the spoon moving. Part 2 is about the way down, which is the actual game. The digging is just how you get there.

## A joke for Brazilians

Every Brazilian kid has heard it: dig a hole deep enough and you come out in Japan. The game takes that seriously and fills the way down with Brazilian references, because the joke lands hardest if you grew up with it.

That made the Earth's layers a content problem, not a rendering one.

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

The spoon grows into a ladle on the way down: more spoon, same bad idea. Chopsticks come at the end, because you go to Japan with a spoon and come back with chopsticks. Every upgrade is a joke first and a mechanic second, which keeps the scope honest.

> If a feature isn't funny, it has to be really useful to stay in a spoon-digging game.

Next part: what happens when the spoon reaches the other side.
