---
name: javascript-animaciones
description: Reglas del JavaScript propio (módulos, mejora progresiva, accesibilidad) y especificación de cada interacción y animación de Vibra Açaí Club, incluida la pantalla de carga y la calculadora "Crea tu bowl". Úsala al escribir o revisar cualquier archivo de js/ o una animación CSS.
---

# JavaScript y animaciones — Vibra Açaí Club

## 1. Principios
- **Sin librerías** (ni GSAP, ni jQuery, ni CDN). Solo JavaScript del navegador: IntersectionObserver, Web Animations API (`element.animate()`), `matchMedia`, `sessionStorage` y `FormData`.
- **Mejora progresiva:** sin JS, todo el contenido se ve, la navegación funciona, la FAQ se abre (`<details>`) y "Crea tu bowl" se puede rellenar.
  - El estado inicial "oculto" de cualquier animación solo se aplica si `<html>` tiene la clase `js`, que pone un script en línea del `<head>`.
  - Nunca se oculta nada en el HTML que solo JS pueda volver a mostrar.
- **Movimiento reducido:** con `matchMedia('(prefers-reduced-motion: reduce)').matches` no hay pantalla de carga, ni animaciones de entrada o parallax, y el vídeo empieza en pausa. Las animaciones CSS se anulan en `css/base.css`.
- **Código propio:** los efectos de la web original se recrean desde cero a partir de su descripción. No se copia código, nombres internos ni claves de vibracaiclub.com.
- **Carga:** `<script type="module" src="js/main.js">` (diferido por defecto). Cada módulo exporta una función `init…()` que no hace nada si su elemento no está en la página.
- **Calidad:** `const`/`let` (nunca `var`), comparación estricta, sin variables globales, sin `console.log` y sin errores en consola.

## 2. Interacciones (archivo → comportamiento)

| Archivo | Comportamiento | Accesibilidad |
|---|---|---|
| `loader.js` + script en línea | Pantalla de carga (sección 3) | `aria-hidden="true"`; el foco nunca queda atrapado |
| `menu.js` | Hamburguesa por debajo de 1024 px; el panel se despliega de arriba abajo (300–600 ms) | `aria-expanded`, `aria-controls`, foco al primer enlace, Esc cierra y devuelve el foco, foco atrapado mientras está abierto, se cierra al pasar a escritorio |
| `accordion.js` | FAQ: animación de altura (200–300 ms) sobre `<details>`; la primera pregunta abierta, como en Figma | Se mantiene la semántica de `<summary>`; sin JS funciona igual |
| `forms.js` | Validación al enviar y al salir del campo: email válido, términos aceptados y campos obligatorios. Mensaje de éxito simulado | Error junto al campo con `aria-describedby` y `aria-invalid="true"`; resumen en `aria-live`; foco al primer error |
| `bowl-builder.js` | Total en vivo = precio del tamaño + 0,90 € × (toppings − incluidos, si es positivo) + extras (proteína 1,50 €, bebida 2,00 €, zumo 2,40 €). Formato `8,00 €` con `Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })` | Total en `<output aria-live="polite">`; indica cuántos toppings van incluidos y cuántos se cobran |
| `video.js` | Arranca el vídeo del hero con `play()` solo si no hay movimiento reducido (el HTML no lleva `autoplay`), quita `hidden` al botón de pausa/reproducir y lo gestiona | `aria-label` que alterna entre "Pausar vídeo" y "Reproducir vídeo" |
| `reveal.js` | Titulares palabra a palabra (cada palabra sube desde una máscara, con 60–100 ms entre palabras) e imágenes que se descubren con `clip-path` de abajo arriba. Una sola vez, al entrar el 15 % en pantalla | Al partir el texto se conserva el texto original (`aria-label` en el titular, palabras con `aria-hidden`) |
| `parallax.js` | Frutas flotantes y bowl recortado se desplazan más despacio que el scroll (como máximo ±120 px), con `requestAnimationFrame` y solo mientras son visibles | Decorativos (`alt=""`); desactivado con movimiento reducido |
| `hero.js` | Al terminar la pantalla de carga (o al cargar si no la hay): las letras del `<h1>` suben, el vídeo se abre desde el centro (`clip-path`) y el header baja. Todo dura 1,2 s como máximo | No retrasa la interacción; con movimiento reducido el hero aparece tal cual |

Con **CSS puro**: franja animada, header sticky y hover de la píldora con giro (ver [css-responsive](../css-responsive/SKILL.md)).
Opcionales (solo si Laura lo pide): rotación diagonal de "Te ofrecemos" al hacer scroll y separador curvo animado.

## 3. Pantalla de carga (requisitos de Laura)
- Inspirada en la original: fondo naranja `--color-naranja`, logo "¡VIBRA!" en rosa `--color-rosa`, sin "AÇAÍ CLUB" (variante `assets/logo/logo-vibra-carga.svg`, que se crea en la fase de recursos). Las letras aparecen desordenadas y la pantalla sale con una cortina.
- **Una vez por sesión:** clave propia en `sessionStorage` (`vibraCargaVista`).
- **2 s como máximo** de principio a fin, incluida la salida.
- **Nunca** aparece con `prefers-reduced-motion: reduce`, ni sin JS, ni si `sessionStorage` falla.
- **Nunca bloquea:** la página se pinta debajo desde el primer momento, la pantalla no espera a que carguen imágenes ni vídeo, y un temporizador de seguridad la elimina a los 2,5 s pase lo que pase.
- **Cómo se activa:** un script en línea mínimo del `<head>` decide si hay pantalla de carga y pone `data-carga="activa"` en `<html>`. El CSS solo la muestra con ese atributo.

## 4. Duraciones y curvas (variables en `tokens.css`)
- `--dur-rapida: 200ms`, `--dur-media: 400ms` y `--dur-lenta: 800ms`.
- `--curva-salida: cubic-bezier(0.22, 1, 0.36, 1)` y `--curva-rebote: cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Solo se animan `transform`, `opacity` y `clip-path`; nunca `width`, `height`, `top` o `left` (salvo la altura del acordeón).

## Lista de comprobación
- [ ] No hay dependencias: ni `import` de paquetes ni `<script src="https://…">`.
- [ ] Con JS desactivado, las 5 páginas se ven completas y los formularios y la FAQ funcionan.
- [ ] Con movimiento reducido: no hay pantalla de carga ni animaciones, y el vídeo está en pausa.
- [ ] La pantalla de carga sale una sola vez por sesión, dura 2 s como máximo y se elimina aunque algo falle.
- [ ] El menú, la FAQ, los formularios y la calculadora se pueden usar solo con el teclado.
- [ ] La calculadora da 8,00 € con Mediano y 2 toppings, 8,90 € con Mediano y 3 toppings, y 15,00 + 1,50 + 2,40 = 18,90 € con Gigante, 4 toppings, proteína y zumo.
- [ ] La consola no muestra errores ni `console.log` en ninguna página.
- [ ] No hay código copiado de vibracaiclub.com.
