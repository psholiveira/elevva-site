/**
 * Dados gerais da Elevva: contato, links e textos de SEO.
 * Mude aqui e o site inteiro acompanha.
 */

const whatsappNumber = '5583993728645';
const defaultWhatsappMessage = 'Olá, Elevva! Vim pelo site e quero conversar sobre minha marca.';

export const site = {
  name: 'Elevva',
  title: 'Elevva | Agência de Marketing em João Pessoa',
  description:
    'Estratégia, conteúdo, redes sociais e tráfego pago para marcas que querem subir de nível. Agência de marketing em João Pessoa, PB.',
  /** Imagem de compartilhamento (WhatsApp, Instagram, LinkedIn…), 1200×630, em public/. */
  ogImage: { src: '/og.png', width: 1200, height: 630, alt: 'Elevva, agência de marketing em João Pessoa. Planeje. Conquiste. Eleve.' },
  tagline: 'estratégia que eleva',
  slogan: 'Planeje. Conquiste. Eleve.',
  city: 'João Pessoa',
  state: 'PB',
  coordinates: '07°07′S 34°51′W',
  /** Fuso de João Pessoa (sem horário de verão). */
  timeZone: 'America/Fortaleza',
  year: 2026,
} as const;

export const contact = {
  whatsapp: {
    number: whatsappNumber,
    display: '(83) 99372-8645',
    international: '+55 83 99372-8645',
    url: `https://wa.me/${whatsappNumber}`,
    urlWithMessage: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultWhatsappMessage)}`,
  },
  instagram: {
    handle: '@elevva.agencybr',
    url: 'https://instagram.com/elevva.agencybr',
  },
  email: 'elavvaagencybrr@gmail.com',
} as const;

/** Seções da página, na ordem em que aparecem. O id vira a âncora (#estudio etc.). */
export const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'estudio', label: 'Estúdio' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'metodo', label: 'Método' },
  { id: 'contato', label: 'Contato' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export const labelOf = (id: SectionId) => sections.find((s) => s.id === id)?.label ?? id;
