---
title: "0004 — /to-issues e Vertical Slices"
date: 2026-06-24
lesson: lessons/0004-to-issues-e-vertical-slices.html
---

## O que foi ensinado

- Vertical slice vs. horizontal slice — cada issue atravessa todas as camadas (schema, API, UI, testes)
- O que torna uma issue "grabbable" — pode ser executada de forma independente
- Classificação HITL vs. AFK com 6 casos de classificação prática
- HITL excessivo = sinal de grilling incompleto
- Grafo de dependências: issues publicadas em ordem de execução (bloqueantes primeiro)
- AFK: agente implementa, testa e abre PR sem interrupção humana durante o processo

## Zona de proximal desenvolvimento atual

Sabe ler e validar issues geradas pelo /to-issues. Entende a lógica de classificação HITL/AFK. Próximo passo: como o /tdd usa essas issues — o ciclo Red-Green-Refactor e como o agente executa cada slice.

## Próximo passo sugerido

Lição 05: /tdd — Red, Green, Refactor — o ciclo de TDD do agente, como ele seleciona a issue, escreve o teste primeiro, e o que a fase de refactor cobre.
