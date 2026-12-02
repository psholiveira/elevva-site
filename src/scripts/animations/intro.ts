/** Abertura: símbolo sobe, contador vai a 100, cortina abre e o logo gigante se monta. */
import { gsap } from 'gsap';
import { $ } from '../lib/dom';

export function playIntro() {
  const loader = $('[data-loader]');
  const count = $('[data-loader-count]');
  if (!loader || !count) return;

  const progress = { value: 0 };
  gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .from('[data-loader-mark]', { y: 260, opacity: 0, duration: 1, stagger: 0.18, ease: 'power3.out' })
    .to(
      progress,
      {
        value: 100,
        duration: 1.7,
        ease: 'power2.inOut',
        onUpdate: () => {
          count.textContent = String(Math.round(progress.value)).padStart(3, '0');
        },
      },
      0,
    )
    .to('[data-loader-mark]', { y: -260, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.in' }, '>-.15')
    .to(loader, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, '<.25')
    .from('[data-hero-video]', { scale: 1.3, duration: 2 }, '<.2')
    .from('[data-hero-title] [data-wm-letter]', { y: 900, duration: 1.3, stagger: 0.06 }, '<.35')
    .from('[data-hero-title] [data-wm-chevron]', { y: 900, duration: 1.2, stagger: 0.12 }, '<.35')
    .from('[data-hero-line]', { yPercent: 110, duration: 1, stagger: 0.06, ease: 'power3.out' }, '<')
    .from('[data-hero-cta]', { y: 20, opacity: 0, duration: 0.9, ease: 'power3.out' }, '<.3')
    .from('[data-corner] > *, [data-dock]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '<.1')
    // Esconde a tela de carregamento de vez ao final.
    .set(loader, { display: 'none' });
}
