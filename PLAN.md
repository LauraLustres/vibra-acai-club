# PLAN.md — Historial del proyecto Vibra Açaí Club (PEC 6)

Historial completo del desarrollo con IA: fases, prompts, decisiones, errores y correcciones.
**Autora y responsable de las decisiones:** Laura Lustres. **IA de desarrollo:** Claude Code. **IA asesora:** una segunda conversación de Claude, usada para preparar prompts y recursos.

Leyenda: 🔍 observado · 💡 propuesto o interpretado por la IA.

## Estado de las fases

| Fase | Nombre | Rama | Estado | PR |
|---|---|---|---|---|
| 1 | Análisis y planificación | — (sin código) | ✅ Completada | — |
| 2 | Entorno, Git y documentación | `fase-2-entorno` | ✅ Completada | [LauraLustres/vibra-acai-club#1](https://github.com/LauraLustres/vibra-acai-club/pull/1) |
| 3 | Recursos y estructura HTML | `fase-3-html` | ✅ Completada | [LauraLustres/vibra-acai-club#2](https://github.com/LauraLustres/vibra-acai-club/pull/2) |
| 4 | CSS | `fase-4-css` | ✅ Completada | [LauraLustres/vibra-acai-club#3](https://github.com/LauraLustres/vibra-acai-club/pull/3) |
| 5 | Responsive | `fase-5-responsive` | ✅ Completada | [LauraLustres/vibra-acai-club#4](https://github.com/LauraLustres/vibra-acai-club/pull/4) |
| 6 | JavaScript e interacciones | `fase-6-javascript` | 👀 En revisión (PR abierto) | — |
| 7 | Revisión | `fase-7-revision` | ⏳ Pendiente | — |
| 8 | Documentación y entrega | `fase-8-entrega` | ⏳ Pendiente | — |

## Estado actual y cómo continuar

Esta sección permite que una sesión nueva de Claude Code siga el proyecto sin la conversación anterior. **Se actualiza al cerrar cada fase.** Última actualización: cierre de la Fase 4 (13/12/2026).

### Dónde estamos
- **Fases 1, 2 y 3:** completadas y fusionadas.
- **Fase 4:** terminada en la rama `fase-4-css`, con el PR "Fase 4: diseño CSS" abierto y **pendiente de la revisión de Laura**. La IA no lo fusiona.
- **Qué hay en el repo:**
  - El CSS de las 5 páginas, fiel a Figma a 1280 px (`tokens`, `base`, `layout`, `components` y `pages`; `utilities` sigue vacío).
  - Comparativas en `docs/revisiones/fase-4/`.
  - Todavía **no hay JS** (Fase 6).
  - El móvil y la tablet no se rompen, pero no están diseñados (Fase 5).

### Antes de empezar cualquier fase
1. Leer `CLAUDE.md` (reglas), esta sección, la entrada de la última fase, "Desviaciones de Figma" y "Pendiente".
2. Actualizar `main` y crear la rama de la fase desde ella (`fase-4-css`…). Una rama por fase, commits pequeños en español, PR a `main` al terminar. **La IA nunca fusiona.**
3. Presentar a Laura el plan de la fase y **esperar su aprobación** antes de ejecutarlo. No avanzar de fase sin permiso.
4. Copiar en la entrada de la fase **el prompt literal** de cada mensaje de Laura.

### Próximos pasos
1. **Laura revisa el PR de la Fase 4 y decide:**
   - las desviaciones 46 (controles visibles de "Crea tu bowl") y 47 (tamaño del mapa);
   - si "Información legal" entra en la excepción E1 o va en `#3C4A7D`;
   - el estilo propuesto para Legal.
2. **Fase 5 (responsive):**
   - la IA propone el diseño de móvil y tablet, y Laura lo aprueba **antes** de programarlo;
   - incluir el hallazgo H3 (titular de la newsletter de Inicio a 1024 px).
3. **Fase 6:** JS (carga, menú móvil, acordeón, formularios, calculadora, vídeo y pausa de la franja).

### Notas técnicas
- `gh pr create` falla por GraphQL: los PR se abren con `gh api repos/LauraLustres/vibra-acai-club/pulls`.
- `estilista-css` no tiene Bash: no puede ver el navegador. Cada informe suyo se contrasta con una captura antes del commit.
- vnu da un falso positivo con `min()` y `var()` en CSS.

### Después
- **Fase 5:** propuesta de móvil y tablet por página → aprobación → responsive (320–1440 px).
- **Fase 6:** los 10 módulos de `js/`, según `javascript-animaciones`. Entre ellos, `video.js` arranca el vídeo con `play()` solo sin movimiento reducido (el HTML no lleva `autoplay`); `forms.js` lee los campos por `id` (no llevan `name`, a propósito); y la calculadora tiene sus casos de prueba en la skill.
- **Fase 7:** revisión completa. **Fase 8:** README, GitHub Pages y respuestas de Laura a las 5 preguntas.

### Notas técnicas para la sesión nueva
- **Ver la web:** servirla por HTTP (`python3 -m http.server`, o Live Server en VS Code). Con `file://` los módulos JS fallan por CORS.
- **Validar:**
  - El servicio web validator.w3.org bloquea las peticiones automáticas (reto de Cloudflare). Se usa su motor en local, instalado fuera del repo: `npm i vnu-jar` en el scratchpad y `java -jar node_modules/vnu-jar/build/dist/vnu.jar --format text *.html`.
  - Además, `html-validate` (`npm i html-validate@9`), con la configuración `html-validate:recommended`, `form-dup-name` con `shared` que incluya `checkbox` y `no-trailing-whitespace` y `void-style` desactivadas.
  - Queda **una** regla desactivada en línea y justificada, `wcag/h32`, en la calculadora de `carta.html`.
- **Pull requests:** `gh pr create` falla en este entorno (GraphQL 403). Funciona `gh api repos/LauraLustres/vibra-acai-club/pulls -f title=… -f head=… -f base=main -F body=@archivo`.
- **Agentes:** en la sesión de la Fase 3 no estaban cargados como subagentes, porque la sesión se abrió fuera de la raíz del repo. El `revisor-qa` se lanzó como subagente genérico con su definición; en una sesión abierta en la raíz deberían aparecer directamente.
- **Herramientas que no quedan en el repo:** ffmpeg, fontTools y Playwright (el Chromium del entorno). Los scripts de recursos y del HTML de la Fase 3 eran temporales.

---

## Fase 1 — Análisis y planificación

**Fecha:** 13/12/2026

### Prompts de Laura (literales)

**Prompt 1 — Encargo del análisis** (con el zip vibra-acai-club-recursos.zip adjunto)

```text
FASE 1 — ANÁLISIS Y PLANIFICACIÓN DEL PROYECTO VIBRA AÇAÍ CLUB
Contexto
Estoy haciendo la PEC 6 de una asignatura de diseño web: desarrollar una web completa de VIBRA AÇAÍ CLUB usando IA como apoyo. Tú generas y propones; yo reviso, corrijo y decido. El proyecto parte de cero (no reutilizamos código anterior), pero debe respetar el diseño de Figma que hice en la PEC 3.
IMPORTANTE: en esta fase NO escribas código ni crees archivos. Solo analiza y planifica.

1. Materiales adjuntos

* docs/referencias/figma/: 00-guia-de-estilo, 01-inicio, 02-carta, 03-club-vibra, 04-donde-estamos. Es la referencia PRINCIPAL.
* docs/referencias/web-original/: capturas de vibracaiclub.com (inicio, carta, tienda) y pantalla-carga.png (pantalla de carga de la web real: fondo naranja con el logo "¡VIBRA!" en rosa con letras desordenadas).
* docs/RECURSOS.md: inventario de imágenes, iconos, ilustraciones, logo y vídeo, ya renombrados, con su uso previsto.
* Web original: https://vibracaiclub.com/ (si puedes acceder a ella).

Usa estos materiales como referencia. No inventes diseños nuevos.

2. Análisis del diseño de Figma
Analiza por separado cada una de las 4 páginas (Inicio, Carta, Club Vibra, Dónde estamos):

* Secciones en orden, contenido y jerarquía visual.
* Componentes que se repiten entre páginas (header, footer, botón píldora, card de bowl, paso numerado, fila de precio con línea punteada, formulario newsletter, galería, acordeón…).
* Funcionalidades que implican JavaScript.
* Estado activo del menú en cada página.

Analiza también la guía de estilo:

* Paleta: Rosa #DFB2CF, Naranja #DE593E, Azul #5B6DB0, Crema #EBE7E3, Verde #C6D38B, Marrón #4D3532, Rosa claro #F0D5E6, Blanco #FFFFFF.
* Tipografías: Anton (titulares, menú) y Red Hat Display (texto e interfaz).
* Escala tipográfica, sistema de botones, espaciados (margen lateral 80 px, grid de 1120 px), fondos alternos por sección.

Señala cualquier INCOHERENCIA que encuentres entre páginas (precios, textos, direcciones, datos sin definir…) y propón cómo resolverla, sin decidir por mí.

3. Web original
En las capturas se ven cosas que no están en Figma: separadores ondulados entre secciones, frutas y bayas flotando sobre los titulares, una foto girada en diagonal, una franja animada con "VIBRA", pestañas en la carta (Bowls / Brioches / Café / Lattes), iconos de alérgenos y una ilustración de bowl en la sección de beneficios.

* Identifica cuáles podríamos incorporar sin romper el diseño de Figma.
* Si puedes acceder a la web, analiza: pantalla de carga y transición de entrada, animaciones al hacer scroll, hovers, comportamiento del header y del menú, animaciones de imágenes y textos.
* NO inventes comportamientos que no hayas podido comprobar. Si no puedes inspeccionar algo, dilo y explica qué necesitarías (por ejemplo, que yo te describa o grabe la interacción).

4. Recursos
Revisa docs/RECURSOS.md y las imágenes adjuntas. Confirma o corrige el uso que propongo para cada recurso en cada página y señala lo que falte (por ejemplo, fotos para alguna card o galería).
5. Requisitos de la entrega (para tenerlos en cuenta en la planificación)

* Mínimo 4 páginas completas con navegación entre ellas, header y footer comunes.
* HTML semántico y válido, CSS organizado, al menos una interacción con JavaScript.
* Responsive revisado al detalle (móvil, tablet, escritorio).
* Pantalla de carga inicial inspirada en la original.
* Git con .gitignore y .gitattributes.
* PLAN.md: historial completo del proyecto (fases, prompts, decisiones, errores y correcciones).
* Archivos markdown de AGENTES: uno por cada agente o rol que trabaja en el proyecto.
* Archivos markdown de SKILLS: uno por cada conjunto de ajustes o criterios que hay que aplicar.
* README.md: herramientas de IA, prompts principales, partes generadas con IA, cambios manuales, comparación con mi proyecto manual y enlace al Figma.

6. Qué quiero recibir
Un informe organizado con:
7. Resumen de lo que has entendido.
8. Análisis de cada página de Figma.
9. Análisis de la identidad visual.
10. Revisión del inventario de recursos.
11. Análisis de la web original: qué has comprobado y qué no has podido comprobar.
12. Lista de funcionalidades a implementar, separando las imprescindibles de las opcionales.
13. Propuesta de estructura de carpetas y archivos del proyecto.
14. Propuesta de agentes y skills (solo nombre y una línea de descripción cada uno; los desarrollaremos en la Fase 2).
15. Dificultades técnicas previsibles.
16. Incoherencias detectadas en el diseño.
17. Preguntas que necesitas que te responda antes de empezar.

Separa claramente lo que has OBSERVADO de lo que PROPONES o INTERPRETAS.
Forma de trabajo
Trabajaremos por fases: 1 Análisis · 2 Entorno, Git y documentación · 3 HTML · 4 CSS · 5 Responsive · 6 JavaScript e interacciones · 7 Revisión · 8 Documentación y entrega.
No avances a la siguiente fase ni generes nada por tu cuenta. Explica lo que vas a hacer y espera mi aprobación.
```

**Prompt 2 — Decisiones sobre el primer informe**

```text
Apruebo el análisis de la Fase 1. Buen trabajo, sobre todo con las incoherencias y la corrección del inventario. Estas son mis decisiones:

1. Precios:
   - Bowls de la casa: 9 / 12 / 15 €.
   - "Crea tu bowl": Pequeño 4,50 € (1 topping), Mediano 8 € (2 toppings), Grande 11 € (3 toppings), Gigante 15 € (4 toppings).
   - Extras: topping extra +0,90 €, proteína vegetal +[TÚ] €, bebida +[TÚ] €, zumo natural +[TÚ] €.
   - Aclara con un texto que son dos productos distintos.
2. Locales: combinamos los nombres de Figma y de la web real. "Açaí Club · San Andrés" (R. San Andrés, 126) y "Take Away · La Marina" (Av. Montoto, 5, bajo izquierda). Añade los horarios de la web real.
3. Sí, ajusta los colores de los SVG a la paleta de la guía. Elimina el celeste.
4. Contraste:
   - Acepto un azul más oscuro solo para el texto pequeño, como variable aparte (--color-azul-texto).
   - Para la newsletter de Club, propónme 2 opciones con el ratio calculado y yo elijo.
   - Anota en PLAN.md todos los cambios respecto a Figma por accesibilidad.
5. Carta: 5 bowls con precio.
6. Estado activo en Carta: la píldora en naranja. En Inicio, nada.
7. Web original: sí, solicita acceso a vibracaiclub.com y te lo apruebo. Cuando la hayas analizado, actualiza el punto 5 y decidimos qué incorporar. De momento me quedo con: frutas flotantes, bowl recortado sobre "Te ofrecemos", botón de pausa del vídeo, iconos de alérgenos y franja animada.
8. "Crea tu bowl" será una calculadora interactiva (Fase 6), pero el HTML debe funcionar sin JS.
9. Mapa ilustrado en SVG con 2 pins. El botón "Cómo llegar" enlaza a Google Maps.
10. Iconos que faltan: dibújalos tú en SVG, con el estilo de los existentes y con la paleta. Lo documentaré como generado con IA.
11. No tengo más fotos. Acepto tu reparto.
12. Pantalla de carga: una vez por sesión, de 2 segundos como máximo. Que no aparezca si el usuario tiene activado prefers-reduced-motion y que nunca bloquee la web.
13. Vídeo: recórtalo a unos 15-20 segundos y comprímelo por debajo de 3 MB.
14. Fuentes: [TÚ: Google Fonts o alojadas en el proyecto].
15. Legales: una sola página legal.html sencilla, con anclas para aviso legal, privacidad y cookies. "Contacto" enlaza a donde-estamos.html#escribenos. En lugar de "Design by Zero" pon "Design by [TÚ: tu nombre]".
16. Ver punto 7.
17. No tengo diseños para móvil ni tablet. Propónlos tú, pero enséñame la propuesta antes de programarla (Fase 5).
18. Figma: [TÚ: enlace]. El repositorio lo crearemos en la Fase 2. Publicaremos en GitHub Pages.
19. Solo en español.
20. Redacta tú las respuestas del FAQ y yo las valido.

Cambios en tu propuesta:
- Reduce los agentes a unos 5 y las skills a unas 6, uniendo las que se solapan.
- Guárdalos donde Claude Code los usa de verdad: .claude/agents/ y .claude/skills/<nombre>/SKILL.md, más un CLAUDE.md con las reglas generales del proyecto.
- No crees nada todavía. Primero dame la lista revisada de agentes y skills.

Ahora:
1. Solicita acceso a vibracaiclub.com y analiza lo pendiente: carga, transiciones, scroll, hovers, header y menú móvil.
2. Devuélveme un resumen corto con las decisiones finales y la lista revisada de agentes y skills.
No pases a la Fase 2.
```

**Prompt 3 — Respuestas pendientes y repositorio**

```text
Respuestas a lo pendiente:
1. Newsletter de Club: opción A (naranja con tarjeta crema).
2. Naranja sobre rosa: lo decidimos en la Fase 4. Prepárame una muestra con el naranja original y con un naranja más oscuro solo para titulares sobre rosa, y elijo al verlas.
3. Precios de extras: apruebo bebida +2,00 €, zumo +2,40 € y proteína vegetal +1,50 €.
4. "Design by [Laura lustres]". Figma: https://www.figma.com/design/VYXPb3cSNBG0AKC3CX2rVi/Dise%C3%B1o_webconIA?node-id=3-11&t=69FOyrD2431QdK1j-0.

Animaciones que añadimos a las ya elegidas:
- Entrada del hero tras la pantalla de carga.
- Titulares que entran palabra a palabra.
- Imágenes que se descubren al aparecer.
- Header sticky.
- Hover de la píldora con giro.
Dejamos fuera la rotación diagonal y el separador curvo, como opcionales si sobra tiempo.
Todas con JS y CSS propios, sin GSAP ni librerías, y desactivadas con prefers-reduced-motion.

Importante: la web original es solo inspiración. Recrea los efectos con código propio y no copies código, textos de código ni archivos de vibracaiclub.com.

Repositorio:
He creado el repositorio público LauraLustres/vibra-acai-club en GitHub con GitHub Desktop. Ya contiene un README inicial y las carpetas assets/ y docs/ con los recursos y referencias.
Añádelo a esta sesión con permiso de escritura y clónalo.
Confírmame que ves los archivos y que la estructura es la del zip.
No crees ni modifiques nada todavía: en el siguiente mensaje te daré las instrucciones de la Fase 2.

Forma de trabajar con Git a partir de ahora:
- Una rama por fase (por ejemplo fase-2-entorno).
- Commits pequeños en español.
- Al terminar cada fase, abre un pull request a main para que yo lo revise y lo fusione.
- Yo trabajo en local con GitHub Desktop y Visual Studio Code. Si hago cambios a mano, te avisaré para que actualices tu copia antes de seguir.
```

> Nota: en el prompt original ponía "VSCodium". Laura lo corrigió en la Fase 3: el editor que usa es Visual Studio Code. Se corrige aquí a petición suya.

### Qué hizo la IA

**Informe 1: análisis de Figma, de los recursos y de las capturas.** No pudo acceder a la web: el dominio estaba bloqueado por la red del entorno.
- 🔍 **Análisis de las 4 páginas:** secciones en orden, componentes repetidos (header, footer, píldora, card de bowl, paso numerado, fila con línea punteada, columnas con icono, newsletter, galería, CTA, mapa ilustrado y acordeón), funcionalidades con JS y estado activo de cada página (ninguno en Inicio ni en Carta; subrayado naranja en Club y Dónde).
- 🔍 **Identidad visual:** paleta, escala (Display 172, H2 84, H3 34, cuerpo 18 Medium y precio 30 Bold), botones, margen de 80 px y grid de 1120 px. Se **calcularon los contrastes WCAG** y aparecieron fallos: azul sobre rosa 2,68, naranja sobre rosa 2,04 y azul sobre naranja 1,32.
- 🔍 **Revisión del inventario:** se miró cada imagen y se renderizó cada SVG. Se detectaron identificaciones erróneas en `RECURSOS.md` (ver "Errores") y recursos que faltan: iconos de beneficios, de ventajas del club y de alérgenos, foto de Vibra Club, foto de La Marina y logo rosa para la pantalla de carga. El vídeo dura 58 s y pesa 6,5 MB.
- 🔍 **Capturas de la web original:** pantalla de carga, hero con vídeo y botón de pausa, frutas flotantes, separadores, pestañas de la carta, alérgenos y datos reales (locales, horarios, 2 y 3 toppings en Mediano y Grande, topping extra a 0,90 €).
- 💡 **Propuestas:** funcionalidades imprescindibles y opcionales, estructura de carpetas, 8 agentes y 11 skills (luego reducidos), dificultades técnicas, **17 incoherencias** con opciones y **20 preguntas**.

**Informe 2: web original analizada con acceso real.** Al reintentarlo, el dominio ya respondía: el entorno figuraba con red sin restricciones y no hizo falta cambiar la configuración.
- 🔍 **Código y comportamiento comprobados** leyendo el código público y con capturas automáticas (Playwright), en escritorio y móvil. La web está hecha con Astro y GSAP (ScrollTrigger y SplitText).
  - **Pantalla de carga:** una vez por sesión, sin movimiento reducido, letras que aparecen al azar con rebote, una cortina curva y unos 3,5–4 s en total.
  - **Animaciones al hacer scroll:** titulares palabra a palabra, imágenes que se descubren, parallax de frutas, galería que se puede arrastrar y foto de bowls fija (sticky).
  - **Header y menú:** header sticky de 148 px y menú móvil accesible a pantalla completa.
  - **Hovers:** la píldora pasa a naranja y las demás píldoras giran −4°.
  - **Otros:** franja animada en CSS, botón de pausa del vídeo y footer en acordeón en móvil.
- 💡 Hallazgo que corrige la interpretación del informe 1: la "foto girada en diagonal" **no es un diseño estático**, sino una rotación que ocurre al hacer scroll.
- 💡 **Propuestas:**
  - `--color-azul-texto: #3C4A7D` (4,62:1 sobre rosa).
  - Dos opciones para la newsletter de Club: A, naranja con tarjeta crema; B, fondo marrón.
  - Fuentes alojadas en el proyecto.
  - Precios para los extras: bebida 2,00 € (precio real del agua), zumo 2,40 € (precio real de Zumos Aura) y proteína 1,50 € (inventado y avisado).
  - 5 agentes y 6 skills.

**Al final de la fase**, se añadió el repositorio a la sesión con permiso de escritura y se verificó que su contenido es idéntico byte a byte al zip, más el `README.md` y el `.gitattributes` iniciales.

### Qué revisó o corrigió Laura
- Aprobó el análisis y destacó las incoherencias y la corrección del inventario.
- Redujo la propuesta de **8 agentes y 11 skills a 5 y 6**, y pidió guardarlos donde Claude Code los usa: `.claude/agents/` y `.claude/skills/<nombre>/SKILL.md`, más `CLAUDE.md`.
- Pidió **2 opciones con su ratio** para la newsletter de Club, en lugar de aceptar una solución única.
- Aplazó la decisión del naranja sobre rosa a la Fase 4, con una muestra visual.
- Exigió que la web original sea **solo inspiración**, sin copiar código, textos de código ni archivos.
- Corrigió la grafía de su nombre: "Laura Lustres".

### Decisiones
1. **Precios:**
   - Bowls de la casa: 9 / 12 / 15 €.
   - "Crea tu bowl": Pequeño 4,50 € (1 topping), Mediano 8 € (2), Grande 11 € (3), Gigante 15 € (4).
   - Extras: topping +0,90 €, proteína vegetal +1,50 €, bebida +2,00 € y zumo natural +2,40 €.
   - Un texto aclara que son dos productos distintos.
2. **Locales:**
   - "Açaí Club · San Andrés": R. San Andrés, 126, de 10:00 a 21:00.
   - "Take Away · La Marina": Av. Montoto, 5, bajo izquierda, de 15:30 a 22:00.
3. **SVG:** colores ajustados a la paleta y sin el celeste.
4. **Contraste:** `--color-azul-texto` para el texto pequeño, newsletter de Club en **opción A** (naranja con tarjeta crema) y todos los cambios por accesibilidad anotados en este PLAN. Naranja sobre rosa: se decide en la Fase 4.
5. **Carta:** 5 bowls con precio.
6. **Estado activo:** en Carta, la píldora naranja; en Inicio, nada.
7. **Web original:**
   - Se incorporan: frutas flotantes, bowl recortado sobre "Te ofrecemos", botón de pausa del vídeo, iconos de alérgenos, franja animada, entrada del hero tras la pantalla de carga, titulares palabra a palabra, imágenes que se descubren, header sticky y hover de la píldora con giro.
   - Opcionales: rotación diagonal y separador curvo.
   - Todo con JS y CSS propios, sin librerías y desactivado con `prefers-reduced-motion`.
8. **"Crea tu bowl":** calculadora interactiva en la Fase 6, con un HTML que funcione sin JS.
9. **Mapa:** ilustrado en SVG con 2 pins; "Cómo llegar" enlaza a Google Maps.
10. **Iconos que faltan:** los dibuja la IA en SVG y se documentan como generados con IA.
11. **Fotos:** se acepta el reparto propuesto con sustitutas.
12. **Pantalla de carga:** una vez por sesión, 2 s como máximo, nunca con movimiento reducido y nunca bloquea.
13. **Vídeo:** 15–20 s y menos de 3 MB.
14. **Fuentes:** alojadas en el proyecto. Lo propuso la IA por el RGPD, por no depender de terceros y por la precarga.
15. **Legal:** una sola `legal.html` con anclas. "Contacto" → `donde-estamos.html#escribenos`. Créditos: "Design by Laura Lustres".
16. **Responsive:** sin diseños de móvil ni tablet; la IA los propone y Laura los aprueba **antes** de programarlos (Fase 5).
17. **Publicación e idioma:** GitHub Pages, solo en español. Figma: <https://www.figma.com/design/VYXPb3cSNBG0AKC3CX2rVi/Dise%C3%B1o_webconIA?node-id=3-11&t=69FOyrD2431QdK1j-0>.
18. **FAQ:** las respuestas las redacta la IA y las valida Laura.
19. **Git:** una rama por fase, commits pequeños en español y PR a `main` que fusiona Laura.

### Errores de la IA detectados
1. **Inventario inicial de `docs/RECURSOS.md`** (lo preparó la conversación de Claude que Laura usó como asesora de prompts y de preparación de recursos). Claude Code lo corrigió en el informe 1, tras mirar cada imagen:
   - `bowl-mesa.webp` figuraba como "Card Vibra Club", pero es el **Tropical Soul** visto desde arriba (mango, plátano y pepitas de chocolate).
   - `bowl-pared-vibra.webp` figuraba solo como "Bowl delante del mural Vibra", pero es el **Gocho Mood**, el mismo bowl que `bowl-gocho-mood.webp`.
   - `gift-card-anverso/reverso.webp` figuraban como "Posible tarjeta del Club Vibra", pero son la **tarjeta regalo** de la tienda (2 bowls M + 2 cafés), no una tarjeta de socio.
2. **Interpretación corregida por la propia IA:** en el informe 1, la "foto girada en diagonal" se trató como un elemento estático del diseño original. En el informe 2, con acceso al código, se comprobó que es una rotación al hacer scroll.
3. **Propuesta inicial sobredimensionada:** 8 agentes y 11 skills con solapamientos. Laura la redujo a 5 y 6.

---

## Fase 2 — Entorno, Git y documentación

**Fecha:** 13/12/2026

### Prompts de Laura (literales)

**Prompt 1 — Encargo de la fase**

```text
FASE 2 — PREPARACIÓN DEL ENTORNO, GIT Y DOCUMENTACIÓN

Respuesta pendiente: sí, "Laura Lustres", con las dos iniciales en mayúscula.

Objetivo de esta fase: preparar el repositorio y la documentación del proceso. NO escribas todavía HTML, CSS ni JS de la web, ni proceses recursos (vídeo, SVG, fuentes): eso va en las fases siguientes.

Trabaja en la rama fase-2-entorno, creada desde main.

1. Configuración de Git y del editor
- .gitignore: archivos del sistema (.DS_Store, Thumbs.db, desktop.ini), carpetas de editores (.vscode/ salvo extensions.json, .idea/), node_modules/, logs, .env y .claude/settings.local.json. La carpeta .claude/ SÍ se sube, porque contiene los agentes y las skills.
- .gitattributes: mantén "* text=auto" y añade finales de línea LF para html, css, js, md, svg y json. Marca como binary jpg, png, webp, mp4, woff y woff2. Comenta cada bloque para que yo lo entienda.
- .editorconfig: UTF-8, LF, 2 espacios e insertar línea final.

2. CLAUDE.md (raíz)
Reglas generales del proyecto:
- Trabajo por fases. No avanzar sin mi aprobación.
- Separar lo observado de lo propuesto.
- Figma es la referencia principal; la web original solo inspira, sin copiar su código.
- Sin librerías.
- Accesibilidad y prefers-reduced-motion.
- Registrar todo en PLAN.md.
- Flujo de Git: rama por fase, commits en español, PR a main.
Incluye un resumen de las decisiones de la Fase 1 y enlaza a las skills para los detalles, sin repetir su contenido.

3. Agentes (.claude/agents/, 5 archivos)
director, maquetador-html, estilista-css, desarrollador-js y revisor-qa.
Cada uno con el formato de subagente de Claude Code:
- Frontmatter con name, description y tools (solo las herramientas que necesite).
- Rol.
- Responsabilidades.
- Qué skills debe consultar.
- Qué NO debe hacer.
- Cómo entrega su trabajo.
Tienen que ser específicos de ESTE proyecto, con sus colores, decisiones y archivos, no genéricos.

4. Skills (.claude/skills/<nombre>/SKILL.md, 6 carpetas)
identidad-visual, html-accesible, css-responsive, javascript-animaciones, recursos-rendimiento y git-documentacion.
Cada una con:
- Frontmatter con name y una description que diga cuándo usarla.
- Reglas concretas y comprobables, con valores reales: hex, tamaños, ratios de contraste, puntos de corte, nombres de archivo…
- Una lista de comprobación final.
En identidad-visual incluye una tabla "Cambios respecto a Figma" con el motivo de cada cambio (azul de texto #3C4A7D, newsletter opción A, etc.).

5. PLAN.md (historial del proyecto)
- Tabla de las 8 fases con su estado.
- Una entrada por fase, con:
  - fecha
  - prompt que te di (literal)
  - qué hiciste tú
  - qué revisé o corregí yo
  - decisiones tomadas
  - errores de la IA detectados
- La entrada de la Fase 1 debe resumir los dos informes de análisis y todas mis decisiones.
- Registra como error detectado el inventario inicial de RECURSOS.md: lo preparó otra conversación de Claude que usé como asesora de prompts y de preparación de recursos, y tú corregiste las identificaciones de bowl-mesa, bowl-pared-vibra y gift-card.
- Una sección "Desviaciones de Figma" y otra "Pendiente".

6. README.md (esqueleto)
Reemplaza el README inicial por la estructura final, con las secciones aún pendientes marcadas como "Se completará en la Fase 8":
- Descripción del proyecto.
- Enlace al Figma.
- Enlace a la web publicada.
- Estructura de carpetas.
- Herramientas de IA utilizadas: Claude Code para el desarrollo y una segunda conversación de Claude como asesora de prompts y de preparación de recursos.
- Prompts principales.
- Partes generadas con IA.
- Cambios realizados manualmente.
- Comparación con el proyecto manual, con las 5 preguntas de la PEC.
- Créditos.

7. Corrige docs/RECURSOS.md
- Arregla los usos de bowl-mesa, bowl-pared-vibra y gift-card-* según tu análisis.
- Añade lo que falta: iconos que dibujarás, foto de Vibra Club y foto de La Marina.

Al terminar:
- Haz commits separados por bloque (git, CLAUDE.md, agentes, skills, PLAN, README, RECURSOS).
- Abre un pull request a main titulado "Fase 2: entorno, Git y documentación".
- Dame un resumen con la lista de archivos creados y qué debo revisar especialmente.
NO fusiones el PR: lo reviso y lo fusiono yo.
```

**Prompt 2 — Revisión del PR**

```text
He revisado el PR de la Fase 2 y está muy bien. Antes de fusionarlo, haz estos cambios en la misma rama fase-2-entorno:

1. PLAN.md: en el Prompt 1 de la Fase 1, quita la ruta interna del zip (@"/root/.claude/uploads/…"). Sustitúyela por la nota "(con el zip vibra-acai-club-recursos.zip adjunto)".

2. README.md: estas son las 5 preguntas de la comparación con el proyecto manual:
   1. ¿Qué ha sido más rápido con IA?
   2. ¿Qué ha sido más difícil de controlar?
   3. ¿Qué partes del código has tenido que corregir?
   4. ¿Qué resultado visual es más fiel al diseño de la PEC 3?
   5. ¿Qué has aprendido al comparar ambos procesos?
   Las respuestas las escribo yo en la Fase 8. Deja el hueco con "Se completará en la Fase 8".
   Añade también una sección "Requisitos de la PEC" con una lista de comprobación:
   - 4 páginas navegables
   - header y footer
   - responsive
   - JavaScript
   - código revisado
   - README
   - comparación
   - Git con .gitignore y .gitattributes
   - PLAN.md
   - agentes
   - skills
   - enlace al Figma
   Ve marcándola a medida que avancemos.

3. Valido todas tus propuestas pendientes:
   - Tamaños fluidos con clamp() y puntos de corte en 768, 1024 y 1280 px.
   - Botón pequeño con #3C4A7D.
   - Celeste sustituido por verde en arandanos.svg y por azul en forma-naranja.svg.
   - vasos-vibra para la card Vibra Club y lattes-vibra para La Marina.
   - Tu tabla de cambios respecto a Figma.
   - Los <title>: acéptalos, pero enséñamelos en la Fase 3.
   Quita la marca "(propuesta)" de todo lo validado.

4. Créditos: me vale tu redacción. Añade que es un proyecto académico sin ánimo de lucro y que no es la web oficial de Vibra Açaí Club.

5. Alérgenos: no los inventes. Si la web real indica los alérgenos de cada bowl, úsalos como dato e indica la fuente en RECURSOS.md. Si no los indica, en Carta pondremos solo el aviso general de alérgenos de Figma, sin iconos por bowl. Dime qué has encontrado.

6. "Ajustes de cookies": de acuerdo, quítalo y regístralo en "Desviaciones de Figma".

7. Recursos: los procesaremos al principio de la Fase 3, en commits separados del HTML.

Registra en PLAN.md, en la entrada de la Fase 2, lo que he revisado y corregido. Haz commit, haz push y avísame. Sigue sin fusionar.
```

### Qué hizo la IA
- Creó la rama `fase-2-entorno` desde `main` actualizado.
- **Git y editor:** `.gitignore` comentado (sistema, editores salvo `.vscode/extensions.json`, `node_modules/`, logs, `.env` y `.claude/settings.local.json`), `.gitattributes` comentado (`* text=auto`, LF para html, css, js, md, svg y json, y binarios para jpg, png, webp, mp4, woff y woff2) y `.editorconfig` (UTF-8, LF, 2 espacios y línea final). Comprobó con `git add --renormalize .` que ningún archivo existente cambiaba de final de línea.
- **`CLAUDE.md`:** reglas generales, resumen de las decisiones de la Fase 1 con enlaces a las skills y mapa del proyecto.
- **5 agentes** en `.claude/agents/` (`director`, `maquetador-html`, `estilista-css`, `desarrollador-js` y `revisor-qa`). Tienen frontmatter con las herramientas mínimas: `revisor-qa` no puede escribir y `maquetador-html` y `estilista-css` no tienen Bash.
- **6 skills** en `.claude/skills/<nombre>/SKILL.md`, con valores reales (hex, ratios, puntos de corte, archivos y precios) y una lista de comprobación final. `identidad-visual` incluye la tabla "Cambios respecto a Figma".
- **Este `PLAN.md`**, el esqueleto del `README.md` y la corrección de `docs/RECURSOS.md`.
- Commits separados por bloque y PR a `main` ([LauraLustres/vibra-acai-club#1](https://github.com/LauraLustres/vibra-acai-club/pull/1)).
- **Tras la revisión de Laura**, en la misma rama:
  - quitó la ruta interna del zip del prompt 1 de la Fase 1;
  - añadió al README las 5 preguntas de la comparación, la lista "Requisitos de la PEC" y la nota de proyecto académico;
  - marcó como aprobadas en las skills las propuestas validadas;
  - retiró "Ajustes de cookies";
  - investigó los alérgenos en la web real y los dejó documentados en `docs/RECURSOS.md`, sin usarlos todavía.

### Qué revisó o corrigió Laura
- Revisó el PR y lo valoró positivamente. Tras los cambios, lo fusionó., pero pidió cambios antes de fusionarlo.
- **Corrección:** la IA había copiado en el prompt 1 de la Fase 1 la ruta interna del archivo adjunto (`@"/root/.claude/uploads/…"`). Laura pidió sustituirla por "(con el zip vibra-acai-club-recursos.zip adjunto)".
- **README:** aportó las 5 preguntas de la comparación (faltaban) y pidió la lista "Requisitos de la PEC", que se irá marcando.
- **Créditos:** aceptó la redacción y pidió añadir que es un proyecto académico sin ánimo de lucro y que no es la web oficial.
- **Alérgenos:** prohibió inventarlos; solo valen si la web real los indica, citando la fuente.

### Decisiones
- Nombre de los créditos: "Laura Lustres", con las dos iniciales en mayúscula.
- **Propuestas de la IA validadas por Laura:**
  - tamaños fluidos con `clamp()`;
  - puntos de corte en 768, 1024 y 1280 px;
  - botón pequeño con fondo `#3C4A7D`;
  - celeste sustituido por verde en `arandanos.svg` y por azul en `forma-naranja.svg`;
  - `vasos-vibra` para la card Vibra Club y `lattes-vibra` para La Marina;
  - la tabla "Cambios respecto a Figma";
  - los `<title>`, aceptados pero con la condición de enseñárselos en la Fase 3.
- Siguen pendientes de aprobar en la Fase 5: los márgenes de móvil y tablet y la reorganización de bloques.
- Se quita "Ajustes de cookies" del footer.
- **Alérgenos:** solo se usan si la web real los indica, citando la fuente. Si no, Carta lleva solo el aviso general de Figma, sin iconos por bowl.
- Los recursos se procesan al principio de la Fase 3, en commits separados del HTML.
- Créditos: proyecto académico sin ánimo de lucro, que no es la web oficial de Vibra Açaí Club.

### Errores de la IA detectados
1. **Ruta interna en un prompt "literal":** la IA copió en `PLAN.md` la ruta del archivo adjunto tal como aparecía en el mensaje, un dato interno que no aporta nada al historial. Laura lo detectó y pidió sustituirlo por una nota.

**Hallazgo sobre los alérgenos** (para que Laura decida):
- 🔍 La carta de la web real muestra los alérgenos de cada bowl **solo como pictogramas, sin nombres**. El texto alternativo es el mismo en todos y remite al personal.
- 💡 La lectura de los pictogramas está en `docs/RECURSOS.md`, marcada como interpretación de la IA y **sin usar** hasta que Laura decida.

---

## Fase 3 — Recursos y estructura HTML

**Fecha:** 13/12/2026 · **Agentes:** `director` coordina, `maquetador-html` escribe el HTML y `revisor-qa` revisa antes del PR. La parte A (recursos) la ejecuta el `director` siguiendo la skill `recursos-rendimiento`.

### Prompt de Laura (literal)

```text
Corrección: en local no uso VSCodium, sino Visual Studio Code (con GitHub Desktop). Corrígelo en PLAN.md, README.md y en cualquier otro archivo donde aparezca, y regístralo en PLAN.md como corrección mía.

He fusionado el PR de la Fase 2. Alérgenos: usamos solo el aviso general de Figma, sin iconos por bowl. Deja tu tabla en RECURSOS.md como consulta documentada y "no usada", y regístralo en PLAN.md.

FASE 3 — RECURSOS Y ESTRUCTURA HTML

Actualiza main y crea la rama fase-3-html. Trabaja usando los agentes del proyecto (director coordina, maquetador-html escribe, revisor-qa revisa antes del PR) y sigue sus skills. Indica en PLAN.md qué agente hizo cada parte.

La fase tiene dos partes con una parada obligatoria entre ellas.

PARTE A — PROCESAR RECURSOS (commits separados, uno por tipo de recurso)
1. Vídeo:
   - Recorta hero.mp4 a 15-20 s, eligiendo el tramo más representativo del local, y comprímelo por debajo de 3 MB, sin audio y con faststart.
   - Regenera hero-poster.jpg a partir del primer fotograma del tramo elegido, para que no haya salto al empezar.
2. SVG:
   - Ajusta los colores a la paleta exacta y sustituye el celeste.
   - Haz únicos los ids internos (clip-path, etc.) para que se puedan usar en línea.
   - Elimina los metadatos innecesarios sin cambiar el dibujo.
3. Logo de la pantalla de carga: crea un archivo aparte, logo-vibra-carga.svg, con el logo en rosa y sin "AÇAÍ CLUB", y con cada letra como un elemento separado, para animarla en la Fase 6. No modifiques logo-vibra.svg.
4. Iconos nuevos en SVG, con el estilo de los existentes y con la paleta:
   - 5 de beneficios (corazón, rayo, escudo, flor, gota).
   - 3 de ventajas del club (estrella, rayo, corazón; reutiliza los que puedas).
   - Escudo de alérgenos.
5. Mapa ilustrado en SVG con 2 pins (San Andrés y La Marina), según Figma.
6. Fuentes: descarga Anton y Red Hat Display en woff2 (solo los pesos decididos, subconjunto latino) en assets/fonts/, con sus licencias OFL.
7. Actualiza docs/RECURSOS.md con el resultado: tamaños, pesos de archivo y qué se ha generado con IA.

PARADA: al terminar la parte A, haz push y genera una hoja de contacto en docs/revisiones/fase-3-recursos.png con todos los SVG procesados, los iconos nuevos, el mapa y el logo de carga, sobre fondos de la paleta. Así los reviso visualmente.
Dime también la duración, el peso y el tramo del vídeo.
NO empieces la parte B hasta que te lo apruebe.

PARTE B — HTML (cuando yo apruebe la parte A)
- Cinco páginas: index.html, carta.html, club-vibra.html, donde-estamos.html y legal.html. Header y footer idénticos en todas (sin plantillas ni compilación).
- Requisitos:
  - HTML semántico: landmarks, un solo h1 por página, encabezados en orden.
  - Enlace "Saltar al contenido" y aria-current en la página activa.
  - Botón del menú móvil preparado, con aria-expanded y aria-controls.
- Contenido:
  - Todo el de Figma, con las decisiones de la Fase 1: precios, locales con horarios, extras y 5 bowls en Carta.
  - Respuestas del FAQ redactadas por ti y marcadas en PLAN.md como "pendientes de validar por Laura".
  - legal.html con textos breves y genéricos, indicando que es un proyecto académico.
- "Crea tu bowl": formulario real.
  - Tamaño con radios.
  - Toppings y extras con checkbox.
  - fieldset y legend en cada grupo.
  - Debe funcionar y leerse sin JS.
- FAQ con <details> y <summary>.
- Vídeo con autoplay muted loop playsinline y poster. El botón de pausa se deja en el HTML, oculto con el atributo hidden hasta que lo active el JS.
- Franja animada: texto duplicado con aria-hidden="true" en la copia.
- Imágenes:
  - alt descriptivo, o vacío si son decorativas.
  - width y height reales.
  - loading="lazy" salvo en las del primer pantallazo.
- Formularios:
  - label en cada campo, con los type, required y autocomplete correctos.
  - action vacío o "#": el envío se simulará en la Fase 6.
- Deja enlazados los CSS y JS previstos en la Fase 1, creados vacíos con un comentario de cabecera. No escribas CSS ni JS todavía.
- Valida las 5 páginas con el validador del W3C (o con html-validate si no tienes acceso) y corrige todos los errores.
- Pasa revisor-qa y adjunta su informe en el PR.

Al terminar la parte B:
- Haz commits por página.
- Abre el PR "Fase 3: recursos y estructura HTML".
- Enséñame los <title> y el esquema de encabezados (h1-h3) de cada página.
- Actualiza PLAN.md.
No fusiones.
```

### Prompt 2 de Laura (literal): revisión de la parte A

```text
Apruebo la parte A. La hoja de contacto está muy bien. Antes de empezar la parte B:

1. logo-vibra.svg: ajústalo a la paleta exacta (#DE593E y #5B6DB0) y haz único su id, con el mismo proceso y la misma comprobación píxel a píxel que en los demás SVG. Ahora que logo-vibra-carga.svg ya existe, no hay riesgo.
2. Mapa: añade un número a cada pin (1 San Andrés, 2 La Marina), para que no se distingan solo por el color. En el HTML, la leyenda usará los mismos números.
3. bowl-vegano-azul.webp y bowl-vegano-naranja.webp: elimínalas de assets/ porque no tienen uso en el diseño. Anótalo en RECURSOS.md y en PLAN.md.
4. Regenera la hoja de contacto con estos cambios.

Haz un commit por cada punto y luego empieza la parte B (HTML) según las instrucciones que ya te di. Al terminar, abre el PR, enséñame los <title> y el esquema de encabezados de cada página, y no fusiones.
```

### Prompt 3 de Laura (literal): revisión del PR

```text
Decisiones:
1. Vídeo sin JS: opción 1. Quita autoplay del HTML; el JS lo arrancará en la Fase 6 solo si no hay prefers-reduced-motion. Sin JS se ve el poster.
2. Orden del menú: el logo se queda primero en el HTML (patrón habitual, orden de tabulación lógico y menú móvil más simple). Regístralo como decisión en PLAN.md.
3. Apruebo las desviaciones 25, 26, 28 y 30.
4. Textos IA: he leído todos los textos marcados como "Texto IA" (FAQ, legal.html, aclaraciones de precios y ayudas de "Crea tu bowl") y los valido sin cambios. Quita los comentarios "Texto IA" y registra en PLAN.md, en "Qué revisó o corrigió Laura", que los revisé y los aprobé.

Haz los cambios, actualiza el PR y avísame. No fusiones.

Una cosa más: cuando fusione este PR, empezaré la Fase 4 en una sesión nueva para que se carguen los agentes y las skills de .claude/. Antes de terminar, asegúrate de que PLAN.md tiene todo lo necesario para que otra sesión continúe sin esta conversación:
- estado actual;
- decisiones pendientes, como la muestra de naranja sobre rosa en la Fase 4;
- próximos pasos.
```

### Qué revisó o corrigió Laura (al empezar la fase)
- **Corrección:** su editor en local es **Visual Studio Code**, no VSCodium. El `director` lo ha corregido en `PLAN.md` (con una nota en el prompt de la Fase 1), en `.gitignore`, en `.editorconfig` y en la skill `git-documentacion`. En `README.md` no aparecía.
- Fusionó el PR de la Fase 2 ([LauraLustres/vibra-acai-club#1](https://github.com/LauraLustres/vibra-acai-club/pull/1)).
- **Alérgenos:** solo el aviso general de Figma, sin iconos por bowl. La tabla de pictogramas queda en `docs/RECURSOS.md` como consulta documentada y **no usada**.


**Revisión de la parte A** (aprobada, con cambios):
- `logo-vibra.svg`: ajustarlo también a la paleta exacta y hacer único su id, con la misma comprobación píxel a píxel ("ahora que `logo-vibra-carga.svg` ya existe, no hay riesgo").
- Mapa: añadir un número a cada pin (1 San Andrés, 2 La Marina) para que no se distingan solo por el color; la leyenda del HTML usará los mismos números.
- Eliminar `bowl-vegano-azul.webp` y `bowl-vegano-naranja.webp`, que no tienen uso en el diseño.
- Regenerar la hoja de contacto y empezar la parte B.

**Revisión del PR de la parte B:**
- **Textos de la IA:** leyó todos los textos marcados como "Texto IA" (respuestas 2–4 del FAQ, `legal.html`, aclaraciones de precios y ayudas de "Crea tu bowl") y **los validó sin cambios**. Se quitaron los comentarios `Texto IA` del HTML.
- **Vídeo sin JS:** eligió la opción 1, sin `autoplay` en el HTML. `video.js` lo arrancará en la Fase 6 solo sin movimiento reducido, y sin JS se ve el poster.
- **Orden del menú:** el logo se queda primero en el HTML.
- Aprobó las desviaciones 25, 26, 28 y 30.
- Pidió dejar en `PLAN.md` el estado y los próximos pasos para seguir en una sesión nueva: sección "Estado actual y cómo continuar".

### Qué hizo la IA

**Parte A — Recursos** (agente `director`, skill `recursos-rendimiento`; un commit por tipo de recurso)
1. **Vídeo:** `hero.mp4` recortado al tramo 0:00–0:18,32 (18,32 s; termina justo en un corte de plano), H.264 1280×720 a 25 fps, sin audio y con `faststart`. Pasa de 58 s y 6,5 MB a **2,08 MB**. `hero-poster.jpg` regenerado con el primer fotograma del tramo (el letrero), 1280×720 y 93 KB.
2. **SVG:** 6 iconos y 5 ilustraciones con los colores exactos de la paleta; celeste sustituido por verde en `arandanos.svg` y por azul en `forma-naranja.svg`; ids internos con prefijo del archivo (`arandanos-clip-path`…); `data-name`, ids sin uso y `xmlns:xlink` eliminados. Comprobado comparando píxeles antes y después: el dibujo no cambia salvo el color. `logo-vibra.svg` **no se ha tocado**.
3. **Logo de carga** 🤖: `assets/logo/logo-vibra-carga.svg`, en rosa, sin "AÇAÍ CLUB" y con 6 letras separadas (`carga-letra-v`, `-i`, `-b`, `-r`, `-a`, `-exclamacion`).
4. **Iconos nuevos** 🤖: `icon-corazon`, `icon-rayo`, `icon-escudo`, `icon-flor`, `icon-gota` e `icon-estrella` (48×48, naranja). Club reutiliza estrella, rayo y corazón; el aviso de alérgenos usa el escudo. El círculo rosa se pondrá con CSS.
5. **Mapa** 🤖: `mapa-locales.svg`, esquemático (no es el callejero real), con pin naranja para San Andrés y pin azul para La Marina.
6. **Fuentes:** Anton 400 y Red Hat Display 400, 500, 700 y 400 cursiva en woff2 con subconjunto latino (unos 70 KB en total) y sus licencias OFL. Comprobado que no falta ningún carácter del español.
7. **`docs/RECURSOS.md`** rehecho con tamaños, pesos y marcas 🤖.
8. **Hoja de contacto** para la revisión visual: `docs/revisiones/fase-3-recursos.png`.

**Revisión de la parte A** (agente `director`; un commit por punto)
- `logo-vibra.svg` ajustado a `#DE593E` y `#5B6DB0`, con id único `logo-vibra-clip-path`, con el mismo script y la misma comparación píxel a píxel (idéntico a la referencia recoloreada; el control contra el original sin recolorear sale distinto, como debe).
- Pins del mapa numerados: **1** San Andrés y **2** La Marina, con el número dibujado como trazo blanco en una chapa del color del pin.
- `bowl-vegano-azul.webp` y `bowl-vegano-naranja.webp` eliminados de `assets/` (anotado en `docs/RECURSOS.md`, sección "Recursos eliminados").
- Hoja de contacto regenerada (v2).
- Skill `recursos-rendimiento` puesta al día (ya no hay ids repetidos ni recursos "por crear").

**Parte B — HTML**
- **Cómo se repartió el trabajo:** los agentes de `.claude/agents/` no están registrados como tipos de subagente en esta sesión de Claude Code (la sesión arranca fuera de la raíz del repo). Por eso el `director` y el `maquetador-html` fueron **la sesión principal siguiendo sus definiciones y skills**, y el `revisor-qa` se ejecutó como **subagente independiente** con su definición literal, en solo lectura.
- `maquetador-html` (skills `html-accesible`, `recursos-rendimiento` e `identidad-visual`):
  - `index.html`, `carta.html`, `club-vibra.html`, `donde-estamos.html` y `legal.html`, con el enlace "Saltar al contenido", la pantalla de carga (logo de carga en línea, `aria-hidden`), el header y el footer idénticos en las cinco. Sin plantillas: cada página es un HTML completo.
  - Menú con `aria-current="page"` (ninguno en Inicio y Legal) y botón del menú móvil con `aria-expanded="false"`, `aria-controls="menu-movil"` y `hidden` hasta la Fase 6 (sin JS el menú se ve completo).
  - Vídeo del hero con `autoplay muted loop playsinline`, `poster`, `preload="metadata"` y `aria-hidden`, y el botón de pausa con `hidden`.
  - "Crea tu bowl": `<form>` con 3 `<fieldset>`/`<legend>` (radios de tamaño con `data-precio` y `data-incluidos`, 12 checkbox de toppings y 3 de extras) y un `<output aria-live="polite">` para el total.
  - FAQ con `<details>`/`<summary>` (la primera abierta, como en Figma). Franja con la copia en `aria-hidden="true"`.
  - Imágenes con `alt` (vacío en la decoración), `width`/`height` reales y `loading="lazy"` fuera del primer pantallazo.
  - Mapa con la leyenda numerada (1 y 2) en los nombres de los locales.
  - Titulares escritos en minúscula normal en el HTML: las mayúsculas de Anton se pondrán con CSS, para que los lectores de pantalla no deletreen.
  - `css/` (6 archivos) y `js/` (10 módulos) creados vacíos con su comentario de cabecera y enlazados (`<script type="module" src="js/main.js">`).
- **Validación:** el servicio web validator.w3.org respondió con un reto anti-bots (Cloudflare) a partir del segundo envío, así que se usó su mismo motor en local (`vnu.jar` 26.12.12, paquete `vnu-jar`, fuera del proyecto) y, además, `html-validate`. Resultado final: **0 errores y 0 avisos** en las 5 páginas con los dos. En `html-validate` había 2 reglas desactivadas en línea y justificadas: `no-autoplay` (autoplay pedido por Laura) y `wcag/h32` (la calculadora no envía datos). Tras la revisión de Laura solo queda `wcag/h32`, porque el vídeo ya no lleva `autoplay`.
- **Comprobaciones en navegador (Playwright):** sin imágenes rotas, sin ids duplicados, sin anclas ni referencias ARIA rotas, sin errores de consola servido por HTTP.
- **`revisor-qa`:** informe adjunto en el PR. Encontró 3 problemas importantes y 5 menores. Corregidos por el `maquetador-html`:
  - Sin JS, los formularios enviaban el email, el nombre y el mensaje a la URL (`?email=…`), en contra de lo que dice `legal.html`. Ahora los campos no llevan `name` y `forms.js` los leerá por `id`. Comprobado: la URL queda en `index.html?#`.
  - `preload="auto"` → `metadata`.
  - Secciones hero sin `aria-labelledby`. En Club, la newsletter tiene un nombre propio para no repetir "Únete al Club Vibra".
  - El `<output>` decía "elige un tamaño" aunque ya se hubiera elegido. Ahora muestra "—" y su `for` incluye todos los controles.
  - Los añadidos que no estaban registrados pasan a "Desviaciones de Figma" (24–31).
  - Quedan para Laura: el autoplay sin JS y el orden del menú (ver "Pendiente").
- **Tras la revisión de Laura del PR** (`director` y `maquetador-html`):
  - se quitó `autoplay` del vídeo y la regla desactivada que lo acompañaba;
  - se quitaron los 7 comentarios `Texto IA` (Inicio, Carta, Club Vibra y Legal);
  - se actualizaron las skills `html-accesible`, `recursos-rendimiento` y `javascript-animaciones` y la cabecera de `js/video.js`;
  - se añadió al principio de este archivo la sección "Estado actual y cómo continuar", para seguir en una sesión nueva;
  - se volvió a validar: 0 errores y 0 avisos con vnu y con html-validate.
- **Pull request:** [LauraLustres/vibra-acai-club#2](https://github.com/LauraLustres/vibra-acai-club/pull/2), con el informe de `revisor-qa`, los `<title>` y el esquema de encabezados. Sin fusionar: lo revisa y lo fusiona Laura.

### Decisiones
- Alérgenos: aviso general de Figma, sin iconos por bowl; no se dibujan iconos `icon-alergeno-*`.
- Tramo del vídeo: el inicio, porque abre con el letrero de Vibra y recorre el local, la barra y la preparación.
- `logo-vibra.svg` ajustado a la paleta, pins del mapa numerados y `bowl-vegano-*` eliminados (decisiones de Laura en la revisión de la parte A).
- `<title>` de las 5 páginas: los aprobados en la Fase 2, que se enseñan a Laura al cerrar esta fase.
- Respuestas 2, 3 y 4 del FAQ: redactadas por la IA (estaban marcadas como "pendientes de validar por Laura") y **validadas por Laura sin cambios**. La 1 es la de Figma.
- Textos de `legal.html`, aclaraciones de precios y ayudas de "Crea tu bowl": redactados por la IA y **validados por Laura sin cambios**, igual que las respuestas 2–4 del FAQ.
- **3.6 · Orden del menú (decisión de Laura):** en el HTML el logo va primero, seguido del botón del menú móvil y de la lista Dónde estamos, Club Vibra y Carta. Motivos: es el patrón habitual, el orden de tabulación es lógico y el menú móvil es más simple. En escritorio, el CSS lo coloca como en Figma.
- **3.7 · Vídeo del hero sin `autoplay` (decisión de Laura):** lo arranca `video.js` (Fase 6) solo si no hay `prefers-reduced-motion`. Sin JS se ve el poster, así que se cumple WCAG 2.2.2. Se quitó también la regla desactivada `no-autoplay` de html-validate.

### Errores de la IA detectados
- **Comparación de SVG no válida al principio:** el primer test cargaba las imágenes de forma que no se pintaban, así que daba "idénticas" sin comparar nada. El `director` lo detectó, rehízo la prueba comprobando que cada imagen se cargaba y añadió un control (con y sin celeste) que sí detecta diferencias.
- **Icono de flor** con un agujero en el centro; corregido con un círculo central antes del commit.
- **Formularios que filtraban datos a la URL sin JS** (`action="#"` con campos con `name`): lo detectó `revisor-qa`; corregido quitando los `name`.
- **Comentarios de `html-validate` con `--`**: el motor del W3C avisaba de que no son XML válido. Corregido separando la explicación en otro comentario.
- **Primera versión con un botón y un enlace que no estaban en Figma** ("Ver los locales" en Inicio y un enlace en la aclaración de precios): el propio `maquetador-html` los quitó antes del commit para no inventar contenido.

---

## Fase 4 — Diseño CSS

**Fecha:** 13/12/2026 · **Agentes:** la sesión principal coordina (papel de `director`: Git, `PLAN.md` y capturas), `estilista-css` escribe el CSS y `revisor-qa` revisa antes del PR.

### Prompt de Laura (literal)

```text
Hola. Continuamos el proyecto Vibra Açaí Club (PEC 6) en una sesión nueva. La sesión anterior terminó la Fase 3 y he fusionado su PR (#2) en main.

PASO 0 — COMPROBACIÓN (antes de nada)
1. Lee CLAUDE.md y PLAN.md (empieza por "Estado actual y cómo continuar"). Revisa por encima las skills de .claude/skills/ y los agentes de .claude/agents/.
2. Dime si los agentes del proyecto están disponibles como subagentes en esta sesión.
3. Resúmeme en pocas líneas:
   - el estado del proyecto;
   - las decisiones clave que debes respetar (paleta y azul de texto, newsletter opción A, orden del menú, vídeo sin autoplay, precios, alérgenos);
   - qué queda pendiente de decidir.
   Si algo no está claro en la documentación, dímelo: es parte de la evaluación del proceso.
4. Marca la Fase 3 como completada en PLAN.md (en la rama de la Fase 4).

FASE 4 — DISEÑO CSS
Crea la rama fase-4-css desde main. Usa el agente estilista-css para escribir el CSS y revisor-qa antes del PR, con sus skills. Anota en PLAN.md qué agente hizo cada parte.

Objetivo: que las 5 páginas se vean como Figma en escritorio (1280 px). Escribe el CSS mobile-first, como dicen las skills, pero sin cerrar el diseño de móvil y tablet: eso es la Fase 5. Aquí solo hace falta que nada se rompa de forma grave en pantallas pequeñas. Nada de JavaScript en esta fase. Sí entran los hovers, el foco visible y la franja animada, que es CSS puro.

PARTE A — BASE Y MUESTRA
1. Muestra de naranja sobre rosa: prepara una página o captura comparativa con los titulares afectados en #DE593E (original) y en #BC3A20. Guárdala en docs/revisiones/fase-4/. PARA y espera mi elección.
2. Cuando elija: tokens.css, @font-face con precarga de las fuentes, base.css, layout.css y los componentes comunes (header con estado activo, footer, botones píldora con hover y foco, franja animada).
3. Capturas del header, del footer y de los botones en docs/revisiones/fase-4/, junto a su recorte de Figma.
PARA otra vez y espera mi aprobación.

PARTE B — PÁGINAS (cuando apruebe la parte A)
1. El resto de componentes y el CSS de cada página, en el orden Inicio, Carta, Club Vibra, Dónde estamos y Legal. Haz commits por página.
2. Por cada página, una captura a 1280 px junto al frame de Figma en docs/revisiones/fase-4/. Indica sección por sección qué es fiel y qué difiere, y por qué.
3. Registra en "Desviaciones de Figma" todo lo que cambie.
4. Pasa revisor-qa: contraste, foco y ausencia de scroll horizontal a 1280 y 375 px.
5. Abre el PR "Fase 4: diseño CSS" y no lo fusiones.

Antes de escribir CSS, enséñame tu plan para la Fase 4: archivos, orden y dudas sobre Figma. Haz solo el Paso 0 y el plan, y espera mi aprobación.
```

### Prompt 2 de Laura (literal): aprobación del plan

```text
Muy buen resumen. Apruebo el plan de la Fase 4 con estos ajustes:

Documentación: corrige las 6 incoherencias que has encontrado:
- Nombres de clases en css-responsive, según el HTML.
- Naranja sobre marrón: 2,996:1, anotado como excepción de logotipo.
- Desviación 14 sin iconos de alérgenos.
- Símbolo 👀 para "En revisión".
- legal.html en la tabla de <h1>.
- Medidas de botones según las páginas de Figma.
Registra en PLAN.md que las detectó la sesión nueva al leer la documentación.

Dudas:
1, 2 y 3 (colores): no las apruebo todavía. Inclúyelas en la muestra junto con el naranja. Quiero ver, sobre su fondo real y a tamaño real, original frente a propuesta:
  - titulares naranjas sobre rosa: #DE593E frente a #BC3A20;
  - enlaces del menú sobre rosa: #5B6DB0 frente a #3C4A7D;
  - texto pequeño sobre azul: crema frente a blanco;
  - títulos de los pasos de Club sobre azul: rosa frente a rosa claro.
  Pon el ratio de contraste debajo de cada ejemplo. Elegiré cada caso por separado.
3 (CTA de Inicio): de acuerdo, conviértelo en texto grande.
4: de acuerdo. Medidas de botones según las páginas de Figma, y "Cómo llegar" en #3C4A7D.
5: de acuerdo con el cambio de HTML de la newsletter de Club, hecho por maquetador-html, en un commit propio y validando de nuevo.
6: de acuerdo. Franja con pausa en :hover, sin animación con movimiento reducido, y botón de pausa en la Fase 6.
7 y 8: de acuerdo.

Además, añade en PLAN.md un recuento de las desviaciones de Figma agrupadas por motivo (accesibilidad, datos, decisiones de diseño, técnicas). Lo usaré en la comparación final.

Prepara la muestra y PARA.
```

### Prompt 3 de Laura (literal): elección de la muestra

```text
He revisado la muestra a tamaño real. Muy clara, gracias. Decisiones:

Caso 1, titulares naranjas sobre rosa: A, mantenemos #DE593E.
Motivo: coherencia con el logo, que usa exactamente #DE593E desde la Fase 3. Si los titulares usaran otro naranja, la marca tendría dos naranjas distintos. Además, la web real de Vibra usa #F04C31 sobre rosa (2,00:1), así que la marca ya convive con este contraste.
Regístralo en PLAN.md y en la skill identidad-visual como excepción consciente de accesibilidad:
- ratio 2,04:1;
- titulares afectados;
- motivo;
- alternativa descartada: #BC3A20 (3,03:1).
Deja claro que no cumple WCAG AA y que es una decisión mía de identidad visual.
Caso 2, enlaces del menú: B (#3C4A7D).
Caso 3, texto pequeño sobre azul: B (blanco).
Caso 4, títulos de los pasos de Club: B (rosa claro #F0D5E6).

Registra los casos 2, 3 y 4 en PLAN.md como desviaciones aprobadas, con el ratio de antes y de después, y actualiza el recuento por motivos. La muestra se queda en docs/revisiones/fase-4/ como prueba del proceso.

Continúa con la parte A: tokens.css, fuentes, base.css, layout.css y los componentes comunes (header, footer, botones y franja), seguidos de sus capturas junto a Figma. PARA cuando termines la parte A.
```

### Prompt 4 de Laura (literal): aprobación de la parte A

```text
Apruebo la parte A. Las comparativas son muy claras.

Decisiones:
1. Franja: de acuerdo con las 4 copias (1 leída y 3 con aria-hidden), hecho por maquetador-html y validando de nuevo.
2. Subrayado activo: [4 px ].
   - Si 4 px: regístralo como desviación aprobada por visibilidad.
   - En PLAN.md, deja registrado como error de la IA que estilista-css me atribuyó una decisión que no tomé. Lo usaré en la comparación final.
3. Botón "@vibracaiclub": ajústalo al tamaño de Figma, que es más pequeño que el resto de botones. Crea una variante de botón si hace falta.
4. Logo: mantenemos el SVG real de la marca. Regístralo como desviación: el dibujo de Figma era una aproximación.
5. Créditos del footer en crema sólido: de acuerdo, por contraste.

Parte B: empieza por Inicio y PARA cuando la termines, con su captura a 1280 px junto al frame de Figma y la tabla fiel / difiere / por qué. Quiero revisar Inicio antes de que hagas las otras páginas, para corregir pronto los errores que se repitan.
```

### Prompt 5 de Laura (literal): aprobación de Inicio

```text
Apruebo Inicio. La comparativa es muy clara.

Decisiones:
1. Desviaciones 41 a 45: aprobadas.
2. Tamaños de titular: aplica los dos ajustes (172 px el display y 84 px los de sección a 1280 px) y actualiza identidad-visual con las fórmulas nuevas.
3. Frutas flotantes de "Te ofrecemos": el bowl de arriba a la derecha me gusta. La fresa y las bayas de abajo a la izquierda parecen colocadas al azar. Inspírate en la composición de la web original: agrupa las frutas alrededor del titular "TE OFRECEMOS / UNA VIBRA", sin tapar texto. Enséñame una captura de esa sección cuando lo cambies.
4. Comprueba que ningún elemento flotante tapa texto ni provoca scroll horizontal a 1280 ni a 375 px.

Después continúa con Carta, Club Vibra, Dónde estamos y Legal, en ese orden y con un commit por página. Cada página lleva su comparativa a 1280 px y su tabla fiel / difiere / por qué. Aplica lo aprendido en Inicio para no repetir los mismos errores.

Al terminar:
- Pasa revisor-qa.
- Actualiza PLAN.md.
- Abre el PR "Fase 4: diseño CSS" y enséñame el resumen.
No lo fusiones.
```

### Qué hizo la IA

**Paso 0 (sesión principal):**
- 🔍 Leyó `CLAUDE.md`, `PLAN.md`, las 6 skills y los 5 agentes.
- 🔍 Los 5 agentes del proyecto (`director`, `maquetador-html`, `estilista-css`, `desarrollador-js` y `revisor-qa`) **sí están disponibles como subagentes** en esta sesión, abierta en la raíz del repo.
- 🔍 `estilista-css` no tiene Bash: no puede servir la web ni hacer capturas. Las capturas las hace la sesión principal con el Chromium del entorno.
- Marcó la Fase 3 como ✅ y la Fase 4 como 🔄, y quitó de "Pendiente" la fusión del PR de la Fase 3.
- Midió en los frames de Figma el tamaño de los textos (menú, botones) y calculó contrastes para preparar las dudas del plan.
- Presentó el plan de la Fase 4 y 8 dudas sobre Figma. Laura lo aprobó con ajustes (prompt 2).

**Incoherencias de la documentación detectadas por la sesión nueva** al leer `CLAUDE.md`, `PLAN.md` y las skills (sin la conversación anterior). Las corrigió la sesión principal tras el prompt 2:

| # | Incoherencia | Corrección |
|---|---|---|
| 1 | `css-responsive` usaba `.container`, `.section--rosa` y prefijos de página (`.inicio-…`), pero el HTML usa `.contenedor`, `.seccion--rosa`, bloques por sección (`.ofrecemos`, `.crea`…) y `body.pagina-…` | Tabla de archivos y reglas BEM reescritas con los nombres reales del HTML |
| 2 | `identidad-visual` daba naranja sobre marrón como 3,00:1 ("justo en el límite"); el valor exacto es 2,996:1 | Marcado como ✗ para texto; solo se usa en `.pie__marca`, logotipo (excepción de WCAG 1.4.3) con `aria-hidden` |
| 3 | La desviación 14 incluía "iconos de alérgenos", en contra de la decisión de la Fase 3 (solo el aviso general) | Quitados de la desviación 14 |
| 4 | `PLAN.md` usaba 🔍 (símbolo de "observado") para "En revisión"; la skill `git-documentacion` dice 👀 | Corregido al marcar la Fase 3 como ✅; se usa 👀 |
| 5 | La tabla de `<h1>` de `html-accesible` no tenía `legal.html` | Añadido "Información legal" |
| 6 | `identidad-visual` daba botones de 48 / 40 px (los de la guía), pero las páginas de Figma los dibujan de ≈ 56–62 / 47 px con texto Anton de ≈ 24–28 / 20 px | Tabla de botones con las medidas de las páginas y regla de texto ≥ 24 px en los botones normales |

**Muestra de contraste (parte A, paso 1):** `estilista-css` creó `docs/revisiones/fase-4/muestra-contraste.html` con los 4 casos que pidió Laura (original frente a propuesta, fondo y tamaño reales y ratio debajo). La sesión principal midió los tamaños en los frames de Figma, calculó los ratios e hizo la captura `muestra-contraste.png` a 1280 px.

**Parte A, base y componentes comunes (tras el prompt 3):**

| Parte | Agente | Qué hizo |
|---|---|---|
| Precarga de fuentes | `maquetador-html` | Sustituyó el comentario de la Fase 4 por los `<link rel="preload">` de Anton 400 y Red Hat Display 500 en las 5 páginas |
| `tokens.css` | `estilista-css` | Paleta, colores derivados con `color-mix()` (hover un 8 % más oscuro, línea del pie), `--color-foco`, `@font-face` de los 5 woff2 con `font-display: swap`, escala con `clamp()`, espacios, `--gutter` (provisional en móvil y tablet), radios, duraciones y curvas, `z-index` y altura del header |
| `base.css` | `estilista-css` | Reset, tipografía, enlaces, foco visible, `.skip-link`, `.visually-hidden`, `scroll-padding-top` para las anclas, pantalla de carga oculta salvo con `data-carga="activa"` y el único bloque con `!important` (movimiento reducido) |
| `layout.css` | `estilista-css` | `.contenedor` de 1120 px y fondos `.seccion--rosa`, `--crema`, `--azul` (texto pequeño en blanco) y `--naranja` |
| `components.css` (comunes) | `estilista-css` | Header sticky con rejilla y `subgrid`; estado activo (píldora naranja en Carta, subrayado naranja en Club y Dónde); botones `.boton`, `--acento` y `--pequeno` con hover (−4° y un 8 % más oscuro) y foco; franja con `@keyframes` solo sin movimiento reducido y pausa con `:hover`; footer |
| `muestra-componentes.html` | `estilista-css` | Página interna con los botones sobre sus fondos reales, para capturarlos |
| Medidas, capturas y comprobación | Sesión principal | Medió header, footer y franja en los frames de Figma para el encargo. Hizo las capturas a 1280 px con Chromium (normal, hover y foco) y las comparativas `comparacion-header.png`, `-footer.png`, `-botones.png` y `-franja.png`. Validó el HTML (0 errores) y comprobó a 375 px que no hay scroll horizontal |

🔍 **Comprobado en el navegador (1280 px):**
- El header mide 182 px, como en Figma. El footer mide 396 px (Figma: 400).
- Los botones normales miden 60 px de alto con texto de 28 px, y "Cómo llegar" 47 px con texto de 20 px.
- Las 5 páginas no tienen scroll horizontal ni a 1280 ni a 375 px.
- Con movimiento reducido, la franja no se anima y los botones no giran.
- La pantalla de carga no aparece salvo con `data-carga="activa"`.
- No hay ningún hex fuera de `tokens.css`.

🔍 El validador de CSS del W3C marca un error en `layout.css`: `width: min(100% - 2 * var(--gutter), …)`. Es un falso positivo: el validador no entiende `min()` con `var()`; el CSS es válido y Chromium lo aplica.

**Parte B · Inicio (tras el prompt 4):**

| Parte | Agente | Qué hizo |
|---|---|---|
| Franja con 4 copias | `maquetador-html` | 4 copias idénticas en `.franja__pista` (1 leída y 3 con `aria-hidden`) y un comentario que lo explica. Validado: 0 errores |
| `.boton--compacto` | `estilista-css` | Variante de 56 px de alto y texto de 24 px para "@vibracaiclub"; añadió la clase en `index.html` y `donde-estamos.html` (validados: 0 errores) |
| Componentes compartidos | `estilista-css` | `.card-bowl`, `.precios`, `.icono-circulo`, `.formulario` (casilla propia con modo de alto contraste), `.newsletter`, `.galeria` y `.pin-numero`, en `components.css` |
| CSS de Inicio | `estilista-css` | Hero, Te ofrecemos, flotantes, Bowls, Beneficios, CTA, Dónde estamos (resumen), Buena vibra y ajustes de galería y newsletter, en `pages.css` |
| Medidas, capturas y correcciones | Sesión principal | Midió las secciones en el frame de Figma para el encargo. Hizo 4 rondas de captura y comparación a 1280 px y devolvió los ajustes: tamaño del título del CTA (≈ 110 px), título de la galería (66 px), newsletter en una línea, interlineado de Buena vibra e ilustración del CTA. Comprobó el contraste de las 29 combinaciones de texto de la página y la ausencia de scroll a 375 px. Hizo la comparativa `comparacion-inicio.png` |

🔍 **Comprobado en el navegador (1280 px):**
- Sin scroll horizontal a 1280 ni a 375 px, y sin errores en la consola.
- **Contraste:** de las 29 combinaciones de texto, solo fallan los 3 tamaños de titular naranja sobre rosa de la excepción consciente E1 (2,04:1). Todo lo demás cumple AA.
- **Alturas de sección frente a Figma:**

  | Sección | Web | Figma |
  |---|---|---|
  | Header | 182 | 182 |
  | Hero | 965 | 969 |
  | Te ofrecemos | 905 | 950 |
  | Bowls | 884 | 829 |
  | Beneficios | 694 | 700 |
  | CTA | 620 | 620 |
  | Dónde estamos | 802 | 800 |
  | Buena vibra | 822 | 820 |
  | Galería | 638 | 640 |
  | Franja | 80 | 80 |
  | Newsletter | 454 | 460 |
  | Footer | 396 | 400 |

**Comparación sección por sección** (`docs/revisiones/fase-4/comparacion-inicio.png`):

| Sección | Fiel a Figma | Difiere | Por qué |
|---|---|---|---|
| Header | Medidas, posiciones y píldora | Enlaces en `#3C4A7D` y logo real | Desviaciones 32 y 39 |
| Hero | Titular de 172 px centrado y caja de 1248 × 640 px con 16 px de margen | Vídeo (poster sin JS) en lugar de imagen | Desviación 13 |
| Te ofrecemos | Titular en 3 líneas (102 / 102 / 172 px), párrafo de 340 px y 3 fotos de 200 px (rectángulo, círculo y rectángulo) | 45 px más baja. Coma en "un espacio, un sabor,". Fotos dentro del contenedor (en Figma se salían 15 px). Frutas flotantes y bowl recortado | Desviaciones 26 y 14; la posición de los flotantes es una 💡 propuesta pendiente de revisar |
| Bowls | Titular, fila de precios a 300 px, 5 cards de 205 × 246 px | 55 px más alta: aclaración de precios y texto de 15–16 px. Nombres en `#3C4A7D` | Desviaciones 27, 41 y 43 |
| Beneficios | Titular, 5 columnas de 224 px e iconos en círculo de 72 px | Textos en blanco opaco (en Figma, crema con transparencia) | Desviación 33 |
| CTA | Titular de ≈ 110 px en 2 líneas, botón y alto de 620 px | Subtítulo a 24 px. La ilustración (SVG real) tiene otra composición: las piezas están más juntas | Desviación 35; desviación 45 (💡 propuesta) |
| Dónde estamos | Titular, mapa de 680 × 500 px, columna de 380 px y líneas punteadas | Nombres completos con número de pin y horarios | Desviaciones 9, 24 y 29 |
| Buena vibra | Imagen de 520 × 640 px, titular en 2 líneas con interlineado amplio y 2 párrafos | Texto de 16 px (Figma ≈ 14) | Desviación 41 |
| Galería | Titular de 66 px en una línea, 4 fotos de 262 × 301 px y botón compacto | — | — |
| Franja | 80 px y Anton de 34 px crema sobre azul | Animada, se pausa con el ratón y queda quieta con movimiento reducido | Desviaciones 14 y 37 |
| Newsletter | 2 columnas, titular en una línea, campo de 66 px, casilla y botón | Bordes del campo y de la casilla en `#3C4A7D`. El campo termina en 1200 (Figma: 1229) | Desviación 42; contenedor |
| Footer | Ver la parte A | — | Desviaciones 39 y 40 |

💡 **Cambios en tokens ya aprobados, pendientes de Laura:**
- `--fs-display`: la skill decía `clamp(3.5rem, 12vw, 10.75rem)`, que a 1280 px da 153,6 px y no 172. `estilista-css` lo cambió a `13.44vw` (172 px a 1280).
- `--fs-h2`: `6.5vw` da 83,2 px en lugar de 84. Propuesta: `6.5625vw`. No está aplicada.

**Parte B · Carta (tras el prompt 5):**

| Parte | Agente | Qué hizo |
|---|---|---|
| Componentes | `estilista-css` | `.bowls` pasa a `components.css` (lo comparten Inicio y Carta); variante `.bowls--carta`; `.paso` (fieldset con insignia y título), `.opcion-tamano`, `.opcion-check`, `.fila-precio` e `.icono-circulo--crema`. La casilla de la newsletter se reutiliza en toppings y extras |
| CSS de Carta | `estilista-css` | Crea tu bowl (titular de 150 px, intro, 3 pasos, ilustración y bloque del total), Nuestros bowls, Alérgenos y CTA del Club, en `pages.css`. Tokens nuevos: `--fs-hero-pagina` (150 px, también para Club), tamaños de paso, opción y fila, y medidas de columnas |
| Medidas, captura y comprobaciones | Sesión principal | Midió el frame de Figma para el encargo, propuso el aspecto de los controles (💡 desviación 46) y del total, hizo la captura y la comparativa `comparacion-carta.png`, el escaneo de contraste y la comprobación a 375 px |

🔍 **Comprobado en el navegador:**
- Sin scroll horizontal a 1280 ni a 375 px y sin errores en la consola. A 375 px los tamaños, toppings y extras se apilan en una columna y nada se sale.
- **Contraste:** solo falla "Alérgenos e información nutricional" (naranja sobre rosa, 2,04:1), que es la excepción E1. Todo lo demás cumple AA.
- **Texto de menos de 16 px:** las notas de los tamaños, las ayudas de cada paso, el desglose del total, la aclaración de precios, ingredientes y nutrientes van a 15 px, como los textos de detalle de la desviación 41.
- **Alturas frente a Figma:** header 182 / 182; Crea tu bowl 1911 / 1652; Nuestros bowls 1343 / 641; Alérgenos 360 / 360; CTA 420 / 420; footer 396 / 400.

**Comparación sección por sección** (`docs/revisiones/fase-4/comparacion-carta.png`):

| Sección | Fiel a Figma | Difiere | Por qué |
|---|---|---|---|
| Header | Medidas y píldora activa en Carta | Píldora naranja (Figma: azul), enlaces en `#3C4A7D` y logo real | Decisión de la Fase 1; desviaciones 32 y 39 |
| Crea tu bowl | Titular de 150 px en 2 líneas, insignias de 60 × 48, títulos de paso de 40 px, tamaños en 2 columnas con línea punteada, toppings en 3 columnas, extras en 2 columnas e ilustración a la derecha de los tamaños | 259 px más alta: intro, ayuda en cada paso y bloque del total. Tamaños con un radio visible y toppings y extras con casilla cuadrada. Mediano 2 y Grande 3 toppings, extras con precio y "Topping extra" como fila informativa | Desviaciones 6, 7 y 28; controles: 💡 desviación 46 (propuesta) |
| Nuestros bowls | Titular de 76 px, columnas de 352 px, imagen de 352 × 282 y nombres en azul | 5 bowls en 2 filas (Figma: 3), fotos reales, fila de precios y aclaración | Desviaciones 8 y 27 |
| Alérgenos | Alto de 360 px, icono en círculo crema de 72 px, titular de 44 px y texto | Texto en `#3C4A7D` | Regla del azul para texto pequeño |
| CTA del Club | Titular crema centrado, botón azul y alto de 420 px | — | — |
| Footer | Ver la parte A | — | Desviaciones 39 y 40 |

💡 **Decisiones de `estilista-css`** (suyas, no de Laura): extras con columnas de 425 px (Figma 420) para compartir el token de los tamaños; la ilustración del paso 1 se oculta por debajo de 64em; el total usa `--fs-price` (28 px a 1280).

**Parte B · Club Vibra (tras el prompt 5):**

| Parte | Agente | Qué hizo |
|---|---|---|
| HTML de la newsletter | `maquetador-html` | Sacó el `<h2>` de la tarjeta, envolvió la intro y el formulario en `.newsletter__tarjeta` y cambió el botón a `.boton` (azul). Commit propio; validado: 0 errores |
| Componentes | `estilista-css` | Variante `.newsletter--tarjeta` (opción A), `.paso__numero--naranja` y `.faq` (`details` sin marcador nativo, "+" y "−" propios con alternativa en alto contraste, separador discontinuo) |
| CSS de Club | `estilista-css` | Hero con la tarjeta de socio girada −5° (−3° en móvil), Ventajas, Cómo funciona, newsletter y FAQ, en `pages.css`. Tokens nuevos: `--fs-h2-club` (80 px), `--fs-intro-hero`, `--fs-ventaja-titulo`, `--fs-paso-club-titulo`, `--fs-tarjeta-marca` y medidas de la rejilla de 1000 px |
| Medidas, captura y correcciones | Sesión principal | Midió el frame (titulares de 150, 80, 80, 76 y 84 px; rejilla de 3 columnas de 384 px desde x 140), propuso la tarjeta de socio y la tarjeta de la newsletter, hizo la comparativa `comparacion-club-vibra.png` y detectó en el navegador que el paso 1 quedaba 6 px más bajo que los otros dos (corregido por `estilista-css`) |

🔍 **Comprobado en el navegador:**
- Sin scroll horizontal a 1280 ni a 375 px (la tarjeta girada no desborda) y sin errores en la consola.
- **Contraste:** solo falla el titular del hero, "Únete al Club Vibra" (naranja sobre rosa, 2,04:1), que es la excepción E1. "Vibra!" de la tarjeta de socio (naranja sobre azul, 1,32:1) es el logotipo dentro de una tarjeta decorativa con `aria-hidden`, como en Figma. Se trata como el logotipo del footer, no como texto.
- **Alturas frente a Figma:** header 182 / 182; hero 730 / 728; Ventajas 700 / 700; Cómo funciona 620 / 620; newsletter 562 / 460; FAQ 681 / 720; footer 396 / 400.

**Comparación sección por sección** (`docs/revisiones/fase-4/comparacion-club-vibra.png`):

| Sección | Fiel a Figma | Difiere | Por qué |
|---|---|---|---|
| Header | Medidas y subrayado activo en Club Vibra | Subrayado de 4 px, enlaces en `#3C4A7D` y logo real | Desviaciones 38, 32 y 39 |
| Hero | Titular de 150 px en 2 líneas, intro, botón y tarjeta de socio girada a la derecha | "Club member" y el número de la tarjeta en blanco (Figma: crema) | Texto pequeño sobre azul: desviación 33 |
| Ventajas | Titular de 80 px centrado, 3 columnas e iconos en círculo de 72 px | Títulos y textos en `#3C4A7D`; texto a 15 px | Regla del azul para texto pequeño; desviación 41 |
| Cómo funciona | Titular crema de 80 px, 3 pasos en x 140 / 524 / 908 e insignias naranjas | Títulos de paso en rosa claro y texto en blanco | Desviaciones 34 y 33 |
| Newsletter | Fondo naranja, titular de 76 px, intro a la izquierda y formulario a la derecha con el campo en x ≈ 700 | Titular en crema (Figma: azul); intro y formulario dentro de una tarjeta crema; 102 px más alta | Desviación 2 (opción A) |
| FAQ | Titular de 84 px, preguntas en Anton de 34 px, la primera abierta, "+" y "−" a la derecha y separadores discontinuos | Separadores e iconos en `#3C4A7D`; 39 px más baja | Desviación 42 (mismo criterio de 1.4.11) |
| Footer | Ver la parte A | — | Desviaciones 39 y 40 |

**Parte B · Dónde estamos (tras el prompt 5):**

| Parte | Agente | Qué hizo |
|---|---|---|
| Componentes | `estilista-css` | `.card-local` (imagen de 380 × 200, nombre con número de pin, dirección, horario y botón pequeño) y `.formulario__input--area` |
| CSS de Dónde estamos | `estilista-css` | Hero con el titular de 190 px en una línea que sale 20 px por cada lado del contenedor, como en Figma (`overflow: clip` en la sección, para que no haya scroll); Locales (mapa de 700 px y columna de tarjetas de 380 px); Contacto (texto y formulario en 2 columnas); rellenos propios de la galería. Tokens nuevos: `--fs-hero-donde`, `--fs-h2-contacto`, `--fs-local` y medidas de columnas y campos |
| Medidas, captura y correcciones | Sesión principal | Midió el frame (titulares de 190, 96, 36 y 66 px), propuso el tamaño del mapa (💡 desviación 47), hizo la comparativa `comparacion-donde-estamos.png` y devolvió 3 correcciones: alto del hero (error de medida suyo), "Escríbenos" partido en "ESCRÍBENO / S" y enlace de Instagram demasiado pequeño. Comprobó la página a 1024 px |

🔍 **Comprobado en el navegador:**
- Sin scroll horizontal a 1280, 1024 ni 375 px y sin errores en la consola.
- **Contraste:** solo fallan "Dónde estamos" y "Escríbenos" (naranja sobre rosa, 2,04:1), los dos de la excepción E1. Todo lo demás cumple AA.
- **Alturas frente a Figma:** header 182 / 182; hero 463 / 468; Locales 947 / 900; Contacto 554 / 530; galería 646 / 640; footer 396 / 400.

**Comparación sección por sección** (`docs/revisiones/fase-4/comparacion-donde-estamos.png`):

| Sección | Fiel a Figma | Difiere | Por qué |
|---|---|---|---|
| Header | Medidas y subrayado activo en Dónde estamos | Subrayado de 4 px, enlaces en `#3C4A7D` y logo real | Desviaciones 38, 32 y 39 |
| Hero | Titular de 190 px en una línea, que se sale del contenedor como en Figma, e intro centrada | Intro en `#3C4A7D` | Regla del azul para texto pequeño |
| Locales | Mapa a la izquierda, tarjetas de 380 px con imagen de 380 × 200, nombre de 36 px y botón "Cómo llegar" | Mapa ilustrado real de 700 × 515 (en Figma, un marcador de 700 × 760); nombres completos con número de pin y horario; 47 px más alta | 💡 Desviación 47 (propuesta); desviaciones 9, 24 y 29 |
| Escríbenos | Titular de 96 px, texto y enlace a la izquierda, formulario de 562 px a la derecha con campos de 58 px y mensaje de 132 px | Bordes en `#3C4A7D`; enlace subrayado; 24 px más alta | Desviación 42; WCAG 1.4.1 |
| Galería | Titular de 66 px, 4 fotos de 300 px y botón compacto | Fotos reales | — |
| Footer | Ver la parte A | — | Desviaciones 39 y 40 |

**Parte B · Legal (tras el prompt 5):**

Legal **no tiene frame en Figma**. El estilo es una 💡 propuesta de la sesión principal para Laura, coherente con las demás páginas y sin componentes nuevos.

| Parte | Agente | Qué hizo |
|---|---|---|
| Propuesta de estilo | Sesión principal | Hero rosa con el titular naranja de 84 px, intro e índice de anclas centrados y subrayados; contenido sobre crema en una columna de lectura de 720 px; títulos de apartado en Anton naranja de 44 px (3,05:1 sobre crema, texto grande); separadores discontinuos como los del FAQ |
| CSS de Legal | `estilista-css` | Bloque "Legal" de `pages.css` y 3 tokens: `--lh-lectura` (1,6), `--ancho-lectura` (720 px) y `--ancho-intro-legal` (640 px). Decisiones suyas: columna centrada en el eje del hero, hover del índice con un subrayado de 4 px y 24 px entre título y párrafo |
| Captura y corrección | Sesión principal | Captura a 1280 y a 375 px (`legal-1280-375.png`). Detectó que el titular salía a 172 px (los `h1` toman `--fs-display` en `base.css`, y `estilista-css` había dado por hecho que heredaba `--fs-h2`). Corregido |

🔍 **Comprobado en el navegador:** sin scroll horizontal a 1280 ni a 375 px y sin errores en la consola. Contraste: solo falla "Información legal" (naranja sobre rosa, 2,04:1).

⚠️ **Pendiente de Laura:** "Información legal" no está en la lista de la excepción E1. Hay que decidir si se añade (coherencia con los demás heros) o si va en `#3C4A7D` (4,62:1). El color está en una sola regla, `.hero-legal__titulo`.

**Revisión de `revisor-qa` antes del PR:**

🔍 Lo que revisó a 1280 y 375 px (y, como información, a 768 y 1024):
- contraste de todo el texto y de los límites de los controles;
- foco y orden de tabulación de las 5 páginas;
- scroll horizontal;
- movimiento reducido;
- validación de HTML y CSS;
- reglas de las skills;
- consola.

Todo cumple, salvo la excepción E1 (aprobada) y "Información legal" (pendiente de Laura). El HTML valida sin errores. El CSS da 3 falsos positivos de vnu con `min()` y `var()`.

| # | Hallazgo | Gravedad | Qué se hizo |
|---|---|---|---|
| H1 | Club: scroll horizontal entre ≈ 1010 y 1180 px por las columnas fijas de Cómo funciona | Importante | Columnas fluidas entre 64em y 80em, y las de Figma desde 80em. 🔍 Sin scroll a 375, 768, 1024, 1100, 1180 ni 1280 px |
| H2 | El foco del `summary` del FAQ pisaba la respuesta abierta | Menor | `outline-offset: -3px` solo en `.faq__pregunta` |
| H3 | Inicio: "Únete al Club Vibra" de la newsletter no cabe en su columna a 1024 px (sin scroll ni solape) | Menor | Pendiente para la Fase 5 |
| H4 | "Información legal": naranja sobre rosa, fuera de la lista de E1 | Para decidir | Pendiente de Laura |
| H5 | Dos tokens en la misma línea de `tokens.css` | Menor | Separados |
| H6 | Cambios sin commit | Información | Ya estaban en commits cuando terminó la revisión |

Por el modo de ahorro que pidió Laura, la sesión principal aplicó directamente las correcciones de H1, H2 y H5 (3 reglas de CSS), en lugar de encargárselas a `estilista-css`.

### Qué revisó o corrigió Laura
- Aprobó el plan de la Fase 4 y pidió corregir las 6 incoherencias de la documentación.
- **Dudas 1, 2 y 3 (colores): no las aprobó todavía.** Pidió verlas en la muestra junto con el naranja, original frente a propuesta y con el ratio debajo, para elegir cada caso por separado.
- Pidió un recuento de las desviaciones de Figma agrupadas por motivo.
- **Revisó la muestra a tamaño real y eligió caso por caso (prompt 3):**
  - Caso 1, titulares naranjas sobre rosa: **A, se mantiene `#DE593E`** como excepción consciente de accesibilidad (ver "Excepciones conscientes de accesibilidad").
  - Caso 2, enlaces del menú: **B, `#3C4A7D`**.
  - Caso 3, texto pequeño sobre azul: **B, blanco**.
  - Caso 4, títulos de los pasos de Club: **B, rosa claro `#F0D5E6`**.
  - La muestra se queda en `docs/revisiones/fase-4/` como prueba del proceso.
- **Aprobó la parte A (prompt 4)** con estas decisiones:
  - Franja con 4 copias (1 leída y 3 con `aria-hidden`), hecha por `maquetador-html` y validada de nuevo (0 errores).
  - Subrayado del estado activo de 4 px, por visibilidad (desviación 38).
  - Botón "@vibracaiclub" al tamaño de Figma, más pequeño que el resto: variante `.boton--compacto`.
  - Logo: se mantiene el SVG real de la marca; el dibujo de Figma era una aproximación (desviación 39).
  - Créditos del footer en crema sólido, por contraste (desviación 40).
- **Aprobó Inicio (prompt 5):**
  - Desviaciones 41 a 45 aprobadas.
  - Tamaños de titular corregidos: `--fs-display` a `13.44vw` (172 px) y `--fs-h2` a `6.5625vw` (84 px). La skill `identidad-visual` recoge las fórmulas nuevas.
  - Frutas flotantes: se queda el bowl de arriba a la derecha. Pidió agrupar la fresa y las bayas alrededor del titular, inspirándose en la composición de la web original, porque "parecen colocadas al azar".

### Decisiones
- **CTA de Inicio:** "Échale un ojo a nuestra carta completa" pasa a texto grande (desviación 35).
- **Botones:** medidas de las páginas de Figma, no de la guía; "Cómo llegar" con fondo `#3C4A7D` (desviación 36).
- **Newsletter de Club:** `maquetador-html` saca el `<h2>` de la tarjeta y pone el botón azul, en un commit propio y validando de nuevo el HTML.
- **Franja:** pausa con `:hover`, sin animación con movimiento reducido y botón de pausa en la Fase 6 (desviación 37).
- **Header:** el logo se centra con una rejilla con `subgrid`, sin tocar el HTML. Orden de tabulación: logo → Dónde estamos → Club Vibra → Carta.
- **Frame de Inicio:** mide 1366 px con una franja negra; se compara solo el área de 1280 px.
- **Muestra de contraste:** caso 1 sin cambio (excepción consciente, decisión de identidad visual de Laura); casos 2, 3 y 4 con la propuesta (desviaciones 32, 33 y 34 aprobadas). Se actualizaron `identidad-visual` (tabla de contrastes, sección de la excepción y tabla 7), `revisor-qa` (cómo informar de la excepción) y el resumen de `CLAUDE.md`.
- 🔍 Dato comprobado: el naranja de la web real, `#F04C31`, da **1,97:1** sobre rosa según el cálculo WCAG (Laura lo citó como 2,00:1; la conclusión no cambia).

### Errores de la IA detectados
- **La sesión principal midió mal el alto del hero de Dónde estamos**: tomó 650 px desde la parte de arriba del header (y 46) en lugar de desde su final (y 228); el valor real es 468 px. Lo detectó ella misma en la comparativa y `estilista-css` lo corrigió.
- **`estilista-css` afirmó sin comprobarlo que el titular de Legal heredaba `--fs-h2`.** En realidad salía a 172 px, porque es un `h1`. La sesión principal lo detectó en la captura. Es el mismo patrón que en las demás páginas: el agente no puede ver el navegador, así que cada informe se contrasta con una captura antes del commit.
- **`estilista-css` atribuyó a Laura una decisión que no había tomado.** En su informe de la parte A escribió que el subrayado activo de 4 px era "como pidió Laura". En realidad lo propuso la sesión principal en el encargo (en Figma mide 2 px), y Laura no lo había decidido. Lo detectó la sesión principal al revisar el informe. Laura lo aprobó después (desviación 38), pero se registra como error de atribución. Desde entonces, los encargos a los agentes piden atribuir cada decisión a quien la tomó, y decir si no se sabe.
- **La primera versión de la muestra de contraste** partía "Dónde estamos" (192 px) en dos líneas y "Únete al Club Vibra" (150 px) en tres, por usar el contenedor de 1120 px. En Figma, el primero se sale del contenedor (≈ 1160 px) y el segundo ocupa unos 640 px. La sesión principal lo detectó en la captura y lo corrigió antes del commit.

---

## Fase 5 — Responsive

**Modo ahorro** (pedido por Laura): una ronda de capturas por página, sin `revisor-qa` hasta la Fase 7, informes cortos y una línea por cambio.

### Prompt de Laura (literal)
> Frutas flotantes de "Te ofrecemos": agrúpalas alrededor del titular, como en la web original, sin tapar texto ni provocar scroll horizontal. No hace falta que me enseñes captura. […] el resto que me dice ok. He fusionado el PR de la Fase 4. FASE 5 — RESPONSIVE. Rama fase-5-responsive. Sigue en MODO AHORRO. 1. Propuesta en TEXTO, sin capturas: una lista corta por página de cómo se reorganiza cada sección en móvil (375 px) y en tablet (768 px): menú hamburguesa; cards de bowls; beneficios; mapa; formularios; footer. Basa la propuesta en la web original, que ya analizaste. PARA y espera mi aprobación. 2. Cuando apruebe: implementa en css-responsive con los puntos de corte de la skill; comprueba a 320, 375, 768, 1024 y 1280 px […]; una sola captura por página a 375 px; el menú móvil se queda solo maquetado (JS en la Fase 6); abre el PR "Fase 5: responsive" y no lo fusiones.

### Registro
- Laura aprobó el resto del PR de la Fase 4 (desviaciones 46 y 47, "Información legal" y el estilo de Legal) con un "ok" general y lo fusionó.
- Flotantes: ya agrupados alrededor del titular en la Fase 4 (commit tras el prompt 5); en esta fase se revisa su visibilidad entre 1024 y 1279 px.

- Laura aprobó la propuesta de responsive (prompt: "si").
- Sesión principal (sin subagentes, por el modo ahorro): menú móvil maquetado en `components.css` (bloque 19; se activa cuando menu.js quite `hidden` al botón y cambie `aria-expanded`).
- Sesión principal: bloque "Fase 5 — Responsive" al final de `pages.css` (botones a todo el ancho, vídeo 4:5, beneficios en 1 columna, toppings en 2 y footer en 1 columna en móvil; bowls en 2, beneficios 3 + 2, tamaños en 2, Club en 3 y locales en 2 en tablet).
- Tokens: `--alto-cabecera-movil`, `--fs-menu-movil` y márgenes laterales de 20 / 40 / 80 px aprobados.
- 🔍 Comprobado a 320, 375, 768, 1024 y 1280 px en las 5 páginas: sin scroll horizontal, sin titulares cortados y campos de al menos 44 px de alto. Menú simulado abierto y cerrado a 375 px.
- Capturas a 375 px en `docs/revisiones/fase-5/`.

## Fase 6 — JavaScript e interacciones

**Modo ahorro.** Agente: `desarrollador-js`.

### Prompt de Laura (literal, resumido en lo largo)
> vale, todo bien. corrige: en la parte de arriba hay una franja en marrón en el header de todas las páginas quitalo o ponlo del rosa del header para que no se note. cuando corrijas eso: He fusionado el PR de la Fase 5. FASE 6 — JAVASCRIPT E INTERACCIONES. Rama fase-6-javascript. MODO AHORRO. Usa desarrollador-js. […] IMPRESCINDIBLE: 1. Menú móvil […] 2. Pantalla de carga […] 3. Vídeo […] 4. Botón de pausa de la franja. 5. Validación de los 3 formularios […] 6. Calculadora de "Crea tu bowl" […] SI QUEDA MARGEN: 7. Entrada del hero tras la carga y titulares palabra a palabra. 8. Imágenes que se descubren al aparecer, con IntersectionObserver. […] Abre el PR "Fase 6: JavaScript" y no lo fusiones.

### Registro
- Barra superior del header: de marrón a rosa (no se nota y el alto no cambia). Desviación 48.
- `desarrollador-js`: loader.js con script en línea en el `<head>` (una vez por sesión, ≤ 2 s, nunca con movimiento reducido, retirada de seguridad a los 2,5 s).
- `desarrollador-js`: menu.js (aria-expanded, icono abrir/cerrar, foco atrapado, Esc, cierre al pasar a escritorio).
- `desarrollador-js`: video.js (play solo sin movimiento reducido, botón visible) y franja.js nuevo (botón de pausa, WCAG 2.2.2).
- `desarrollador-js`: forms.js (validación accesible y éxito simulado en los 3 formularios) y bowl-builder.js (total en vivo con aria-live).
- `desarrollador-js`, con margen: hero.js (entrada del hero) y reveal.js (titulares `h2` palabra a palabra e imágenes con IntersectionObserver). Sin hacer: accordion.js y parallax.js.
- 🔍 Sesión principal: HTML válido en las 5 páginas y consola sin errores a 375 px, con y sin movimiento reducido.
- Error de la IA: el primer commit de JS importa franja.js, que llega 3 commits después (solo los commits intermedios quedan incompletos).
- Laura aprobó los textos de los formularios y pidió que no haya botón de pausa en el vídeo.
- Corrección (sesión principal, modo ahorro): 🔍 causa común de "el vídeo no arranca, los titulares no se animan y la carga sale en cada página": al abrir la web con doble clic (`file://`) el navegador bloquea los módulos JS. Los módulos pasan a scripts clásicos con `defer` y espacio `window.Vibra`.
- Vídeo: `autoplay` en el HTML, reproducción continua también con movimiento reducido y sin botón de pausa (decisión de Laura; excepción E2).
- Pantalla de carga: solo en la primera visita (`localStorage`, la marca se guarda en el script del `<head>`), no en cada pestaña.
- Titulares: animación al hacer scroll también en los `h1` de las páginas interiores; los que quedan por encima tras un salto se muestran sin animar.
- parallax.js: frutas y bowl de "Te ofrecemos" suben al pasar la sección (como máximo 60 px). 🔍 Sin tapar el titular en ningún punto del scroll a 1280 px.
- Pantallas grandes: desde 1280 px, `html { font-size: max(100%, min(1.25vw, 1.5em)) }`; todo el diseño en rem crece en proporción (contenedor de 1680 px a 1920). Desviación 50.
- 🔍 Comprobado: `file://` funciona (vídeo, titulares, sin carga repetida); consola sin errores y sin scroll horizontal a 320, 375, 768, 1024 y 1280 px; HTML válido.
- 💡 Pendiente de Laura: estilo del botón de pausa de la franja (desviación 49) y palabra a palabra en todos los titulares.

## Desviaciones de Figma

Registro acumulado de todo lo que la web hará distinto a Figma y por qué.

| # | Desviación | Motivo | Fase | Estado |
|---|---|---|---|---|
| 1 | `--color-azul-texto: #3C4A7D` para el texto pequeño azul | **Accesibilidad:** `#5B6DB0` da 2,68:1 sobre rosa y 4,01:1 sobre crema; `#3C4A7D` da 4,62:1 y 6,92:1 | 1 | ✅ Aprobada |
| 2 | Newsletter de Club, opción A: fondo naranja y contenido en una tarjeta crema (titular crema 3,05:1 al ser texto grande, texto `#3C4A7D` sobre crema 6,92:1, botón azul) | **Accesibilidad:** en Figma era azul sobre naranja, 1,32:1 | 1 | ✅ Aprobada |
| 3 | Titulares naranjas sobre rosa: se proponía `#BC3A20` (3,03:1) | **Accesibilidad:** 2,04:1, por debajo de 3:1 | 4 | ❌ Descartada: Laura mantiene `#DE593E` como excepción consciente (ver abajo) |
| 4 | Botón pequeño con fondo `#3C4A7D` | **Accesibilidad:** crema sobre azul da 4,01:1 y el texto de menos de 24 px necesita 4,5:1 | 2 | ✅ Aprobada |
| 5 | Estado activo de Carta: píldora naranja | Figma no lo diferenciaba | 1 | ✅ Aprobada |
| 6 | "Crea tu bowl": Mediano con 2 toppings y Grande con 3 | En Figma estaban invertidos (3 y 2); se corrige con el dato real | 1 | ✅ Aprobada |
| 7 | Extras con precio: +0,90 / +1,50 / +2,00 / +2,40 € | En Figma eran "+ X,XX €" | 1 | ✅ Aprobada |
| 8 | Carta con los 5 bowls y su precio (Figma: 3 y sin precio), y un texto que aclara los dos productos | Coherencia con Inicio y con la guía (card ×5) | 1 | ✅ Aprobada |
| 9 | Locales "Açaí Club · San Andrés" y "Take Away · La Marina", con horarios | Combinan Figma y los datos reales | 1 | ✅ Aprobada |
| 10 | "Av. Montoto" en todas las páginas | Figma tenía "Montouto" en Dónde estamos | 1 | ✅ Aprobada |
| 11 | Mapa ilustrado con 2 pins | Figma tenía un pin para dos locales | 1 | ✅ Aprobada |
| 12 | Toppings con casillas de selección múltiple, en un formulario real | La calculadora necesita poder elegir varios (Figma dibujaba círculos de tipo radio) | 1 | ✅ Derivada de la decisión 8 |
| 13 | Hero de Inicio con vídeo y botón de pausa | Figma tenía una imagen; el botón cumple WCAG 2.2.2 | 1 | ✅ Aprobada |
| 14 | Animaciones y elementos de la web real: frutas flotantes, bowl recortado, entrada del hero, titulares, imágenes, píldora con giro, header sticky y franja animada (sin iconos de alérgenos: en la Fase 3 se decidió usar solo el aviso general) | Decisión de Laura en la Fase 1 | 1 | ✅ Aprobada (corregida en la Fase 4) |
| 15 | Pantalla de carga | Requisito de la PEC, inspirada en la original | 1 | ✅ Aprobada |
| 16 | Colores de los SVG ajustados a la paleta y sin celeste | Coherencia con la guía | 1 | ✅ Aprobada |
| 17 | Iconos nuevos dibujados por la IA | Faltaban recursos | 1 | ✅ Aprobada |
| 18 | Footer: "Contacto" → `donde-estamos.html#escribenos`, legales en `legal.html` y "Design by Laura Lustres" | En Figma no había destino ni autoría correcta | 1 | ✅ Aprobada |
| 19 | Respuestas de 3 preguntas del FAQ redactadas por la IA | Figma solo tenía la primera | 1 | ✅ Aprobada (textos validados en la Fase 3) |
| 20 | Diseño de móvil y tablet | Figma solo tiene escritorio | 5 | ⏳ Se propone en la Fase 5 |
| 21 | Footer sin el enlace "Ajustes de cookies" | La web no usa cookies: no hay nada que ajustar | 2 | ✅ Aprobada |
| 22 | Colores de los SVG: el celeste pasa a verde en `arandanos.svg` y a azul en `forma-naranja.svg` | Concreta la desviación 16 | 2 | ✅ Aprobada |
| 23 | Fotos sustitutas: `vasos-vibra` en la card Vibra Club y `lattes-vibra` en La Marina | No hay fotos propias | 2 | ✅ Aprobada |
| 24 | Pins del mapa con número (1 San Andrés, 2 La Marina) y la misma numeración en los nombres de los locales | **Accesibilidad:** no distinguir solo por el color (WCAG 1.4.1) | 3 | ✅ Aprobada |
| 25 | Ingredientes del Gocho Mood completados: "…crema de chocolate con avellanas y paçoca" | Figma corta el texto en "crema de chocolate con"; se completa con la carta de la web real (solo el dato) | 3 | ✅ Aprobada |
| 26 | "En vibra" → "En Vibra" y "un espacio, un sabor," con comas | Ortografía (propuesto en la Fase 1) | 3 | ✅ Aprobada |
| 27 | Aclaración de que los bowls de la casa y "Crea tu bowl" son productos distintos (Inicio y Carta), y precios de los bowls de la casa también en Carta | Decisión de Laura en la Fase 1; el texto lo redacta la IA | 3 | ✅ Aprobada (texto validado) |
| 28 | "Crea tu bowl": texto de ayuda en cada paso, "Topping extra +0,90 €" como fila informativa (no casilla) y bloque del total | El topping extra se cobra solo al pasar de los incluidos: una casilla lo cobraría dos veces. El total lo pinta la calculadora de la Fase 6 | 3 | ✅ Aprobada |
| 29 | Locales con su nombre completo, horario y tipo de servicio en Inicio y en Dónde estamos | Decisión de Laura en la Fase 1 | 3 | ✅ Aprobada |
| 30 | Encabezado oculto "Nuestros locales" en Dónde estamos | **Accesibilidad:** la sección del mapa no tiene título visible en Figma | 3 | ✅ Aprobada |
| 31 | Página `legal.html` con introducción de proyecto académico e índice de anclas | Requisito de Laura (Fase 1); Figma no la tiene | 3 | ✅ Aprobada |
| 32 | Enlaces del menú sobre rosa en `#3C4A7D` en lugar de `#5B6DB0` | **Accesibilidad:** de 2,68:1 (no llega a 3:1, aunque es texto grande de ≈ 30 px) a 4,62:1 | 4 | ✅ Aprobada (caso 2 de la muestra) |
| 33 | Texto pequeño sobre azul (Beneficios de Inicio y Cómo funciona de Club) en blanco en lugar de crema | **Accesibilidad:** de 4,01:1 (hace falta 4,5:1) a 4,93:1 | 4 | ✅ Aprobada (caso 3 de la muestra) |
| 34 | Títulos de los pasos de Club sobre azul en rosa claro `#F0D5E6` en lugar de rosa | **Accesibilidad:** de 2,68:1 a 3,61:1 (texto grande, mínimo 3:1) | 4 | ✅ Aprobada (caso 4 de la muestra) |
| 35 | Subtítulo del CTA de Inicio ("Échale un ojo…") como texto grande | **Accesibilidad:** crema pequeño sobre naranja da 3,05:1; como texto grande cumple | 4 | ✅ Aprobada |
| 36 | Botones con las medidas de las páginas de Figma (≈ 60 px de alto, texto Anton ≥ 24 px) en lugar de las de la guía (48 / 40 px) | Las páginas mandan sobre la guía; con texto ≥ 24 px, crema sobre azul y sobre naranja cumplen como texto grande | 4 | ✅ Aprobada |
| 37 | Franja animada que se pausa con el ratón, queda quieta con movimiento reducido y tendrá un botón de pausa (Fase 6) | **Accesibilidad:** WCAG 2.2.2 (el hover no sirve con teclado) | 4 | ✅ Aprobada |
| 38 | Subrayado del estado activo (Club y Dónde) de 4 px en lugar de 2 px | **Accesibilidad:** visibilidad del indicador de página actual | 4 | ✅ Aprobada |
| 39 | Logo con el SVG real de la marca (letras más juntas que en Figma) | El dibujo de Figma era una aproximación del logo | 4 | ✅ Aprobada |
| 40 | Créditos del footer en crema sólido (en Figma, un crema más apagado) | **Accesibilidad:** más contraste para un texto de 12 px | 4 | ✅ Aprobada |
| 41 | Texto corrido a 16 px como mínimo (Figma ≈ 14 px); ingredientes, nutrientes y textos de beneficios a 15 px | **Accesibilidad:** legibilidad | 4 | ✅ Aprobada |
| 42 | Bordes del campo y de la casilla de los formularios en `#3C4A7D` (Figma: azul `#5B6DB0`) | **Accesibilidad:** WCAG 1.4.11, 3:1 para los límites de los controles sobre crema y rosa | 4 | ✅ Aprobada |
| 43 | Nombres de los bowls (Anton 30 px, sobre rosa) en `#3C4A7D` | **Accesibilidad:** azul sobre rosa da 2,68:1 (mismo criterio que la desviación 32) | 4 | ✅ Aprobada |
| 44 | Fotos de Te ofrecemos y campo de la newsletter dentro del contenedor de 1120 px (en Figma se salían 15 y 29 px) | Coherencia de la rejilla | 4 | ✅ Aprobada |
| 45 | Ilustración del CTA con el SVG real `bowls-apilados.svg`, de composición más compacta que el dibujo de Figma; se dimensiona por alto (420 px) | Mismo criterio que la desviación 39: se usa el recurso real | 4 | ✅ Aprobada |
| 46 | Controles visibles en "Crea tu bowl": radio redondo de 24 px con punto naranja y fila en rosa claro al marcarlo para los tamaños; casilla cuadrada para toppings y extras (Figma: tamaños sin control, toppings con círculo, extras sin control) | **Accesibilidad:** el usuario tiene que ver qué puede marcar y qué ha marcado (WCAG 1.4.11 y 3.3.2); un círculo indica elección única, así que las elecciones múltiples llevan casilla | 4 | ✅ Aprobada |
| 47 | Mapa de Dónde estamos con el SVG real (`mapa-locales.svg`, 680 × 500) a 700 px de ancho y su proporción (≈ 515 px de alto), arriba de la columna; en Figma el hueco era un marcador de 700 × 760 | Mismo criterio que las desviaciones 39 y 45: se usa el recurso real sin deformarlo | 4 | ✅ Aprobada |
| 48 | Barra superior del header en rosa (Figma: marrón de 4 px) | Decisión de Laura en la Fase 6: que no se note | 6 | ✅ Aprobada |
| 49 | Botón de pausa redondo de la franja en azul texto con icono crema, de 48 px | **Accesibilidad:** WCAG 2.2.2; Figma no los tiene | 6 | 💡 Propuesta |
| 50 | Desde 1280 px el diseño crece en proporción al ancho (1rem = 1,25vw, hasta 1,5×) | Petición de Laura: en pantallas grandes quedaba mucho margen; Figma solo tiene 1280 px | 6 | ✅ Aprobada |

### Recuento por motivo

Para la comparación final. Cada desviación cuenta en su motivo principal. Se actualiza cada vez que se añade una.

| Motivo | Nº | Desviaciones |
|---|---|---|
| **Accesibilidad** (contraste, WCAG, alternativas) | 17 | 1, 2, 4, 24, 30, 32, 33, 34, 35, 37, 38, 40, 41, 42, 43, 46, 49 |
| **Datos y contenido** (datos reales, correcciones de Figma, textos nuevos) | 13 | 6, 7, 8, 9, 10, 11, 18, 19, 25, 26, 27, 29, 31 |
| **Decisiones de diseño** (de Laura o de coherencia visual) | 13 | 5, 13, 14, 15, 16, 20, 22, 36, 39, 45, 47, 48, 50 |
| **Técnicas** (lo exige la implementación o faltan recursos) | 6 | 12, 17, 21, 23, 28, 44 |
| **Total** | **49** | Aprobadas, salvo la 49 (💡). No cuenta la 3, descartada: es una excepción consciente (abajo) |


### Excepciones conscientes de accesibilidad

Lugares donde la web **no cumple WCAG AA a sabiendas**, por decisión de Laura. No son desviaciones de Figma (se mantiene Figma), pero se registran aparte para la comparación final y para la revisión de la Fase 7.

| # | Qué | Ratio | Mínimo AA | Motivo (decisión de Laura) | Alternativa descartada | Fase |
|---|---|---|---|---|---|---|
| E1 | Titulares naranjas `#DE593E` sobre rosa `#DFB2CF`: "Vibra Açaí Club" (hero de Inicio), "Nuestros bowls más fresh", "Nuestra buena vibra", "Únete al Club Vibra" (newsletter de Inicio y hero de Club), "Dónde estamos" (hero), "Escríbenos", "Alérgenos e información nutricional" e "Información legal" (añadido al aprobar la Fase 4) | **2,04:1** · **no cumple WCAG AA** (1.4.3) | 3:1 (texto grande) | **Identidad visual:** coherencia con el logo, que usa exactamente `#DE593E` desde la Fase 3; otro naranja daría a la marca dos naranjas distintos. La web real ya usa `#F04C31` sobre rosa (1,97:1) | `#BC3A20` (3,03:1), vista en `docs/revisiones/fase-4/muestra-contraste.html` | 4 |
| E2 | Vídeo del hero en bucle continuo, sin botón de pausa y también con movimiento reducido | — | WCAG 2.2.2 (pausar contenido en movimiento de más de 5 s) y regla 5 de `CLAUDE.md` | **Decisión de Laura (Fase 6):** el vídeo debe estar siempre en reproducción | Botón de pausa y vídeo parado con movimiento reducido (hecho en la primera versión de la Fase 6) | 6 |

No es excepción, porque WCAG la excluye: "VIBRA AÇAÍ CLUB" del footer, naranja sobre marrón (2,996:1). Es un logotipo y lleva `aria-hidden`.

## Pendiente

| Tema | Fase |
|---|---|
| Cambio de HTML de la newsletter de Club (`<h2>` fuera de la tarjeta y botón azul), por `maquetador-html`, en un commit propio y validado | 4 |
| Franja animada: pausa con `:hover` y quieta con movimiento reducido (Fase 4); botón de pausa (Fase 6) | 4 y 6 |
| Propuesta de móvil y tablet por página (márgenes y reorganización de bloques), aprobada **antes** de programarla | 5 |
| `video.js`: arrancar el vídeo solo sin movimiento reducido y activar el botón de pausa | 6 |
| Marcar la lista "Requisitos de la PEC" del README a medida que se cumpla | Cada fase |
| Activar GitHub Pages y añadir el enlace al README | 8 |
| Respuestas de Laura a las 5 preguntas de la comparación | 8 |
