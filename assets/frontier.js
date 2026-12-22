// Simulador de frontier: clique nos tickets prontos (azuis) para "mergeá-los" na integration branch.
// Uso: <div class="frontier-sim" data-tickets='[{"id":"A","title":"...","deps":[]}]'>
(function () {
  function init(root) {
    const tickets = JSON.parse(root.dataset.tickets);
    const merged = new Set();
    let rounds = 0;
    root.innerHTML = `<div class="fs-header">${root.dataset.title || 'Frontier'}</div>
      <div class="fs-body"><div class="fs-graph"></div><div class="fs-status"></div>
      <button class="fs-reset">Reiniciar</button></div>`;
    const graph = root.querySelector('.fs-graph');
    const status = root.querySelector('.fs-status');
    const ready = (t) => !merged.has(t.id) && t.deps.every((d) => merged.has(d));

    function render() {
      graph.innerHTML = '';
      tickets.forEach((t) => {
        const el = document.createElement('div');
        const state = merged.has(t.id) ? 'merged' : ready(t) ? 'ready' : 'blocked';
        el.className = 'fs-ticket ' + state;
        el.innerHTML = `<strong>${t.id}</strong> ${t.title}<span class="deps">${t.deps.length ? 'bloqueado por ' + t.deps.join(', ') : 'sem bloqueios'}</span>`;
        if (state === 'ready') el.addEventListener('click', () => { merged.add(t.id); rounds++; render(); });
        graph.appendChild(el);
      });
      const frontier = tickets.filter(ready);
      if (merged.size === tickets.length) {
        status.innerHTML = `✓ Grafo concluído com ${rounds} merges. Pronto para o <code>/code-review</code> sobre a integration branch.`;
      } else {
        status.innerHTML = `<strong>Frontier agora:</strong> ${frontier.map((t) => t.id).join(', ')} — ${frontier.length} implementer${frontier.length > 1 ? 's' : ''} em paralelo, cada um no seu worktree.`;
      }
    }
    root.querySelector('.fs-reset').addEventListener('click', () => { merged.clear(); rounds = 0; render(); });
    render();
  }
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('.frontier-sim').forEach(init));
})();
