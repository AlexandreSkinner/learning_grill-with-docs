# Pipeline Matt Pocock — Curso Completo

Curso interativo de 12 lições sobre o processo de desenvolvimento com IA criado por [Matt Pocock](https://github.com/mattpocock/skills): **do ticket vago ao PR com contexto**.

## O que é este projeto

Este repositório é um material de estudo pessoal construído com o objetivo de **dominar e ensinar ao time** o workflow `grill → PRD → issues → TDD` — uma pipeline que transforma o Claude Code de um "executor de tarefas" em um membro opinionado do time que internaliza o processo de engenharia antes de escrever uma linha de código.

### O problema que a pipeline resolve

Ferramentas de AI coding produzem trabalho tecnicamente correto, mas que frequentemente erra o alvo: não segue convenções do time, não considera restrições arquiteturais, e não divide o trabalho de forma que vários devs (ou agentes) possam executar em paralelo. Este processo resolve isso.

### As 4 etapas da pipeline

| Etapa | Skill | O que produz |
|-------|-------|--------------|
| **Grill** | `/grill-with-docs` | Decisões arquiteturais documentadas (ADR) |
| **PRD** | `/to-prd` | Documento de requisitos com seam de teste único |
| **Issues** | `/to-issues` | Vertical slices classificados como HITL ou AFK |
| **TDD** | `/tdd` | Código com testes que guiaram a implementação |

## Estrutura do projeto

```
.
├── index.html              # Página inicial do curso (ponto de entrada)
├── lessons/                # 12 lições interativas com quizzes
│   ├── 0001-a-pipeline-completa.html
│   ├── 0002-como-o-grill-funciona.html
│   ├── ...
│   └── 0012-capstone-do-ticket-ao-merge.html
├── reference/              # Materiais de consulta rápida
│   ├── pipeline-cheatsheet.html     # Cheat sheet imprimível A4
│   └── grill-output-auditoria-nfe.html  # Output real de um projeto
├── learning-records/       # Registros de progresso por lição
├── MISSION.md              # Objetivo e definição de sucesso
├── NOTES.md                # Preferências de ensino e notas
└── RESOURCES.md            # Fontes externas e referências
```

## Como usar

### 1. Abrir o curso

Abra o arquivo `index.html` no navegador. Ele exibe todas as lições e materiais de referência.

### 2. Seguir as lições em ordem

As lições são progressivas — cada uma apoia a seguinte:

- **Lições 01–05**: as 4 skills da pipeline (`/grill`, `/to-prd`, `/to-issues`, `/tdd`)
- **Lição 06**: script completo de apresentação para o time (45–60 min)
- **Lições 07–09**: setup, adoção gradual e customização de skills
- **Lições 10–11**: skills auxiliares (`/diagnose`, `/handoff`)
- **Lição 12**: capstone — a pipeline completa aplicada a um projeto real (`auditoria_nfe`)

### 3. Usar os materiais de referência

- **Cheat Sheet** (`reference/pipeline-cheatsheet.html`): imprimível, para ter na mesa durante o trabalho
- **Output real** (`reference/grill-output-auditoria-nfe.html`): resultado completo do grill + PRD + issues de um projeto real — útil para mostrar ao time

### 4. Consultar os learning records

A pasta `learning-records/` contém anotações de cada lição: o que foi ensinado, insights principais e próximos passos.

## Apresentar ao time

O material foi construído pensando em devs céticos. Para uma apresentação:

1. Use o **script da Lição 06** como roteiro (45–60 min)
2. Projete a **Lição 12 (Capstone)** — timeline interativa do ticket ao merge
3. Distribua o **cheat sheet** impresso
4. Mostre o **output real** do `auditoria_nfe` como prova concreta

## Fontes

Baseado no trabalho de [Matt Pocock](https://github.com/mattpocock/skills). Veja `RESOURCES.md` para a lista completa de referências externas.
