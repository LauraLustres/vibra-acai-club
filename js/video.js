/**
 * Vibra Açaí Club · js/video.js
 * Vídeo del hero: el HTML no lleva autoplay. Se arranca con play() solo si
 * no hay movimiento reducido (si no, queda en pausa con el poster). El botón
 * de pausa/reproducir se muestra y su aria-label sigue el estado real del vídeo.
 */
export function initVideo() {
  const video = document.querySelector('.hero__video');
  const boton = document.querySelector('.hero__pausa');
  if (!video || !boton) {
    return;
  }

  const actualizar = () => {
    const pausado = video.paused;
    boton.setAttribute('aria-label', pausado ? 'Reproducir vídeo' : 'Pausar vídeo');
    boton.dataset.estado = pausado ? 'pausado' : 'reproduciendo';
  };

  const reproducir = () => {
    const promesa = video.play();
    if (promesa && typeof promesa.catch === 'function') {
      promesa.catch(actualizar);   // Autoplay bloqueado: el botón pasa a "Reproducir"
    }
  };

  boton.addEventListener('click', () => {
    if (video.paused) {
      reproducir();
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', actualizar);
  video.addEventListener('pause', actualizar);

  actualizar();
  boton.hidden = false;

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reproducir();
  }
}
