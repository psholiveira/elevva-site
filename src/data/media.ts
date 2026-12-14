/**
 * Catálogo de fotos e vídeos do site.
 * Fotos ficam em src/assets/photos (o Astro gera versões WebP otimizadas no build).
 * Vídeos ficam em public/media (servidos como estão).
 */
import bastidoresCamera from '@/assets/photos/bastidores-camera.jpg';
import batizadoFamilia from '@/assets/photos/batizado-familia.jpg';
import batizadoMaeBebe from '@/assets/photos/batizado-mae-bebe.jpg';
import instantaneasMesa from '@/assets/photos/instantaneas-mesa.jpg';
import painelTrafego from '@/assets/photos/painel-trafego.jpg';
import type { ImageMetadata } from 'astro';

export interface Photo {
  kind: 'photo';
  src: ImageMetadata;
  alt: string;
}

export interface Video {
  kind: 'video';
  src: string;
  poster: string;
  alt: string;
  /** true quando o vídeo tem som e vale abrir no player. */
  hasSound: boolean;
}

export type MediaItem = Photo | Video;

export const photos = {
  bastidoresCamera: {
    kind: 'photo',
    src: bastidoresCamera,
    alt: 'Câmera fotográfica registrando um evento, vista por cima do ombro do fotógrafo',
  },
  batizadoFamilia: {
    kind: 'photo',
    src: batizadoFamilia,
    alt: 'Família celebrando um batizado, com o bebê no colo da mãe',
  },
  batizadoMaeBebe: {
    kind: 'photo',
    src: batizadoMaeBebe,
    alt: 'Mãe segurando o bebê no colo durante um batizado',
  },
  instantaneasMesa: {
    kind: 'photo',
    src: instantaneasMesa,
    alt: 'Fotos instantâneas de um evento espalhadas sobre uma mesa de madeira',
  },
  painelTrafego: {
    kind: 'photo',
    src: painelTrafego,
    alt: 'Notebook com painel de métricas de campanha e celular na mão, em preto e branco',
  },
} satisfies Record<string, Photo>;

export const videos = {
  reuniaoResultados: {
    kind: 'video',
    src: '/media/reuniao-resultados.mp4',
    poster: '/media/reuniao-resultados.jpg',
    alt: 'Reunião de apresentação de resultados com painel de indicadores na TV',
    hasSound: false,
  },
  reelsImobiliaria: {
    kind: 'video',
    src: '/media/reels-imobiliaria.mp4',
    poster: '/media/reels-imobiliaria.jpg',
    alt: 'Reel em preto e branco com bastidores de gravação',
    hasSound: true,
  },
  manifestoElevva: {
    kind: 'video',
    src: '/media/manifesto-elevva.mp4',
    poster: '/media/manifesto-elevva.jpg',
    alt: 'Vídeo de apresentação da marca Elevva',
    hasSound: true,
  },
  bastidoresGravacao: {
    kind: 'video',
    src: '/media/bastidores-gravacao.mp4',
    poster: '/media/bastidores-gravacao.jpg',
    alt: 'Bastidores de uma gravação, com a equipe ajustando celular, tripé e luz',
    hasSound: true,
  },
  depoimentoCasal: {
    kind: 'video',
    src: '/media/depoimento-casal.mp4',
    poster: '/media/depoimento-casal.jpg',
    alt: 'Casal sentado em poltronas verdes contando sua história, ao lado de uma árvore de Natal',
    hasSound: true,
  },
  videoConsultorio: {
    kind: 'video',
    src: '/media/video-consultorio.mp4',
    poster: '/media/video-consultorio.jpg',
    alt: 'Médico falando para a câmera em seu consultório, com a cidade ao fundo e legendas na tela',
    hasSound: true,
  },
} satisfies Record<string, Video>;
