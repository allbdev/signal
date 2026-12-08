---
number: 24
type: post
title: "Manda: um app de marketing feito pra ser usado por um agente"
date: 2026-12-08
excerpt: Tudo que ele faz é uma ferramenta MCP primeiro. A tela vem depois, e postar ele não posta.
tldr:
  - Meus vídeos faziam celular → Google Photos → Mac → agente → Photos → celular. Desde março de 2025 a API do Google Photos não deixa app nenhum navegar na biblioteca.
  - O Manda mantém uma pasta do computador sincronizada com o celular, e tudo que ele faz é uma ferramenta MCP que qualquer agente chama.
  - Nenhuma ferramenta posta ou apaga nada. O agente cria, eu posto.
linkedin: |
  Todo vídeo que eu postava fazia a mesma volta: celular, Google Photos, Mac, agente, Photos de novo, celular, postar. A parte interessante ficava com o agente. O trabalho de motoboy ficava comigo.

  Então eu tô fazendo o Manda ao contrário. Ele mantém uma pasta do computador sincronizada com o celular, e tudo que ele faz é uma ferramenta MCP: ver o que tem no celular, puxar um vídeo pro computador, devolver o post pronto com a legenda. A tela veio depois.

  E tem uma coisa que nenhuma ferramenta faz: postar. O agente cria, eu posto.

  Ainda tá cozinhando. O texto completo está no Signal.
tags: [ia]
related: 20
---

Antes do Manda, todo vídeo que eu postava fazia a mesma volta: gravar no celular, esperar o Google Photos subir, baixar no Mac, deixar o agente editar, subir pro Photos de novo, baixar no celular, postar. A parte interessante ficava com o agente e o trabalho de motoboy ficava comigo. E desde março de 2025 a API do Google Photos não deixa app nenhum navegar na sua biblioteca, então não tinha atalho por ali.

## O agente primeiro

Aí eu fiz ao contrário. O Manda mantém uma pasta do meu computador sincronizada com o meu celular, e tudo que o app faz é uma ferramenta MCP. `list_media` mostra o que tem no celular. `pull_to_inbox` traz um vídeo pro computador. `push_to_device` devolve o post pronto com a legenda. `outbox_status` conta pro agente se eu já postei. A tela veio depois: se o agente não consegue fazer, a funcionalidade não tá pronta.

E não importa qual agente. Claude, Cursor, qualquer cliente MCP funciona. A pasta é arquivo comum, então dá pra abrir, fazer backup e versionar com git.

## O que ele não faz

Nenhuma ferramenta posta ou apaga nada. O post pronto cai numa caixa de saída no celular, eu abro, toco em compartilhar e posto eu mesmo. Essa foi a primeira decisão, antes de qualquer código.

Os arquivos também não passam por nuvem. Vão de aparelho pra aparelho, com criptografia de ponta a ponta, e o servidor só ajuda os aparelhos a se encontrarem. Celular e computador pareiam com um QR code.

## Onde ele tá

No dia 3 de dezembro eu digitei "send P30 to my phone" no Claude Code e o post apareceu no meu celular com a legenda pronta (contei essa história no #020). Hoje meu marketing roda nele.

Ainda tá cozinhando: funciona no meu Mac e no meu Android, e ninguém mais tem ele ainda.
