/** Etapas do método: cada painel encolhe e escurece quando o próximo passa por cima. */
import { gsap } from 'gsap';
import { $$ } from '../lib/dom';

export function initMethod() {
  const steps = $$('[data-step]');
  steps.forEach((step, i) => {
    gsap.from(step.querySelector('[data-step-word]'), {
      yPercent: 40,
      opacity: 0,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: step, start: 'top 60%', once: true },
    });

    const next = steps[i + 1];
    if (!next) return;
    const scrollTrigger = { trigger: next, start: 'top bottom', end: 'top top', scrub: true };
    gsap.to(step.querySelector('[data-step-panel]'), { scale: 0.92, ease: 'none', scrollTrigger });
    gsap.to(step.querySelector('[data-step-dim]'), { opacity: 0.55, ease: 'none', scrollTrigger });
  });
}
