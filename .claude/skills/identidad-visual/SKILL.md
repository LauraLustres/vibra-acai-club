---
name: identidad-visual
description: Paleta, tipografías, escala, botones, espaciados, fondos por sección y cambios aprobados respecto a Figma de Vibra Açaí Club. Úsala siempre que se elija un color, un tamaño de texto, un botón o un fondo, y antes de dar por buena cualquier diferencia con Figma.
---

# Identidad visual — Vibra Açaí Club

Fuente: `docs/referencias/figma/00-guia-de-estilo.png` y las 4 páginas de Figma, más las decisiones validadas por Laura en las Fases 1 y 2.

## 1. Paleta (variables de `css/tokens.css`)

| Variable | Hex | Uso |
|---|---|---|
| `--color-rosa` | `#DFB2CF` | Fondo del header y de secciones |
| `--color-naranja` | `#DE593E` | Titulares, acentos, CTA y botón acento |
| `--color-azul` | `#5B6DB0` | Botones, navegación, fondos de sección y texto **grande** |
| `--color-azul-texto` | `#3C4A7D` | **Texto pequeño** azul (cuerpo, etiquetas, enlaces pequeños) |
| `--color-crema` | `#EBE7E3` | Fondo de página; texto sobre fondos oscuros |
| `--color-verde` | `#C6D38B` | Formas e ilustraciones |
| `--color-marron` | `#4D3532` | Footer y barra superior |
| `--color-rosa-claro` | `#F0D5E6` | Detalles |
| `--color-blanco` | `#FFFFFF` | Líneas del mapa |

**Texto grande:** ≥ 24 px, o ≥ 18,66 px en negrita (700). **Texto pequeño:** todo lo demás.

### Contrastes calculados (WCAG 2.x)

Mínimos de AA: 4,5:1 para texto pequeño y 3:1 para texto grande.

| Texto sobre fondo | Ratio | Uso permitido |
|---|---|---|
| Azul texto `#3C4A7D` / rosa | 4,62 | Cualquier texto |
| Azul texto / crema | 6,92 | Cualquier texto |
| Azul texto / rosa claro | 6,23 | Cualquier texto |
| Crema / azul texto | 6,92 | Cualquier texto |
| Crema / marrón | 9,13 | Cualquier texto |
| Rosa / marrón | 6,10 | Cualquier texto |
| Blanco / azul | 4,93 | Cualquier texto (texto pequeño sobre las secciones azules, decisión de la Fase 4) |
| Azul `#5B6DB0` / crema | 4,01 | Solo texto grande |
| Crema / azul | 4,01 | Solo texto grande |
| Blanco / naranja | 3,75 | Solo texto grande |
| Naranja / crema | 3,05 | Solo texto grande |
| Crema / naranja | 3,05 | Solo texto grande |
| Naranja / marrón | 2,996 | ✗ Ningún texto: no llega a 3:1 (antes se redondeaba a 3,00). Solo se usa en "VIBRA AÇAÍ CLUB" del footer (`.pie__marca`), que es un **logotipo** (excepción de WCAG 1.4.3) y lleva `aria-hidden` |
| Rosa claro / azul | 3,61 | Solo texto grande (títulos de los pasos de Club, decisión de la Fase 4) |
| Azul / rosa | 2,68 | ✗ Ningún texto (los enlaces del menú usan `--color-azul-texto`, 4,62:1) |
| Rosa / azul | 2,68 | ✗ Ningún texto |
| Naranja / rosa | 2,04 | ⚠️ **Excepción consciente:** solo titulares grandes (ver abajo). No cumple WCAG AA |
| Azul / naranja | 1,32 | ✗ Ningún texto |

### Excepción consciente de accesibilidad: titulares naranjas sobre rosa (decisión de Laura, Fase 4)

- **Qué:** los titulares en naranja `#DE593E` sobre rosa `#DFB2CF` dan **2,04:1**. **No cumplen WCAG AA** (1.4.3 pide 3:1 para texto grande).
- **Titulares afectados:** "Vibra Açaí Club" (hero de Inicio), "Nuestros bowls más fresh", "Nuestra buena vibra", "Únete al Club Vibra" (newsletter de Inicio y hero de Club), "Dónde estamos" (hero), "Escríbenos" y "Alérgenos e información nutricional".
- **Motivo (identidad visual, decisión de Laura):** coherencia con el logo, que usa exactamente `#DE593E` desde la Fase 3. Con otro naranja en los titulares, la marca tendría dos naranjas distintos. La web real de Vibra ya usa un naranja sobre rosa con un contraste similar (`#F04C31`, 1,97:1 calculado).
- **Alternativa descartada:** `#BC3A20` (3,03:1, cumple como texto grande). Se vio en `docs/revisiones/fase-4/muestra-contraste.html`.
- **Límites:** la excepción solo cubre esos titulares grandes. Ningún otro texto naranja va sobre rosa, y ningún texto pequeño usa la combinación.

## 2. Tipografías

| Familia | Pesos | Uso |
|---|---|---|
| **Anton** | 400 | Titulares, menú y botones, siempre en MAYÚSCULAS (`text-transform: uppercase`) |
| **Red Hat Display** | 400, 500, 700 y 400 cursiva | Texto, interfaz, precios y nutrientes (en cursiva) |

Alojadas en `assets/fonts/` (ver [recursos-rendimiento](../recursos-rendimiento/SKILL.md)). Pila de respaldo: `Anton, "Arial Narrow", sans-serif` y `"Red Hat Display", system-ui, sans-serif`.

### Escala de Figma (escritorio) y escalado fluido

| Estilo | Figma | Variable | `clamp()` |
|---|---|---|---|
| Display | 172 px Anton | `--fs-display` | `clamp(3.5rem, 13.44vw, 10.75rem)` (172 px justo a 1280 px) |
| H2 | 84 px Anton | `--fs-h2` | `clamp(2.5rem, 6.5625vw, 5.25rem)` (84 px justo a 1280 px) |
| H3 | 34 px Anton | `--fs-h3` | `clamp(1.75rem, 2.6vw, 2.125rem)` |
| Cuerpo | 18 px Red Hat 500 | `--fs-body` | `clamp(1rem, 1.2vw, 1.125rem)` |
| Precio | 30 px Red Hat 700 | `--fs-price` | `clamp(1.375rem, 2.2vw, 1.875rem)` |

- Fórmulas corregidas en la Fase 4 (decisión de Laura): con `12vw` y `6.5vw`, a 1280 px salían 153,6 y 83,2 px. El `vw` se calcula como tamaño de Figma ÷ 12,8.
- Interlineado de Anton ≥ 1 en titulares con Ç o tildes ("AÇAÍ", "DÓNDE", "ÚNETE"), para que no se corten.
- Ningún titular puede desbordar su contenedor a 320 px de ancho.

## 3. Botones (píldora)

Medidas tomadas de las **páginas** de Figma a 1280 px (decisión de Laura en la Fase 4). La guía de estilo dibuja botones más pequeños (48 / 40 px de alto y texto en Red Hat), pero mandan las páginas.

| Variante | Fondo / texto | Alto | Texto |
|---|---|---|---|
| Primario | Azul `#5B6DB0` / crema | ≈ 60 px (Figma: 56–62) | Anton ≥ 24 px (Figma: ≈ 24–28) → texto grande, 4,01:1 |
| Acento | Naranja / crema | ≈ 60 px | Anton ≥ 24 px → texto grande, 3,05:1 |
| Secundario | Transparente con borde azul / azul | ≈ 60 px | Anton ≥ 24 px; solo sobre crema (4,01:1) |
| Pequeño ("CÓMO LLEGAR") | Azul texto `#3C4A7D` / crema | ≈ 47 px | Anton ≈ 20 px → texto pequeño, 6,92:1 |
| Sobre fondo oscuro | Crema / marrón | ≈ 60 px | Anton ≥ 24 px, 9,13:1 |

- Texto en Anton mayúsculas, como en las páginas de Figma.
- El texto de los botones normales no baja nunca de 24 px: si bajara, crema sobre azul (4,01) y crema sobre naranja (3,05) dejarían de cumplir.
- Radio `999px`.
- Si el texto del botón mide menos de 24 px, el contraste crema sobre azul (4,01) no basta: el **botón pequeño** usa `--color-azul-texto` (`#3C4A7D`) de fondo (crema sobre `#3C4A7D`: 6,92:1).
- **Hover:** fondo un 8 % más oscuro (`color-mix(in srgb, <color> 92%, black)`) y giro de −4° (`transform: rotate(-4deg)`, sin giro con movimiento reducido).
- **Foco:** `outline: 3px solid` del color de texto de la sección, con `outline-offset: 4px`.
- Altura mínima táctil de 40 px (todas las variantes la superan).

## 4. Navegación y estado activo

| Página | Estado activo |
|---|---|
| Inicio | Ninguno (el logo enlaza a inicio) |
| Carta | Píldora "CARTA" en **naranja** (texto crema) |
| Club Vibra | "CLUB VIBRA" subrayado en naranja |
| Dónde estamos | "DÓNDE ESTAMOS" subrayado en naranja |

## 5. Espaciado, rejilla y formas
- Contenedor de 1120 px como máximo, con margen lateral de 80 px en escritorio (`--gutter`). En móvil y tablet se define en la Fase 5.
- Radio de cards e imágenes de unos 24 px (`--radius-card`), salvo la imagen circular de "Te ofrecemos" (50 %).
- Paso numerado: insignia con forma orgánica (azul en Carta y naranja en Club) y número en crema.
- Líneas punteadas: 2 px `dashed`, en azul.

## 6. Fondos por sección (orden de Figma)

| Página | Secuencia |
|---|---|
| Inicio | Rosa (header + hero) → crema → rosa → azul → naranja → crema → rosa → crema → franja azul → rosa → marrón |
| Carta | Rosa (header) → crema (pasos y bowls) → rosa (alérgenos) → naranja (CTA) → marrón |
| Club Vibra | Rosa → crema → azul → naranja (newsletter, opción A) → crema (FAQ) → marrón |
| Dónde estamos | Rosa → crema → rosa → crema → marrón |

## 7. Cambios respecto a Figma

| # | Cambio | Motivo | Estado |
|---|---|---|---|
| 1 | Nueva variable `--color-azul-texto: #3C4A7D` para el texto pequeño azul | El azul `#5B6DB0` da 2,68:1 sobre rosa y 4,01:1 sobre crema; con `#3C4A7D` se obtiene 4,62:1 y 6,92:1 (AA) | Aprobado |
| 2 | Newsletter de Club: opción A, con el fondo naranja y el texto y el formulario dentro de una tarjeta crema | En Figma era azul sobre naranja (1,32:1), ilegible | Aprobado |
| 3 | Titulares naranjas sobre rosa | Se mantiene `#DE593E` (Figma): **excepción consciente** de accesibilidad, 2,04:1 (ver la sección 1) | Decidido: sin cambio |
| 4 | Botón pequeño con fondo `#3C4A7D` | El texto de menos de 24 px necesita 4,5:1; crema sobre azul solo da 4,01:1 | Aprobado |
| 5 | Estado activo de Carta: píldora naranja | Figma no lo definía | Aprobado |
| 6 | Colores de los SVG ajustados a la paleta y sin el celeste `#83C8EF` | Los SVG traían tonos distintos (`#f04c31`, `#566eb5`, `#e8b0d1`, `#c1d080`) | Aprobado |
| 7 | Mapa ilustrado con 2 pins | Hay dos locales y Figma tenía uno | Aprobado |
| 8 | Iconos nuevos dibujados por la IA (beneficios, ventajas del club y alérgenos) | No había recursos para ellos | Aprobado |
| 9 | Hero de Inicio con vídeo y botón de pausa | Figma tenía una imagen. El vídeo viene de la web real y el botón cumple WCAG 2.2.2 | Aprobado |
| 10 | Animaciones inspiradas en la web real (frutas flotantes, bowl recortado, entrada del hero, titulares, imágenes y píldora con giro) | Decisión de Laura en la Fase 1 | Aprobado |
| 11 | Footer sin el enlace "Ajustes de cookies" | La web no usa cookies: no hay nada que ajustar | Aprobado |
| 12 | Diseño móvil y tablet | Figma solo tiene escritorio | Se propone en la Fase 5 |
| 13 | Enlaces del menú en `--color-azul-texto` | Azul sobre rosa da 2,68:1; con `#3C4A7D`, 4,62:1 | Aprobado (Fase 4) |
| 14 | Texto pequeño sobre las secciones azules en blanco | Crema sobre azul da 4,01:1; blanco, 4,93:1 | Aprobado (Fase 4) |
| 15 | Títulos de los pasos de Club en rosa claro | Rosa sobre azul da 2,68:1; rosa claro, 3,61:1 | Aprobado (Fase 4) |
| 16 | Subtítulo del CTA de Inicio como texto grande | Crema pequeño sobre naranja da 3,05:1 | Aprobado (Fase 4) |
| 17 | Botones con las medidas de las páginas de Figma | Ver la sección 3 | Aprobado (Fase 4) |

El historial completo de desviaciones está en `PLAN.md` → "Desviaciones de Figma".

## Lista de comprobación
- [ ] Ningún color en el CSS fuera de `tokens.css`, y ningún hex que no esté en la tabla 1.
- [ ] El texto pequeño azul usa `--color-azul-texto`; ninguna combinación marcada con ✗ se usa para texto.
- [ ] Naranja sobre rosa solo aparece en los titulares de la excepción consciente.
- [ ] Titulares en Anton mayúsculas; texto en Red Hat Display. No se usa ninguna otra fuente.
- [ ] Los botones siguen la tabla 3, con hover (−4° y un 8 % más oscuro) y foco visible.
- [ ] El estado activo de cada página coincide con la tabla 4.
- [ ] El orden de fondos coincide con la tabla 6.
- [ ] Toda diferencia con Figma figura en la tabla 7 y en `PLAN.md`.
