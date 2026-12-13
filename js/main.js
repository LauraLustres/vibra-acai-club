/**
 * Vibra Açaí Club · js/main.js
 * Punto de entrada: importa los módulos y llama a sus init…().
 * Cada módulo no hace nada si su elemento no está en la página, y un fallo
 * en uno no impide que arranquen los demás.
 */
import { initLoader } from './loader.js';
import { initMenu } from './menu.js';
import { initAccordion } from './accordion.js';
import { initForms } from './forms.js';
import { initBowlBuilder } from './bowl-builder.js';
import { initVideo } from './video.js';
import { initFranja } from './franja.js';
import { initReveal } from './reveal.js';
import { initParallax } from './parallax.js';
import { initHero } from './hero.js';

/** Ejecuta un init sin que un error detenga al resto. */
const arrancar = (init) => {
  try {
    return init();
  } catch (error) {
    return undefined;
  }
};

[initMenu, initAccordion, initForms, initBowlBuilder, initVideo, initFranja, initReveal, initParallax].forEach(arrancar);

// La entrada del hero espera a que termine la pantalla de carga (si la hay).
Promise.resolve(arrancar(initLoader)).then(() => arrancar(initHero), () => arrancar(initHero));
