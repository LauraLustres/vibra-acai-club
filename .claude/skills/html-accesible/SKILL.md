---
name: html-accesible
description: Reglas de HTML semántico, accesibilidad y contenidos aprobados (textos, precios, locales y enlaces) de Vibra Açaí Club. Úsala al escribir o revisar cualquier archivo .html, formulario o texto de la web.
---

# HTML semántico y accesible — Vibra Açaí Club

## 1. Archivos y plantilla común

| Archivo | Página | `<title>` (aprobados; se enseñan a Laura en la Fase 3) |
|---|---|---|
| `index.html` | Inicio | `Vibra Açaí Club · Bowls de açaí en A Coruña` |
| `carta.html` | Carta | `Carta · Vibra Açaí Club` |
| `club-vibra.html` | Club Vibra | `Club Vibra · Vibra Açaí Club` |
| `donde-estamos.html` | Dónde estamos | `Dónde estamos · Vibra Açaí Club` |
| `legal.html` | Legal (`#aviso-legal`, `#privacidad`, `#cookies`) | `Información legal · Vibra Açaí Club` |

Cada página:
- `<!DOCTYPE html>`, `<html lang="es">`, `<meta charset="utf-8">`, `viewport`, `<meta name="description">` propio y favicon.
- Rutas **relativas** (`css/…`, `assets/…`), porque GitHub Pages sirve la web desde una subcarpeta.
- Orden del `<body>`:
  1. Enlace "Saltar al contenido" (`<a class="skip-link" href="#contenido">`).
  2. Pantalla de carga (`aria-hidden="true"`).
  3. `<header>` con `<nav aria-label="Principal">`.
  4. `<main id="contenido">`.
  5. `<footer>`.
- Un solo `<h1>` por página, y sin saltos de nivel:

| Página | `<h1>` |
|---|---|
| Inicio | "Vibra Açaí Club" |
| Carta | "Crea tu propio bowl de açaí" |
| Club Vibra | "Únete al Club Vibra" |
| Dónde estamos | "Dónde estamos" |
| Legal | "Información legal" |

- Cada sección es un `<section>` con `aria-labelledby` apuntando a su `<h2>`.
- Menú: en Figma se ve Dónde estamos | logo | Club Vibra | Carta. **En el HTML el logo va primero** (`index.html`, `alt="Vibra Açaí Club, ir a inicio"`), después el botón del menú móvil y la lista `#menu-movil` con Dónde estamos (`donde-estamos.html`), Club Vibra (`club-vibra.html`) y Carta (`carta.html`) (decisión de Laura en la Fase 3: patrón habitual, orden de tabulación lógico y menú móvil más simple). Página actual con `aria-current="page"`; en Inicio, ninguna.
- Footer:
  - INFO: Carta y Contacto (`donde-estamos.html#escribenos`).
  - SÍGUENOS: @vibracaiclub (`https://www.instagram.com/vibracaiclub/`, `rel="noopener"`).
  - LEGAL: Aviso legal, Privacidad y Cookies (`legal.html#…`).
  - "©2026 Vibra Açaí Club" y "Design by Laura Lustres".
  - Sin el enlace "Ajustes de cookies" de Figma: la web no usa cookies (desviación aprobada).

## 2. Contenidos aprobados (no cambiar sin permiso)
- **Bowls de la casa** (los 5, en Inicio y en Carta): Vibra Club, Tropical Soul, Protein Boost, Pistacho Lover y Gocho Mood. Precios: Mediano 9,00 €, Grande 12,00 € y Gigante 15,00 €. Ingredientes y nutrientes, los de Figma.
- **Crea tu bowl:** Pequeño 4,50 € (1 topping), Mediano 8,00 € (2), Grande 11,00 € (3) y Gigante 15,00 € (4).
  - **Toppings (12):** Plátano, Fresa, Arándanos, Kiwi, Mango, Granola, Coco rallado, Crema de cacahuete, Chocolate, Paçoca, Pistacho y Semillas de chía.
  - **Extras:** topping extra +0,90 €, proteína vegetal +1,50 €, bebida +2,00 € y zumo natural +2,40 €.
  - Un texto breve aclara que los bowls de la casa y "Crea tu bowl" son productos distintos, con precios distintos.
- **Locales:**
  - **Açaí Club · San Andrés:** R. San Andrés, 126, 15003 A Coruña. Todos los días de 10:00 a 21:00, en el local y para llevar.
  - **Take Away · La Marina:** Av. Montoto, 5, bajo izquierda, 15001 A Coruña. Todos los días de 15:30 a 22:00, solo para llevar.
  - Se escribe siempre "Montoto" (no "Montouto").
- **"Cómo llegar":** enlace a Google Maps con la dirección (`https://www.google.com/maps/search/?api=1&query=…`), que abre en una pestaña nueva con `rel="noopener"` y avisa de ello en el texto accesible.
- **FAQ:** las respuestas que redacta la IA llevan el comentario `<!-- Texto IA: pendiente de validar por Laura -->` hasta que ella las apruebe.

## 3. Formularios

| Formulario | Página | Campos |
|---|---|---|
| Newsletter | Inicio y Club Vibra (tarjeta crema, opción A) | email (`type="email"`, `autocomplete="email"`, `required`) y checkbox de términos (`required`, enlazado a `legal.html#privacidad`) |
| Contacto | `donde-estamos.html#escribenos` | nombre (`autocomplete="name"`), email y mensaje (`<textarea>`), todos `required` |
| Crea tu bowl | Carta | tamaño (`radio`, `name="tamano"`), toppings (`checkbox`, `name="toppings"`) y extras (`checkbox`, `name="extras"`), cada grupo en `<fieldset>` + `<legend>`, y un `<output>` para el total |

- Cada campo tiene un `<label>` asociado. Si en Figma solo hay placeholder, la etiqueta se mantiene accesible (visible o con `.visually-hidden`), y el placeholder nunca sustituye a la etiqueta.
- Cada formulario tiene un contenedor de mensajes con `role="status"` o `aria-live="polite"`.
- No hay servidor: el envío se simula con JS, y sin JS el formulario no envía datos a ningún sitio externo.
- Por eso los campos de newsletter y contacto **no llevan `name`**: sin JS, el envío a `action="#"` no añade ningún dato a la URL (comprobado en la Fase 3). `forms.js` los lee por `id`. "Crea tu bowl" sí lleva `name` (lo necesitan los radios), pero no tiene botón de envío.

## 4. Imágenes, iconos y vídeo
- `alt` descriptivo en fotos con contenido ("Bowl Pistacho Lover con kiwi, fresa y crema de pistacho"); `alt=""` en decoración (frutas flotantes, formas, ilustraciones sin información).
- Iconos junto a texto: `alt=""` o `aria-hidden="true"`. Un icono solo, sin texto, necesita un nombre accesible.
- `width` y `height` en todas las imágenes; `loading="lazy"` en todo lo que queda por debajo del primer pantallazo.
- Vídeo del hero: `muted`, `loop` y `playsinline`, sin `controls` y **sin `autoplay`** (lo arranca `video.js` solo sin movimiento reducido; sin JS se ve el poster, y así se cumple WCAG 2.2.2). Lleva un `<button>` propio de pausa/reproducir con `aria-label`, y el vídeo es decorativo (`aria-hidden="true"`).

## 5. Interacción accesible
- Elementos clicables: solo `<a>` (navega) o `<button>` (acción), nunca un `<div>`.
- Botón de menú: `<button aria-expanded="false" aria-controls="menu-movil">` con un nombre accesible que cambie entre "Abrir menú" y "Cerrar menú".
- FAQ: `<details>`/`<summary>`, sin quitar la semántica nativa.
- Objetivos táctiles de 40 × 40 px como mínimo.

## Lista de comprobación
- [ ] El validador del W3C da 0 errores en las 5 páginas.
- [ ] `lang="es"`, `<title>` y `description` propios, y un solo `<h1>` por página, sin saltos de nivel.
- [ ] Enlace "Saltar al contenido" funcional, `<main id="contenido">` y landmarks correctos.
- [ ] `aria-current="page"` en la página correcta (nada en Inicio).
- [ ] Precios, toppings, extras, direcciones y horarios idénticos a la sección 2.
- [ ] Todos los campos con `<label>`, `autocomplete` y `required` donde toca, y "Crea tu bowl" funciona sin JS.
- [ ] Todas las imágenes con `alt` adecuado, `width` y `height`.
- [ ] Toda la web se recorre con el teclado (Tab, Shift+Tab, Enter, Espacio y Esc) con el foco visible.
- [ ] Ningún enlace roto: los del footer y las anclas de `legal.html` existen.
