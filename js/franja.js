/**
 * Vibra Açaí Club · js/franja.js
 * Botón de pausa/reanudar de la franja animada (WCAG 2.2.2). La animación es
 * CSS; aquí solo se añade la clase .franja--pausada. Con movimiento reducido
 * la franja ya está parada y el botón sigue oculto.
 */
(() => {
  function initFranja() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    document.querySelectorAll('[data-franja]').forEach((franja) => {
      const boton = franja.querySelector('.franja__pausa');
      if (!boton) {
        return;
      }

      const actualizar = (pausada) => {
        franja.classList.toggle('franja--pausada', pausada);
        boton.setAttribute('aria-label', pausada ? 'Reanudar la franja animada' : 'Pausar la franja animada');
        boton.dataset.estado = pausada ? 'pausado' : 'reproduciendo';
      };

      boton.addEventListener('click', () => {
        actualizar(!franja.classList.contains('franja--pausada'));
      });

      actualizar(false);
      boton.hidden = false;
    });
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initFranja = initFranja;
})();
