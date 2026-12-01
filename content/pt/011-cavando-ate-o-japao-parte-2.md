---
number: 11
type: devlog
title: Fósseis, hashis e o núcleo externo
date: 2026-10-14
excerpt: Parte 2 de cavar uma Terra em escala real com uma colher. As camadas ficam estranhas no caminho.
cover: /images/dig-title.webp
coverAlt: Tela de título de Dig to Japan with a Spoon
tags: [game dev]
series: dig-to-japan
part: 2
---

A parte 1 colocou a colher para funcionar. A parte 2 é sobre o que você encontra no caminho, e por que as camadas da Terra viraram um problema de conteúdo, não de renderização.

## Camadas como dados

Cada camada é uma linha numa tabela: faixa de profundidade, cor, dureza e uma lista de coisas que dá para desenterrar. Adicionar uma camada é adicionar uma linha.

```ts title="src/layers.ts"
export const layers = [
  { name: "crust", from: 0, to: 35, hardness: 1 },
  { name: "fossils", from: 35, to: 60, hardness: 2 },
  { name: "mantle", from: 60, to: 2890, hardness: 4 },
  { name: "outer core", from: 2890, to: 5150, hardness: 8 },
];
```

## Upgrades

A colher vira hashi, depois concha. Todo upgrade é uma piada primeiro e uma mecânica depois, o que mantém o escopo honesto.

> Se uma funcionalidade não tem graça, ela precisa ser muito útil para ficar num jogo de cavar com colher.

Próxima parte: o que acontece quando a colher chega do outro lado.
