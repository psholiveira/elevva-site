/** Abertura: o símbolo se enche como barra de progresso, cresce até revelar o site e o logo gigante se monta. */
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ExpoScaleEase } from 'gsap/EasePack';
import { $ } from '../lib/dom';

gsap.registerPlugin(CustomEase, ExpoScaleEase);

// Progresso "travado": avança aos solavancos, como um carregamento de verdade.
const stutter = CustomEase.create(
  'stutter',
  'M0,0 C0,0 0.052,0.1 0.152,0.1 0.242,0.1 0.299,0.349 0.399,0.349 0.586,0.349 0.569,0.596 0.67,0.624 0.842,0.671 0.95,0.95 1,1',
);

/** Quanto o símbolo cresce até a janela cobrir a tela inteira. */
const REVEAL_SCALE = 30;

export function playIntro() {
  const loader = $('[data-loader]');
  if (!loader) return;

  gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    // Letras rolam (de cima para baixo, em ordem aleatória) duas vezes.
    .from(
      '[data-loader-roll]',
      { yPercent: -100, duration: 0.5, ease: 'power2.inOut', stagger: { each: 0.03, from: 'random' }, repeat: 1, repeatDelay: 0.75 },
      0,
    )
    .to('[data-loader-fill]', { scaleX: 1, duration: 2.8, ease: stutter }, 0)
    .addLabel('reveal')
    .to('[data-loader-mask]', { scale: REVEAL_SCALE, duration: 1.1, ease: `expoScale(1,${REVEAL_SCALE},power1.in)` }, 'reveal')
    .to('[data-loader-mask]', { opacity: 0, duration: 0.3, ease: 'none' }, 'reveal+=0.8')
    .to('[data-loader-track], [data-loader-fill], [data-loader-word]', { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 'reveal')
    .from('[data-hero-video]', { scale: 1.3, duration: 2.6, ease: 'expoScale(1.3,1,power1.out)' }, 'reveal')
    .from('[data-hero-title] [data-wm-letter]', { y: 900, duration: 1.3, stagger: 0.06 }, 'reveal+=0.45')
    .from('[data-hero-title] [data-wm-chevron]', { y: 900, duration: 1.2, stagger: 0.12 }, '<.35')
    .from('[data-hero-line]', { yPercent: 110, duration: 1, stagger: 0.06, ease: 'power3.out' }, '<')
    .from('[data-hero-cta]', { y: 20, opacity: 0, duration: 0.9, ease: 'power3.out' }, '<.3')
    .from('[data-corner] > *, [data-dock]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '<.1')
    // Esconde a tela de carregamento de vez ao final.
    .set(loader, { display: 'none' });
}
