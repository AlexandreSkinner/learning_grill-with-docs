// Shared quiz engine for all lessons
(function () {
  let total = 0, correct = 0;

  function initQuiz() {
    const questions = document.querySelectorAll('.question');
    total = questions.length;

    questions.forEach((q) => {
      const options = q.querySelectorAll('.option');
      const feedback = q.querySelector('.feedback');
      const correctIndex = parseInt(q.dataset.correct, 10);

      options.forEach((opt, i) => {
        opt.addEventListener('click', () => {
          if (opt.classList.contains('disabled') || opt.classList.contains('correct') || opt.classList.contains('wrong')) return;

          options.forEach((o) => o.classList.add('disabled'));

          if (i === correctIndex) {
            opt.classList.add('correct');
            feedback.textContent = opt.dataset.explanation || '✓ Correto!';
            feedback.className = 'feedback correct';
            correct++;
          } else {
            opt.classList.add('wrong');
            options[correctIndex].classList.add('correct');
            feedback.textContent = opt.dataset.wrong || '✗ Não exatamente. Veja a resposta destacada.';
            feedback.className = 'feedback wrong';
          }

          checkCompletion();
        });
      });
    });
  }

  function checkCompletion() {
    const answered = document.querySelectorAll('.option.correct, .option.wrong').length;
    const uniqueAnswered = document.querySelectorAll('.question:has(.option.correct), .question:has(.option.wrong)').length;
    if (uniqueAnswered === total) showScore();
  }

  function showScore() {
    const bar = document.querySelector('.score-bar');
    if (!bar) return;
    const pct = Math.round((correct / total) * 100);
    let msg;
    if (pct === 100) msg = 'Perfeito! Você internalizou a pipeline completa.';
    else if (pct >= 70) msg = 'Bom resultado. Revise as questões erradas antes da próxima sessão.';
    else msg = 'Revise as seções do conteúdo e tente novamente.';
    bar.innerHTML = `<strong>${correct}/${total} corretas (${pct}%)</strong> — ${msg}`;
    bar.style.display = 'block';
    bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.addEventListener('DOMContentLoaded', initQuiz);
})();
