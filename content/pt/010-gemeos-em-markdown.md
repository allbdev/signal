---
number: 10
type: post
title: "Gêmeos em Markdown: deixando um site legível para assistentes de IA"
date: 2026-10-24
excerpt: llms.txt, uma cópia em Markdown de cada página, e por que isso importa quando recrutadores usam IA.
tldr:
  - Publique uma cópia em Markdown de cada página ao lado do HTML.
  - Adicione um llms.txt que indexe todas elas.
  - Custa quase nada quando seu conteúdo já é Markdown.
linkedin: |
  Cada vez mais recrutadores colam seu site num assistente de IA antes de ler eles mesmos.

  Então toda página dos meus sites agora tem um gêmeo em Markdown, mais um llms.txt que lista todos. Levou uma tarde, e as respostas desses assistentes sobre mim melhoraram bastante.
tags: [ia]
---

Cada vez mais gente lê o seu site através de um assistente. Cola a URL e pergunta "essa pessoa serve para a vaga?". HTML cheio de navegação e scripts é uma entrada ruim para isso.

## O gêmeo

Toda página ganha uma cópia em Markdown puro numa URL previsível. No Signal é `/md/pt/014-lancando-um-saas-sozinho`, e todo post linka seu gêmeo no rodapé.

## O índice

O `/llms.txt` lista todos os gêmeos com um resumo de uma linha, para que um assistente encontre a página certa sem precisar rastrear o site.

> [!TIP]
> Se o seu conteúdo já vive em Markdown, servir o arquivo fonte é a funcionalidade inteira.

É isso. Nenhuma infraestrutura nova, e uma primeira impressão melhor para quem te conhece por um chatbot.
