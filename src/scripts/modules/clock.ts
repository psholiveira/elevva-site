/** Relógio ao vivo com o horário de João Pessoa. */
import { site } from '@/data/site';
import { $ } from '../lib/dom';

export function initClock() {
  const el = $('[data-clock]');
  if (!el) return;
  const format = new Intl.DateTimeFormat('pt-BR', {
    timeZone: site.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const tick = () => { el.textContent = format.format(new Date()); };
  tick();
  setInterval(tick, 1000);
}
