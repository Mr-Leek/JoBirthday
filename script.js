'use strict';

(() => {
  const opening = document.getElementById('opening');
  const story = document.getElementById('story');
  const message = document.getElementById('message');
  const experience = document.getElementById('experience');
  const button = document.getElementById('open');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const paragraphs = [...story.querySelectorAll('[data-reveal]')];
  let opened = false;
  let transitionTimer;
  let revealFrame = 0;

  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);

  function updateParagraphs() {
    revealFrame = 0;
    const height = window.innerHeight;
    const fadeDistance = Math.min(96, height * .14);
    const messageTop = message.getBoundingClientRect().top;
    // offsetTop ignores the animated transform, so movement cannot feed back
    // into the scroll measurements. Read all layout before updating styles.
    const states = paragraphs.map(paragraph => {
      const top = messageTop + paragraph.offsetTop;
      const bottom = top + paragraph.offsetHeight;
      const entering = clamp((height - top) / fadeDistance);
      const leaving = clamp(bottom / fadeDistance);
      return {
        paragraph,
        opacity: ease(Math.min(entering, leaving)),
        shift: (1 - entering) * 8 - (1 - leaving) * 8
      };
    });
    states.forEach(({ paragraph, opacity, shift }) => {
      paragraph.style.setProperty('--paragraph-opacity', opacity.toFixed(3));
      paragraph.style.setProperty('--paragraph-shift', `${shift.toFixed(3)}px`);
    });
  }

  function scheduleReveal() {
    if (!revealFrame) revealFrame = requestAnimationFrame(updateParagraphs);
  }

  function stopReveals() {
    cancelAnimationFrame(revealFrame);
    revealFrame = 0;
    window.removeEventListener('scroll', scheduleReveal);
    window.removeEventListener('resize', scheduleReveal);
    window.visualViewport?.removeEventListener('resize', scheduleReveal);
    story.classList.remove('scroll-reveals');
    paragraphs.forEach(paragraph => {
      paragraph.style.removeProperty('--paragraph-opacity');
      paragraph.style.removeProperty('--paragraph-shift');
    });
  }

  function startReveals() {
    if (motion.matches) return;
    story.classList.add('scroll-reveals');
    void story.offsetWidth;
    window.addEventListener('scroll', scheduleReveal, { passive: true });
    window.addEventListener('resize', scheduleReveal, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleReveal, { passive: true });
    scheduleReveal();
  }

  function enterLetter() {
    clearTimeout(transitionTimer);
    transitionTimer = undefined;
    opening.hidden = true;
    opening.classList.remove('fading');
    experience.classList.add('letter-open');
    story.hidden = false;
    startReveals();
    story.focus({ preventScroll: true });
  }

  button.addEventListener('click', () => {
    if (opened || button.disabled) return;
    opened = true;
    if (motion.matches) enterLetter();
    else {
      opening.classList.add('fading');
      transitionTimer = setTimeout(enterLetter, 300);
    }
  });

  motion.addEventListener('change', () => {
    if (motion.matches) {
      if (transitionTimer !== undefined) enterLetter();
      stopReveals();
    } else if (opened && !story.hidden) {
      startReveals();
    }
  });
})();
