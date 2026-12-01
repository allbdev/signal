---
number: 7
type: note
date: 2026-10-02
tags: [til]
---

TIL: dá para detectar o modelo embutido do navegador em uma linha, e cair para um fallback quando ele não existe.

```js
const nano = 'LanguageModel' in self  // senão → /api/chat
```
