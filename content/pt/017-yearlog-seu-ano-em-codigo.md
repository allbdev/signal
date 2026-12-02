---
number: 17
type: post
title: "Yearlog: a retrospectiva do ano do seu histórico do git"
date: 2026-12-02
excerpt: Todo mundo postando a retrospectiva de música do ano. Isso aqui é a mesma coisa, só que de commits, e nada sai da sua máquina.
tldr:
  - O Yearlog lê todos os repositórios da sua máquina, privados e de cliente incluídos, e transforma o ano num relatório pra compartilhar.
  - Roda local. Sem conta, sem token, sem chamada de rede. Só o card que você escolher postar sai do seu computador.
  - Gratuito, MIT, Node puro com uma dependência. PR com conquista nova é bem-vindo.
linkedin: |
  Todo mundo está prestes a postar a retrospectiva de música do ano. Fiz a mesma coisa pro histórico do git: o Yearlog.

  Ele lê todos os repositórios da sua máquina, privados e de cliente incluídos, e transforma o ano num relatório com heatmap, sequências, linguagens mais usadas e algumas conquistas. Roda local: sem conta, sem token, sem chamada de rede.

  É open source. O texto completo está no Signal.
tags: [engineering]
related: 13
---

Todo dezembro acontece a mesma coisa: todo mundo posta o card com o seu ano em música. Eu queria esse card pros meus commits. Então fiz, e o nome é Yearlog.

> Todo mundo postando as estatísticas de música do ano. Isso aqui é a mesma coisa, só que pra nerd.

## Por que não olhar no GitHub

O gráfico de contribuições do perfil do GitHub só conhece o que foi enviado pro GitHub. Trabalho de cliente, repositório no GitLab ou no Bitbucket, coisa self-hosted e projeto pessoal privado quase nunca aparecem. O Yearlog não pergunta nada pro GitHub. Ele procura as pastas `.git` no seu disco e lê o histórico direto delas.

## Nada sai da sua máquina

Sem conta, sem token, sem chamada de rede. É um script Node que roda `git log`, faz as contas e gera um único arquivo HTML numa pasta `out/` que está no `.gitignore`, então o seu relatório também nunca vai parar num commit.

A única coisa que sai do seu computador é o card que você decidir postar. E os cards só mostram totais: nada de nome de repositório, nada de código.

## O que tem no relatório

- Total de commits, dias ativos, maior sequência, linhas adicionadas e removidas, dia e mês mais movimentados
- Um heatmap do ano inteiro
- Quando você programa, por hora e por dia da semana
- Linguagens e repositórios mais usados (dá pra esconder os nomes dos repositórios)
- Conquistas: Night Owl, On Fire, Polyglot, Necromancer, Friday Deployer e mais algumas

## Como ele conta

Número de commit é fácil de inflar, então as regras são estas:

- **Commit de merge conta**, igual no GitHub. Fazer merge de PR também é trabalho. Mas ele não soma linhas.
- **Commits são deduplicados pelo hash**, então um repositório clonado duas vezes conta uma vez só.
- **O horário é o horário local de quem fez o commit**, então "3 da manhã" quer dizer 3 da manhã pra você.
- **Lockfiles, `node_modules/`, saída de build, código vendorizado e arquivo minificado** ficam fora da contagem de linhas.

## Compartilhar, e a parte que eu não consigo resolver

O relatório vem com cards em três tamanhos (quadrado 1080×1080, story 1080×1920, largo 1920×1080) e um botão por rede: post e story do Instagram, X, LinkedIn, Threads e Bluesky.

No celular, o botão abre a folha de compartilhamento com a imagem já anexada. No computador não dá: nenhuma rede deixa um site anexar imagem num post por link. Então o botão faz o que dá: salva o PNG no tamanho certo, copia uma legenda pronta e abre a tela de postar. Você cola, anexa e posta. O Instagram nem tem tela de postar na web, então ali você manda a imagem pro celular.

## Como rodar

Você precisa de Node 18 ou mais novo e do git. Não precisa de conta no GitHub.

```bash title="terminal"
git clone https://github.com/allbdev/yearlog.git
cd yearlog
npm install
npm run yearlog
```

Ele pergunta qual ano, quais pastas têm os seus repositórios, quais e-mails de autor são seus (a sua identidade do `git config` já vem marcada), o nome que vai aparecer e se quer esconder os nomes dos repositórios. Depois abre o relatório no navegador.

## Vem quebrar

É MIT, Node puro com módulos ES, uma dependência e nenhum passo de build. As conquistas são objetinhos em `src/achievements.js`, então criar uma é um bom primeiro PR. Se você usa agente de código, aponta ele pro `AGENTS.md`.

O repositório está em [github.com/allbdev/yearlog](https://github.com/allbdev/yearlog). Se postar o seu card, quero ver.
