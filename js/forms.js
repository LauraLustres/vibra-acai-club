/**
 * Vibra Açaí Club · js/forms.js
 * Validación de los formularios [data-formulario] (newsletter de Inicio y de
 * Club, contacto de Dónde). Sin JS valen los atributos required/type="email"
 * del navegador; con JS se pone novalidate y se valida aquí:
 * - al salir de un campo (si ya se escribió en él o tenía error) y al enviar;
 * - error junto al campo, enlazado con aria-describedby y aria-invalid;
 * - al enviar con errores, foco al primero y resumen en .formulario__estado;
 * - sin errores, éxito simulado en .formulario__estado (role="status"): no hay
 *   servidor y no se envía nada.
 */
(() => {
  const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const EXITO = {
    newsletter: '¡Gracias! Ya formas parte del Club Vibra.',
    contacto: '¡Gracias por escribirnos! Te responderemos lo antes posible.'
  };

  /** Devuelve el mensaje de error del campo o una cadena vacía si es válido. */
  const validarCampo = (campo) => {
    if (campo.type === 'checkbox') {
      return campo.required && !campo.checked ? 'Tienes que aceptar los términos y condiciones.' : '';
    }
    const valor = campo.value.trim();
    const etiqueta = campo.labels && campo.labels[0] ? campo.labels[0].textContent.trim().toLowerCase() : 'este campo';
    if (campo.required && valor === '') {
      return `Escribe tu ${etiqueta}.`;
    }
    if (campo.type === 'email' && valor !== '' && !PATRON_EMAIL.test(valor)) {
      return 'Escribe un email válido, por ejemplo nombre@ejemplo.com.';
    }
    return '';
  };

  /** Muestra u oculta el error de un campo y actualiza los atributos ARIA. */
  const pintarError = (campo, mensaje) => {
    const idError = `${campo.id}-error`;
    let error = document.getElementById(idError);
    const descritoPor = (campo.getAttribute('aria-describedby') || '').split(' ').filter((id) => id && id !== idError);

    if (mensaje) {
      if (!error) {
        error = document.createElement('p');
        error.className = 'formulario__error';
        error.id = idError;
        (campo.closest('.formulario__campo') || campo.parentElement).append(error);
      }
      error.textContent = mensaje;
      campo.setAttribute('aria-invalid', 'true');
      descritoPor.push(idError);
    } else {
      if (error) {
        error.remove();
      }
      campo.removeAttribute('aria-invalid');
    }

    if (descritoPor.length) {
      campo.setAttribute('aria-describedby', descritoPor.join(' '));
    } else {
      campo.removeAttribute('aria-describedby');
    }
  };

  const comprobar = (campo) => {
    const mensaje = validarCampo(campo);
    pintarError(campo, mensaje);
    return mensaje === '';
  };

  function initForms() {
    document.querySelectorAll('form[data-formulario]').forEach((formulario) => {
      const campos = [...formulario.querySelectorAll('input, textarea')].filter((campo) => campo.id);
      const estado = formulario.querySelector('.formulario__estado');
      const tipo = formulario.dataset.formulario;

      formulario.noValidate = true;

      campos.forEach((campo) => {
        campo.addEventListener('input', () => {
          campo.dataset.tocado = 'true';
          if (campo.getAttribute('aria-invalid') === 'true') {
            comprobar(campo);   // El error desaparece en cuanto se corrige
          }
        });
        campo.addEventListener('blur', () => {
          if (campo.dataset.tocado === 'true' || campo.getAttribute('aria-invalid') === 'true') {
            comprobar(campo);
          }
        });
        if (campo.type === 'checkbox') {
          campo.addEventListener('change', () => comprobar(campo));
        }
      });

      formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();   // No hay servidor: el envío es simulado
        const conError = campos.filter((campo) => !comprobar(campo));

        if (conError.length) {
          if (estado) {
            estado.textContent = conError.length === 1
              ? 'Revisa el campo marcado para continuar.'
              : `Revisa los ${conError.length} campos marcados para continuar.`;
            estado.dataset.tipo = 'error';
          }
          conError[0].focus();
          return;
        }

        formulario.reset();
        campos.forEach((campo) => {
          delete campo.dataset.tocado;
          pintarError(campo, '');
        });
        if (estado) {
          estado.textContent = EXITO[tipo] || '¡Gracias!';
          estado.dataset.tipo = 'exito';
        }
      });
    });
  }

  window.Vibra = window.Vibra || {};
  window.Vibra.initForms = initForms;
})();
