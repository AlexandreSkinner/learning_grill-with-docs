# Script x orquestrador: o plano está nas issues, a execução não

O usuário não via diferença entre o loop determinístico e o `/implement-spec`, e supunha que a numeração das issues definia a ordem. Corrigido: a sequência vem do "Blocked by", o número só identifica, o label diz quem pode pegar, e o que muda é quem aplica o plano durante o run (código ou LLM).

## Evidence

No grafo #1 → (#2, #3 HITL) → #4, respondeu corretamente que o agente conclui #1 e #2 e para no #3. Não mencionou que o #4 também fica bloqueado; isso foi explicado em seguida. O cenário de falha noturna (#2 com testes quebrados) não foi respondido.

## Implications

- Virou o anexo `lessons/0019a-anexo-script-ou-orquestrador.html`, pensado para uso com o time. O quiz ainda não foi feito.
- Retomar em outra sessão: as duas condições para pegar um ticket (bloqueadores prontos e label) e o cenário de falha.
- O `/implement-spec` oficial não verifica `ready-for-human`, mas o `/to-issues` local gera esse label. Considerar isso na migração (Lição 21).
