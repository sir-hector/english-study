/* ============================================================
   Reusable self-check quiz widget for lessons.
   Progressive enhancement: pure HTML data-attributes, no build step.

   Usage in a lesson:

   <div class="quiz" data-quiz>
     <p class="q">Which phrase buys the most time while sounding natural?</p>
     <button data-correct>That's a really good question, let me think.</button>
     <button>Yes.</button>
     <button>I don't know that.</button>
   </div>

   Rules honoured from the teaching skill:
   - Feedback is immediate and automatic (tight feedback loop).
   - The widget never reveals the answer through order — shuffle on load.
   ============================================================ */
(function () {
  function shuffle(nodes) {
    // Deterministic-ish Fisher-Yates using a per-quiz seed from text length,
    // so we avoid Math.random (keeps behaviour stable across reloads/prints).
    var arr = Array.prototype.slice.call(nodes);
    var seed = arr.reduce(function (s, n) { return s + n.textContent.length; }, 0);
    for (var i = arr.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      var j = Math.floor((seed / 233280) * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
    var buttons = quiz.querySelectorAll('button');
    var reordered = shuffle(buttons);
    reordered.forEach(function (b) { quiz.appendChild(b); });

    var answered = false;
    buttons.forEach(function (btn) {
      btn.type = 'button';
      btn.classList.add('quiz-opt');
      btn.addEventListener('click', function () {
        if (answered) return;
        answered = true;
        var correct = btn.hasAttribute('data-correct');
        btn.classList.add(correct ? 'quiz-correct' : 'quiz-wrong');
        if (!correct) {
          quiz.querySelectorAll('[data-correct]').forEach(function (c) {
            c.classList.add('quiz-correct');
          });
        }
        var fb = quiz.querySelector('.quiz-feedback');
        if (fb) fb.style.display = 'block';
      });
    });
  });
})();
