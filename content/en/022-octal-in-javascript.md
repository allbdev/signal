---
number: 22
type: note
date: 2026-12-05
tags: [til]
---

TIL: JavaScript converts a number to octal on its own. It's `toString`, with the base as the argument:

```js
(493).toString(8)  // "755"
```

And to go back, `parseInt("755", 8)` gives `493`. Works for any base from 2 to 36.
