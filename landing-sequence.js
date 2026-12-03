'use strict';

(() => {
  const opening = document.getElementById('opening');
  const button = document.getElementById('open');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !CSS.supports('clip-path', 'inset(0)')) return;

  let remaining = 5000;
  let resumedAt = performance.now();
  let timer;
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    opening.classList.remove('landing-sequence', 'landing-animating', 'landing-paused');
    button.disabled = false;
    button.removeAttribute('aria-hidden');
    document.removeEventListener('visibilitychange', visibilityChanged);
    motion.removeEventListener('change', motionChanged);
  }

  function motionChanged() {
    if (motion.matches) finish();
  }

  function visibilityChanged() {
    clearTimeout(timer);
    if (document.hidden) {
      remaining = Math.max(0, remaining - (performance.now() - resumedAt));
      opening.classList.add('landing-paused');
    } else {
      resumedAt = performance.now();
      opening.classList.remove('landing-paused');
      timer = setTimeout(finish, remaining);
    }
  }

  button.disabled = true;
  button.setAttribute('aria-hidden', 'true');
  opening.classList.add('landing-sequence', 'landing-animating');
  document.addEventListener('visibilitychange', visibilityChanged);
  motion.addEventListener('change', motionChanged);
  if (document.hidden) opening.classList.add('landing-paused');
  else timer = setTimeout(finish, remaining);
})();
