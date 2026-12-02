/** Monta a mensagem do formulário e atualiza o link do WhatsApp enquanto a pessoa digita. */
import { contact } from '@/data/site';
import { $ } from '../lib/dom';

export function buildMessage(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim();
  const name = get('nome');
  const company = get('empresa');
  const message = get('msg');
  const interests = data.getAll('interesse').map(String).join(', ');

  const lines = ['Olá, Elevva! Vim pelo site.'];
  if (name) lines.push(`Meu nome é ${name}${company ? `, falo pela ${company}` : ''}.`);
  else if (company) lines.push(`Falo pela ${company}.`);
  if (interests) lines.push(`Tenho interesse em: ${interests}.`);
  if (message) lines.push(message);
  return lines.join('\n');
}

export function initWhatsAppForm() {
  const form = $<HTMLFormElement>('[data-wa-form]');
  const send = $<HTMLAnchorElement>('[data-wa-send]');
  if (!form || !send) return;

  const update = () => {
    send.href = `${contact.whatsapp.url}?text=${encodeURIComponent(buildMessage(new FormData(form)))}`;
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    update();
  });
  update();
}
