---
number: 14
type: post
title: "Tocando um SaaS sozinho: o que 540 PRs mergeados me ensinaram"
date: 2026-11-24
excerpt: Sem revisor, sem QA, ~70 clientes. Os gates de CI, as suítes de Playwright e os orçamentos de performance que me deixam fazer merge todo dia sem estragar a manhã de ninguém.
tldr:
  - Sem revisor, o CI é o revisor. Deixe ele rígido.
  - Rode os testes ponta a ponta contra um deploy de verdade, não contra o localhost.
  - Orçamentos transformam performance e SEO de opinião em check que falha.
linkedin: |
  Sou o único engenheiro de um SaaS com ~70 clientes pagantes. Sem revisor, sem QA, sem plantão.

  540 PRs mergeados depois, três coisas mantêm tudo calmo:

  1. Sem revisor, o CI é o revisor. Deixe ele rígido.
  2. Rode os testes ponta a ponta contra um deploy de verdade, não contra o localhost.
  3. Orçamentos transformam performance e SEO de opinião em check que falha.

  O setup completo, pipeline incluído, está no Signal.
cover: /images/path-trader-dashboard.webp
coverAlt: Dashboard de análises da Path Trader
tags: [engenharia, saas]
---

Sou o único engenheiro de um SaaS com cerca de 70 clientes pagantes. Sem revisor, sem QA, sem plantão. Este é o setup que me deixa fazer merge todo dia mesmo assim.

## O pipeline é o revisor

Tudo vive num único Turborepo: a API, o app, o site de marketing e o admin. Todo pull request para a `main` roda lint, checagem de tipos e testes unitários, e só branches `release/vX.Y.Z` ou `hotfix/vX.Y.Z` podem fazer merge nela.

```yaml title=".github/workflows/site-e2e.yml"
# Nada entra vermelho.
on:
  pull_request:
    branches: [main]
jobs:
  site-e2e:
    steps:
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright test
        env:
          PLAYWRIGHT_BASE_URL: ${{ vars.DEV_SITE_URL }}
```

> O pipeline não está aí para me atrasar. Ele é o colega que nunca se cansa de dizer não.

## Playwright contra um deploy de verdade

O app tem 16 specs de Playwright cobrindo as jornadas que pagam as contas: login, importação de trades, o dashboard, a cobrança quando o cartão falha, o assistente de IA. O site de marketing e o admin têm suas próprias suítes de smoke.

Nenhuma delas roda contra o localhost no CI. Todo merge na `develop` faz deploy do ambiente de dev, e o PR de release espera esse deploy terminar, limpa usuários de teste antigos por um endpoint protegido por token e então roda as suítes contra o ambiente real.

> [!NOTE]
> Um ambiente com deploy pega o que o localhost nunca vê: variáveis de ambiente, CORS, cookies e a API real, tudo de uma vez.

Os testes compartilham uma API e um banco, então rodam em ordem num único worker, com duas tentativas extras no CI e trace e vídeo guardados para toda falha. Mais lento, mas um run vermelho sempre significa alguma coisa.

## SEO é código, não plugin

O site de marketing é de onde vêm os clientes, então a busca recebe o mesmo cuidado que o produto:

- Um sitemap gerado a partir do conteúdo de funcionalidades, integrações, docs e blog, com uma data de modificação fixa para as páginas estáticas, para que cada deploy não pareça uma reescrita para os crawlers.
- Dados estruturados para a organização, breadcrumbs, FAQ e posts do blog, com testes unitários próprios.
- Posts do blog renderizados no servidor, para que os crawlers recebam o texto em vez de um visualizador vazio no cliente.

## Lighthouse e orçamentos

Performance tem número, não achismo. O app tem um orçamento de 150 kB de JavaScript com gzip para o `/login` e 300 kB antes de o dashboard ficar usável, e um job de CI falha quando o chunk de entrada ou o grafo de imports do dashboard passa disso.

Lighthouse no `/login` e no `/dashboard` faz parte do checklist de release. A última rodada, num perfil de celular com rede e CPU limitadas, cortou o JavaScript necessário antes do primeiro número aparecer no dashboard de 490 para 296 kB, levou esse primeiro número de 6,8 para 5,4 segundos e manteve o layout shift em zero.

## Deploys em que você nem pensa

62 releases em produção até agora. Um workflow de release cria a `release/vX.Y.Z` a partir da `develop`, abre o PR para a `main` e liga o auto-merge, então ela sai assim que todos os checks ficam verdes. O resto é chato de propósito: migrations retrocompatíveis primeiro, quinze minutos de olho no Sentry e rollback sem discussão.

- Todo PR pequeno o bastante para reverter sem pensar.
- A IA escreve muitos primeiros rascunhos. O CI decide o que vai para produção.

## O checklist

1. O PR de release está verde, incluindo o Playwright contra o dev.
2. As migrations são aditivas e já foram aplicadas.
3. O orçamento de bundle se mantém, e o Lighthouse foi checado nas páginas que mudaram.
4. Quinze minutos de olho no Sentry depois do merge.

| Gate | Quando roda |
| --- | --- |
| Lint e tipos | todo PR para a `main` |
| Testes unitários e orçamento de bundle | todo PR para a `main` |
| Playwright: app, site e admin | PR de release, contra o deploy de dev |
| Lighthouse | checklist de release |

Nada disso é esperto. Esse é o ponto: quando você está sozinho, o sistema precisa ser chato o bastante para você confiar nele às 7 da manhã.
