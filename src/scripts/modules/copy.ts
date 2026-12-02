/** Botões "Copiar" do contato. */
import { $$ } from '../lib/dom';

export function initCopyButtons() {
  $$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    const label = btn.textContent ?? 'Copiar';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? '');
        btn.textContent = 'Copiado';
      } catch {
        btn.textContent = 'Copie ao lado';
      }
      setTimeout(() => { btn.textContent = label; }, 1800);
    });
  });
}
