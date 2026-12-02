/** Efeitos de mouse (só em computador): bolha "Assistir/Ampliar" e prévia de imagem nos serviços. */
import { $, $$, finePointer } from '../lib/dom';

export function initPointerEffects() {
  if (!finePointer) return;
  const dot = $('[data-cursor-dot]');
  const dotLabel = dot?.querySelector('span');
  const peek = $('[data-peek-panel]');
  const peekImages = peek ? $$('img', peek) : [];
  if (!dot || !dotLabel) return;

  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let cx = mx, cy = my, px = mx, py = my;

  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  const loop = () => {
    cx += (mx - cx) * 0.2;
    cy += (my - cy) * 0.2;
    px += (mx - px) * 0.12;
    py += (my - py) * 0.12;
    dot.style.transform = `translate(${cx}px, ${cy}px)`;
    if (peek) peek.style.transform = `translate(${px}px, ${py}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  $$('[data-cursor]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      dotLabel.textContent = el.dataset.cursor ?? 'Ver';
      dot.classList.add('on');
    });
    el.addEventListener('pointerleave', () => dot.classList.remove('on'));
  });

  $$('[data-peek]').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      const index = Number(row.dataset.peek);
      peekImages.forEach((img, i) => img.classList.toggle('on', i === index));
      peek?.classList.add('on');
    });
    row.addEventListener('pointerleave', () => peek?.classList.remove('on'));
  });
}
