# Registro de Alterações — Aplicação das melhorias M1, M2, M12 e M13

> Documento gerado em 2026-07-04 por Claude Code, com autorização do usuário.
> Contexto: `ANALISE-PROCESSO.md` (análise da metodologia, melhorias M1–M13) e
> `ANALISE-CASO-INDICES-COMPOSTOS.md` (estudo de caso que motivou as prioridades),
> ambos nesta pasta.

## Escopo aplicado

Dos itens recomendados, foram aplicados os **4 de prioridade máxima** — aqueles cujo
custo o estudo de caso `Indices_Financeiros` provou na prática:

| Item | Melhoria | Motivação (evidência do caso real) |
|---|---|---|
| 1 | **M1** — Classificação HITL/AFK no `/to-issues` | Issue #4 (migração de schema Oracle) saiu `ready-for-agent`; o defeito de DDL passou sem revisão humana |
| 2 | **M12** — Uma issue = um branch = um PR | As 3 fatias (#4–#6) viraram 1 commit/1 PR; fatiamento foi cerimonial |
| 3 | **M13** — DDL só entra com prova de execução | `create_moeda_composicao.sql` commitado com `CHECK (NR_PESO)` referenciando coluna inexistente (`NRO_PESO`) — falharia com ORA-00904 |
| 4 | **M2** — PRD-pai sai da fila de agentes após o fatiamento | PRD #3 permaneceu `ready-for-agent` junto com as fatias até o fechamento manual |

---

## 1. Alterações nas skills (`~/.agents/skills/` — valem para todos os projetos)

### 1.1 `to-issues/SKILL.md` — três mudanças

**(M1) Passo 4 — Quiz ao usuário.** O breakdown apresentado agora inclui, por fatia,
um campo **Triage** com a classificação proposta e justificativa de uma linha:

- `ready-for-human` (HITL): migrações de schema e mudanças difíceis de reverter,
  contratos de API públicos, decisões de UX abertas, qualquer ambiguidade que o PRD
  deixou passar.
- `ready-for-agent` (AFK): lógica bem especificada com seam de teste acordado,
  integrações com serviços já documentados no PRD.
- **Na dúvida, propõe `ready-for-human`.** Muitos `ready-for-human` = sinal de grilling
  incompleto; a skill agora diz isso e sugere voltar ao grill.

O quiz ganhou a pergunta explícita: *"as classificações de triage batem com o seu
julgamento?"* — a classificação é confirmada pelo usuário, nunca silenciosa.

**(M1) Passo 5 — Publicação.** Antes: *"these issues are considered ready for AFK
agents, so publish them with the correct triage label"* (tudo `ready-for-agent`).
Agora: cada issue é publicada com o label confirmado no passo 4, mapeado pelo
vocabulário de labels do repositório.

**(M13) Passo 5 — Regra de DDL.** Novo parágrafo: fatia que versiona scripts de
mudança de schema DEVE ter o acceptance criterion *"o script foi executado com sucesso
contra um banco descartável (ex.: container) — não apenas escrito"*. Justificativa
encodada na skill: DDL commitado que nunca rodou é código não testado.

**(M2) Passo 5 — PRD-pai.** Antes: *"Do NOT close or modify any parent issue."*
Agora: não fechar o pai, mas **remover seu label `ready-for-agent`** (ou equivalente)
e comentar nele linkando as fatias criadas. O PRD vira documento de referência; deixar
pai e fatias na mesma fila permitiria que um agente AFK pegasse o PRD inteiro e
reimplementasse o que as fatias cobrem.

### 1.2 `implement/SKILL.md` — uma mudança

**(M12) Regra "one issue, one branch, one PR".** Novo parágrafo no topo: trabalho que
abrange múltiplas issues é implementado uma issue por vez, em ordem de dependência,
cada uma no seu branch e entregue no seu próprio PR com `Closes #N`. Proibido agrupar
issues num único commit/PR — anula a revisabilidade por fatia e apaga o histórico
test-first de cada uma.

---

## 2. Alinhamento do material didático

### 2.1 Lição 4 — `lessons/0004-to-issues-e-vertical-slices.html`

- **Output da skill**: agora cita o mecanismo real — labels `ready-for-human` /
  `ready-for-agent` configurados no setup.
- **Novo parágrafo "Como isso acontece na prática"**: a classificação é proposta pelo
  agente no quiz de aprovação, com justificativa, e confirmada pelo usuário antes da
  publicação.
- **Novo callout "Regra especial: fatias com DDL"**: acceptance criterion obrigatório
  de execução contra banco descartável, usando o caso real `NRO_PESO`/`NR_PESO` como
  exemplo do que a regra evita.
- **Novo callout "Depois do fatiamento"**: o PRD-pai perde o `ready-for-agent` e
  recebe comentário com os links das fatias; na execução vale 1 issue = 1 branch =
  1 PR (`Closes #N`).

### 2.2 Lição 3 — `lessons/0003-anatomia-do-prd.html`

- **Nota junto ao badge `ready-for-agent`** do PRD de exemplo (Issue #47): o label
  existe no nascimento do PRD e é removido quando o `/to-issues` o fatia — PRD fatiado
  é referência, não trabalho executável.

### 2.3 Cheatsheet — `reference/pipeline-cheatsheet.html`

- **Card do `/to-issues`** atualizado: mecanismo (classificação HITL/AFK confirmada
  pelo usuário via labels; regra de DDL) e output (PRD-pai sai da fila; 1 issue =
  1 branch = 1 PR).

### 2.4 Lições que NÃO precisaram de edição

As menções a HITL/AFK nas Lições 1, 6 e 8 descreviam um comportamento que **não
existia** nas skills — com M1 aplicada, passaram a ser verdadeiras sem alteração.

---

## 3. O que NÃO foi alterado (pendências conscientes)

| Pendência | O que é | Quando fazer |
|---|---|---|
| **M3** | Gate `prd-reviewer` oficializado entre `/to-prd` e `/to-issues` | ✅ **Feito no 2º lote (seção 5)** |
| **M6 + M7** | `grilling` termina com resumo de decisões + taxonomia de perguntas | ✅ **Feito no 2º lote (seção 5)** |
| **M5** | Ciclo de vida da issue no `implement` (assumir ao iniciar, `Closes #N` já coberto por M12) | ✅ **Feito no 3º lote (seção 6)** |
| **M4** | Modo AFK do `/tdd` (plano pré-aprovado pelo PRD) | ✅ **Feito no 4º lote (seção 7)** |
| **M8 + M11** | Demais derivas das lições (`/grill`→`/grill-me`, labels da Lição 7, `/write-a-prd`, CONTEXT.md da Lição 7) e housekeeping (learning-records 9–12, memória do curso) | ✅ **Feito no 3º lote (seção 6)** |
| **M9 + M10** | Caminho de volta TDD→PRD; promover `/implement` no fluxo documentado | ✅ **Feito no 5º lote (seção 8)** |
| **Segurança** | Remover a string de conexão Oracle (com senha) do `CLAUDE.md` do `Indices_Financeiros` | ✅ **Feito em 2026-07-04** — removida de `CLAUDE.md` + 3 docs. Senha no histórico git: **risco aceito** (repo privado, banco de dev local em Docker, equipe interna) — troca dispensada |

---

## 4. Efeito prático esperado

Na próxima feature que rodar a pipeline:

1. O `/to-issues` vai **perguntar** quais fatias podem ir para agente e quais exigem
   humano — e uma migração de schema virá proposta como `ready-for-human`.
2. O PRD, depois de fatiado, **sai da fila** — sem risco de execução dupla.
3. Qualquer fatia com DDL só fecha com o script **provado** contra um banco
   descartável — o defeito `NR_PESO`/`NRO_PESO` não se repete.
4. Cada fatia gera **seu próprio PR** — revisável isoladamente, com histórico
   Red→Green auditável, e o argumento de paralelização da Lição 4 passa a ser
   demonstrável de verdade.

---

## 5. Segundo lote (mesma data) — M3, M6 e M7

### 5.1 Skills e agente

**(M6 + M7) `grilling/SKILL.md`** — duas seções novas. `## Coverage`: as três
categorias de ataque que a Lição 2 sempre ensinou agora estão encodadas — linguagem
fuzzy, edge cases/modos de falha, e conflitos com o que já existe (`CONTEXT.md`, ADRs,
código). `## Closing`: a entrevista termina com declaração explícita de árvore
resolvida + **resumo de fechamento confirmado pelo usuário** (decisões numeradas,
alternativas rejeitadas com motivo, constraints que surgiram mid-conversa), com
sugestão de rodar `/to-prd` em seguida. O resumo é o que sobrevive se a sessão cair —
o elo mais frágil da cadeia (grill → PRD) deixou de depender da sessão continuar viva.
Como `grill-me` e `grill-with-docs` são wrappers de `grilling`, ambos herdam.

**(M3) `to-prd/SKILL.md`** — novo passo 4: após publicar o PRD, sugerir o gate de
revisão — rodar o agente `prd-reviewer` antes do `/to-issues`. Inclui o critério de
seam unificado: **uma costura principal de integração**; funções puras não contam
para o limite; mais de uma costura de integração exige justificativa explícita no PRD.

**(M3) `~/.claude/agents/prd-reviewer.md`** — item 6 do checklist alinhado ao mesmo
critério (antes: "exatamente UM seam… zero ou três = defeito", que reprovaria o PRD
legítimo do caso `Indices_Financeiros`, cuja 2ª costura era uma função pura).

### 5.2 Material didático alinhado

- **Lição 2** (`0002-como-o-grill-funciona.html`): seção de encerramento reescrita —
  "Encerre quando o agente parar de perguntar **e confira o resumo final**", com os
  três blocos do resumo e a ponte para `/to-prd` e `/handoff`. A seção "O que o
  Agente Ataca" não precisou de edição: com M7, ela passou a ser verdadeira.
- **Lição 3** (`0003-anatomia-do-prd.html`): item de seam do checklist atualizado
  para o critério unificado; novo callout apresentando o `prd-reviewer` como revisor
  automático do checklist e o fluxo com o gate
  (`/grill-with-docs` → `/to-prd` → `prd-reviewer` → `/to-issues` → implementação).
- **Lição 11** (`0011-handoff-contexto-entre-sessoes.html`): nota em "O que o Handoff
  Padrão Perde" — alternativas rejeitadas e constraints agora são capturadas por
  padrão pelo resumo de fechamento do grill; o handoff as referencia em vez de
  reconstruí-las (sutilezas de decisão e estado em progresso seguem com o `/handoff`).
- **Cheatsheet** (`pipeline-cheatsheet.html`): fluxo de topo ganhou o passo
  `prd-reviewer` (Gate) entre `/to-prd` e `/to-issues`; card do `/grill-me` atualizado
  (taxonomia no mecanismo, resumo final no output); card do `/to-prd` menciona o gate;
  FAQ atualizada ("grilling terminou" → confirmar resumo; "PRD pronto" → gate primeiro).

### 5.3 Efeito prático esperado

1. O grill não termina mais "no ar": fecha com artefato confirmado, resistente a
   queda de sessão e reaproveitável pelo `/to-prd` e pelo `/handoff`.
2. A cobertura do grill (fuzzy/edge/conflitos) deixa de depender de o modelo
   redescobrir o método — mesma pauta em toda sessão, para qualquer dev.
3. O PRD passa por um gate automático antes do fatiamento — o checklist da Lição 3
   deixou de ser manual, e o critério de seam é o mesmo em `to-prd`, `prd-reviewer`
   e Lição 3.

---

## 6. Terceiro lote (mesma data) — M5, M8 e M11

### 6.1 Skill (M5)

**`implement/SKILL.md`** — regra "claim before starting, close through the PR": ao pegar
uma issue do tracker, assumir primeiro (assignee + comentário de início) para ninguém
pegar a mesma fatia; a issue fecha pelo `Closes #N` do PR merged, com os acceptance
criteria verificados marcados; proibido fechar issue na mão sem PR. A Lição 4 ganhou o
parágrafo correspondente no callout de execução.

### 6.2 Correção da deriva das lições (M8)

- **Comandos renomeados em massa** (preservando `/grill-with-docs` e `/grilling`):
  `/grill` → `/grill-me` nas Lições 1, 2, 3, 4, 6, 7, 8, 9, no cheatsheet e no
  `index.html`; `/diagnose` → `/diagnosing-bugs` nas Lições 10, 11, 12 e no `index.html`.
  Todo comando citado no material agora existe como digitado.
- **Lição 7 — vocabulário de labels corrigido**: o transcript do setup e o card "Triage
  Labels" agora mostram os cinco labels canônicos reais (`needs-triage`, `needs-info`,
  `ready-for-agent`, `ready-for-human`, `wontfix`) em vez dos inexistentes
  (`needs-human`, `in-progress`, `done`, `blocked`); `domain-docs.md` → `domain.md`.
  A Lição 12 também referenciava `needs-human` — corrigido para `ready-for-human`.
- **Lição 7 — callout novo sobre o CONTEXT.md**: o exemplo com colunas de banco
  (`CONTA_PAGAR.NO_PESSOA_FAVORECIDO`) agora é explicitamente marcado como licença
  didática que viola a regra "só glossário" da `domain-modeling`; num projeto real os
  mapeamentos técnicos vão para doc separado (ex.: `docs/agents/schema-map.md`) — como
  o `Indices_Financeiros` faz corretamente.
- **Lição 3** — `/write-a-prd` marcada como skill do repositório original **não
  instalada** neste ambiente; **Lição 9** — idem para `/write-a-skill`, com a
  alternativa prática (pedir o SKILL.md ao agente com as 3 respostas do mini-grill).

### 6.3 Housekeeping (M11)

- **`learning-records/0009–0012` criados**, seguindo o formato dos records 1–8, com uma
  diferença honesta: a seção "Desempenho" marca os registros como retroativos
  (criados na revisão de 2026-07-04) e os quizzes dessas lições como ainda não
  realizados — nenhum progresso foi fabricado.
- **`memory/project_matt-pocock-pipeline.md` reescrita**: o curso tem 12 lições (não 5);
  registra o caso real aplicado, as skills customizadas nesta data e os próximos passos
  (quizzes 9–12, apresentação ao time, próxima feature com as skills novas).
- **Lição 12 — nota de reconciliação de números**: os números da capstone
  (auditoria_nfe, #48–#59) são ilustrativos e independentes do exemplo de notificações
  das Lições 3–4 (#47–#54) — evita a pergunta cética na apresentação ao vivo.

### 6.4 Estado após o 3º lote

Das 13 melhorias: 10 resolvidas (M1–M3, M5–M8, M11–M13); M4, M9 e M10 pendentes.

---

## 7. Quarto lote (mesma data) — M4: modo AFK do `/tdd`

### 7.1 Skill

**`tdd/SKILL.md`** — novo parágrafo na fase de Planning: **AFK mode**. Quando o trabalho
vem da pipeline — a issue referencia um PRD cujas Testing Decisions nomeiam o seam de
teste, e a issue tem acceptance criteria — esses artefatos SÃO o plano aprovado: o seam
do PRD é onde testar, os acceptance criteria são os comportamentos a testar, na ordem.
As confirmações interativas do checklist são puladas — essa aprovação já aconteceu no
PRD e no fatiamento, e re-perguntar anula o propósito de uma issue AFK.

**Válvula de escape:** se algo material estiver faltando, ou o PRD contradisser o que o
agente encontra no codebase, ele volta ao modo interativo — para e pergunta em vez de
inventar resposta — e sugere reclassificar a issue para `ready-for-human`.

### 7.2 Material didático alinhado

- **Lição 5** (`0005-tdd-red-green-refactor.html`): nova seção "Dois Modos de
  Planejamento: Interativo e AFK" com os dois cards (trabalho avulso = confirma com o
  humano; issue da pipeline = plano pré-aprovado, sem novas perguntas) e o callout
  "A válvula de escape do modo AFK" — AFK é autonomia com plano aprovado, não licença
  para improvisar.
- **Cheatsheet**: card do `/tdd` atualizado com o modo AFK e a válvula de escape.
- As promessas das Lições 4, 6 e 8 ("o agente implementa, testa e abre PR sem
  interromper um humano") deixaram de ser aspiracionais — a skill agora as cumpre.

### 7.3 Estado final do programa de melhorias

Das 13 melhorias: **11 resolvidas** (M1–M8, M11–M13); M9 e M10 aplicadas no 5º lote
(seção 8, abaixo).

---

## 8. Quinto lote (mesma data) — M9 e M10: encerramento do programa

### 8.1 M9 — Caminho de volta quando o TDD desmente o PRD

**`tdd/SKILL.md`** — novo parágrafo "When implementation invalidates a PRD decision":
descoberta mid-cycle de que uma Implementation Decision não se sustenta **nunca** vira
divergência silenciosa (a próxima fatia seria construída sobre a decisão obsoleta).
Regra dos três passos: **(1)** comentar na issue do PRD o que foi encontrado e por que
a decisão não vale; **(2)** se a decisão substituta for difícil de reverter,
surpreendente sem contexto e trade-off real → ADR; **(3)** se afetar outras fatias
ainda abertas → pausar e re-grillar aquele ponto específico antes de continuar.

*Material alinhado:* Lição 5 (callout "Quando o TDD desmente o PRD — o caminho de
volta") e FAQ do cheatsheet (nova linha "A implementação desmentiu uma decisão do PRD").

### 8.2 M10 — `/implement` promovido a executor oficial

Nenhuma mudança de skill necessária — `implement` já fazia o trabalho (com as adições
dos lotes 1 e 3: 1 PR por fatia, assumir/fechar issue). O que faltava era o material
apontar para ele:

- **Cheatsheet — fluxo de topo**: o 4º passo agora é `/implement` — "Executar
  (/tdd + /review)" — em vez de `/tdd` solto.
- **Cheatsheet — card do `/tdd` e FAQ**: para fatias da pipeline, invocar via
  `/implement <issue>` (assume issue → /tdd nos seams → typecheck + suíte → /review →
  commit); `/tdd` direto fica para trabalho fora da pipeline.
- **Lição 4**: o callout de execução nomeia o `/implement <issue>` como o comando que
  cumpre o ciclo de vida da fatia.
- **Lição 5**: callout "Na prática, o executor é o /implement" — o `/tdd` é a
  disciplina, o `/implement` é o comando.

Decisão consciente: a marca "grill → PRD → issues → TDD" das Lições 1/6/8 e dos quizzes
foi mantida — TDD continua sendo o nome da etapa (a disciplina); o `/implement` é
documentado como o invocador dela. Renomear a etapa quebraria quizzes e o vocabulário
já estabelecido sem ganho.

### 8.3 Estado final — programa de melhorias encerrado

**13 de 13 melhorias resolvidas** (M1–M13), em 5 lotes na mesma data. Item de segurança
encerrado com risco aceito. A cadeia completa em vigor:

```
/grill-with-docs  → resumo de fechamento confirmado (decisões, rejeitadas, constraints)
/to-prd           → PRD publicado + sugestão do gate
prd-reviewer      → veredito: pronto para fatiar ou devolver ao grill
/to-issues        → fatias HITL/AFK confirmadas por você; DDL com prova de execução;
                    PRD-pai sai da fila
/implement <#>    → assume a issue → /tdd (plano pré-aprovado, caminho de volta se o
                    PRD cair) → typecheck + suíte → /review → commit → 1 PR por fatia
                    → Closes #N
```

Próximo marco: rodar a **primeira feature real com a cadeia completa** e observar onde
ela range — a partir daqui, melhorias novas devem nascer de dor observada, não de
análise especulativa.
