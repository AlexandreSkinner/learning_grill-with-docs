---
title: "0002 — Como o /grill Funciona por Dentro"
date: 2026-06-24
lesson: lessons/0002-como-o-grill-funciona.html
---

## O que foi ensinado

- Diferença entre `/grill-me` e `/grill-with-docs`
- O mecanismo de árvore de decisão: uma pergunta por vez, dependências resolvidas sequencialmente
- As três categorias de ataque: linguagem fuzzy, edge cases, conflitos com o que já existe
- Quando o agente pergunta vs. quando ele lê o codebase
- Os três critérios para criação de ADR: difícil de reverter, surpreendente sem contexto, trade-off real
- Como responder bem: aceitar recomendações, corrigir premissas erradas, não pular decisões

## Zona de proximal desenvolvimento atual

Entende como o grill funciona conceitualmente e praticou no simulador. Ainda não tem experiência de conectar o output do grill ao /to-prd — o que o PRD deve conter e como o agente o estrutura.

## Próximo passo sugerido

Lição 03: Anatomia de um PRD — o que o /to-prd gera, o que deve estar presente, e como ler um PRD para validar se o grilling foi completo.
