---
name: git-documentacion
description: Flujo de Git (ramas, commits y pull requests) y formato de PLAN.md, README.md y docs/RECURSOS.md de Vibra Açaí Club. Úsala al empezar o cerrar una fase, al hacer cualquier commit y al actualizar la documentación.
---

# Git y documentación — Vibra Açaí Club

Repositorio: `LauraLustres/vibra-acai-club` (público). Publicación: GitHub Pages desde `main`, en la raíz.
Laura trabaja en local con GitHub Desktop y Visual Studio Code.

## 1. Ramas
- Una por fase, creada desde `main` **actualizado**, con el formato `fase-N-nombre`:

| Fase | Rama |
|---|---|
| 2 | `fase-2-entorno` |
| 3 | `fase-3-html` |
| 4 | `fase-4-css` |
| 5 | `fase-5-responsive` |
| 6 | `fase-6-javascript` |
| 7 | `fase-7-revision` |
| 8 | `fase-8-entrega` |

- No se trabaja nunca directamente en `main`, y no se hace `push --force` a `main`.
- Si Laura avisa de cambios hechos a mano, se trae `main` (o la rama) antes de seguir y se integran sin pisar su trabajo.

## 2. Commits
- En **español**, con un verbo en tercera persona del presente y la primera letra en mayúscula: "Añade…", "Corrige…", "Ajusta…", "Elimina…". Primera línea de 72 caracteres como máximo, sin punto final.
- **Pequeños** y de un solo tema (un bloque, una página, un componente). Por ejemplo: "Añade la sección de beneficios de Inicio", "Corrige el contraste del texto en la newsletter de Club".
- Nunca se suben secretos, `node_modules/` ni `.claude/settings.local.json` (ver `.gitignore`).

## 3. Pull requests
- Uno por fase, a `main`, titulado "**Fase N: …**" (por ejemplo, "Fase 2: entorno, Git y documentación").
- Cuerpo del PR:
  1. **Resumen.**
  2. **Archivos** creados o modificados.
  3. **Decisiones** aplicadas.
  4. **Qué revisar especialmente.**
  5. **Errores o dudas** detectados.
  6. **Pendiente.**
- **La IA no fusiona nunca.** Laura revisa y fusiona.

## 4. PLAN.md (historial del proyecto)
- **Tabla de fases:** número, nombre, rama, estado (⏳ Pendiente · 🔄 En curso · 👀 En revisión · ✅ Completada) y enlace al PR.
- **Una entrada por fase**, con estos apartados en este orden:
  1. **Fecha.**
  2. **Prompt de Laura:** literal, sin resumir ni corregir, en un bloque de cita o de código. Si hubo varios prompts en la fase, todos, en orden.
  3. **Qué hizo la IA.**
  4. **Qué revisó o corrigió Laura.**
  5. **Decisiones.**
  6. **Errores de la IA detectados:** también los de otras herramientas de IA usadas, como la conversación asesora.
- **Desviaciones de Figma:** tabla acumulada con el cambio, el motivo, la fase y el estado.
- **Pendiente:** lista viva de lo que queda abierto, con la fase en la que se resolverá.
- Se actualiza **dentro de la misma rama** de la fase, antes de abrir el PR.

## 5. README.md (entrega)
Secciones fijas:
1. Descripción.
2. Enlace al Figma.
3. Web publicada.
4. Estructura de carpetas.
5. Herramientas de IA (Claude Code y la conversación de Claude asesora de prompts y recursos).
6. Prompts principales.
7. Partes generadas con IA.
8. Cambios manuales.
9. Comparación con el proyecto manual (las 5 preguntas de la PEC).
10. Créditos.

Lo que aún no se puede rellenar dice "Se completará en la Fase 8".

## 6. docs/RECURSOS.md
- Cada archivo nuevo, renombrado o con un uso distinto se refleja en su tabla en el mismo PR.
- Los recursos creados por la IA (iconos, mapa, variante del logo) se marcan como "Generado con IA".

## Lista de comprobación (al cerrar cada fase)
- [ ] Se ha trabajado en la rama `fase-N-…`, creada desde `main` actualizado.
- [ ] Hay commits pequeños, en español y con el formato de la sección 2.
- [ ] La entrada de la fase en `PLAN.md` está completa, con el prompt literal, y "Desviaciones" y "Pendiente" están actualizadas.
- [ ] `docs/RECURSOS.md` refleja cualquier cambio de recursos.
- [ ] El informe de `revisor-qa` está incluido o resumido en el PR.
- [ ] El PR está abierto a `main` con el título "Fase N: …" y **sin fusionar**.
