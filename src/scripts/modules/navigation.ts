/** Menu flutuante (abrir e fechar), links âncora com rolagem suave e nome da seção atual. */
import { $, $$, reducedMotion } from '../lib/dom';
import { scrollToTarget, type Scroller } from '../lib/smooth-scroll';

export function initNavigation(scroller: Scroller) {
  const dock = $('[data-dock]');
  const toggle = $('[data-dock-toggle]');
  const label = $('[data-dock-label]');
  if (!dock || !toggle || !label) return;

  let current = label.textContent ?? '';

  const setLabel = (text: string) => {
    if (label.textContent === text) return;
    label.textContent = text;
    if (!reducedMotion) {
      label.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], {
        duration: 450,
        easing: 'cubic-bezier(.2,.8,.2,1)',
      });
    }
  };
  const isOpen = () => dock.classList.contains('open');
  const open = () => {
    dock.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    setLabel('Fechar');
  };
  const close = () => {
    if (!isOpen()) return;
    dock.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    setLabel(current);
  };

  toggle.addEventListener('click', () => (isOpen() ? close() : open()));
  document.addEventListener('click', (e) => {
    if (isOpen() && !dock.contains(e.target as Node)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  // Links internos (#secao) usam a rolagem suave.
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const hash = a.getAttribute('href') ?? '';
      const target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;
      e.preventDefault();
      close();
      scrollToTarget(scroller, target);
    });
  });

  // Atualiza o nome da seção no menu conforme a rolagem.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        current = (entry.target as HTMLElement).dataset.sec ?? current;
        if (!isOpen()) setLabel(current);
      }
    },
    { rootMargin: '-48% 0px -48% 0px' },
  );
  $$('[data-sec]').forEach((s) => observer.observe(s));
}
