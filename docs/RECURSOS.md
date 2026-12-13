# Inventario de recursos — Vibra Açaí Club

Todos los archivos están en minúsculas, sin tildes ni espacios (kebab-case). Las fotos están en **WebP**.
Pesos en unidades decimales (1 KB = 1000 B). **🤖 IA** = generado con IA (Claude Code, Fase 3).
Última actualización: Fase 3, parte A (procesado de recursos).

## Resumen del procesado (Fase 3, parte A)
| Tipo | Qué se hizo | Resultado |
|---|---|---|
| Vídeo | Recorte de 0:00 a 0:18,32, H.264 CRF 23 sin audio, `faststart`; poster = primer fotograma | 18,32 s y 2,08 MB (antes 58 s y 6,5 MB) |
| SVG existentes | Colores ajustados a la paleta exacta, celeste sustituido, ids referenciados con el nombre del archivo como prefijo (`arandanos-clip-path`…), sin `data-name`, ids sin uso ni `xmlns:xlink` sobrante | Dibujo idéntico píxel a píxel (comprobado con capturas) y entre un 1 % y un 35 % menos de peso. **Sin ids repetidos**: se pueden insertar en línea |
| Logo de carga | 🤖 Nuevo archivo a partir de las letras del logo | `logo/logo-vibra-carga.svg` |
| Iconos | 🤖 6 iconos nuevos (el escudo sirve también para alérgenos; el club reutiliza estrella, rayo y corazón) | `icons/icon-*.svg` |
| Mapa | 🤖 Mapa ilustrado con 2 pins | `illustrations/mapa-locales.svg` |
| Fuentes | Descargadas de `google/fonts`; instancias estáticas de Red Hat Display y subconjunto latino con fontTools | 5 woff2, 70.8 KB en total |

## Logo (`assets/logo/`)
| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `logo-vibra.svg` | Grupo-3.svg | 137.617 × 126.671 (viewBox) | 5,7 KB | Header y footer. Colores ajustados a la paleta (`#DE593E` y `#5B6DB0`) e id único `logo-vibra-clip-path`, con el mismo proceso que el resto de SVG; dibujo idéntico píxel a píxel |
| `logo-vibra-carga.svg` | — (🤖 IA, a partir de `logo-vibra.svg`) | 121 × 107 (viewBox) | 3,2 KB | Pantalla de carga: "¡VIBRA!" en rosa `#DFB2CF`, sin "AÇAÍ CLUB"; cada letra es un `<path>` con id `carga-letra-v`, `-i`, `-b`, `-r`, `-a` y `-exclamacion` |

## Iconos (`assets/icons/`)
Los iconos 🤖 son solo la figura, en naranja `#DE593E`, en una caja de 48 × 48. El círculo rosa de Figma se añade con CSS.

| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `icon-menu.svg` | Grupo-63.svg | 53 × 40 (viewBox) | 0,4 KB | Botón hamburguesa (móvil) |
| `icon-cerrar.svg` | Grupo-115.svg | 40.305 × 40.305 (viewBox) | 0,4 KB | Cerrar menú móvil |
| `icon-instagram-naranja.svg` | Grupo-171.svg | 27.14 × 27.144 (viewBox) | 1,9 KB | Instagram sobre fondo claro |
| `icon-instagram-azul.svg` | Grupo-8.svg | 33.885 × 33.89 (viewBox) | 1,8 KB | Instagram (variante azul) |
| `icon-ubicacion.svg` | Grupo-173.svg | 30.151 × 35.826 (viewBox) | 1,0 KB | Dirección de Açaí Club · San Andrés |
| `icon-bolsa.svg` | Layer-2.svg | 29.153 × 36.474 (viewBox) | 1,0 KB | Take Away · La Marina (para llevar) |
| `icon-corazon.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,5 KB | Beneficio "Mejora la salud del corazón" y ventaja "Novedades" |
| `icon-rayo.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,4 KB | Beneficio "Aumenta la energía y la vitalidad" y ventaja "Descuentos" |
| `icon-escudo.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,4 KB | Beneficio "Fortalece el sistema inmune" y aviso general de alérgenos (Carta) |
| `icon-flor.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,5 KB | Beneficio "Mejora la función cognitiva" |
| `icon-gota.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,4 KB | Beneficio "Mejora la salud de la piel" |
| `icon-estrella.svg` | — (🤖 IA) | 48 × 48 (viewBox) | 0,4 KB | Ventaja "Premios" (Club Vibra) |

## Ilustraciones y formas (`assets/illustrations/`)
| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `bowls-apilados.svg` | Grupo-166.svg | 621.189 × 707.415 (viewBox) | 5,1 KB | CTA "¿Quieres algo más en tu vibra?" (Inicio) y paso 1 de Carta |
| `mapa-locales.svg` | — (🤖 IA) | 680 × 500 (viewBox) | 2,0 KB | Mapa de Inicio y de Dónde estamos: pin **1** naranja = San Andrés, pin **2** azul = La Marina (números dibujados como trazo, no solo color). La leyenda del HTML usa los mismos números. Esquemático, sin escala |
| `arandanos.svg` | Enmascarar-grupo-3.svg | 543 × 360 (viewBox) | 7,9 KB | Decoración. Celeste → verde `#C6D38B` |
| `forma-naranja.svg` | Grupo-34.svg | 245.839 × 359.9 (viewBox) | 7,7 KB | Decoración. Celeste → azul `#5B6DB0` |
| `arco-verde.svg` | Enmascarar-grupo-16.svg | 459 × 189 (viewBox) | 1,7 KB | Decoración (arco) |
| `circulo-verde.svg` | Trazado-50.svg | 95.603 × 91.95 (viewBox) | 3,5 KB | Decoración (círculo orgánico) |
| `forma-verde-esquina.webp` | Grupo-234.png | 345 × 341 | 2,1 KB | Decoración de esquina |

## Fotografías (`assets/img/`)
| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `local-interior.webp` | Vibra-Acai_low-06.jpg | 1125 × 753 | 56,0 KB | "Nuestra buena vibra" (Inicio), galería de Inicio y card de **Açaí Club · San Andrés** (Dónde estamos) |
| `ambiente-bowl-mano.webp` | IMG_1182-1.jpg | 1016 × 1080 | 92,7 KB | "Te ofrecemos" (Inicio, imagen 1) y galería de Dónde estamos |
| `bowl-mesa.webp` | IMG_0700-7.jpg | 621 × 753 | 42,1 KB | ⚠️ Es el **Tropical Soul** visto desde arriba, **no** el Vibra Club. "Te ofrecemos" (imagen circular) y galería de Dónde estamos |
| `bowl-pared-vibra.webp` | IMG_1182-1-1.jpg | 952 × 937 | 47,9 KB | ⚠️ Es el **Gocho Mood** delante del mural. "Te ofrecemos" (imagen 3) y galería de Dónde estamos |
| `vasos-vibra.webp` | IMG_1167-8.jpg | 584 × 753 | 38,4 KB | **Card Vibra Club** (sustituta aprobada), galería de Inicio y galería de Dónde estamos |
| `bowl-tropical-soul.webp` | IMG_0694-6.jpg | 952 × 768 | 41,1 KB | Card Tropical Soul |
| `bowl-protein-boost.webp` | IMG_0694-6-1.jpg | 952 × 768 | 37,4 KB | Card Protein Boost |
| `bowl-pistacho-lover.webp` | IMG_0694-6-2.jpg | 952 × 768 | 115,0 KB | Card Pistacho Lover |
| `bowl-gocho-mood.webp` | IMG_0694-6-3.jpg | 952 × 768 | 47,5 KB | Card Gocho Mood |
| `bowl-pistacho-recorte.webp` | DSC_8579-v2.png | 720 × 659 | 56,9 KB | Bowl flotante sobre "Te ofrecemos" (fondo transparente) |
| `brioche-vibra.webp` | brioche-vibra.jpg | 960 × 878 | 51,9 KB | Galería de Inicio |
| `lattes-vibra.webp` | lattes-vibra.jpg | 860 × 892 | 23,2 KB | Galería de Inicio y **card Take Away · La Marina** (sustituta aprobada) |
| `decoracion/baya-acai-1.webp` | acai-1.png | 260 × 263 | 9,3 KB | Baya flotante (Inicio) |
| `decoracion/baya-acai-2.webp` | acai-2.png | 275 × 278 | 10,4 KB | Baya flotante (Inicio) |
| `decoracion/fresa.webp` | fresa-2.png | 397 × 331 | 18,6 KB | Fresa flotante (Inicio) |
| `gift-card-anverso.webp` | vale-anverso.webp | 1400 × 1002 | 16,7 KB | ⚠️ Es la **tarjeta regalo** de la tienda, no una tarjeta de socio. **No se usa** |
| `gift-card-reverso.webp` | vale-reverso.webp | 1400 × 1002 | 54,3 KB | ⚠️ Reverso de la tarjeta regalo. **No se usa** |

## Reparto de fotos por página (aprobado en la Fase 1)
| Página / sección | Recursos |
|---|---|
| Inicio · Hero | `video/hero.mp4` + `video/hero-poster.jpg` |
| Inicio · Te ofrecemos | `ambiente-bowl-mano`, `bowl-mesa` (círculo), `bowl-pared-vibra`; flotando: `bowl-pistacho-recorte` y `decoracion/*` |
| Inicio y Carta · Cards de bowls | `vasos-vibra` (Vibra Club, sustituta), `bowl-tropical-soul`, `bowl-protein-boost`, `bowl-pistacho-lover`, `bowl-gocho-mood` |
| Inicio · Nuestra buena vibra | `local-interior` |
| Inicio y Dónde estamos · Mapa | `illustrations/mapa-locales.svg` |
| Inicio · Galería | `vasos-vibra`, `lattes-vibra`, `brioche-vibra`, `local-interior` |
| Dónde estamos · Cards de locales | `local-interior` (San Andrés), `lattes-vibra` (La Marina, sustituta) |
| Dónde estamos · Galería | `bowl-pared-vibra`, `bowl-mesa`, `ambiente-bowl-mano`, `vasos-vibra` |

## Vídeo (`assets/video/`)
| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `hero.mp4` | hero.mp4 (58 s, 6,5 MB) | 1280 × 720 | 2,08 MB | Hero de Inicio (`autoplay muted loop playsinline`). **Tramo 0:00–0:18,32** del original, cortado justo en un cambio de plano: letrero, neón, mural, interior con clientes, mesas, pedido y barra. H.264 High, 25 fps, CRF 23, sin audio, `faststart`. Duración: 18,32 s |
| `hero-poster.jpg` | hero-poster.jpg | 1280 × 720 | 93,1 KB | `poster` del vídeo: **primer fotograma** del tramo elegido (el letrero), para que no haya salto al empezar |

## Fuentes (`assets/fonts/`)
Origen: <https://github.com/google/fonts> (`ofl/anton` y `ofl/redhatdisplay`). Subconjunto: latín básico y Latin-1 (tildes, ñ, ç, ü, ¿, ¡), comillas tipográficas, € y ·. Comprobado que no falta ningún carácter del español.

| Archivo | Original | Tamaño (px) | Peso | Uso |
|---|---|---|---|---|
| `anton-400.woff2` | Anton-Regular.ttf | — | 16,8 KB | Anton 400: titulares, menú y botones |
| `red-hat-display-400.woff2` | RedHatDisplay[wght].ttf | — | 13,1 KB | Red Hat Display 400: texto |
| `red-hat-display-500.woff2` | RedHatDisplay[wght].ttf | — | 13,8 KB | Red Hat Display 500: cuerpo (18 px Medium en Figma) |
| `red-hat-display-700.woff2` | RedHatDisplay[wght].ttf | — | 13,6 KB | Red Hat Display 700: precios y etiquetas |
| `red-hat-display-400-italic.woff2` | RedHatDisplay-Italic[wght].ttf | — | 13,5 KB | Red Hat Display 400 cursiva: nutrientes |
| `OFL-Anton.txt` | OFL.txt (ofl/anton) | — | 4,5 KB | Licencia SIL Open Font License de Anton |
| `OFL-RedHatDisplay.txt` | OFL.txt (ofl/redhatdisplay) | — | 4,4 KB | Licencia SIL Open Font License de Red Hat Display |

## Recursos eliminados
| Archivo | Original | Motivo | Fase |
|---|---|---|---|
| `illustrations/bowl-vegano-azul.webp` | Enmascarar-grupo-17.png (632 × 802, 16,0 KB) | No tiene uso en el diseño de Figma. Eliminado por decisión de Laura tras revisar la parte A | 3 |
| `illustrations/bowl-vegano-naranja.webp` | Enmascarar-grupo-17-1.png (632 × 802, 18,1 KB) | Ídem | 3 |

Siguen disponibles en el zip original de recursos y en el historial de Git, por si hicieran falta.

## Recursos que no hay
| Recurso | Situación |
|---|---|
| Foto propia del bowl **Vibra Club** | No existe: se usa `vasos-vibra.webp` (aprobada) |
| Foto del local **Take Away · La Marina** | No existe: se usa `lattes-vibra.webp` (aprobada) |
| Iconos de alérgenos por bowl | **No se crean** (decisión de la Fase 3): Carta lleva solo el aviso general de Figma con `icon-escudo.svg` |

## Alérgenos de los bowls — consulta documentada, NO USADA
**Decisión de Laura (Fase 3):** no se usan. Carta muestra solo el aviso general de alérgenos de Figma, sin iconos por bowl. Esta tabla se conserva como registro de la consulta.
**Fuente:** carta de la web oficial, <https://vibracaiclub.com/carta/> (consultada el 13/12/2026).

🔍 **Lo que muestra la fuente:**
- Cada bowl lleva una única imagen con pictogramas de alérgenos, **sin texto**.
- Su texto alternativo es el mismo en los 5 bowls: "Alérgenos indicados en la carta original; consulta las trazas con el personal".
- Al final de la carta aparece el aviso general: "Para información sobre alérgenos y trazas, consulta con el personal antes de pedir."

💡 **Lectura de los pictogramas** (interpretación de la IA; los iconos siguen el estilo habitual de los 14 alérgenos de la UE, pero la web no los nombra):

| Bowl | Gluten | Cacahuete | Frutos de cáscara | Huevo | Lácteos | Soja |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Vibra Club | ✓ | ✓ | ✓ | | | |
| Tropical Soul | ✓ | | ✓ | ✓ | ✓ | ✓ |
| Protein Boost | ✓ | ✓ | ✓ | | ✓ | ✓ |
| Pistacho Lover | ✓ | ✓ | ✓ | | ✓ | |
| Gocho Mood | ✓ | ✓ | ✓ | | ✓ | ✓ |

⚠️ **No usada.**

## Referencias (`docs/referencias/`) — no se usan en la web
- `figma/00-guia-de-estilo.png` … `04-donde-estamos.png`: diseños de Figma (PEC 3).
- `web-original/captura-*.jpg`: capturas de vibracaiclub.com.
- `web-original/pantalla-carga.png`: pantalla de carga original.

## Notas técnicas
- **SVG:** ya no hay ids repetidos. Los que quedan llevan el nombre del archivo como prefijo (`icon-instagram-azul-clip-path`, `arandanos-clip-path`, `arandanos-clip-path-2`, `arco-verde-clip-path`, `forma-naranja-clip-path`), y los nuevos usan `carga-…` y `mapa-…`. `logo-vibra.svg` usa `logo-vibra-clip-path` (ajustado tras la revisión de la parte A, a petición de Laura).
- **Colores:** todos los SVG usan la paleta (`#DE593E`, `#5B6DB0`, `#DFB2CF`, `#C6D38B` y `#FFFFFF`), incluido `logo-vibra.svg`.
- **Correcciones de la Fase 1:** el inventario inicial identificaba mal `bowl-mesa`, `bowl-pared-vibra` y `gift-card-*`. Se corrigió tras revisar cada imagen (ver `PLAN.md` → Fase 1 → Errores).
- **Fotos:** se usan tal como llegaron (ninguna pasa de 115 KB). Si en la Fase 7 hace falta, se generarán versiones más pequeñas con `srcset`.
