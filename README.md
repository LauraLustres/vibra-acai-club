# Vibra Açaí Club — PEC 6: web desarrollada con IA

## Descripción del proyecto

Web de 4 páginas (Inicio, Carta, Club Vibra y Dónde estamos), más una página legal, para **Vibra Açaí Club**, un local de bowls de açaí en A Coruña.

El proyecto parte de cero y reproduce el diseño de Figma que hice en la PEC 3, usando la IA como apoyo: la IA genera y propone; yo reviso, corrijo y decido. Está hecha con HTML, CSS y JavaScript propios, sin librerías ni frameworks, y se publica en GitHub Pages.

Las páginas son `index.html` (Inicio), `carta.html` (bowls de la casa y calculadora "Crea tu bowl"), `club-vibra.html` (ventajas, pasos, newsletter y preguntas frecuentes), `donde-estamos.html` (mapa ilustrado, los dos locales y formulario de contacto) y `legal.html` (aviso legal, privacidad y cookies). Funciona sin JavaScript, es accesible por teclado, respeta `prefers-reduced-motion` (salvo el vídeo, por decisión mía) y se adapta de 320 px a pantallas grandes.

## Diseño en Figma

<https://www.figma.com/design/VYXPb3cSNBG0AKC3CX2rVi/Dise%C3%B1o_webconIA?node-id=3-11&t=69FOyrD2431QdK1j-0>

Las capturas de referencia están en `docs/referencias/figma/`.

## Web publicada

<https://lauralustres.github.io/vibra-acai-club/>

Para verla en local, mejor servirla por HTTP (por ejemplo, `python3 -m http.server`): con doble clic (`file://`) el navegador bloquea las fuentes.

## Estructura de carpetas

```
vibra-acai-club/
├── .claude/
│   ├── agents/        Agentes de Claude Code (director, maquetador-html, estilista-css,
│   │                  desarrollador-js, revisor-qa)
│   └── skills/        Skills con los criterios del proyecto (identidad-visual, html-accesible,
│                      css-responsive, javascript-animaciones, recursos-rendimiento, git-documentacion)
├── assets/
│   ├── fonts/         Anton y Red Hat Display en woff2, con sus licencias OFL
│   ├── icons/         Iconos SVG
│   ├── illustrations/ Ilustraciones, formas decorativas y mapa de los locales
│   ├── img/           Fotografías WebP (y decoracion/ con frutas recortadas)
│   ├── logo/          Logo SVG y variante de la pantalla de carga
│   └── video/         Vídeo del hero y su poster
├── css/               tokens, base, layout, components, pages y utilities
├── js/                main.js y un script por interacción (carga, menú, formularios,
│                      calculadora, vídeo, franja, animaciones y parallax)
├── docs/
│   ├── RECURSOS.md    Inventario de recursos y uso de cada uno
│   ├── referencias/   Capturas de Figma y de la web original (no forman parte de la web)
│   └── revisiones/    Comparativas con Figma (fase-4) y capturas a 375 px (fase-5)
├── index.html         Inicio
├── carta.html         Carta y "Crea tu bowl"
├── club-vibra.html    Club Vibra
├── donde-estamos.html Dónde estamos y contacto
├── legal.html         Aviso legal, privacidad y cookies
├── CLAUDE.md          Reglas generales del proyecto para Claude Code
├── PLAN.md            Historial completo: fases, prompts, decisiones y errores
└── README.md
```


## Herramientas de IA utilizadas

| Herramienta | Uso |
|---|---|
| **Claude Code** | Desarrollo completo por fases: análisis, documentación, HTML, CSS, responsive, JavaScript y revisión. Trabaja con los agentes y las skills de `.claude/` |
| **Segunda conversación de Claude** | Asesora de prompts (preparar las instrucciones de cada fase) y de preparación de recursos (entre otras cosas, el inventario inicial `docs/RECURSOS.md`) |

| **Subagentes de Claude Code** | `maquetador-html` (HTML), `estilista-css` (CSS de la Fase 4), `desarrollador-js` (JavaScript) y `revisor-qa` (revisiones antes de los PR y en la Fase 7). La sesión principal hizo de `director`: Git, `PLAN.md`, medidas en Figma y capturas |
| **Playwright, Chromium y el validador W3C (vnu)** | Capturas comparativas con Figma, comprobaciones de contraste, scroll y consola, y validación del HTML y el CSS |

## Prompts principales

Resumen de lo que pedí en cada fase. Los prompts literales están en [PLAN.md](PLAN.md).

| Fase | Qué pedí |
|---|---|
| 1. Análisis | Analizar Figma, los recursos y la web original (solo como inspiración), detectar incoherencias y proponer agentes, skills, páginas, precios, locales y animaciones, sin escribir código |
| 2. Entorno, Git y documentación | Crear `CLAUDE.md`, 5 agentes, 6 skills, `PLAN.md`, `README.md` y la estructura del repositorio, con flujo de ramas y PR |
| 3. Recursos y HTML | Procesar imágenes, vídeo y fuentes, y escribir el HTML semántico y accesible de las 5 páginas, validado |
| 4. CSS | Muestra de contraste para elegir colores, componentes comunes y CSS de cada página con su comparativa a 1280 px junto a Figma |
| 5. Responsive | Propuesta en texto para móvil y tablet, aprobada antes de programarla, y comprobación de 320 a 1280 px |
| 6. JavaScript | Menú móvil, pantalla de carga, vídeo, pausa de la franja, formularios, calculadora, entrada del hero, titulares y parallax; después, las correcciones de vídeo, carga, titulares y pantallas grandes |
| 7 y 8. Revisión y entrega | Una revisión final de calidad, corregir lo importante, completar este README y cerrar `PLAN.md` |

## Partes generadas con IA

- **Todo el código:** el HTML de las 5 páginas, el CSS (tokens, componentes, páginas y responsive) y el JavaScript, sin librerías.
- **Documentación y criterios:** `CLAUDE.md`, los agentes y las skills de `.claude/`, `PLAN.md` y `docs/RECURSOS.md`.
- **Recursos tratados:** conversión de imágenes a WebP, recorte y compresión del vídeo, fuentes en woff2 y ajuste de los colores de los SVG a la paleta.
- **Recursos creados:** los iconos que faltaban (SVG), el mapa ilustrado de los locales, la tarjeta de socio hecha con HTML y CSS, y la página legal.
- **Textos:** respuestas de las preguntas frecuentes, aclaraciones de precios, textos de ayuda de la calculadora, mensajes de error y de éxito de los formularios y textos legales, todos revisados por mí.
- **Comprobaciones:** comparativas con Figma, medidas de contraste y revisiones de calidad.

## Cambios realizados manualmente

Decisiones y correcciones mías sobre lo que propuso la IA (el detalle de cada una está en `PLAN.md`, en "Qué revisó o corrigió Laura" de cada fase y en "Desviaciones de Figma"):

- **Alcance:** reduje la propuesta de 8 agentes y 11 skills a 5 y 6; fijé precios, locales y horarios reales; prohibí inventar alérgenos y copiar código de la web original.
- **Color y accesibilidad:** elegí caso por caso en una muestra a tamaño real. Mantuve el naranja `#DE593E` de los titulares sobre rosa por coherencia con el logo (excepción consciente E1) y acepté el azul oscuro del menú, el blanco sobre azul y el rosa claro de los pasos.
- **Diseño:** newsletter de Club con tarjeta crema, logo SVG real, subrayado activo de 4 px, botón "@vibracaiclub" más pequeño, frutas agrupadas alrededor del titular, barra del header en rosa y diseño que crece en pantallas grandes.
- **Comportamiento:** vídeo siempre en reproducción y sin botones (excepción consciente E2), pantalla de carga solo en la primera visita y titulares animados al hacer scroll.
- **Correcciones visuales:** pedí arreglar el choque de la cedilla del titular con el vídeo y aprobé cada página y el responsive antes de pasar a la siguiente fase.
- **Errores de la IA que detectamos:** atribuirme una decisión que no tomé, medidas mal tomadas en Figma y titulares a un tamaño equivocado. Todos están anotados en `PLAN.md`.

## Comparación con el proyecto manual

Respuestas escritas por Laura Lustres.

1. **¿Qué ha sido más rápido con IA?**
   _Pendiente: la escribe Laura._
2. **¿Qué ha sido más difícil de controlar?**
   _Pendiente: la escribe Laura._
3. **¿Qué partes del código has tenido que corregir?**
   _Pendiente: la escribe Laura._
4. **¿Qué resultado visual es más fiel al diseño de la PEC 3?**
   _Pendiente: la escribe Laura._
5. **¿Qué has aprendido al comparar ambos procesos?**
   _Pendiente: la escribe Laura._

## Requisitos de la PEC

Se marca cada requisito cuando está terminado y revisado.

- [x] 4 páginas navegables (más la página legal)
- [x] Header y footer comunes
- [x] Responsive (de 320 px a pantallas grandes)
- [x] JavaScript propio, sin librerías
- [x] Código revisado (validación W3C y revisión de calidad de la Fase 7)
- [x] README
- [ ] Comparación (respuestas de Laura)
- [x] Git con .gitignore y .gitattributes (Fase 2)
- [x] PLAN.md
- [x] Agentes (Fase 2, en `.claude/agents/`)
- [x] Skills (Fase 2, en `.claude/skills/`)
- [x] Enlace al Figma

## Créditos

- **Diseño y dirección:** Laura Lustres. Design by Laura Lustres.
- **Desarrollo con IA:** Claude Code (Anthropic).
- **Marca, fotografías, vídeo e ilustraciones originales:** Vibra Açaí Club (vibracaiclub.com). Se usan con fines académicos.
- **Proyecto académico sin ánimo de lucro** (PEC 6). **No es la web oficial de Vibra Açaí Club**; la web oficial es <https://vibracaiclub.com/>.
- **Tipografías:** Anton y Red Hat Display (SIL Open Font License).

