---
number: 8
type: post
title: Chat no dispositivo com Gemini Nano, e um fallback elegante
date: 2026-10-09
excerpt: Detecte o modelo do navegador, dê contexto a ele e caia para uma rota de API.
tldr:
  - Detecte o modelo embutido; nunca assuma que ele existe.
  - Dê a ele um contexto pequeno e fixo. Ele não é um buscador.
  - Mantenha uma rota de API como fallback para todo mundo ter resposta.
linkedin: |
  O Chrome traz um modelo de linguagem pequeno dentro do navegador. Usei num chat do meu portfólio, com custo zero de API para quem tem ele.

  A regra que fez funcionar: detectar, dar um contexto pequeno e fixo, e sempre manter um fallback no servidor.
tags: [ia, frontend]
---

Alguns navegadores agora trazem um modelo de linguagem pequeno. Para um chat sobre o meu próprio trabalho, isso significa respostas sem ida ao servidor e sem conta de API, quando ele está disponível.

## Detecte, não assuma

```ts title="lib/chat.ts"
export async function getModel() {
  if ("LanguageModel" in self) {
    const status = await LanguageModel.availability();
    if (status === "available") return LanguageModel.create();
  }
  return null; // cai para /api/chat
}
```

## Dê contexto

O modelo no dispositivo é pequeno. Dê a ele um contexto curto e fixo sobre o assunto e peça para dizer "não sei" fora dele.

## Caia para o servidor em silêncio

Quando o modelo não está lá, a mesma interface chama uma rota de API. O usuário nunca vê a diferença, só a velocidade.
