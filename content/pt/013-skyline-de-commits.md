---
number: 13
type: post
title: Construindo um skyline 3D com meu histórico real do git
date: 2026-11-12
excerpt: commits.json entra, torres instanciadas saem, 60fps no celular.
tldr:
  - Agregue os commits no build. O navegador só deve desenhar.
  - Uma malha instanciada ganha de centenas de malhas, sempre.
  - Teste no celular mais lento que você tiver antes de dar como pronto.
linkedin: |
  Transformei os últimos 12 meses do meu histórico do git em uma cidade 3D. Uma torre por dia, altura = commits.

  O truque para manter 60fps no celular: agregar no build, desenhar tudo com uma única malha instanciada e testar no aparelho mais lento que você tiver.

  O texto completo está no Signal.
tags: [frontend, 3d]
---

Meu portfólio tem uma pequena cidade onde cada torre é um dia de commits. Sempre me perguntam como ela continua fluida no celular, então aqui vai a versão curta.

## Agregue antes do navegador ver

Um script percorre o `git log` de todos os repositórios e gera um `commits.json` pequeno: uma entrada por dia, com a contagem. O navegador nunca processa o histórico bruto.

```ts title="scripts/commits.ts"
const days = groupBy(commits, (c) => startOfDay(c.date));
const towers = Object.entries(days).map(([day, list]) => ({
  day,
  height: Math.log2(list.length + 1),
}));
```

## Uma malha, muitas torres

Cada torre é uma caixa escalada, e todas compartilham um único `InstancedMesh`. É uma única chamada de desenho para o skyline inteiro, em vez de centenas.

![Um skyline 3D animado de torres verdes, uma por dia, com 3.076 commits nos últimos 12 meses](/images/commit-skyline.gif "O skyline: uma torre por dia, arraste para girar, passe o mouse sobre um dia")

> Performance na web é, na maior parte, decidir o que o navegador não precisa fazer.

O resultado roda a 60fps num Android de quatro anos atrás, que é o único benchmark em que eu confio.
