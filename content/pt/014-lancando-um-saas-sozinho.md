---
number: 14
type: post
title: "Tocando um SaaS sozinho: o que 540 PRs mergeados me ensinaram"
date: 2026-11-24
excerpt: Sem revisor, sem QA, ~70 clientes. Os gates de CI e o ritual de deploy que me deixam fazer merge todo dia sem estragar a manhã de ninguém.
tldr:
  - Sem revisor, o CI é o revisor. Deixe ele rígido.
  - PRs pequenos e rollback com um clique transformam deploy em não-evento.
  - Coloque feature flags no primeiro dia, não no segundo ano.
linkedin: |
  Sou o único engenheiro de um SaaS com ~70 clientes pagantes. Sem revisor, sem QA, sem plantão.

  540 PRs mergeados depois, três coisas mantêm tudo calmo:

  1. Sem revisor, o CI é o revisor. Deixe ele rígido.
  2. PRs pequenos e rollback com um clique transformam deploy em não-evento.
  3. Coloque feature flags no primeiro dia, não no segundo ano.

  O setup completo, pipeline incluído, está no Signal.
cover: /images/path-trader-dashboard.webp
coverAlt: Dashboard de análises da Path Trader
tags: [engenharia, saas]
---

Sou o único engenheiro de um SaaS com cerca de 70 clientes pagantes. Sem revisor, sem QA, sem escala de plantão. Este é o setup que me deixa fazer merge todo dia mesmo assim.

## O pipeline é o revisor

Tudo vive em um único repositório, então existe um pipeline e [um deploy](https://vercel.com/docs/deployments). Ele roda a cada push em qualquer branch, e scripts como `pnpm db:reset` reproduzem qualquer estado em segundos.

```yaml title=".github/workflows/ci.yml"
# Nada entra vermelho.
jobs:
  verify:
    steps:
      - run: pnpm lint && pnpm typecheck
      - run: pnpm test --coverage
      - run: pnpm e2e --project=smoke
```

> [!NOTE]
> O E2E de smoke roda contra o preview da Vercel, não contra o localhost. Ele pega bugs de variáveis de ambiente e de edge runtime que uma execução local nunca vê.

> O pipeline não está aí para me atrasar. Ele é o colega que nunca se cansa de dizer não.

## Deploys em que você nem pensa

Cerca de 56 deploys em produção até agora. O ritual é chato de propósito: merge só com o preview verde, migrações retrocompatíveis primeiro, quinze minutos olhando os erros e rollback sem discussão.

- Todo PR pequeno o bastante para reverter sem pensar.
- A IA escreve muitos primeiros rascunhos. O CI decide o que vai para produção.

## O checklist

1. Preview verde, incluindo o E2E de smoke.
2. Migrações aditivas e já aplicadas.
3. A funcionalidade fica atrás de uma flag se mexe com cobrança.
4. Quinze minutos olhando o painel de erros depois do merge.

| Gate | Roda em | Bloqueia o merge |
| --- | --- | --- |
| Lint e tipos | todo push | sim |
| Testes unitários | todo push | sim |
| E2E de smoke | deploy de preview | sim |
| E2E completo | toda noite | não |

Nada disso é genial. Essa é a ideia: quando você está sozinho, o sistema precisa ser chato o bastante para você confiar nele às 7 da manhã.
