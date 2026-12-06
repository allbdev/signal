---
number: 22
type: note
date: 2026-12-11
tags: [til]
---

TIL: o JavaScript já converte número pra octal sozinho. É o `toString`, passando a base:

```js
(493).toString(8)  // "755"
```

E pra voltar, `parseInt("755", 8)` dá `493`. Serve pra qualquer base de 2 a 36.
