---
title: "0010 — /diagnosing-bugs: Debugging Estruturado"
date: 2026-07-04
lesson: lessons/0010-diagnose-debugging-estruturado.html
---

## O que foi ensinado

- O erro que a skill previne: propor fix antes de ter evidência da causa
- As 6 fases: Reproduzir → Minimizar → Hipotetizar → Instrumentar → Corrigir → Regredir
- Loop de feedback (Fase 1) com 3 critérios simultâneos: red-capable, determinístico, rápido (segundos) — proibido hipotetizar antes de tê-lo
- Formato de hipótese falsificável: "Se a causa é X, então o sintoma Y vai aparecer/desaparecer" — 3 a 5 hipóteses, testadas da mais fácil de falsificar para a mais complexa
- Conexão com o TDD: Fase 5 = repro mínimo vira teste RED → fix → GREEN; Fase 6 = re-executar o cenário original completo
- Nome real da skill neste ambiente: `diagnosing-bugs` (as lições foram atualizadas em 2026-07-04; o material antigo dizia `/diagnose`)

## Desempenho

Registro criado retroativamente em 2026-07-04, durante a revisão do processo. Quiz da lição ainda não realizado.

## Zona de proximal desenvolvimento atual

Conceitos compreendidos no nível do material. Próximo passo: aplicar o loop de 6 fases a um bug real (o defeito de DDL `NR_PESO`/`NRO_PESO` do caso Indices_Financeiros seria um bom exercício retrospectivo de Fase 1–2).
