/**
 * Vibra Açaí Club · js/cabecera.js
 * Header que se oculta al bajar y reaparece al subir (petición de Laura tras
 * la Fase 7: el header sticky ocupaba mucha pantalla). No se oculta cerca del
 * principio de la página, con el menú móvil abierto ni con el foco dentro del
 * header (navegación por teclado). Sin JS, el header sigue siendo sticky.
 */
(() => {
  const UMBRAL = 8;   // px de scroll mínimos para cambiar de estado

  function initCabecera() {
    const cabecera = document.querySelector('.cabecera');
    if (!cabecera) {
      return;
    }
    let ultimaY = window.scrollY;
    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const delta = y - ultimaY;
      if (Math.abs(delta) < UMBRAL) {
        return;
      }
      const menuAbierto = cabecera.querySelector('[aria-expanded="true"]');
      const conFoco = cabecera.contains(document.activeElement);
      const ocultar = delta > 0 && y > cabecera.offsetHeight && !menuAbierto && !conFoco;
      cabecera.classList.toggle('cabecera--oculta', ocultar);
      ultimaY = y;
    };

    window.addEventListener('scroll', () => {
      if (!pendiente) {
        pendiente = true;
        window.requestAnimationFrame(actualizar);
      }
    }, { passive: true });

    // Si el foco entra en el header (Tab), se muestra
    cabecera.addEventListener('focusin', () => cabecera.classList.remove('cabecera--oculta'));
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initCabecera = initCabecera;
})();
