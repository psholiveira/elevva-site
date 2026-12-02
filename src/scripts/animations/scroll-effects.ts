/** Efeitos ligados à rolagem que se repetem em várias seções. */
import { gsap } from 'gsap';
import { $$ } from '../lib/dom';

/** Abertura: vídeo desce devagar, logo sobe e os textos saem. */
function heroParallax() {
  const scrollTrigger = { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('[data-hero-film]', { yPercent: 22, ease: 'none', scrollTrigger });
  gsap.to('[data-hero-title]', { yPercent: -30, ease: 'none', scrollTrigger });
  gsap.to('[data-hero-meta], [data-hero-cta]', { yPercent: -120, opacity: 0, ease: 'none', scrollTrigger });
}

/** [data-words]: o texto acende palavra por palavra conforme a rolagem. */
function revealWords() {
  $$('[data-words]').forEach((el) => {
    const words = (el.textContent ?? '').trim().split(/\s+/);
    el.replaceChildren(
      ...words.flatMap((word, i) => {
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = word;
        return i ? [' ', span] : [span];
      }),
    );
    gsap.fromTo(
      el.querySelectorAll('.w'),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true },
      },
    );
  });
}

/** [data-rise], [data-reveal] e listas [data-stagger]: entram subindo, uma vez. */
function riseIn() {
  $$('[data-rise]').forEach((el) =>
    gsap.from(el, {
      y: 48,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    }),
  );
  $$('[data-reveal]').forEach((el) =>
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 1.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    }),
  );
  $$('[data-stagger]').forEach((list) =>
    gsap.from(list.querySelectorAll('[data-stagger-item]'), {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: list, start: 'top 85%', once: true },
    }),
  );
}

/** [data-media]: a mídia se abre de baixo para cima e a imagem desliza por dentro. */
function mediaReveal() {
  $$('[data-media]').forEach((figure) => {
    gsap.fromTo(
      figure,
      { clipPath: 'inset(16% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: figure, start: 'top bottom', end: 'top 35%', scrub: true },
      },
    );
    const inner = figure.querySelector('img, video');
    if (inner) {
      gsap.fromTo(
        inner,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }
  });
}

export function initScrollEffects() {
  heroParallax();
  revealWords();
  riseIn();
  mediaReveal();
}
