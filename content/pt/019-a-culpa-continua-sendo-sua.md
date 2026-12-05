---
number: 19
type: post
title: "A IA escreve o código. A culpa continua sendo sua."
date: 2026-12-05
excerpt: A IA pode escrever todo o código. Mas se alguma coisa der errado em produção, quem responde não é ela.
tldr:
  - Se um pagamento for debitado no dia errado, a culpa não é da IA que escreveu o código. É de quem entregou.
  - Velocidade com IA só vale se virar progresso, e progresso precisa de alguém que decida.
  - No Tavi, as decisões ficam escritas e os agentes seguem regras. É isso que me deixa dizer sim pro trabalho deles.
linkedin: |
  A IA pode escrever todo o código. Mas se um pagamento for debitado na conta de um cliente no dia errado, a culpa não é dela. É sua.

  Uma máquina não tem autonomia pra assumir erro. Você precisa ter certeza de que todo o fluxo funciona como esperado, e não esperar falhar pra corrigir.

  O texto completo está no Signal.
tags: [ia]
related: 3
---

A IA pode escrever todo o código. Mas se um pagamento for debitado na conta de um cliente no dia errado, a culpa não é dela. É sua.

Uma máquina não tem autonomia pra assumir erro. Quem entrega o código é quem responde pelo que ele faz.

## Velocidade não é progresso

Numa semana de novembro eu fiz mais de 500 commits no Tavi, a maioria escrita com agentes. A velocidade é real. Mas não importa o quão rápido você programa com IA se isso não vira progresso, e progresso precisa de alguém que decida.

## Tenha certeza antes de quebrar

Você precisa ter certeza de que todo o fluxo funciona como esperado, e não esperar falhar pra corrigir.

No Tavi isso está escrito. O `DECISIONS.md` tem 98 decisões, cada uma com o motivo, e o `AGENTS.md` manda todo agente ler esse arquivo antes de propor mudança de stack, de modelo ou de arquitetura. Um commit por mudança. Cada tarefa no seu próprio worktree. Typecheck e lint antes de qualquer coisa contar como pronta, e os testes quando mexe na API.

Nada disso deixa os agentes mais lentos. É o que me deixa dizer sim pro trabalho deles.

## Por que a decisão é minha

Um modelo defende qualquer lado com a mesma confiança. Se eu não pensei antes, não sei separar a resposta boa da que só parece boa.
