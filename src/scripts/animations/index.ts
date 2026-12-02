import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playIntro } from './intro';
import { initScrollEffects } from './scroll-effects';
import { initMarquee } from './marquee';
import { initMethod } from './method';
import { initFooterMark } from './footer';

export function initAnimations() {
  playIntro();
  initScrollEffects();
  initMarquee();
  initMethod();
  initFooterMark();

  // Recalcula posições depois que fontes e imagens mudam a altura da página.
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
