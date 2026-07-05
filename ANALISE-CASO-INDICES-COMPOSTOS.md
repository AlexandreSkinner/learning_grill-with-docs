# Estudo de caso — feature "Índices Compostos" (`Indices_Financeiros`)

> Documento gerado em 2026-07-04 por análise automatizada (Claude Code).
> Este estudo de caso também está consolidado como **seção 8** de `ANALISE-PROCESSO.md`
> (mesma pasta), que contém a análise completa da metodologia e as melhorias M1–M11
> referenciadas abaixo.
>
> Objeto analisado: aplicação real da pipeline `/grill-with-docs` → `/to-prd` (issue
> [#3](https://github.com/AlexandreSkinner/Indices_Financeiros/issues/3)) → `/to-issues`
> (issues #4, #5, #6) → implementação (PR #7, merged, rodado em produção com 40
> inserções) no projeto `/home/skinner/projeto/Indices_Financeiros`.

O caso serve de teste empírico do relatório principal: **confirma na prática 4 dos
achados teóricos e revela 3 problemas novos** que a análise das skills sozinha não
mostraria.

---

## 1. O que funcionou muito bem

Antes dos problemas, o registro honesto: este é um caso de **sucesso** da metodologia.

- **O PRD (#3) é de alta qualidade.** Problem Statement ancorado em dor real (contratos
  de reajuste por média de índices), 14 user stories incluindo casos não-óbvios
  (dry-run, Componente Bloqueante, modo I/C ignorado silenciosamente), Out of Scope
  com 5 itens — incluindo o não-óbvio "recálculo retroativo" e "composição de
  composições". Passaria em 6 dos 8 itens do checklist do `prd-reviewer`.
- **O CONTEXT.md nasceu certo.** O glossário (Índice Composto, Componente Bloqueante,
  Mês Pendente de Composição, Cotação de Partida) é preciso, usa o formato da
  `domain-modeling` com `_Avoid_`, e — diferente do exemplo da Lição 7 do curso —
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
  banco real. Tudo que a melhoria M5 do relatório propõe automatizar foi feito — na mão.

---

## 2. Achados do relatório confirmados na prática

**Confirma 3.1 (HITL/AFK não existe):** as 4 issues — incluindo **#4, uma migração de
schema Oracle**, o exemplo canônico de HITL da Lição 4 — saíram todas com
`ready-for-agent`. Nenhuma classificação foi feita ou perguntada. E não foi inofensivo:
o defeito de DDL da seção 3 passou justamente na issue que deveria ter sido HITL.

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
fluxo, confirmando o achado 4.4 — teria reprovado ("zero ou três seams = defeito"),
embora a segunda costura (função pura) seja perfeitamente razoável. O caso real mostra
que o critério rígido do reviewer está errado e o flexível do `to-prd` está certo:
alinhar os dois no sentido "1 costura principal + funções puras não contam".

---

## 3. Problemas novos que só a prática revelou

### N1 — O script DDL versionado está quebrado — e ninguém percebeu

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
vieram do PRD, a coluna veio do código.

**Três lições:**
1. É exatamente o erro que a classificação HITL para migrações de schema existe para
   pegar (melhoria M1 do relatório).
2. O acceptance criterion "script com constraint de peso positivo" foi marcado `[x]`
   sem ninguém executar o script — checklist virou ritual.
3. Merece uma verificação automatizável: "todo script DDL versionado deve ter sido
   executado com sucesso contra um banco descartável antes do merge".

### N2 — As 3 fatias viraram 1 commit e 1 PR — o fatiamento foi cerimonial

As issues #4→#5→#6 foram desenhadas para serem "independently grabbable", mas a
implementação inteira chegou em um único commit (`2ecdb44`, 897 linhas) num único PR
que fecha as três de uma vez. Consequências:

- nenhuma fatia foi revisável isoladamente;
- o histórico não permite verificar se houve Red→Green real por fatia (a promessa
  central do `/tdd`);
- o benefício de paralelização (4 assignees nas issues!) foi zero.

Não é "errado" para um dev solo — mas para o **argumento de venda ao time** (Lições 4 e
6: "qualquer membro pega uma fatia sem coordenar") este caso real é um contraexemplo,
não uma vitrine. Se este projeto for a demo da apresentação, um cético vai abrir o PR e
perguntar "cadê as fatias?". Recomendação: na próxima feature, **um PR por fatia**,
mesmo que todos sejam seus — é isso que torna o caso apresentável.

### N3 — Teste tautológico exatamente onde a skill `tdd` proíbe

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
a da variação deveria ser o literal `0.86607`. É evidência do achado 4.2 do relatório
por outro ângulo: a skill diz, mas nada **verifica** — um item de `/review` ou um
revisor de testes ("existe expected value calculado com a fórmula do código?") pegaria
isso.

### Menor — credenciais no CLAUDE.md versionado

A string de conexão Oracle completa (usuário/senha/DSN) está em texto plano no
`CLAUDE.md` commitado. O repo é privado e o `.env` está corretamente fora do git, o que
mitiga — mas o CLAUDE.md é lido por qualquer agente em toda sessão e aparece em
qualquer clone/fork futuro. Vale mover a string para o `.env` (que já existe) e deixar
no CLAUDE.md só a referência. Aproveite: o CLAUDE.md ainda é o prompt de planejamento
original de 2025 (persona "você é um arquiteto...", cronograma, deliverables) com o
bloco `## Agent skills` colado no fim — reescrevê-lo como documento de projeto enxuto
melhoraria toda sessão de agente.

---

## 4. Veredito do estudo de caso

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
  produz documentação, não paralelização.
- **M13 — DDL versionado só entra com prova de execução** (linha no acceptance
  criteria de qualquer issue de schema): teria evitado o único defeito real que chegou
  ao repositório neste caso.
