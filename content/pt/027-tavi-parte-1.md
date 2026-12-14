---
number: 27
type: devlog
title: "Tavi, parte 1: um app que você usa conversando"
date: 2026-12-15
excerpt: Treino, água, comida, peso e tarefas num app só, registrados do jeito que eu falo. E por que a IA é uma camada, não o app.
tags: [ia]
series: building-tavi
part: 1
related: 25
---

Eu queria um app só pro meu dia: treino, água, comida, peso e tarefas. E queria registrar tudo do jeito que eu falo: "bebi 500 ml, fiz 5 rounds de manopla, pesei 84,2". O primeiro commit é de 10 de novembro.

## A assinatura do Claude não serve

A primeira pergunta foi se dava pra usar a minha assinatura do Claude dentro do app. Não dá: os termos da Anthropic deixam a assinatura só pro próprio Claude e pro Claude Code. Então o assistente do app usa a API, pagando por token.

Mas existe um jeito certo de usar a assinatura: o backend do Tavi também é um servidor MCP. Você conecta ele no Claude, ou em outro app com MCP, e fala com o Tavi de lá, com a sua própria assinatura.

## Uma camada, não o núcleo

Treino, água, peso e tarefas são cadastro comum, rápido e funcionando offline. A IA entra pra entender a frase, planejar e resumir. Se a IA cair, o app continua de pé.

E as ferramentas são escritas uma vez só. Os mesmos schemas validam a API, viram as ferramentas do assistente dentro do app e as do servidor MCP.

## Quanto custa

A conta do começo, com o Haiku e cache de prompt, deu entre US$ 2 e 3 por mês pra alguém que usa muito, como eu. A primeira estimativa dizia US$ 1, mas esquecia o tamanho das definições de ferramenta e as várias chamadas por mensagem. Baixar esse número virou trabalho contínuo, e é a próxima parte.

## O nome

Começou como Pocket Helper. No dia 16 de novembro virou Tavi: nome de gente, porque o produto é alguém com quem você conversa, como Siri ou Alexa. Duas sílabas, soa igual em português e em inglês, e tinha um único registro no INPI, fora das classes de software.

## Onde tá

Cinco semanas e quase 700 commits depois, o Tavi entrou na App Store pra iPhone no dia 14 de dezembro. O Android tá em teste fechado no Google Play.

Próxima parte: como o assistente ficou mais barato.
