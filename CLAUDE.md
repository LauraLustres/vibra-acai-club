# CLAUDE.md — Vibra Açaí Club (PEC 6)

Web de 4 páginas para Vibra Açaí Club, desarrollada con IA como apoyo a partir del diseño de Figma de la PEC 3.
La IA genera y propone; **Laura Lustres revisa, corrige y decide**.

## Reglas generales

1. **Trabajo por fases.** No se avanza a la fase siguiente ni se genera nada que no se haya pedido sin aprobación explícita de Laura. Antes de hacer algo grande, explicar qué se va a hacer y esperar respuesta.
   Fases: 1 Análisis · 2 Entorno, Git y documentación · 3 HTML · 4 CSS · 5 Responsive · 6 JavaScript e interacciones · 7 Revisión · 8 Documentación y entrega.
2. **Separar lo observado de lo propuesto.** En informes y PR, marcar con 🔍 lo comprobado (en Figma, en los archivos o en el navegador) y con 💡 lo que es propuesta o interpretación. No inventar comportamientos ni datos que no se hayan comprobado; si algo no se puede comprobar, decirlo.
3. **Figma es la referencia principal** (`docs/referencias/figma/`). La web original (vibracaiclub.com) **solo inspira**: los efectos se recrean con código propio. **Nunca** se copia su código, sus nombres internos ni sus archivos.
4. **Sin librerías ni frameworks** en la web: HTML, CSS y JavaScript propios. Nada de GSAP, jQuery, Bootstrap, Tailwind ni CDN. Sin paso de compilación: la web se publica tal cual en GitHub Pages.
5. **Accesibilidad primero.** Contraste WCAG AA, navegación por teclado, foco visible, HTML semántico y `prefers-reduced-motion` respetado en **todas** las animaciones. Todo el contenido funciona sin JavaScript.
6. **Registrar todo en `PLAN.md`**: prompt literal de cada fase, lo que hizo la IA, lo que revisó o corrigió Laura, decisiones y errores de la IA. Cualquier cambio respecto a Figma va a la sección "Desviaciones de Figma".
7. **Flujo de Git:** una rama por fase (`fase-N-nombre`) creada desde `main` actualizado, commits pequeños en español, y un pull request a `main` al terminar la fase. **La IA nunca fusiona**: Laura revisa y fusiona. Si Laura avisa de cambios hechos a mano, actualizar la copia local antes de seguir.

## Al empezar una sesión

Lee primero en `PLAN.md` la sección **"Estado actual y cómo continuar"**: dice en qué fase está el proyecto, qué decisiones quedan pendientes, cuáles son los próximos pasos y qué notas técnicas hay sobre el entorno (validación y pull requests).

## Resumen de decisiones de la Fase 1

Los detalles y valores concretos están en las skills; aquí solo el resumen.

| Tema | Decisión | Detalle en |
|---|---|---|
| Páginas | `index.html`, `carta.html`, `club-vibra.html`, `donde-estamos.html` y `legal.html` (aviso legal, privacidad y cookies con anclas) | [html-accesible](.claude/skills/html-accesible/SKILL.md) |
| Paleta | La de la guía, más `--color-azul-texto: #3C4A7D` solo para texto pequeño | [identidad-visual](.claude/skills/identidad-visual/SKILL.md) |
| Naranja sobre rosa | Titulares con `#DE593E` (2,04:1): **excepción consciente** de accesibilidad decidida por Laura en la Fase 4, por coherencia con el logo. Menú en `#3C4A7D`, texto pequeño sobre azul en blanco y pasos de Club en rosa claro | [identidad-visual](.claude/skills/identidad-visual/SKILL.md) |
| Newsletter de Club | Opción A: fondo naranja con tarjeta crema | [identidad-visual](.claude/skills/identidad-visual/SKILL.md) |
| Estado activo del menú | Carta: píldora naranja. Club y Dónde: subrayado naranja. Inicio: ninguno | [identidad-visual](.claude/skills/identidad-visual/SKILL.md) |
| Precios | Bowls de la casa 9 / 12 / 15 €. "Crea tu bowl" 4,50 / 8 / 11 / 15 € con 1 / 2 / 3 / 4 toppings. Extras: topping +0,90 €, proteína vegetal +1,50 €, bebida +2,00 €, zumo natural +2,40 € | [html-accesible](.claude/skills/html-accesible/SKILL.md) |
| Locales | "Açaí Club · San Andrés" y "Take Away · La Marina", con horarios | [html-accesible](.claude/skills/html-accesible/SKILL.md) |
| Carta | 5 bowls con precio. "Crea tu bowl" es un formulario que funciona sin JS; la calculadora llega en la Fase 6 | [javascript-animaciones](.claude/skills/javascript-animaciones/SKILL.md) |
| Mapa | Ilustrado en SVG con 2 pins; "Cómo llegar" enlaza a Google Maps | [recursos-rendimiento](.claude/skills/recursos-rendimiento/SKILL.md) |
| Recursos | Colores de los SVG ajustados a la paleta, sin celeste. Iconos que faltan dibujados por la IA. Vídeo de 15–20 s y menos de 3 MB. Fuentes alojadas en el proyecto | [recursos-rendimiento](.claude/skills/recursos-rendimiento/SKILL.md) |
| Animaciones | Pantalla de carga (una vez por sesión, 2 s como máximo), entrada del hero, titulares palabra a palabra, imágenes que se descubren, header sticky, hover de píldora con giro, frutas flotantes, bowl recortado, franja animada y pausa del vídeo. Opcionales: rotación diagonal y separador curvo | [javascript-animaciones](.claude/skills/javascript-animaciones/SKILL.md) |
| Responsive | No hay diseño móvil en Figma: la IA lo propone y Laura lo aprueba **antes** de programarlo (Fase 5) | [css-responsive](.claude/skills/css-responsive/SKILL.md) |
| Idioma | Solo español (`lang="es"`) | — |
| Créditos | "Design by Laura Lustres" | — |
| Publicación | GitHub Pages | [git-documentacion](.claude/skills/git-documentacion/SKILL.md) |

## Mapa del proyecto

- **Agentes** (`.claude/agents/`): `director`, `maquetador-html`, `estilista-css`, `desarrollador-js` y `revisor-qa`.
- **Skills** (`.claude/skills/`): `identidad-visual`, `html-accesible`, `css-responsive`, `javascript-animaciones`, `recursos-rendimiento` y `git-documentacion`.
- **Documentación**: `PLAN.md` (historial), `README.md` (entrega) y `docs/RECURSOS.md` (inventario de recursos).
- **Referencias** (no forman parte de la web y ninguna página las enlaza): `docs/referencias/figma/` y `docs/referencias/web-original/`.
