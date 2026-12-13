/**
 * Vibra Açaí Club · js/video.js
 * Vídeo del hero en reproducción continua (decisión de Laura en la Fase 6:
 * sin botón de pausa y también con movimiento reducido; excepción E2).
 * El HTML ya lleva autoplay, muted, loop y playsinline; este script solo
 * insiste con play() por si el navegador no lo arrancó.
 */
(() => {
  function initVideo() {
    const video = document.querySelector('.hero__video');
    if (!video) {
      return;
    }
    const reproducir = () => {
      const promesa = video.play();
      if (promesa && typeof promesa.catch === 'function') {
        promesa.catch(() => {});
      }
    };
    if (video.paused) {
      reproducir();
    }
    // Si el navegador lo pausa al volver a la pestaña, se reanuda
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && video.paused) {
        reproducir();
      }
    });
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initVideo = initVideo;
})();
