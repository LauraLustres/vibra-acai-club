---
name: recursos-rendimiento
description: Uso y tratamiento de imágenes, SVG, iconos, logo, vídeo y fuentes de Vibra Açaí Club, con los objetivos de peso y rendimiento. Úsala al insertar o procesar cualquier archivo de assets/, al crear iconos o al revisar el rendimiento.
---

# Recursos y rendimiento — Vibra Açaí Club

El inventario completo, con el uso de cada archivo, está en `docs/RECURSOS.md`, que es la referencia para saber qué imagen va en cada sitio.

## 1. Imágenes
- Formato **WebP** (ya convertidas) y nombres en minúsculas, kebab-case, sin tildes (`bowl-tropical-soul.webp`).
- Siempre con `width` y `height` reales. `loading="lazy"` y `decoding="async"` por debajo del primer pantallazo. Nunca `lazy` en el hero.
- **Errores corregidos del inventario inicial:**
  - `bowl-mesa.webp` es el **Tropical Soul** visto desde arriba, **no** el Vibra Club.
  - `bowl-pared-vibra.webp` es el **Gocho Mood**.
  - `gift-card-*.webp` son la tarjeta regalo de la tienda, **no** la tarjeta de socio. No se usan; la tarjeta de socio de Club se maqueta con HTML y CSS.
- No hay foto propia del Vibra Club ni de La Marina. Sustitutas aprobadas: `vasos-vibra.webp` para la card Vibra Club y `lattes-vibra.webp` para la card Take Away · La Marina.
- Peso objetivo: menos de 200 KB por foto. Si en la Fase 7 alguna lo supera, se generan versiones de 480/960 px con `srcset`.

## 2. SVG
- **Colores** ajustados a la paleta (decisión aprobada):

| Color original | Pasa a |
|---|---|
| `#f04c31` | `#DE593E` |
| `#566eb5` | `#5B6DB0` |
| `#e8b0d1` | `#DFB2CF` |
| `#c1d080` | `#C6D38B` |
| `#83c8ef` (celeste) | Se elimina: en `arandanos.svg` pasa a verde `#C6D38B` (tallo) y en `forma-naranja.svg` a azul `#5B6DB0` (punto) |

- **Ids únicos:** todos los ids referenciados llevan el nombre del archivo como prefijo (`logo-vibra-clip-path`, `arandanos-clip-path`…), y los nuevos usan `carga-…` y `mapa-…`. Cualquier SVG se puede insertar en línea sin choques.
- Los recursos se procesan **al principio de la Fase 3**, en commits separados del HTML.
- Antes de usarlos se limpian los metadatos y atributos de editor (`data-name`…), a mano o con una herramienta que no quede en el proyecto.

## 3. Logo
- `assets/logo/logo-vibra.svg` (naranja `#DE593E` y azul `#5B6DB0`) para el header y el footer.
- `assets/logo/logo-vibra-carga.svg`: "¡VIBRA!" en rosa `#DFB2CF`, sin el texto "AÇAÍ CLUB", con cada letra como trazo independiente para animarla en la pantalla de carga.

## 4. Iconos que dibuja la IA (`assets/icons/`)
Mismo estilo que los existentes: formas planas, trazo redondeado, `viewBox` cuadrado, solo colores de la paleta y sin ids repetidos.

| Archivo | Uso |
|---|---|
| `icon-corazon.svg` | Beneficio "Mejora la salud del corazón" y ventaja "Novedades" |
| `icon-rayo.svg` | "Aumenta la energía" y "Descuentos" |
| `icon-escudo.svg` | "Fortalece el sistema inmune" y aviso general de alérgenos de Carta (no hay iconos de alérgenos por bowl: decisión de la Fase 3) |
| `icon-flor.svg` | "Mejora la función cognitiva" |
| `icon-gota.svg` | "Mejora la salud de la piel" |
| `icon-estrella.svg` | Ventaja "Premios" |
| Pin del mapa | Dentro de `assets/illustrations/mapa-locales.svg`: pin **1** naranja (San Andrés) y pin **2** azul (La Marina). La leyenda del HTML usa los mismos números |

Todos los iconos nuevos se documentan como **generados con IA** en `docs/RECURSOS.md` y en el README.

## 5. Vídeo del hero
- Original: `assets/video/hero.mp4`, de 58 s, 1280 × 720 y 6,5 MB.
- **Objetivo:** recortado a 15–20 s, **menos de 3 MB**, H.264, sin audio, con `+faststart`. El recorte se procesa con ffmpeg en la fase de recursos y se elige el fragmento con Laura.
- `poster="assets/video/hero-poster.jpg"`, `preload="metadata"` y `muted loop playsinline`, **sin `autoplay`** (decisión de Laura en la Fase 3): `video.js` llama a `play()` solo si no hay movimiento reducido. Sin JS se ve el poster.

## 6. Fuentes (alojadas en el proyecto)
- Anton 400 y Red Hat Display 400, 500, 700 y 400 cursiva, en **woff2**, solo con los caracteres latinos (incluidos á é í ó ú ñ ç ü ¿ ¡ € ·).
- En `assets/fonts/` (`anton-400.woff2`, `red-hat-display-400.woff2`, `-500`, `-700` y `-400-italic`), con sus licencias `OFL-Anton.txt` y `OFL-RedHatDisplay.txt`. Origen: `google/fonts`.
- `@font-face` en `tokens.css` con `font-display: swap`, y `<link rel="preload" as="font" type="font/woff2" crossorigin>` solo para Anton y Red Hat Display 500.
- **Motivo:** no se envían datos a Google (RGPD), no hay dependencia de terceros en GitHub Pages y se pueden precargar.

## 7. Objetivos de rendimiento (Lighthouse en móvil)
- Rendimiento, Accesibilidad y Buenas prácticas ≥ 90.
- Peso de la página de inicio sin vídeo < 1,5 MB, y vídeo < 3 MB.
- Sin cambios bruscos de diseño durante la carga (CLS < 0,1): todas las imágenes y el vídeo tienen sus dimensiones.

## Lista de comprobación
- [ ] Todas las imágenes son WebP, con `width`/`height` y `loading="lazy"` fuera del primer pantallazo.
- [ ] Ninguna card usa una foto que no corresponda (`bowl-mesa` ≠ Vibra Club).
- [ ] Los SVG solo contienen colores de la paleta; no queda `#83c8ef`.
- [ ] No hay ids duplicados en el DOM (comprobar los SVG en línea).
- [ ] El vídeo dura 15–20 s, pesa menos de 3 MB y tiene poster.
- [ ] Las fuentes son woff2 locales, con `OFL-*.txt` y `font-display: swap`, sin peticiones a Google Fonts.
- [ ] Los iconos nuevos están anotados como "generados con IA".
- [ ] Lighthouse en móvil da ≥ 90 en Rendimiento, Accesibilidad y Buenas prácticas.
