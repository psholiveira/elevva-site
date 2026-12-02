/**
 * Estados que dependem da posição da rolagem:
 * - cor da barra do topo (clara ou escura, conforme o fundo embaixo dela);
 * - cartões do canto compactos depois da abertura.
 */
import { $, $$ } from '../lib/dom';

const HEADER_Y = 30;

export function initScrollState() {
  const root = document.documentElement;
  const corner = $('[data-corner]');
  const toned = $$('[data-tone]');
  let queued = false;

  const update = () => {
    queued = false;
    // O último elemento que cobre a barra vence (painéis empilhados ficam por cima).
    let tone = 'dark';
    for (const el of toned) {
      const r = el.getBoundingClientRect();
      if (r.top <= HEADER_Y && r.bottom > HEADER_Y) tone = el.dataset.tone ?? tone;
    }
    root.classList.toggle('tone-light', tone === 'light');
    corner?.classList.toggle('compact', scrollY > innerHeight * 0.45);
  };

  addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  addEventListener('resize', update);
  update();
}
