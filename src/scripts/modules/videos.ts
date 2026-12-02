/** Vídeos de fundo tocam mudos só enquanto estão na tela, para poupar bateria e dados. */
import { $$ } from '../lib/dom';

export function initVideos() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (isIntersecting) {
          video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.02 },
  );
  $$<HTMLVideoElement>('video[data-autoplay]').forEach((v) => {
    v.muted = true;
    observer.observe(v);
  });
}
