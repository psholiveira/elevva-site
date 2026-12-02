/** Abre fotos ([data-view]) e vídeos com som ([data-play]) em tela cheia. */
import { $, $$ } from '../lib/dom';
import type { Scroller } from '../lib/smooth-scroll';

export function initModal(scroller: Scroller) {
  const modal = $('[data-modal]');
  const video = $<HTMLVideoElement>('[data-modal-video]');
  const img = $<HTMLImageElement>('[data-modal-img]');
  const closeBtn = $<HTMLButtonElement>('[data-modal-close]');
  if (!modal || !video || !img || !closeBtn) return;

  let lastFocus: HTMLElement | null = null;

  const open = (src: string, kind: 'image' | 'video', alt = '') => {
    lastFocus = document.activeElement as HTMLElement | null;
    modal.classList.add('on');
    modal.setAttribute('aria-hidden', 'false');
    scroller?.stop();
    if (kind === 'image') {
      video.pause();
      video.hidden = true;
      img.hidden = false;
      img.src = src;
      img.alt = alt;
    } else {
      img.hidden = true;
      video.hidden = false;
      video.src = src;
      video.muted = false;
      // Alguns navegadores bloqueiam som sem interação; nesse caso toca mudo.
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
    closeBtn.focus();
  };

  const close = () => {
    if (!modal.classList.contains('on')) return;
    modal.classList.remove('on');
    modal.setAttribute('aria-hidden', 'true');
    video.pause();
    scroller?.start();
    lastFocus?.focus();
  };

  $$('[data-play]').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      open(el.dataset.play!, 'video');
    }),
  );
  $$('[data-view]').forEach((el) => el.addEventListener('click', () => open(el.dataset.view!, 'image', el.dataset.alt)));

  // Mídias clicáveis também abrem pelo teclado.
  $$('figure[data-play], figure[data-view]').forEach((el) =>
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    }),
  );

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
