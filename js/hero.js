/**
 * Vibra Açaí Club · js/hero.js
 * Entrada del hero al terminar la pantalla de carga (o al cargar si no la
 * hay): el header baja, las letras del <h1> suben desde una máscara y el
 * vídeo se abre desde el centro. 1,2 s como máximo y no bloquea la
 * interacción. El texto accesible del <h1> se conserva (.visually-hidden +
 * letras aria-hidden). Con movimiento reducido el hero aparece tal cual.
 */
(() => {
  const CURVA = 'cubic-bezier(0.22, 1, 0.36, 1)';

  function initHero() {
    const titulo = document.querySelector('.hero__titulo');
    if (!titulo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const cabecera = document.querySelector('.cabecera');
    const media = document.querySelector('.hero__media');

    // Letras: una máscara por palabra para que el salto de línea no las separe.
    const texto = titulo.textContent.replace(/\s+/g, ' ').trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    const letras = [];
    texto.split(' ').forEach((palabra, i) => {
      if (i > 0) {
        visual.append(' ');
      }
      const mascara = document.createElement('span');
      mascara.className = 'palabra';
      [...palabra].forEach((caracter) => {
        const letra = document.createElement('span');
        letra.className = 'palabra__interior';
        letra.textContent = caracter;
        mascara.append(letra);
        letras.push(letra);
      });
      visual.append(mascara);
    });
    const accesible = document.createElement('span');
    accesible.className = 'visually-hidden';
    accesible.textContent = texto;
    titulo.replaceChildren(accesible, visual);

    if (cabecera) {
      cabecera.animate(
        [{ transform: 'translateY(-100%)' }, { transform: 'none' }],
        { duration: 600, easing: CURVA }
      );
    }
    letras.forEach((letra, i) => {
      letra.animate(
        [{ transform: 'translateY(110%)' }, { transform: 'none' }],
        { duration: 700, delay: 100 + i * 25, easing: CURVA, fill: 'backwards' }
      );
    });
    if (media) {
      media.animate(
        [{ clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 800, delay: 400, easing: CURVA, fill: 'backwards' }
      );
    }
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initHero = initHero;
})();
