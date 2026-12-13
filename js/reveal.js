/**
 * Vibra Açaí Club · js/reveal.js
 * Titulares palabra a palabra e imágenes que se descubren al aparecer
 * (una sola vez, al entrar el 15 % en pantalla, con IntersectionObserver).
 * - Titulares (h2 de <main>): el texto original queda en un .visually-hidden
 *   y las palabras partidas van en un bloque aria-hidden; cada palabra sube
 *   desde una máscara (.palabra), con 80 ms entre palabras.
 * - Imágenes de contenido: se descubren de abajo arriba con clip-path.
 * Mejora progresiva: el estado oculto lo pone este módulo justo antes de
 * observar, nunca el CSS; con movimiento reducido no hace nada.
 */
(() => {
  const CURVA = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const RETARDO_PALABRA = 80;
  const IMAGENES = '.card-bowl__imagen, .galeria__imagen, .buena-vibra__imagen, .card-local__imagen';

  /** Sustituye cada nodo de texto por palabras enmascaradas y devuelve las interiores. */
  const partirEnPalabras = (titular) => {
    const textoAccesible = titular.textContent.replace(/\s+/g, ' ').trim();
    const visual = document.createElement('span');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(...titular.childNodes);

    const nodos = [];
    const recorrido = document.createTreeWalker(visual, NodeFilter.SHOW_TEXT);
    while (recorrido.nextNode()) {
      nodos.push(recorrido.currentNode);
    }

    const interiores = [];
    nodos.forEach((nodo) => {
      const trozos = nodo.textContent.split(/(\s+)/);
      const fragmento = document.createDocumentFragment();
      trozos.forEach((trozo) => {
        if (trozo === '') {
          return;
        }
        if (/^\s+$/.test(trozo)) {
          fragmento.append(' ');
          return;
        }
        const mascara = document.createElement('span');
        mascara.className = 'palabra';
        const interior = document.createElement('span');
        interior.className = 'palabra__interior';
        interior.textContent = trozo;
        mascara.append(interior);
        fragmento.append(mascara);
        interiores.push(interior);
      });
      nodo.replaceWith(fragmento);
    });

    const accesible = document.createElement('span');
    accesible.className = 'visually-hidden';
    accesible.textContent = textoAccesible;
    titular.append(accesible, visual);
    return interiores;
  };

  function initReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return;
    }

    const animaciones = new Map();

    document.querySelectorAll('main h1:not(.hero__titulo), main h2:not(.visually-hidden)').forEach((titular) => {
      const palabras = partirEnPalabras(titular);
      const efectos = palabras.map((palabra, i) => palabra.animate(
        [{ transform: 'translateY(110%)' }, { transform: 'none' }],
        { duration: 700, delay: i * RETARDO_PALABRA, easing: CURVA, fill: 'backwards' }
      ));
      efectos.forEach((efecto) => efecto.pause());
      animaciones.set(titular, efectos);
    });

    document.querySelectorAll(IMAGENES).forEach((imagen) => {
      const efecto = imagen.animate(
        [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 900, easing: CURVA, fill: 'backwards' }
      );
      efecto.pause();
      // Se observa el contenedor: con clip-path la propia imagen no cuenta como visible.
      const contenedor = imagen.parentElement;
      animaciones.set(contenedor, (animaciones.get(contenedor) || []).concat(efecto));
    });

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        const efectos = animaciones.get(entrada.target) || [];
        if (entrada.isIntersecting) {
          observador.unobserve(entrada.target);
          efectos.forEach((efecto) => efecto.play());
        } else if (entrada.boundingClientRect.top < 0) {
          // Ya quedó por encima (salto de scroll o ancla): se muestra sin animar
          observador.unobserve(entrada.target);
          efectos.forEach((efecto) => efecto.finish());
        }
      });
    }, { threshold: 0.15 });

    animaciones.forEach((_, elemento) => observador.observe(elemento));
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initReveal = initReveal;
})();
