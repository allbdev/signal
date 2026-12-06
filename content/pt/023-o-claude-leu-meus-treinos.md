---
number: 23
type: post
title: "Perguntei pro Claude como tava meu ombro. Ele foi ler meus treinos."
date: 2026-12-06
excerpt: O que precisou existir pra um assistente responder com os meus números, e não com um palpite.
tldr:
  - Perguntei pro Claude como ia meu desenvolvimento de ombro e ele respondeu com as minhas séries, lidas direto do Tavi.
  - O Tavi tem um servidor MCP. O assistente entra com OAuth, com a minha autorização, e chama ferramentas como o histórico de um exercício.
  - Ler é direto. Alterar ou apagar qualquer coisa ele propõe primeiro, e só vale depois que eu confirmo.
linkedin: |
  Perguntei pro Claude: "Como ta indo meu desenvolvimento de ombro?". Ele não chutou. Foi no Tavi, o app que eu tô construindo, leu meus treinos e respondeu com os meus números: recorde em 27/11, com 32 kg × 8.

  Pra isso funcionar, o Tavi precisou de um servidor MCP: login com OAuth e a minha autorização, ferramentas com descrições claras, e uma regra simples pra escrita. Ler é direto. Alterar ou apagar ele propõe, e eu confirmo.

  O texto completo está no Signal.
tags: [ia]
---

No dia 1º de dezembro eu abri o app do Claude no celular e digitei: "Como ta indo meu desenvolvimento de ombro?". Ele não chutou. Apareceu "Usando Tavi: Exercise history" na tela, depois um gráfico, depois a resposta: recorde no treino de 27/11, com 32 kg × 8 e 1RM estimado de 40,5 kg.

O Tavi é o app que eu tô construindo pra anotar treino, comida, água e tarefas. O que fez essa pergunta funcionar é um pedaço dele que quase ninguém vai ver.

## O que ele leu

A resposta veio com o histórico desde março, não só com o último treino:

- A melhor série saiu de 24 kg × 5 pra 32 kg × 8, e o 1RM estimado foi de uns 28 kg pra 40,5 kg.
- De setembro ao começo de novembro eu fiquei parado entre 30 e 32 kg, com 5 a 7 repetições.
- Nas três semanas antes da pergunta o 1RM estimado subiu de 37 pra 38,4 e depois 40,5.
- Próximo passo sugerido: 34 kg, depois de fechar 3×8 com 32.

No Claude Code a mesma pergunta mostrou "Called tavi 7 times" e voltou com uns quatro meses de registros. Ele ainda reparou que minha elevação lateral tá parada em 18 kg desde setembro. Eu não tinha perguntado.

Na sexta, dia 4, eu fiz 34 kg × 5.

## O que precisou existir

**Um servidor MCP dentro do Tavi.** A API do app tem um endpoint `/mcp`. É por ele que o assistente conversa com os meus dados, sem exportar planilha e sem eu colar nada na conversa.

**Login de verdade.** O acesso é por OAuth 2.1, com o servidor de autorização do próprio Tavi. Eu entro com a minha conta, vejo uma tela de consentimento e autorizo. O Claude nunca vê a minha senha.

**Ferramentas com descrição clara.** O assistente escolhe o que chamar lendo a descrição de cada ferramenta. A que ele usou aqui devolve todas as sessões de um exercício, com as séries, a melhor série, o 1RM estimado e o volume. A conta do 1RM vem pronta do Tavi. O Claude só interpreta.

**Uma regra pra escrita.** Ler é direto, e registrar algo novo também, tipo "bebi 500 ml de água". Alterar ou apagar é diferente: ele monta uma proposta, me mostra exatamente o que vai mudar e só aplica depois que eu confirmo. Se eu me arrepender, dá pra desfazer em até um dia.

## Por que eu gostei disso

Eu não abri o app, não procurei o exercício e não montei gráfico. Fiz a pergunta do jeito que faria pra um amigo de treino, e a resposta veio dos meus registros.

O Tavi ainda tá em teste fechado, e o acesso por MCP faz parte do plano Pro. Por enquanto é uma coisa que eu uso. Quando abrir, eu aviso aqui.
