# Análise do Processo — Pipeline grill → PRD → issues → TDD

> Documento gerado em 2026-07-04 por análise automatizada (Claude Code).
> Escopo analisado: as 12 lições em `lessons/`, os materiais de `reference/`, e as skills
> instaladas em `~/.agents/skills/` — `grilling`, `grill-me`, `grill-with-docs`, `to-prd`,
> `to-issues`, `tdd`, mais as skills de apoio `domain-modeling`, `setup-matt-pocock-skills`,
> `triage`, `implement`, `handoff` e o agente customizado `prd-reviewer`.
> **Nenhuma skill ou lição foi alterada.**
>
> **Adendo 2026-07-04:** a seção 8 consolida a análise com um estudo de caso real — a
> feature "Índices Compostos" no projeto `Indices_Financeiros` (issues #3–#6, PR #7).
>
> **Adendo 2026-07-04 (aplicação):** com autorização do usuário, **M1, M2, M12 e M13
> foram aplicadas**: `to-issues/SKILL.md` (classificação HITL/AFK no quiz com labels
> `ready-for-agent`/`ready-for-human`; PRD-pai perde `ready-for-agent` após o
> fatiamento; acceptance criterion obrigatório de execução de DDL em banco descartável)
> e `implement/SKILL.md` (regra "uma issue, um branch, um PR"). As Lições 3 e 4 e o
> cheatsheet foram alinhados à nova realidade. As demais melhorias seguem pendentes.
>
> **Adendo 2026-07-04 (2º lote):** aplicadas também **M3, M6 e M7** — `grilling/SKILL.md`
> (taxonomia de cobertura + resumo de fechamento), `to-prd/SKILL.md` (gate `prd-reviewer`
> sugerido após publicar) e `prd-reviewer.md` (critério de seam unificado), com as
> Lições 2, 3 e 11 e o cheatsheet alinhados. Detalhes na seção 5 do
> `REGISTRO-ALTERACOES-2026-07-04.md`. Status consolidado na seção 9.
>
> **Adendo 2026-07-04 (3º lote):** aplicadas **M5, M8 e M11** — ciclo de vida da issue no
> `implement`, correção completa da deriva das lições (comandos renomeados em todas as
> lições, labels da Lição 7, notas de skill não instalada, callout do CONTEXT.md) e
> housekeeping (records 0009–0012, memória, números do capstone). Detalhes na seção 6 do
> `REGISTRO-ALTERACOES-2026-07-04.md`. Restam apenas M4, M9 e M10 (pendências conscientes).
>
> **Adendo 2026-07-04 (4º lote):** aplicada **M4** — modo AFK do `/tdd` (`tdd/SKILL.md`,
> Lição 5, cheatsheet). Com isso a contradição estrutural do achado 4.2 está fechada:
> issue da pipeline com seam e acceptance criteria roda sem interromper o humano, com
> válvula de escape (parar e sugerir `ready-for-human` quando faltar algo material).
> Restam apenas **M9 e M10**, ambas "conforme o uso revelar dor".
>
> **Adendo 2026-07-04 (5º lote — programa encerrado):** aplicadas **M9** (caminho de
> volta TDD→PRD encodado no `tdd/SKILL.md`, Lição 5 e FAQ do cheatsheet) e **M10**
> (`/implement` promovido a executor oficial das fatias no cheatsheet e nas Lições 4
> e 5). **As 13 melhorias estão resolvidas** — status final na seção 9; detalhes na
> seção 8 do `REGISTRO-ALTERACOES-2026-07-04.md`.

---

## 1. Sumário executivo

O processo é sólido no desenho: forçar clareza antes da execução (grill), separar o *quê*
(PRD) do *como* (TDD), fatiar verticalmente e encodar disciplina na ferramenta em vez da
memória. As lições estão bem escritas e didáticas.

Os problemas encontrados são de **integração e de deriva documental**, não de conceito:

1. **As lições prometem coisas que as skills não fazem** — o caso mais grave é a
   classificação HITL/AFK, apresentada como output do `/to-issues` em 5 lições e no
   cheatsheet, mas inexistente na skill (que rotula *tudo* como `ready-for-agent`).
2. **O ciclo de vida das issues não fecha** — nada move issues para "em progresso/feito",
   nada retira o PRD-pai da fila de agentes depois do fatiamento. Há risco real de
   execução dupla por agentes AFK.
3. **Ativos que você já construiu estão fora do fluxo documentado** — o agente
   `prd-reviewer` (excelente) não aparece em nenhuma lição; a skill `implement` (que é o
   verdadeiro executor de issues) também não.
4. **Contradição HITL/AFK dentro do `/tdd`** — a skill exige aprovação do usuário em
   4 pontos do planejamento, o que torna impossível a execução "AFK sem interrupção"
   prometida nas lições 4, 6 e 8.

Nenhum desses achados exige redesenho. São correções de costura: alinhar lições ↔ skills,
fechar o ciclo de labels e documentar os gates que já existem.

---

## 2. O processo como está (as-is)

```
[setup-matt-pocock-skills]  ← 1× por repositório
        │
        ▼
/grill-with-docs ──(usa /grilling + /domain-modeling)──► conversa resolvida
        │                                                + CONTEXT.md + ADRs
        ▼
/to-prd ──► issue PRD no tracker, label ready-for-agent
        │
        ▼
/to-issues ──► N issues verticais, todas ready-for-agent, em ordem de dependência
        │
        ▼
/tdd (por issue) ──► Red → Green → Refactor
```

Skills de apoio existentes mas fora do diagrama ensinado: `prd-reviewer` (agente),
`implement` (chama /tdd + /review + commit), `triage` (máquina de estados de labels),
`handoff`, `diagnosing-bugs`, `review`.

---

## 3. Achados — divergências entre lições e skills (deriva documental)

Estas divergências importam porque o material será usado para **treinar o time**. Quem
aprender pela lição e rodar a skill vai ver outro comportamento — isso corrói a confiança
no processo logo na adoção (exatamente o risco que a Lição 8 tenta evitar).

### 3.1 HITL/AFK não existe no `/to-issues` — **o achado mais importante**

- **Lições 1, 4, 6, 8 e 12** afirmam que cada issue sai "classificada como HITL ou AFK"
  e que "quando há dúvida, o agente classifica como HITL".
- **A skill real** (`to-issues/SKILL.md`) diz apenas: *"publish them with the correct
  triage label unless instructed otherwise"* — e a triagem herdada do `to-prd` é
  `ready-for-agent` para tudo. Não há critério, pergunta ou passo de classificação.
- O vocabulário para isso **existe** (`ready-for-agent` / `ready-for-human` no
  `setup-matt-pocock-skills` e no `triage`), mas nenhuma skill da pipeline decide entre
  os dois.

**Consequência prática:** issues que as lições classificariam como HITL (migração
irreversível de schema, contrato de API público) saem com o label que autoriza um agente
AFK a executá-las sem aprovação.

### 3.2 O PRD-pai continua `ready-for-agent` depois do fatiamento

- `to-prd` publica o PRD com `ready-for-agent` ("no need for additional triage").
- `to-issues` termina com *"Do NOT close or modify any parent issue"*.
- Resultado: após o fatiamento, **o PRD e as fatias coexistem na fila de agentes**. Um
  agente AFK varrendo `ready-for-agent` pode pegar o PRD inteiro e reimplementar o que as
  fatias já cobrem.

### 3.3 Comandos citados nas lições que não existem como digitados

| Citado nas lições | O que existe de fato | Onde aparece |
|---|---|---|
| `/grill` | `grilling`, `grill-me`, `grill-with-docs` | Lições 1, 6, 8, 9 |
| `/diagnose` | `diagnosing-bugs` | Lições 10, 12 |
| `/write-a-prd` | não instalada | Lição 3 (comparação inteira + questão de quiz) |
| `/write-a-skill` | não instalada (há `writing-great-skills`, outra coisa) | Lição 9 |
| `/handoff` | `handoff` ✓ (ok) | — |

Sintoma concreto da confusão que isso gera: o próprio pedido desta análise citou
"grill-with-me" — nome que não existe (mistura de `grill-me` com `grill-with-docs`).
Se o autor do material confunde, o time confundirá mais.

### 3.4 Lição 7 ensina um vocabulário de labels errado

- Lição 7 mostra como padrão: `ready-for-agent, needs-human, in-progress, done, blocked`.
- O vocabulário canônico real (setup + triage): `needs-triage, needs-info,
  ready-for-agent, ready-for-human, wontfix`.
- Nenhum dos cinco labels reais chama-se `needs-human`, `in-progress`, `done` ou
  `blocked`. Também: a lição mostra o setup criando `docs/agents/domain-docs.md`; a skill
  cria `docs/agents/domain.md`.

### 3.5 O exemplo de CONTEXT.md da Lição 7 viola a regra da própria skill

`domain-modeling` é explícita: *"CONTEXT.md should be totally devoid of implementation
details… It is a glossary and nothing else."* O exemplo da Lição 7 mapeia termos a
colunas de banco (`CONTA_PAGAR.NO_PESSOA_FAVORECIDO`, `ST_IMPOSTO='P'`, `SUM(...)`).
É útil como documentação — mas no lugar errado segundo a skill que o mantém. Ou o
exemplo muda, ou o time decide conscientemente relaxar a regra (e registra isso).

### 3.6 Critério de seam divergente entre `to-prd` e `prd-reviewer`

- `to-prd`: *"The fewer seams across the codebase, the better — the ideal number is one"*
  (um é ideal, mais é tolerado).
- `prd-reviewer` (e o checklist da Lição 3): *"exatamente UM seam… Zero seams ou três
  seams = defeito"* (mais de um **reprova**).
- Um PRD legítimo com dois seams passa no `to-prd` e é devolvido pelo reviewer. Escolham
  um critério e alinhem os dois textos.

### 3.7 Housekeeping do material

- `learning-records/` cobre lições 1–8; lições 9–12 não têm registro.
- `memory/project_matt-pocock-pipeline.md` diz "todas as 5 lições concluídas" — o curso
  hoje tem 12.
- Lição 12 (capstone) cita "6 user stories" no PRD e "12 issues #48–#59"; a Lição 4 usa
  os mesmos números #48–#54 para 7 issues. Inofensivo, mas em apresentação ao vivo alguém
  vai notar.

---

## 4. Achados — lacunas do processo em si

### 4.1 O ciclo de vida da issue não fecha

A pipeline documenta o nascimento das issues, mas não a morte:

- Nenhuma skill move a issue para um estado "em execução" ao iniciar o `/tdd`.
- Nenhuma skill fecha a issue, referencia-a no PR, ou marca critérios de aceitação.
- `implement` commita e chama `/review`, mas não toca no tracker.

Sem isso, dois devs (ou dois agentes) podem pegar a mesma issue — quebrando a promessa
central de "grabbable" da Lição 4.

### 4.2 `/tdd` é estruturalmente HITL, mas as lições vendem AFK

A fase de planejamento do `tdd` tem 4 pontos de confirmação com o usuário ("Confirm with
user…", "Get user approval on the plan"). Isso é ótimo para uso interativo — e
**incompatível** com a promessa das lições 4/6/8 de que "o agente implementa, testa e
abre PR sem interromper um humano". Hoje, uma issue "AFK" executada via `/tdd` para na
primeira pergunta. Falta uma regra do tipo: *"se a issue veio de um PRD com seam e
critérios de aceitação aprovados, o plano já está pré-aprovado — não pergunte de novo"*.

### 4.3 Não há caminho de volta quando o TDD desmente o PRD

O que acontece quando, no meio do Red→Green, o agente descobre que uma Implementation
Decision do PRD está errada? Nenhuma lição ou skill responde. As opções (comentar na
issue-PRD, criar ADR, re-grill pontual) existem, mas o processo não nomeia nenhuma.
Isso é justamente o tipo de decisão que, sem regra, cada dev resolve de um jeito.

### 4.4 O gate de qualidade do PRD existe mas está invisível

Você construiu o agente `prd-reviewer` — que automatiza exatamente o checklist manual da
Lição 3 — e ele não aparece em **nenhuma** lição, nem no cheatsheet, nem no fluxo. O time
vai aprender a validar PRD no olho, tendo um revisor automático parado na prateleira.

### 4.5 `implement` e `review` estão fora do mapa

As lições ensinam `/tdd [issue]` como passo de execução. A skill `implement` é o
executor real (tdd nos seams pré-acordados + typecheck + suíte completa + `/review` +
commit) e cobre justamente o que o `/tdd` sozinho não cobre. O material nunca a menciona.
Mesma coisa para o code review de PRs de agente: a Lição 8 afirma "o code review continua
acontecendo", mas nenhum passo do processo o agenda.

### 4.6 O grilling depende 100% da sessão continuar viva

`to-prd` sintetiza "o que já está na conversa". Se a sessão cai entre o grill e o
`/to-prd` (cenário que a própria Lição 11 descreve), as decisões evaporam — o handoff é
opt-in e manual. O grilling não produz nenhum artefato intermediário (um resumo final de
decisões), então o elo grill→PRD é o mais frágil da cadeia.

### 4.7 A skill `grilling` promete menos do que as lições ensinam

A skill tem 5 linhas. As lições 2 e 6 descrevem um método rico: as três categorias de
ataque (linguagem fuzzy, edge cases/falhas, conflitos com docs existentes), a condição de
término ("o agente confirma que a árvore está resolvida") e o fecho que dispara o
`/to-prd`. Nada disso está encodado. Parte vem de `domain-modeling` (quando se usa
`grill-with-docs`), mas o `grill-me` puro não tem nem a taxonomia nem o critério de
parada. O comportamento real vai variar por sessão — o oposto do argumento "processo na
ferramenta, não na memória" da Lição 8.

---

## 5. Melhorias recomendadas

Ordenadas por prioridade. Nenhuma foi aplicada — cada uma diz *o quê*, *onde* e *por quê*.

### Prioridade alta

**M1 — Adicionar o passo de classificação HITL/AFK ao `/to-issues` (ou remover a promessa das lições).** ✅ *Aplicada em 2026-07-04.*
*Onde:* `to-issues/SKILL.md`, passo 4 (o quiz ao usuário já existe — é o lugar natural
para propor a classificação e pedir confirmação) e passo 5 (aplicar `ready-for-agent` ou
`ready-for-human` conforme decidido).
*Por quê:* fecha o achado 3.1. Hoje o label autoriza execução autônoma de trabalho que as
próprias lições dizem exigir aprovação humana. É a divergência com maior risco operacional
e a que mais rápido seria notada pelo time.

**M2 — Retirar o PRD-pai da fila de agentes após o fatiamento.** ✅ *Aplicada em 2026-07-04.*
*Onde:* `to-issues/SKILL.md`, passo 5 — trocar "Do NOT close or modify any parent issue"
por algo como "não feche o pai, mas remova o label `ready-for-agent` e comente linkando
as fatias". Alternativa sem tocar na skill: `to-prd` publicar o PRD com um label neutro
(ex.: `needs-triage`) em vez de `ready-for-agent`.
*Por quê:* elimina o risco de execução dupla (achado 3.2) e dá rastreabilidade
PRD → fatias no próprio tracker.

**M3 — Inserir o `prd-reviewer` como gate oficial entre `/to-prd` e `/to-issues`.** ✅ *Aplicada em 2026-07-04 (2º lote).*
*Onde:* documentação do processo (novo diagrama: grill → to-prd → **prd-reviewer** →
to-issues → implement) e, opcionalmente, uma linha no fim do `to-prd` sugerindo a revisão.
*Por quê:* o gate já existe e automatiza o checklist da Lição 3; hoje ele é invisível
(achado 4.4). É a melhoria de melhor custo/benefício: zero construção, só costura.
*Junto:* alinhar o critério de seam entre `to-prd` e `prd-reviewer` (achado 3.6) — ou o
reviewer aceita "1 é ideal, >1 com justificativa", ou o `to-prd` passa a exigir
exatamente 1.

**M4 — Definir o modo AFK do `/tdd`.** ✅ *Aplicada em 2026-07-04 (4º lote).*
*Onde:* `tdd/SKILL.md`, seção Planning — uma cláusula: "se a issue referencia um PRD com
seam de teste e critérios de aceitação, trate-os como o plano aprovado; não re-pergunte
interface nem prioridade de comportamentos".
*Por quê:* resolve a contradição estrutural do achado 4.2. Sem isso, "AFK" é uma promessa
que a ferramenta não consegue cumprir, e o argumento central da Lição 8 (disciplina na
ferramenta) desmorona na primeira demo.

### Prioridade média

**M5 — Fechar o ciclo de vida da issue.** ✅ *Aplicada em 2026-07-04 (3º lote).*
*Onde:* `implement/SKILL.md` (é o lugar natural, já commita e revisa): ao iniciar,
comentar/assumir a issue; ao terminar, referenciar a issue no commit/PR (`Closes #N`) e
marcar os critérios de aceitação atendidos.
*Por quê:* garante o "grabbable sem coordenação" da Lição 4 (achado 4.1) e dá a métrica
de adoção da Lição 8 de graça (issues fechadas via pipeline são contáveis).

**M6 — Fazer o grilling terminar com um artefato.** ✅ *Aplicada em 2026-07-04 (2º lote).*
*Onde:* `grilling/SKILL.md` — instrução final: "quando a árvore estiver resolvida,
apresente um resumo numerado das decisões tomadas, alternativas rejeitadas (com motivo) e
constraints que surgiram; confirme com o usuário e sugira `/to-prd`".
*Por quê:* três ganhos de uma vez — critério de parada explícito (achado 4.7), elo
grill→PRD resistente a queda de sessão (achado 4.6), e as "alternativas rejeitadas" que a
Lição 11 mostra serem a categoria mais perdida passam a existir por padrão, não só quando
alguém lembra do `/handoff`.

**M7 — Encodar a taxonomia de interrogação na skill `grilling`.** ✅ *Aplicada em 2026-07-04 (2º lote).*
*Onde:* `grilling/SKILL.md` — as três categorias da Lição 2 (linguagem fuzzy, edge
cases/falhas, conflitos com CONTEXT.md/ADRs) como pauta mínima de cobertura.
*Por quê:* consistência entre sessões e entre devs é o produto que se está vendendo; hoje
a qualidade do grill depende de o modelo redescobrir o método a cada sessão (achado 4.7).
Custo: ~6 linhas de markdown.

**M8 — Corrigir a deriva das lições (quando decidir tocá-las).** ✅ *Aplicada em 2026-07-04 (3º lote).*
*Onde:* Lição 7 (labels reais: `needs-triage/needs-info/ready-for-agent/ready-for-human/
wontfix`; arquivo `domain.md`), Lições 1/6/8/9 (`/grill` → `/grill-me`), Lições 10/12
(`/diagnose` → `/diagnosing-bugs`), Lição 3 (remover ou rotular como "não instalada" a
comparação com `/write-a-prd`), Lição 9 (idem `/write-a-skill`), Lição 7 (exemplo de
CONTEXT.md sem colunas de banco — mover mapeamentos técnicos para outro doc, ex.
`docs/agents/schema-map.md`).
*Por quê:* o material é o instrumento de treinamento do time; cada comando que falha na
primeira tentativa custa credibilidade na fase mais frágil da adoção (Fases 0–1 da
Lição 8). *(Listada por dever de ofício — as lições não foram alteradas nesta análise.)*

### Prioridade baixa

**M9 — Documentar o caminho de volta (TDD desmente o PRD).** ✅ *Aplicada em 2026-07-04 (5º lote).*
*Onde:* uma regra curta no processo (poderia viver no bloco `## Agent skills` do
CLAUDE.md gerado pelo setup): "decisão do PRD invalidada durante implementação → comente
na issue-PRD com o motivo; se a decisão for difícil de reverter/surpreendente/trade-off
real, crie ADR; se afetar outras fatias ainda abertas, re-grill pontual antes de
continuar".
*Por quê:* fecha o achado 4.3 com uma convenção de três linhas em vez de improviso por dev.

**M10 — Promover `implement` e `/review` ao fluxo documentado.** ✅ *Aplicada em 2026-07-04 (5º lote).*
*Onde:* diagrama do processo e cheatsheet: o passo de execução é `/implement <issue>`
(que aplica `/tdd` nos seams pré-acordados e termina em `/review` + commit), não `/tdd`
solto.
*Por quê:* o `/tdd` sozinho não roda typecheck/suíte completa nem revisa nem commita; o
time aprenderia um fluxo que termina no meio (achado 4.5).

**M11 — Housekeeping do material de estudo.** ✅ *Aplicada em 2026-07-04 (3º lote).*
*Onde:* criar `learning-records/0009–0012`, atualizar a memória do curso (12 lições, não
5), reconciliar os números do exemplo `auditoria_nfe` entre as Lições 4 e 12.
*Por quê:* o capstone será projetado ao vivo para o time; inconsistências numéricas são o
tipo de coisa que um dev cético usa para desqualificar o todo.

---

## 6. O que está bom e deve ser preservado

Para não parecer que a análise só viu defeito:

- **A separação grill/to-prd** ("no interview, just synthesis") é a decisão de design
  mais elegante do conjunto — evita o PRD-teatro que entrevista de novo o que já foi
  decidido. A Lição 3 explica isso melhor que a maioria dos materiais públicos sobre o tema.
- **A proibição de file paths/código no PRD, com a exceção cirúrgica para snippets de
  protótipo** (state machines, schemas) é madura e está *consistente* entre `to-prd` e
  `to-issues`.
- **A seção anti-tautologia do `tdd`** (expected value de fonte independente) e o
  anti-pattern de fatiamento horizontal são conteúdo acima da média — e a Lição 5 os
  traduz fielmente.
- **A arquitetura de skills em camadas** (`grill-me`/`grill-with-docs` como wrappers de
  1 linha sobre `grilling` + `domain-modeling`) é o jeito certo de compor — as melhorias
  M6/M7 se beneficiam disso: mexendo só em `grilling`, os dois wrappers herdam.
- **A Lição 8 (adoção gradual) e a Lição 6 (script de apresentação)** são o diferencial
  do material — a maioria dos cursos ensina a ferramenta e ignora a adoção. O plano de
  4 fases com métricas por fase é acionável de verdade.
- **O `prd-reviewer` que você criou** mostra que a extensão local do processo já começou
  no lugar certo (gates de qualidade), só falta integrá-lo (M3).

---

## 7. Ordem sugerida de execução

1. **M3** (documentar o gate `prd-reviewer`) — zero risco, ganho imediato.
2. **M1 + M2** (HITL/AFK real + PRD fora da fila) — antes de qualquer agente AFK rodar
   de verdade contra o tracker.
3. **M6 + M7** (grilling com artefato e taxonomia) — antes da apresentação ao time, para
   que a demo da Lição 6 se comporte como o script promete.
4. **M4** (modo AFK do tdd) — quando a Fase 3 da adoção (Lição 8) se aproximar.
5. **M8 + M11** (deriva das lições + housekeeping) — antes de projetar o material.
6. **M5, M9, M10** — conforme o uso real revelar a dor.

---

## 8. Estudo de caso — feature "Índices Compostos" (`Indices_Financeiros`)

Aplicação real da pipeline completa: `/grill-with-docs` → `/to-prd` (issue
[#3](https://github.com/AlexandreSkinner/Indices_Financeiros/issues/3)) → `/to-issues`
(issues #4, #5, #6) → implementação (PR #7, merged, rodado em produção com 40 inserções).
O caso serve de teste empírico do relatório: **confirma na prática 4 dos achados
teóricos e revela 3 problemas novos** que a análise das skills sozinha não mostraria.

### 8.1 O que funcionou muito bem

Antes dos problemas, o registro honesto: este é um caso de **sucesso** da metodologia.

- **O PRD (#3) é de alta qualidade.** Problem Statement ancorado em dor real (contratos
  de reajuste por média de índices), 14 user stories incluindo casos não-óbvios
  (dry-run, Componente Bloqueante, modo I/C ignorado silenciosamente), Out of Scope
  com 5 itens — incluindo o não-óbvio "recálculo retroativo" e "composição de
  composições". Passaria em 6 dos 8 itens do checklist do `prd-reviewer`.
- **O CONTEXT.md nasceu certo.** O glossário (Índice Composto, Componente Bloqueante,
  Mês Pendente de Composição, Cotação de Partida) é preciso, usa o formato da
  `domain-modeling` com `_Avoid_`, e — diferente do exemplo da Lição 7 (achado 3.5) —
  é quase todo livre de detalhes de implementação. Os termos canônicos foram usados
  consistentemente do PRD às issues, aos testes e ao PR. **A ubiquitous language
  funcionou de ponta a ponta.**
- **O ADR-0001** (variação pela cotação anterior do próprio composto, não pela média
  das variações) é exatamente o tipo de decisão que merece ADR: difícil de reverter,
  surpreendente sem contexto, trade-off matemático real. Minimalista como manda o template.
- **As fatias respeitaram as regras do `to-issues`**: prefactor primeiro (#4), depois
  duas fatias verticais demonstráveis (`--index` em #5, `--all` em #6), publicadas em
  ordem de dependência com "Blocked by" textual, acceptance criteria concretos e prior
  art de testes citado.
- **O fechamento foi exemplar (manual)**: PR com "Closes #4, #5, #6", comentário de
  encerramento no PRD-pai com resultado de produção, plano de teste executado contra o
  banco real. Tudo que a M5 propõe automatizar foi feito — na mão.

### 8.2 Achados do relatório confirmados na prática

**Confirma 3.1 (HITL/AFK não existe):** as 4 issues — incluindo **#4, uma migração de
schema Oracle**, o exemplo canônico de HITL da Lição 4 — saíram todas com
`ready-for-agent`. Nenhuma classificação foi feita ou perguntada. E não foi inofensivo:
o defeito de DDL da seção 8.3 passou justamente na issue que deveria ter sido HITL.

**Confirma 3.2 (PRD-pai na fila de agentes):** #3 permaneceu `ready-for-agent` do
nascimento ao fechamento manual, coexistindo com as fatias na mesma fila. Só não houve
execução dupla porque nenhum agente AFK varria o tracker.

**Confirma a regra que o próprio `to-prd` enuncia — violando-a:** o PRD contém file
paths (`scripts/migrations/`, `tests/test_cotacao_service.py`) apesar do "Do NOT include
specific file paths". E a previsão da regra se cumpriu **dentro da mesma semana**: o PRD
diz `scripts/migrations/`, o repositório real usa `scripts/sql/` — a issue #4 já nasceu
corrigindo o PRD silenciosamente. Não é achado novo, é o achado do `to-prd` demonstrado
por ele mesmo.

**Confirma 3.6 (critério de seam ambíguo):** o PRD declara **duas** costuras (service
mockando repositórios + função pura). O `prd-reviewer` — que não foi executado neste
fluxo, confirmando 4.4 — teria reprovado ("zero ou três seams = defeito"), embora a
segunda costura (função pura) seja perfeitamente razoável. O caso real mostra que o
critério rígido do reviewer está errado e o flexível do `to-prd` está certo: alinhar
os dois no sentido "1 costura principal + funções puras não contam".

### 8.3 Problemas novos que só a prática revelou

**N1 — O script DDL versionado está quebrado — e ninguém percebeu.**
`scripts/sql/create_moeda_composicao.sql` define a coluna como `NRO_PESO` mas a
constraint referencia `NR_PESO`:

```sql
NRO_PESO  NUMBER  DEFAULT 1 NOT NULL,
...
CONSTRAINT CK_COMPOSICAO_PESO_POSITIVO CHECK (NR_PESO > 0)   -- ORA-00904
```

Executado como está, o script falha com *invalid identifier*. A tabela em produção
existe (o PR confirma 40 inserções reais), logo foi criada corrigida na mão — e o
script versionado, cuja única razão de existir é rastreabilidade (user story 13 do
PRD), não reproduz o schema real. A causa raiz é a deriva de vocabulário
`NR_PESO` (PRD e issue #4) → `NRO_PESO` (implementação): o comentário e a constraint
vieram do PRD, a coluna veio do código. **Três lições:** (a) é exatamente o erro que a
classificação HITL para migrações de schema existe para pegar (M1); (b) o acceptance
criterion "script com constraint de peso positivo" foi marcado `[x]` sem ninguém
executar o script — checklist virou ritual; (c) merece uma verificação automatizável:
"todo script DDL versionado deve ter sido executado com sucesso contra um banco
descartável antes do merge".

**N2 — As 3 fatias viraram 1 commit e 1 PR — o fatiamento foi cerimonial.**
As issues #4→#5→#6 foram desenhadas para serem "independently grabbable", mas a
implementação inteira chegou em um único commit (`2ecdb44`, 897 linhas) num único PR
que fecha as três de uma vez. Consequências: nenhuma fatia foi revisável isoladamente,
o histórico não permite verificar se houve Red→Green real por fatia (a promessa central
do `/tdd`), e o benefício de paralelização (4 assignees nas issues!) foi zero. Não é
"errado" para um dev solo — mas para o **argumento de venda ao time** (Lições 4 e 6:
"qualquer membro pega uma fatia sem coordenar") este caso real é um contraexemplo, não
uma vitrine. Se este projeto for a demo da apresentação, um cético vai abrir o PR e
perguntar "cadê as fatias?". Recomendação: na próxima feature, **um PR por fatia**,
mesmo que todos sejam seus — é isso que torna o caso apresentável.

**N3 — Teste tautológico exatamente onde a skill `tdd` proíbe.**
Em `tests/test_composto_service.py`, a asserção da variação recalcula o valor esperado
com a mesma fórmula do código de produção:

```python
esperado_variacao = ((Decimal('2824.25') - Decimal('2800.00'))
                     / Decimal('2800.00') * 100).quantize(Decimal('0.00001'))
self.assertEqual(cotacao.pc_variacao_cotacao, esperado_variacao)
```

A skill `tdd` dedica um parágrafo inteiro a isso ("expected value must come from an
independent source of truth") e o checklist por ciclo tem o item "Expected values are
independent literals". Se a fórmula do código estiver errada do mesmo jeito
(ex.: divisão pelo valor atual em vez do anterior), teste e código erram juntos e o
teste passa. A asserção do `VL_COTACAO_REAL` ao lado faz certo (literal `2824.25000`);
a da variação deveria ser o literal `0.86607`. É evidência do achado 4.2 por outro
ângulo: a skill diz, mas nada **verifica** — um item de `/review` ou do `prd-reviewer`
de testes ("existe expected value calculado com a fórmula do código?") pegaria isso.

**Menor — credenciais no CLAUDE.md versionado:** a string de conexão Oracle completa
(usuário/senha/DSN) está em texto plano no `CLAUDE.md` commitado. O repo é privado e o
`.env` está corretamente fora do git, o que mitiga — mas o CLAUDE.md é lido por
qualquer agente em toda sessão e aparece em qualquer clone/fork futuro. Vale mover a
string para o `.env` (que já existe) e deixar no CLAUDE.md só a referência. Aproveite:
o CLAUDE.md ainda é o prompt de planejamento original de 2025 (persona "você é um
arquiteto...", cronograma, deliverables) com o bloco `## Agent skills` colado no fim —
reescrevê-lo como documento de projeto enxuto melhoraria toda sessão de agente.

### 8.4 Veredito do estudo de caso

| Dimensão | Avaliação |
|---|---|
| Grill → PRD (clareza antes da execução) | **Forte** — PRD e glossário de qualidade, ADR certeiro |
| Ubiquitous language de ponta a ponta | **Forte** — termos canônicos do CONTEXT.md até os testes |
| Fatiamento (desenho das issues) | **Bom** — prefactor + 2 verticais, dependências corretas |
| Fatiamento (execução) | **Fraco** — 1 commit/1 PR anulou o valor das fatias (N2) |
| Classificação HITL/AFK | **Ausente** — e custou o defeito de DDL (N1, confirma M1) |
| Disciplina de teste (TDD) | **Parcial** — boa cobertura, mas tautologia (N3) e Red→Green não verificável |
| Fechamento do ciclo | **Bom, porém manual** — reforça M5 |
| Gates de revisão (prd-reviewer, /review) | **Não usados** — confirma M3/M10 |

O caso valida a tese central do relatório: **a metodologia produz artefatos de
planejamento excelentes, e as falhas se concentram exatamente nos pontos onde as
promessas das lições não estão encodadas nas skills** — classificação HITL/AFK (N1),
execução por fatia (N2) e verificação do que a skill `tdd` prescreve (N3). As
prioridades M1–M4 do relatório permanecem; o estudo de caso acrescenta duas práticas:

- **M12 — Um PR por fatia** (regra de processo, custo zero): sem isso, `/to-issues`
  produz documentação, não paralelização. ✅ *Aplicada em 2026-07-04 (`implement/SKILL.md`).*
- **M13 — DDL versionado só entra com prova de execução** (linha no acceptance
  criteria de qualquer issue de schema): teria evitado o único defeito real que chegou
  ao repositório neste caso. ✅ *Aplicada em 2026-07-04 (`to-issues/SKILL.md`).*

---

## 9. Status das melhorias (atualizado em 2026-07-04)

Detalhes das alterações aplicadas: ver `REGISTRO-ALTERACOES-2026-07-04.md` nesta pasta.

| # | Melhoria | Status | Onde foi aplicada / próximo passo |
|---|---|---|---|
| M1 | Classificação HITL/AFK no `/to-issues` | ✅ **Resolvida** | `to-issues/SKILL.md` (passos 4 e 5) + Lição 4 + cheatsheet |
| M2 | PRD-pai sai da fila após o fatiamento | ✅ **Resolvida** | `to-issues/SKILL.md` (passo 5) + Lições 3 e 4 + cheatsheet |
| M3 | Gate `prd-reviewer` entre `/to-prd` e `/to-issues` | ✅ **Resolvida** (2º lote) | `to-prd/SKILL.md` (passo 4 sugere o gate) + `prd-reviewer.md` (critério de seam alinhado) + Lição 3 + cheatsheet (fluxo com gate) |
| M4 | Modo AFK do `/tdd` (plano pré-aprovado pelo PRD) | ✅ **Resolvida** (4º lote) | `tdd/SKILL.md` (Planning: seam do PRD + acceptance criteria = plano aprovado; falta material → parar e sugerir `ready-for-human`) + Lição 5 (seção "Dois Modos de Planejamento") + cheatsheet |
| M5 | Ciclo de vida da issue no `implement` | ✅ **Resolvida** (3º lote) | `implement/SKILL.md` (assumir ao iniciar, fechar via PR, marcar acceptance criteria) + Lição 4 |
| M6 | Grilling termina com artefato (resumo de decisões) | ✅ **Resolvida** (2º lote) | `grilling/SKILL.md` (seção Closing) + Lições 2 e 11 + cheatsheet |
| M7 | Taxonomia de interrogação na skill `grilling` | ✅ **Resolvida** (2º lote) | `grilling/SKILL.md` (seção Coverage: linguagem fuzzy, edge cases, conflitos) + cheatsheet; Lição 2 já descrevia — agora é verdade |
| M8 | Corrigir deriva das lições (nomes de comandos, labels da Lição 7, `/write-a-prd`) | ✅ **Resolvida** (3º lote) | `/grill`→`/grill-me` e `/diagnose`→`/diagnosing-bugs` em todas as lições + index; labels reais e `domain.md` na Lição 7; notas "não instalada" para `/write-a-prd` (L3) e `/write-a-skill` (L9); callout sobre CONTEXT.md-só-glossário na Lição 7 |
| M9 | Caminho de volta TDD→PRD | ✅ **Resolvida** (5º lote) | `tdd/SKILL.md` (regra dos 3 passos: comentar no PRD → ADR se irreversível → re-grill se afeta fatias abertas) + Lição 5 + cheatsheet (FAQ) |
| M10 | Promover `implement`/`review` ao fluxo documentado | ✅ **Resolvida** (5º lote) | Cheatsheet (fluxo de topo: `/implement` executa, com /tdd + /review dentro; card e FAQ) + Lições 4 e 5 (`/implement <issue>` como executor de fatias) |
| M11 | Housekeeping (learning-records 9–12, memória do curso, números do capstone) | ✅ **Resolvida** (3º lote) | Records 0009–0012 criados (marcados como retroativos, quizzes pendentes); memória atualizada (12 lições); nota de reconciliação de números na Lição 12 |
| M12 | Uma issue = um branch = um PR | ✅ **Resolvida** | `implement/SKILL.md` + Lição 4 + cheatsheet |
| M13 | DDL só entra com prova de execução | ✅ **Resolvida** | `to-issues/SKILL.md` (passo 5) + Lição 4 + cheatsheet |
| — | Segurança: senha Oracle no `CLAUDE.md` do `Indices_Financeiros` | ✅ **Resolvida** (2026-07-04) | Credencial removida de `CLAUDE.md` e de 3 docs (`00_criacao_prompt.md`, `00-01_Prompt_criacao_planejamento.md`, `analise_projeto.md`); referências apontam para o `.env`. A senha permanece no histórico do git — **risco aceito pelo usuário** (repo privado, banco de dev local em Docker, colaboradores da própria equipe; a senha de produção é distinta e nunca foi versionada); troca de senha dispensada neste contexto |
