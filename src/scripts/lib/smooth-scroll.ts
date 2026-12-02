/** Rolagem suave com Lenis, sincronizada com o ScrollTrigger do GSAP. */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reducedMotion } from './dom';

export type Scroller = Lenis | null;

export function initSmoothScroll(): Scroller {
  gsap.registerPlugin(ScrollTrigger);
  if (reducedMotion) return null;

  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function scrollToTarget(scroller: Scroller, target: Element) {
  if (scroller) scroller.scrollTo(target as HTMLElement, { duration: 1.5 });
  else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
}
