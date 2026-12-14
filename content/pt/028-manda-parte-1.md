---
number: 28
type: devlog
title: "Manda, parte 1: o mesmo código no computador e no celular"
date: 2026-12-16
excerpt: Um núcleo em Rust que roda nos dois lados, arquivos que vão direto de aparelho pra aparelho e pareamento por QR code.
tags: [engenharia]
series: building-manda
part: 1
related: 24
---

No #024 eu contei o que o Manda faz e por que ele foi feito pra um agente usar. Essa série é sobre como ele é feito. O primeiro commit é de 2 de dezembro, e no dia 10 já eram 539.

## Um núcleo só

São cinco peças: um núcleo em Rust, o app do computador (que traz o servidor MCP), o app do celular, um serviço hospedado e um relay. Os dois apps dividem o mesmo núcleo: chaves do aparelho, transporte P2P, índice de mídia e o motor de sincronização. No computador é Tauri 2. No Android é Kotlin com Jetpack Compose, chamando o Rust pelo uniffi. A sincronização foi escrita uma vez e roda nos dois.

## Nada de mídia em servidor

Os arquivos vão de aparelho pra aparelho com o iroh, criptografados de ponta a ponta. Quando não tem caminho direto, um relay repassa bytes que ele não consegue ler, sem guardar nada. O servidor sabe e-mail, assinatura e quais aparelhos existem. Foto e vídeo, nunca.

O índice, com metadados e miniaturas, sincroniza o tempo todo. O arquivo inteiro só viaja quando o agente ou eu pedimos.

## Parear sem conta

Celular e computador pareiam por QR code e passam a confiar nas chaves um do outro. Só o computador faz login. O celular não tem conta nenhuma.

## Onde tá

Ainda cozinhando: roda no meu Mac e no meu Android, o iOS tá em andamento, e mais ninguém tem.

Próxima parte: o que o agente enxerga do celular.
