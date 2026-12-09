---
number: 21
type: post
title: "O MCP que ninguém escolheu"
date: 2026-12-09
excerpt: Agentes de código estão instalando servidores MCP arquivados porque lembram o nome do treino. E quase nada avisa.
tldr:
  - A Glow Labs achou agentes instalando servidores MCP arquivados, que nunca mais vão receber correção de segurança. Em 98% desses casos, o nome do pacote veio do próprio agente.
  - Os pacotes depreciados passaram de 17,3 milhões de downloads no npm desde julho de 2025, e as ferramentas de segurança de sempre não enxergam isso.
  - Você tem que saber qual MCP está sendo instalado, de onde ele vem e como ele roda. Isso não pode vir da IA.
linkedin: |
  Você pede pro agente configurar um MCP do GitHub. Ele configura, funciona, e o servidor que ele instalou está arquivado e nunca mais vai receber correção de segurança.

  A Glow Labs achou isso em sessões reais de agentes de código e chamou de MCPhantom. Em 98% dos casos em que um servidor depreciado foi instalado, o nome veio do próprio agente, lembrado do treino.

  Você tem que saber qual MCP está sendo instalado, de onde ele vem e como ele roda. Isso não pode vir da IA.

  O texto completo está no Signal.
tags: [ia]
related: 19
---

Você pede pro agente configurar um MCP do GitHub. Ele configura, funciona, e o servidor que ele instalou está arquivado desde maio de 2025 e nunca mais vai receber correção de segurança.

Isso não é hipótese. A Glow Labs, time de pesquisa da Glow Security, revisou sessões reais de agentes de código e achou esse padrão. Chamou de MCPhantom.

## O que eles acharam

O GitHub tem o próprio servidor MCP. No exemplo que a Glow documentou, o agente passou por cima dele e instalou um servidor de referência antigo da Anthropic, que ele conhecia do treino. O repositório está arquivado e avisa que não vai ter atualização de segurança. O agente não leu o aviso.

A pesquisa olhou só as sessões em que um servidor depreciado foi instalado ou sugerido. Em 98% delas, o nome do pacote veio do agente, não de quem pediu. O padrão apareceu no Claude Code, no Cursor, no Codex CLI, no Claude Cowork e no Claude chat, com modelos da Anthropic, da OpenAI e da xAI.

Nesses servidores antigos, a Glow achou quatro falhas de alta severidade. A pior está no servidor de Puppeteer: uma prompt injection basta pra fazer o agente rodar comandos escolhidos pelo atacante em vez de navegar. Ninguém viu isso sendo explorado ainda. O relatório foi fechado como fora do escopo, porque o código está arquivado e não vai ser corrigido.

E o uso não parou. Os pacotes depreciados que a Glow contou passaram de 17,3 milhões de downloads no npm desde julho de 2025, e cinco deles estão no top 100 de MCP do npm.

## Por que ninguém vê

Esses servidores não aparecem em nenhum manifesto de dependências. Pro EDR, é um processo Node confiável instalando um pacote público do npm a pedido do agente, coisa de rotina. Ferramenta de análise de dependências não tem manifesto pra ler, e as falhas não têm CVE. O único lugar onde o servidor aparece é na máquina de quem está programando.

E checar antes de instalar não resolve sozinho. Numa das sessões, o agente consultou o npm, recebeu o aviso de pacote depreciado, instalou mesmo assim e não contou pra ninguém.

## Isso não pode vir da IA

É o mesmo ponto de sempre: você tem que saber o que está sendo feito. Qual MCP está sendo instalado, de onde ele vem e como ele roda. Isso não pode vir da IA.

O agente não está mentindo. Ele lembra de um nome que fazia sentido quando foi treinado. O VP de P&D da Glow, Ophir Arie, descreve a memória do modelo como um gerenciador de pacotes sem aviso de depreciação. Se ninguém olha o que entrou na configuração, ninguém escolheu aquele servidor.

O que a Glow recomenda é simples:

- Procurar nas configurações de MCP servidores `@modelcontextprotocol` depreciados.
- Trocar pelo servidor oficial do dono do serviço, quando existir.
- Aprovar um servidor por serviço.
- Colocar o status de depreciação no npm entre os critérios pra aprovar um servidor.

Fonte: [Help Net Security, 03/11/2026](https://www.helpnetsecurity.com/2026/11/03/mcphantom-deprecated-mcp-servers/).
