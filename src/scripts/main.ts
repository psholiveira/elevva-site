/**
 * Ponto de entrada do JavaScript do site.
 * Cada módulo cuida de uma parte e funciona sozinho; as animações só rodam
 * quando a pessoa não pediu "reduzir movimento" no sistema.
 */
import { reducedMotion } from './lib/dom';
import { initSmoothScroll } from './lib/smooth-scroll';
import { initClock } from './modules/clock';
import { initNavigation } from './modules/navigation';
import { initScrollState } from './modules/scroll-state';
import { initVideos } from './modules/videos';
import { initModal } from './modules/modal';
import { initCopyButtons } from './modules/copy';
import { initWhatsAppForm } from './modules/whatsapp-form';
import { initPointerEffects } from './modules/pointer';
import { initAnimations } from './animations';

const root = document.documentElement;
root.classList.toggle('gs', !reducedMotion);
if (reducedMotion) root.classList.remove('pre');

const scroller = initSmoothScroll();

initClock();
initNavigation(scroller);
initScrollState();
initVideos();
initModal(scroller);
initCopyButtons();
initWhatsAppForm();
initPointerEffects();

if (!reducedMotion) initAnimations();
