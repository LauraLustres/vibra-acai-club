/**
 * Vibra Açaí Club · js/menu.js
 * Menú móvil (por debajo de 1024 px). Sin JS el botón sigue oculto y el menú
 * se ve en una fila bajo el logo. Con JS:
 * - muestra el botón solo en móvil y tableta y cierra el panel al pasar a escritorio;
 * - aria-expanded, icono y texto accesible "Abrir menú" / "Cerrar menú";
 * - al abrir, foco al primer enlace; foco atrapado en la cabecera; Esc cierra
 *   y devuelve el foco al botón.
 * El panel lo dibuja el CSS (bloque 19 de components.css) con aria-expanded="true".
 */
(() => {
  const CONSULTA_MOVIL = '(max-width: 63.9375em)';
  const ENFOCABLES = 'a[href], button:not([hidden]):not([disabled])';

  function initMenu() {
    const boton = document.querySelector('.cabecera__menu-boton');
    const menu = boton && document.getElementById(boton.getAttribute('aria-controls'));
    if (!boton || !menu) {
      return;
    }

    const nav = boton.closest('nav') || menu.parentElement;
    const icono = boton.querySelector('.cabecera__menu-icono');
    const texto = boton.querySelector('.visually-hidden');
    const iconoAbrir = icono ? icono.getAttribute('src') : '';
    const iconoCerrar = iconoAbrir.replace('icon-menu.svg', 'icon-cerrar.svg');
    const movil = window.matchMedia(CONSULTA_MOVIL);
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');

    const estaAbierto = () => boton.getAttribute('aria-expanded') === 'true';

    const ponerEstado = (abierto) => {
      boton.setAttribute('aria-expanded', String(abierto));
      if (texto) {
        texto.textContent = abierto ? 'Cerrar menú' : 'Abrir menú';
      }
      if (icono) {
        icono.setAttribute('src', abierto ? iconoCerrar : iconoAbrir);
      }
      document.documentElement.classList.toggle('menu-abierto', abierto);
    };

    const abrir = () => {
      ponerEstado(true);
      if (!reducido.matches) {
        menu.animate(
          [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
          { duration: 400, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
      const primero = menu.querySelector('a[href]');
      if (primero) {
        primero.focus();
      }
    };

    const cerrar = (devolverFoco) => {
      if (!estaAbierto()) {
        return;
      }
      ponerEstado(false);
      if (devolverFoco) {
        boton.focus();
      }
    };

    boton.addEventListener('click', () => {
      if (estaAbierto()) {
        cerrar(true);
      } else {
        abrir();
      }
    });

    // Esc y foco atrapado dentro de la cabecera (logo, botón y enlaces).
    document.addEventListener('keydown', (evento) => {
      if (!estaAbierto()) {
        return;
      }
      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrar(true);
        return;
      }
      if (evento.key !== 'Tab') {
        return;
      }
      const enfocables = [...nav.querySelectorAll(ENFOCABLES)];
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      const dentro = nav.contains(document.activeElement);
      if (evento.shiftKey && (document.activeElement === primero || !dentro)) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && (document.activeElement === ultimo || !dentro)) {
        evento.preventDefault();
        primero.focus();
      }
    });

    // Al elegir un enlace se cierra el panel (por si es un ancla de la misma página).
    menu.addEventListener('click', (evento) => {
      if (evento.target.closest('a')) {
        cerrar(false);
      }
    });

    const aplicarTamano = () => {
      if (movil.matches) {
        boton.hidden = false;
      } else {
        const teniaFoco = boton === document.activeElement;
        cerrar(false);
        boton.hidden = true;
        if (teniaFoco) {
          const primero = menu.querySelector('a[href]');
          if (primero) {
            primero.focus();
          }
        }
      }
    };

    aplicarTamano();
    movil.addEventListener('change', aplicarTamano);
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initMenu = initMenu;
})();
