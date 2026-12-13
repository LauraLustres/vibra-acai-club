/**
 * Vibra Açaí Club · js/bowl-builder.js
 * Calculadora de "Crea tu bowl" (carta.html). Los precios salen de los
 * data-precio y data-incluidos del HTML (precios aprobados):
 * total = tamaño + 0,90 € × toppings de más + extras.
 * El total va en el <output aria-live="polite"> y el desglose (toppings
 * incluidos y cobrados) en #bowl-desglose. Sin JS el formulario se rellena
 * igual y el total queda en "—".
 */
(() => {
  const PRECIO_TOPPING_EXTRA = 0.9;
  const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

  /** "1 topping" / "2 toppings" */
  const plural = (n, palabra) => `${n} ${palabra}${n === 1 ? '' : 's'}`;

  function initBowlBuilder() {
    const formulario = document.querySelector('form[data-bowl-builder]');
    const total = document.getElementById('bowl-total');
    const desglose = document.getElementById('bowl-desglose');
    if (!formulario || !total) {
      return;
    }

    const calcular = () => {
      const tamano = formulario.querySelector('input[name="tamano"]:checked');
      const toppings = formulario.querySelectorAll('input[name="toppings"]:checked').length;
      const extras = [...formulario.querySelectorAll('input[name="extras"]:checked')];

      if (!tamano) {
        total.textContent = '—';
        if (desglose) {
          desglose.textContent = toppings
            ? `Llevas ${plural(toppings, 'topping')}. Elige un tamaño para ver el total.`
            : 'Elige un tamaño para ver el total.';
        }
        return;
      }

      const base = Number.parseFloat(tamano.dataset.precio) || 0;
      const incluidos = Number.parseInt(tamano.dataset.incluidos, 10) || 0;
      const cobrados = Math.max(0, toppings - incluidos);
      const sumaExtras = extras.reduce((suma, extra) => suma + (Number.parseFloat(extra.dataset.precio) || 0), 0);
      // Se redondea a céntimos para evitar errores de coma flotante.
      const importe = Math.round((base + cobrados * PRECIO_TOPPING_EXTRA + sumaExtras) * 100) / 100;

      total.textContent = euros.format(importe);

      if (desglose) {
        const partes = [`Tamaño: ${euros.format(base)} con ${plural(incluidos, 'topping')} ${incluidos === 1 ? 'incluido' : 'incluidos'}.`];
        partes.push(`Toppings elegidos: ${toppings}, ${Math.min(toppings, incluidos)} ${Math.min(toppings, incluidos) === 1 ? 'incluido' : 'incluidos'} y ${cobrados} ${cobrados === 1 ? 'cobrado' : 'cobrados'}${cobrados ? ` (+${euros.format(cobrados * PRECIO_TOPPING_EXTRA)})` : ''}.`);
        if (extras.length) {
          partes.push(`Extras: +${euros.format(sumaExtras)}.`);
        }
        desglose.textContent = partes.join(' ');
      }
    };

    // El desglose también se anuncia (después del total).
    if (desglose) {
      desglose.setAttribute('aria-live', 'polite');
    }
    formulario.addEventListener('change', calcular);
    formulario.addEventListener('submit', (evento) => evento.preventDefault());
    calcular();
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initBowlBuilder = initBowlBuilder;
})();
