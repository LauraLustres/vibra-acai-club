/**
 * Vibra Açaí Club · js/loader.js
 * Pantalla de carga: solo si el script del <head> puso data-carga="activa"
 * (solo en la primera visita y nunca con movimiento reducido). Las letras de
 * "¡VIBRA!" llegan desordenadas a su sitio y la pantalla sale con una
 * cortina hacia arriba. Dura 2 s como máximo; si algo falla se retira al
 * momento, y el <head> tiene además un temporizador de seguridad (2,5 s).
 * Devuelve una promesa que se resuelve cuando la pantalla ya no está.
 */
(() => {
  const CLAVE = 'vibraCargaVista';
  const DURACION_MAXIMA = 2000;   // ms, incluida la salida
  const DURACION_LETRAS = 700;
  const RETARDO_LETRA = 70;
  const DURACION_CORTINA = 500;

  function initLoader() {
    const raiz = document.documentElement;
    const pantalla = document.querySelector('.carga');

    if (!pantalla || raiz.getAttribute('data-carga') !== 'activa') {
      return Promise.resolve();
    }

    const retirar = () => raiz.removeAttribute('data-carga');

    try {
      window.localStorage.setItem(CLAVE, '1');
    } catch (error) {
      // Sin localStorage no se puede garantizar "solo en la primera visita": se retira.
      retirar();
      return Promise.resolve();
    }

    return new Promise((resolver) => {
      let terminado = false;
      const terminar = () => {
        if (terminado) {
          return;
        }
        terminado = true;
        retirar();
        resolver();
      };

      // Seguridad propia del módulo: 2 s como máximo pase lo que pase.
      window.setTimeout(terminar, DURACION_MAXIMA);

      try {
        const curva = 'cubic-bezier(0.22, 1, 0.36, 1)';
        const letras = [...pantalla.querySelectorAll('.logo-carga__letra')];

        // Orden y posición de partida aleatorios para cada letra.
        const orden = letras.map((_, i) => i).sort(() => Math.random() - 0.5);
        letras.forEach((letra, i) => {
          const dx = Math.round((Math.random() - 0.5) * 60);
          const dy = Math.round((Math.random() - 0.5) * 60);
          const giro = Math.round((Math.random() - 0.5) * 50);
          letra.style.transformBox = 'fill-box';
          letra.style.transformOrigin = 'center';
          letra.animate(
            [
              { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(${giro}deg) scale(0.6)` },
              { opacity: 1, transform: 'none' }
            ],
            { duration: DURACION_LETRAS, delay: orden[i] * RETARDO_LETRA, easing: curva, fill: 'backwards' }
          );
        });

        const inicioCortina = DURACION_MAXIMA - DURACION_CORTINA - 100;
        const cortina = pantalla.animate(
          [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }],
          { duration: DURACION_CORTINA, delay: inicioCortina, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
        );
        cortina.finished.then(() => {
          terminar();
          cortina.cancel();
        }, terminar);
      } catch (error) {
        terminar();
      }
    });
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initLoader = initLoader;
})();
