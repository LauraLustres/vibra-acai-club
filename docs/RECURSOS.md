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
| `local-interior.webp` | Vibra-Acai_low-06.jpg | Interior del local: "Nuestra buena vibra" (Inicio) y card de **Açaí Club · San Andrés** (Dónde estamos) |
| `ambiente-bowl-mano.webp` | IMG_1182-1.jpg | Imagen de ambiente: "Te ofrecemos" (Inicio, imagen 1) |
| `bowl-pared-vibra.webp` | IMG_1182-1-1.jpg | ⚠️ Es el **Gocho Mood** (el mismo bowl que `bowl-gocho-mood.webp`) delante del mural Vibra. No se usa como card. Uso: "Te ofrecemos" (Inicio, imagen 3) y galería de Dónde estamos |
| `bowl-tropical-soul.webp` | IMG_0694-6.jpg | Card Tropical Soul |
| `bowl-protein-boost.webp` | IMG_0694-6-1.jpg | Card Protein Boost |
| `bowl-pistacho-lover.webp` | IMG_0694-6-2.jpg | Card Pistacho Lover |
| `bowl-gocho-mood.webp` | IMG_0694-6-3.jpg | Card Gocho Mood |
| `bowl-mesa.webp` | IMG_0700-7.jpg | ⚠️ Es el **Tropical Soul** visto desde arriba (mango, plátano y pepitas de chocolate), **no** el Vibra Club. Uso: "Te ofrecemos" (Inicio, imagen circular) y galería de Dónde estamos |
| `vasos-vibra.webp` | IMG_1167-8.jpg | Vasos de açaí para llevar. **Sustituta para la card Vibra Club** (no hay foto propia; aprobada en la Fase 2), galería de Inicio y galería de Dónde estamos |
| `bowl-pistacho-recorte.webp` | DSC_8579-v2.png | Pistacho Lover recortado (fondo transparente): bowl flotante sobre "Te ofrecemos" (Inicio) |
| `brioche-vibra.webp` | brioche-vibra.jpg | Galería de Inicio |
| `lattes-vibra.webp` | lattes-vibra.jpg | Lattes en lata. Galería de Inicio y **sustituta para la card Take Away · La Marina** (no hay foto del local; aprobada en la Fase 2) |
| `gift-card-anverso.webp` | vale-anverso.webp | ⚠️ Es la **tarjeta regalo** de la tienda ("Gift card"), no una tarjeta de socio. **No se usa**: la tienda no está en Figma y la tarjeta de socio de Club Vibra se maqueta con HTML y CSS |
| `gift-card-reverso.webp` | vale-reverso.webp | ⚠️ Reverso de la tarjeta regalo ("2 bowls M + 2 cafés"). **No se usa**, por el mismo motivo |
| `decoracion/baya-acai-1.webp` | acai-1.png | Baya flotante decorativa (titulares de Inicio, con parallax) |
| `decoracion/baya-acai-2.webp` | acai-2.png | Baya flotante decorativa |
| `decoracion/fresa.webp` | fresa-2.png | Fresa flotante decorativa |

## Reparto de fotos por página (aprobado en la Fase 1)
| Página / sección | Recursos |
|---|---|
| Inicio · Hero | `video/hero.mp4` + `video/hero-poster.jpg` |
| Inicio · Te ofrecemos | `ambiente-bowl-mano`, `bowl-mesa` (círculo), `bowl-pared-vibra`; flotando: `bowl-pistacho-recorte` y `decoracion/*` |
| Inicio y Carta · Cards de bowls | `vasos-vibra` (Vibra Club, sustituta), `bowl-tropical-soul`, `bowl-protein-boost`, `bowl-pistacho-lover`, `bowl-gocho-mood` |
| Inicio · Nuestra buena vibra | `local-interior` |
| Inicio · Galería | `vasos-vibra`, `lattes-vibra`, `brioche-vibra`, `local-interior` |
| Dónde estamos · Cards de locales | `local-interior` (San Andrés), `lattes-vibra` (La Marina, sustituta) |
| Dónde estamos · Galería | `bowl-pared-vibra`, `bowl-mesa`, `ambiente-bowl-mano`, `vasos-vibra` |

## Recursos que faltan
| Recurso | Situación |
|---|---|
| Foto propia del bowl **Vibra Club** | No existe. Se usa `vasos-vibra.webp` como sustituta (aprobada) |
| Foto del local **Take Away · La Marina** | No existe. Se usa `lattes-vibra.webp` como sustituta (aprobada) |
| Iconos de beneficios y ventajas del club | **Los dibujará la IA** (ver "Recursos por crear") |
| Iconos de alérgenos | Solo si Laura acepta los datos de la web real (ver "Alérgenos"). Si no, Carta lleva solo el aviso general de Figma |
| Logo para la pantalla de carga (rosa y sin "AÇAÍ CLUB") | **Lo creará la IA** a partir de `logo-vibra.svg` |
| Mapa ilustrado con 2 pins | **Lo dibujará la IA** en SVG |
| Fuentes Anton y Red Hat Display (woff2) | Se descargarán de su repositorio oficial, con licencia OFL |

## Alérgenos de los bowls (pendiente de que Laura decida si se usan)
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

⚠️ No se usan hasta que Laura lo decida. Si no se aceptan como dato, Carta muestra solo el aviso general de alérgenos de Figma, sin iconos por bowl.

## Recursos por crear (generados con IA)
Se crearán en una fase posterior y se marcarán como **generados con IA**.
| Archivo previsto | Uso |
|---|---|
| `icons/icon-corazon.svg` | Beneficio "Mejora la salud del corazón" y ventaja "Novedades" |
| `icons/icon-rayo.svg` | Beneficio "Aumenta la energía" y ventaja "Descuentos" |
| `icons/icon-escudo.svg` | Beneficio "Sistema inmune" y aviso general de alérgenos (Carta) |
| `icons/icon-flor.svg` | Beneficio "Función cognitiva" |
| `icons/icon-gota.svg` | Beneficio "Salud de la piel" |
| `icons/icon-estrella.svg` | Ventaja "Premios" (Club Vibra) |
| `icons/icon-alergeno-*.svg` | Solo si se aprueban los datos de "Alérgenos": gluten, cacahuete, frutos de cáscara, huevo, lácteos y soja |
| `logo/logo-vibra-carga.svg` | Pantalla de carga: "¡VIBRA!" en rosa `#DFB2CF`, una forma por letra |
| `illustrations/mapa-locales.svg` | Mapa ilustrado con los pins de San Andrés y La Marina |

## Vídeo (`assets/video/`)
| Archivo nuevo | Original | Uso previsto |
|---|---|---|
| `hero.mp4` | hero.mp4 | Vídeo del hero de Inicio (autoplay, muted, loop, playsinline). Ahora: 58 s y 6,5 MB. **Se recortará a 15–20 s y < 3 MB** |
| `hero-poster.jpg` | hero-poster.jpg | Imagen `poster` mientras carga el vídeo |

## Referencias (`docs/referencias/`) — no se usan en la web
- `figma/00-guia-de-estilo.png` … `04-donde-estamos.png`: diseños de Figma (PEC 3).
- `web-original/captura-*.jpg`: capturas de vibracaiclub.com.
- `web-original/pantalla-carga.png`: pantalla de carga original.

## Notas técnicas
- Varios SVG comparten el mismo `id="clip-path"`. Si se insertan **en línea** dentro del HTML, los ids chocan: usarlos con `<img>` o renombrar los ids.
- Los SVG usan tonos ligeramente distintos a la guía. **Decidido en la Fase 1: se igualan a la paleta** (`#f04c31` → `#DE593E`, `#566eb5` → `#5B6DB0`, `#e8b0d1` → `#DFB2CF`, `#c1d080` → `#C6D38B`) y **se elimina el celeste `#83c8ef`** (está en `arandanos.svg` y `forma-naranja.svg`).
- **Recursos:** se procesan al principio de la Fase 3, en commits separados del HTML.
- **Correcciones de la Fase 1:** el inventario inicial identificaba mal `bowl-mesa`, `bowl-pared-vibra` y `gift-card-*`. Se corrigió tras revisar cada imagen (ver `PLAN.md` → Fase 1 → Errores).
