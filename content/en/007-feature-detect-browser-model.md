---
number: 7
type: note
date: 2026-10-02
tags: [til]
---

TIL: you can feature-detect the browser's built-in model in one line, and fall back gracefully when it isn't there.

```js
const nano = 'LanguageModel' in self  // else → /api/chat
```
