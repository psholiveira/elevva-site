/** Logo do rodapé se monta quando aparece. */
import { gsap } from 'gsap';

export function initFooterMark() {
  const scrollTrigger = { trigger: '[data-footer-mark]', start: 'top 95%', once: true };
  gsap.from('[data-footer-mark] [data-wm-letter]', {
    y: 900,
    duration: 1.3,
    stagger: 0.06,
    ease: 'expo.out',
    scrollTrigger,
  });
  gsap.from('[data-footer-mark] [data-wm-chevron]', {
    y: 900,
    duration: 1.2,
    stagger: 0.14,
    delay: 0.35,
    ease: 'expo.out',
    scrollTrigger,
  });
}
