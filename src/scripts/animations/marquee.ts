/** Letreiro infinito: anda sozinho, acelera com a rolagem e troca de direção conforme o sentido. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $ } from '../lib/dom';

const BASE_SPEED = 0.035; // % da faixa por quadro

export function initMarquee() {
  const strip = $('[data-marquee]');
  const track = $('[data-marquee-track]');
  if (!strip || !track) return;

  let x = 0;
  let direction = 1;
  let boost = 0;

  gsap.ticker.add(() => {
    x -= direction * (BASE_SPEED + boost);
    boost *= 0.92;
    // A faixa tem o conteúdo duplicado: ao andar 50%, volta ao início sem emenda.
    if (x <= -50) x += 50;
    if (x > 0) x -= 50;
    gsap.set(track, { xPercent: x });
  });

  ScrollTrigger.create({
    trigger: strip,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      direction = self.direction;
      boost = Math.min(Math.abs(self.getVelocity()) / 9000, 0.5);
    },
  });
}
