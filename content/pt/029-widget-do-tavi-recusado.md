---
number: 29
type: post
title: "Pedi pro Claude um widget do Tavi. Ele disse não."
date: 2026-12-18
excerpt: Os widgets do Claude não leem conectores de saúde e fitness, nem de um app seu. O que isso diz sobre UI, dados e agentes.
tldr:
  - Os widgets do Claude não usam conectores com dados de saúde ou fitness.
  - Isso vale até para o seu próprio app e o seu próprio MCP.
  - Pra app de saúde, o widget nativo continua tendo trabalho.
linkedin: |
  Pedi pro Claude o mesmo widget que o Tavi já tem, pelo conector MCP do próprio Tavi. Ele recusou: widgets não usam conectores com dados de saúde ou fitness, nem de um app seu.

  Acho a regra certa pra um beta. E ela deixa a minha aposta mais precisa.
tags: [ia]
related: 27
---

No dia 14, o Tavi entrou na App Store. No mesmo dia, o Claude ganhou widgets de tela inicial: você descreve o que quer e ele monta, puxando dados de um app conectado.

O Tavi já tem widget nativo nas duas plataformas, SwiftUI no iOS e RemoteViews no Android: água com um botão de +250 ml, as próximas tarefas e o treino em andamento. E tudo que o Tavi faz também é uma ferramenta MCP. O teste óbvio era pedir o mesmo widget pro Claude.

## O pedido

Mandei pelo app do Claude no Android, com o conector do Tavi ligado:

```text title="prompt"
Make me a Home Screen widget using my Tavi connector.

Show:
- Water today vs my daily goal, as a progress ring, with a +250 ml button
- My next 3 open tasks
- Today's workout (name and whether it's done)

Keep it clean and compact, dark background with a lime accent (#C6F432). Use English labels.
```

## A resposta

Em cerca de um minuto, veio o não:

![Resposta do Claude: não dá pra montar o widget com o conector do Tavi, porque widgets não podem usar conectores com dados de saúde ou fitness, mesmo sendo um app seu](/images/claude-widget-recusa.webp "A resposta, no app do Claude no Android")

Widgets da tela inicial não podem usar conectores com dados de saúde ou fitness, e a água, o treino e a dieta do Tavi caem nessa categoria. Mesmo o Tavi sendo meu. Uma tarefa agendada também não pode preencher o widget com dados do Tavi. A alternativa oferecida foi um widget avulso com o mesmo visual, guardando os próprios dados, sem sincronizar com nada.

A página de ajuda já avisava que a maioria dos conectores de saúde e finanças não é suportada. O que eu não sabia é que isso pega um conector próprio também.

## Por que eu acho certo

É um beta. Um widget fica na tela inicial, à vista de quem pegar o celular, e atualiza sozinho em segundo plano. Dado de saúde é exatamente onde um padrão conservador faz sentido. Prefiro uma regra larga demais a uma que deixa passar o que não devia.

## O que muda na aposta

A aposta do Tavi desde o primeiro dia é que tudo que o app faz também é uma ferramenta MCP, porque os agentes vão desenhar cada vez mais da tela. A UI deixa de ser o diferencial; os dados e as ferramentas por trás dela, não.

O teste não muda isso. Mas mostra onde fica a linha de verdade: não é o que o agente consegue fazer, é o que ele tem permissão de tocar. Pra um app de saúde, o widget nativo continua tendo trabalho.
