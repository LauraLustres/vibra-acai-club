/**
 * Vibra Açaí Club · js/main.js
 * Punto de entrada: importa los módulos y llama a sus init…().
 * Cada módulo no hace nada si su elemento no está en la página, y un fallo
 * en uno no impide que arranquen los demás.
 */

const {
  initLoader, initMenu, initAccordion, initForms, initBowlBuilder,
  initVideo, initFranja, initReveal, initParallax, initHero, initCabecera,
} = window.Vibra || {};

/** Ejecuta un init sin que un error detenga al resto. */
const arrancar = (init) => {
  try {
    return init ? init() : undefined;
  } catch (error) {
    return undefined;
  }
};

[initCabecera, initMenu, initAccordion, initForms, initBowlBuilder, initVideo, initFranja, initReveal, initParallax].forEach(arrancar);

// La entrada del hero espera a que termine la pantalla de carga (si la hay).
Promise.resolve(arrancar(initLoader)).then(() => arrancar(initHero), () => arrancar(initHero));
