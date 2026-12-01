---
number: 11
type: devlog
title: O caminho é o jogo
date: 2026-10-14
excerpt: Parte 2 de Dig to Japan. Uma piada brasileira, camadas como dados e por que você volta de hashi.
cover: /images/dig-title.webp
coverAlt: Tela de título de Dig to Japan with a Spoon
tags: [game dev]
series: dig-to-japan
part: 2
---

A parte 1 colocou a colher para funcionar. A parte 2 é sobre o caminho, que é o jogo de verdade. Cavar é só o jeito de chegar lá.

## Uma piada para brasileiros

Todo brasileiro já ouviu quando criança: se cavar um buraco bem fundo, você sai no Japão. O jogo leva isso a sério e enche o caminho de referências brasileiras, porque a piada funciona melhor para quem cresceu com ela.

Isso transformou as camadas da Terra num problema de conteúdo, não de renderização.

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

A colher vira concha no caminho: mais colher, a mesma má ideia. O hashi vem no final, porque você vai ao Japão de colher e volta de hashi. Todo upgrade é uma piada primeiro e uma mecânica depois, o que mantém o escopo honesto.

> Se uma funcionalidade não tem graça, ela precisa ser muito útil para ficar num jogo de cavar com colher.

Próxima parte: o que acontece quando a colher chega do outro lado.
