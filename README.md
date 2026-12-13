# Vibra Açaí Club — PEC 6: web desarrollada con IA

## Descripción del proyecto

Web de 4 páginas (Inicio, Carta, Club Vibra y Dónde estamos), más una página legal, para **Vibra Açaí Club**, un local de bowls de açaí en A Coruña.

El proyecto parte de cero y reproduce el diseño de Figma que hice en la PEC 3, usando la IA como apoyo: la IA genera y propone; yo reviso, corrijo y decido. Está hecha con HTML, CSS y JavaScript propios, sin librerías ni frameworks, y se publica en GitHub Pages.

> Descripción ampliada: se completará en la Fase 8.

## Diseño en Figma

<https://www.figma.com/design/VYXPb3cSNBG0AKC3CX2rVi/Dise%C3%B1o_webconIA?node-id=3-11&t=69FOyrD2431QdK1j-0>

Las capturas de referencia están en `docs/referencias/figma/`.

## Web publicada

Se completará en la Fase 8. La dirección prevista en GitHub Pages es `https://lauralustres.github.io/vibra-acai-club/`.

## Estructura de carpetas

Estructura actual. La definitiva se completará en la Fase 8.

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
├── css/               tokens, base, layout, components, pages y utilities (Fase 4)
├── js/                main.js y sus módulos (Fase 6)
├── docs/
│   ├── RECURSOS.md    Inventario de recursos y uso de cada uno
│   ├── referencias/   Capturas de Figma y de la web original (no forman parte de la web)
│   └── revisiones/    Hojas de contacto e informes de revisión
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

> Detalle y valoración: se completará en la Fase 8.

## Prompts principales

Se completará en la Fase 8. Los prompts literales de cada fase están en [PLAN.md](PLAN.md).

## Partes generadas con IA

Se completará en la Fase 8.

## Cambios realizados manualmente

Se completará en la Fase 8.

## Comparación con el proyecto manual

Respuestas escritas por Laura Lustres. Se completará en la Fase 8.

1. **¿Qué ha sido más rápido con IA?**
   Se completará en la Fase 8.
2. **¿Qué ha sido más difícil de controlar?**
   Se completará en la Fase 8.
3. **¿Qué partes del código has tenido que corregir?**
   Se completará en la Fase 8.
4. **¿Qué resultado visual es más fiel al diseño de la PEC 3?**
   Se completará en la Fase 8.
5. **¿Qué has aprendido al comparar ambos procesos?**
   Se completará en la Fase 8.

## Requisitos de la PEC

Se marca cada requisito cuando está terminado y revisado.

- [ ] 4 páginas navegables (estructura HTML lista en la Fase 3; faltan los estilos)
- [ ] Header y footer (HTML común en las 5 páginas desde la Fase 3; faltan los estilos)
- [ ] Responsive
- [ ] JavaScript
- [ ] Código revisado
- [ ] README
- [ ] Comparación
- [x] Git con .gitignore y .gitattributes (Fase 2)
- [ ] PLAN.md (iniciado en la Fase 2; se completa en cada fase)
- [x] Agentes (Fase 2, en `.claude/agents/`)
- [x] Skills (Fase 2, en `.claude/skills/`)
- [x] Enlace al Figma

## Créditos

- **Diseño y dirección:** Laura Lustres. Design by Laura Lustres.
- **Desarrollo con IA:** Claude Code (Anthropic).
- **Marca, fotografías, vídeo e ilustraciones originales:** Vibra Açaí Club (vibracaiclub.com). Se usan con fines académicos.
- **Proyecto académico sin ánimo de lucro** (PEC 6). **No es la web oficial de Vibra Açaí Club**; la web oficial es <https://vibracaiclub.com/>.
- **Tipografías:** Anton y Red Hat Display (SIL Open Font License).

> Se completará en la Fase 8.
