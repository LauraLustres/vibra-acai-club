# Inventario de recursos — Vibra Açaí Club

Todos los archivos se han renombrado en minúsculas, sin tildes ni espacios (kebab-case).
Las fotos y PNG se han convertido a **WebP** (más ligero, mantiene transparencia).
El vídeo se ha recomprimido (H.264, sin audio, `faststart` para que empiece a reproducirse antes).

## Logo
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `assets/logo/logo-vibra.svg` | Grupo-3.svg | Logo del header, footer y pantalla de carga |

## Iconos (`assets/icons/`)
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `icon-menu.svg` | Grupo-63.svg | Botón hamburguesa (móvil) |
| `icon-cerrar.svg` | Grupo-115.svg | Cerrar menú móvil |
| `icon-instagram-naranja.svg` | Grupo-171.svg | Instagram sobre fondo claro |
| `icon-instagram-azul.svg` | Grupo-8.svg | Instagram (variante azul) |
| `icon-ubicacion.svg` | Grupo-173.svg | Pin de dirección (Dónde estamos) |
| `icon-bolsa.svg` | Layer-2.svg | Take away / para llevar |

## Ilustraciones y formas (`assets/illustrations/`)
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `bowls-apilados.svg` | Grupo-166.svg | Ilustración de bowls (CTA "¿Quieres algo más?", Carta paso 1) |
| `bowl-vegano-azul.webp` | Enmascarar-grupo-17.png | Sección beneficios ("100% natural y vegano") |
| `bowl-vegano-naranja.webp` | Enmascarar-grupo-17-1.png | Variante naranja de la anterior |
| `forma-naranja.svg` | Grupo-34.svg | Forma decorativa |
| `arco-verde.svg` | Enmascarar-grupo-16.svg | Forma decorativa (arco) |
| `circulo-verde.svg` | Trazado-50.svg | Forma decorativa (círculo orgánico) |
| `forma-verde-esquina.webp` | Grupo-234.png | Forma decorativa de esquina |
| `arandanos.svg` | Enmascarar-grupo-3.svg | Ilustración de arándanos (decoración) |

## Fotografías (`assets/img/`)
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `local-interior.webp` | Vibra-Acai_low-06.jpg | Interior del local (Nuestra buena vibra / Dónde estamos) |
| `ambiente-bowl-mano.webp` | IMG_1182-1.jpg | Imagen de ambiente ("Te ofrecemos") |
| `bowl-pared-vibra.webp` | IMG_1182-1-1.jpg | Bowl delante del mural Vibra |
| `bowl-tropical-soul.webp` | IMG_0694-6.jpg | Card Tropical Soul |
| `bowl-protein-boost.webp` | IMG_0694-6-1.jpg | Card Protein Boost |
| `bowl-pistacho-lover.webp` | IMG_0694-6-2.jpg | Card Pistacho Lover |
| `bowl-gocho-mood.webp` | IMG_0694-6-3.jpg | Card Gocho Mood |
| `bowl-mesa.webp` | IMG_0700-7.jpg | Card Vibra Club / galería |
| `vasos-vibra.webp` | IMG_1167-8.jpg | Galería "Buen producto, buena gente" |
| `bowl-pistacho-recorte.webp` | DSC_8579-v2.png | Bowl recortado (fondo transparente) para composición |
| `brioche-vibra.webp` | brioche-vibra.jpg | Galería / carta |
| `lattes-vibra.webp` | lattes-vibra.jpg | Galería / carta |
| `gift-card-anverso.webp` | vale-anverso.webp | Posible tarjeta del Club Vibra |
| `gift-card-reverso.webp` | vale-reverso.webp | Posible tarjeta del Club Vibra |
| `decoracion/baya-acai-1.webp` | acai-1.png | Baya flotante decorativa |
| `decoracion/baya-acai-2.webp` | acai-2.png | Baya flotante decorativa |
| `decoracion/fresa.webp` | fresa-2.png | Fresa flotante decorativa |

## Vídeo (`assets/video/`)
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `hero.mp4` | hero.mp4 | Vídeo del hero de Inicio (autoplay, muted, loop, playsinline) |
| `hero-poster.jpg` | hero-poster.jpg | Imagen `poster` mientras carga el vídeo |

## Referencias (`docs/referencias/`) — no se usan en la web
- `figma/00-guia-de-estilo.png` … `04-donde-estamos.png`: diseños de Figma (PEC 3).
- `web-original/captura-*.jpg`: capturas de vibracaiclub.com.
- `web-original/pantalla-carga.png`: pantalla de carga original.

## Notas técnicas
- Varios SVG comparten el mismo `id="clip-path"`. Si se insertan **en línea** dentro del HTML, los ids chocan: usarlos con `<img>` o renombrar los ids.
- Los SVG usan tonos ligeramente distintos a la guía (p. ej. `#f04c31`, `#566eb5`, `#e8b0d1`). Decidir si se igualan a la paleta.
