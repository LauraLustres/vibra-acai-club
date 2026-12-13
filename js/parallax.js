/**
 * Vibra Açaí Club · js/parallax.js
 * Frutas flotantes y bowl recortado de "Te ofrecemos": se desplazan a otra
 * velocidad que el scroll según su data-parallax (como máximo ±60 px, para no tapar el titular), con
 * requestAnimationFrame y solo mientras la sección está en pantalla.
 * Decorativos (alt=""). Desactivado con movimiento reducido y cuando las
 * frutas están ocultas (por debajo de 1280 px).
 */
(() => {
  const MAXIMO = 60;    // px: con más, las frutas llegaban a tapar el titular

  function initParallax() {
    const items = [...document.querySelectorAll('[data-parallax]')];
    if (!items.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const seccion = items[0].closest('section') || document.body;
    let visible = false;
    let pendiente = false;

    const pintar = () => {
      pendiente = false;
      const caja = seccion.getBoundingClientRect();
      // Desplazamiento relativo al centro de la ventana
      const distancia = caja.top + caja.height / 2 - window.innerHeight / 2;
      items.forEach((item) => {
        const factor = parseFloat(item.dataset.parallax) || 0;
        const y = Math.max(-MAXIMO, Math.min(0, distancia * factor));   // Solo suben (al pasar la sección): bajando tapaban el titular
        item.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };

    const pedir = () => {
      if (visible && !pendiente) {
        pendiente = true;
        window.requestAnimationFrame(pintar);
      }
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entradas) => {
        visible = entradas[0].isIntersecting;
        pedir();
      }).observe(seccion);
    } else {
      visible = true;
    }

    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    pedir();
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initParallax = initParallax;
})();
