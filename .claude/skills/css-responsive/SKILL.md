---
name: css-responsive
description: Arquitectura del CSS (archivos, orden, nomenclatura BEM y variables) y reglas de responsive mobile-first de Vibra Açaí Club. Úsala al crear o modificar cualquier archivo de css/ y al proponer o revisar el diseño de móvil y tablet.
---

# CSS y responsive — Vibra Açaí Club

## 1. Archivos (en `css/`, enlazados en este orden con `<link>`)

| Archivo | Contenido |
|---|---|
| `tokens.css` | Solo variables `:root`: colores, fuentes, escala, espacios, radios, sombras, duraciones y `@font-face` |
| `base.css` | Reset mínimo, `html`/`body`, tipografía base, enlaces, foco, `.skip-link`, `.visually-hidden`, pantalla de carga (`.carga`, oculta salvo con `html[data-carga="activa"]`) y `prefers-reduced-motion` global |
| `layout.css` | `.contenedor` (1120 px), `.seccion` y sus fondos (`.seccion--rosa`, `.seccion--crema`, `.seccion--azul`, `.seccion--naranja`), y rejillas genéricas |
| `components.css` | Un bloque comentado por componente, con los nombres de bloque del HTML: `.cabecera` y `.menu` (header, nav y menú móvil), `.pie` (footer), `.boton`, `.card-bowl`, `.paso`, `.precios` y `.fila-precio`, `.icono-circulo`, `.formulario`, `.newsletter`, `.galeria`, `.faq`, `.franja` y `.opcion-check` / `.opcion-tamano` |
| `pages.css` | Las secciones exclusivas de una página, agrupadas por página con un comentario. Cada sección es su propio bloque BEM, sin prefijo de página (`.hero`, `.ofrecemos`, `.beneficios`, `.buena-vibra` en Inicio; `.crea`, `.alergenos`, `.cta-club` en Carta; `.hero-club`, `.tarjeta-socio`, `.ventajas`, `.como-funciona` en Club; `.hero-donde`, `.locales`, `.contacto` en Dónde; `.hero-legal`, `.legal` en Legal). Si una regla depende de la página, se usa la clase del `<body>` (`.pagina-inicio`, `.pagina-carta`, `.pagina-club`, `.pagina-donde`, `.pagina-legal`) |
| `utilities.css` | Pocas utilidades, solo si se usan en más de una página |

- No se usa `@import`, que encadena descargas: cada archivo se enlaza con su `<link>`.
- Cada archivo empieza con un comentario que explica qué contiene.

## 2. Nomenclatura y estilo
- **BEM:** `.bloque`, `.bloque__elemento` y `.bloque--modificador`, con nombres en español y sin tildes (`.card-bowl__nombre`, `.boton--acento`, `.paso__numero`). Los nombres los fija el HTML de la Fase 3: el CSS los usa tal cual (`.contenedor`, `.seccion--rosa`, `.cabecera`, `.pie`…) y no inventa equivalentes en inglés.
- **Excepciones fijadas por el HTML:** `.skip-link` y `.visually-hidden` (nombres estándar) y `.pin-numero`.
- **Estados:** `.is-open`, `.is-visible`, `.is-active` (los pone JS) y `[aria-expanded="true"]`, `[aria-current="page"]` (los pone el HTML).
- Sin `!important`, salvo en el bloque de movimiento reducido. Sin selectores de id para dar estilo. Especificidad baja (una o dos clases).
- **Unidades:** `rem` para tipografía y espacios, `%`, `fr` o `min()`/`clamp()` para anchos y `px` solo para bordes y sombras.
- **Maquetación** con Grid y Flexbox; nada de `float` ni posicionamientos absolutos para construir la rejilla.
- **Colores:** siempre con `var(--color-…)` (ver [identidad-visual](../identidad-visual/SKILL.md)).

## 3. Responsive (mobile-first)
Los estilos base son para móvil y se amplían con `min-width`. Puntos de corte aprobados por Laura en la Fase 2:

| Punto de corte | Variable / consulta | Dispositivo |
|---|---|---|
| Base | — | Móvil (de 320 a 767 px) |
| 48em | `@media (min-width: 48em)` → 768 px | Tablet |
| 64em | `@media (min-width: 64em)` → 1024 px | Escritorio: menú completo, sin hamburguesa |
| 80em | `@media (min-width: 80em)` → 1280 px | Escritorio ancho: medidas exactas de Figma |

- **Aprobado en la Fase 5:** margen lateral de 20 px en móvil, 40 px en tablet y 80 px desde 1024 px, con `--gutter: clamp(1.25rem, 5vw, 5rem)`.
- **Reorganización aprobada en la Fase 5** (detalle por página en `PLAN.md`):

| Bloque | Escritorio | Tablet | Móvil |
|---|---|---|---|
| Cards de bowl (Inicio y Carta) | 5 / 3 | 2 | 1 |
| Beneficios | 5 | 3 + 2 | 1 |
| Galería | 4 | 2 × 2 | 2 × 2 |
| Bloques en 2 columnas | 2 | 2 | 1 |
| Pasos y ventajas de Club | 3 | 3 | 1 |
| Footer | 3 columnas | 3 columnas | 1 columna |
| Botones | Ancho propio | Ancho propio | A todo el ancho (salvo "Cómo llegar" y el compacto) |
| Header | Completo | Hamburguesa | Logo + hamburguesa |

- **Antes de programar el responsive** se enseña a Laura una propuesta por página (esquema o capturas) y se espera su aprobación.
- **Imágenes:** `max-width: 100%`, `height: auto` y `object-fit: cover` con `aspect-ratio` en cards y galerías.
- **Sin scroll horizontal:** las frutas flotantes, la tarjeta girada y el hero van en contenedores con `overflow: clip` (o `hidden`).
- **Titulares:** tamaños con `clamp()` (ver identidad-visual) y `overflow-wrap: anywhere` como red de seguridad en el display.

## 4. Movimiento
- Toda `transition` o `animation` se anula dentro de `@media (prefers-reduced-motion: reduce)`.
- La franja animada es CSS: contenido duplicado y `@keyframes` que desplaza el 50 %, con velocidad constante (alrededor de 30–40 s por vuelta). Se pausa al pasar el ratón o al recibir el foco, y queda estática con movimiento reducido.
- El header es sticky: `position: sticky; top: 0`, con su `z-index` en una variable.

## Lista de comprobación
- [ ] Están los 6 archivos en el orden de la tabla 1 y cada uno empieza con su comentario.
- [ ] No queda ningún valor de color fuera de `tokens.css`.
- [ ] Las clases siguen BEM, en español, y no hay estilos sobre id ni `!important` (salvo movimiento reducido).
- [ ] No hay scroll horizontal a 320, 375, 768, 1024, 1280 y 1440 px.
- [ ] La disposición de móvil y tablet es la aprobada por Laura en la Fase 5.
- [ ] Los titulares no se cortan ni desbordan, Ç y tildes incluidas.
- [ ] Con `prefers-reduced-motion: reduce` no hay ninguna animación ni transición de movimiento.
- [ ] Hay `:hover` y `:focus-visible` en todos los elementos interactivos.
