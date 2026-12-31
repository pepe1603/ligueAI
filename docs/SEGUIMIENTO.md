# Seguimiento

Leer al empezar cada sesión, junto con el [diseño](superpowers/specs/2026-12-30-liggo-design.md) y el [plan](superpowers/plans/2026-12-30-liggo-etapa-1.md).
Una tarea solo se marca cuando su validación pasó; anotar el comando y el resultado.

## Etapa 1 (rama local `feat/etapa-1`)

| Hecha | Tarea | Validación exigida | Resultado y fecha |
|---|---|---|---|
| [x] | 0. Grafo inicial con graphify | existe `graphify-out/graph.json` | grafo creado (175 nodos), 2026-12-30 |
| [x] | 1. Base, opciones e inicio | `pnpm test`, `pnpm lint`, `pnpm typecheck` | los tres en verde; `pnpm dev`: 5 enlaces en el inicio, 2026-12-30 |
| [x] | 2. Las 250 frases | `pnpm test` | en verde, 2026-12-30; pendiente la revisión del autor |
| [x] | 3. Generador y copiar | `pnpm test`, `pnpm e2e` | `pnpm test` 5/5, `pnpm e2e` 2/2, 2026-12-30 |
| [x] | 4. Favoritas | `pnpm test`, `pnpm e2e` | `pnpm test` 11/11, `pnpm e2e` 5/5, 2026-12-30 |
| [x] | 5. Guía para invitar a salir | `pnpm e2e` | `pnpm e2e` 6/6, 2026-12-30 |
| [ ] | 6. Repaso y publicación | todo lo anterior, Lighthouse y prueba en móvil | repaso hecho 2026-12-30: pruebas en verde, Lighthouse accesibilidad 100 en las 4 páginas, 360 px sin desplazamiento; falta publicar y probar en móvil (pide permiso) |
| [x] | Revisión final independiente | sin fallos graves pendientes | sin fallos críticos; 1 importante y 2 reclasificados, corregidos: `pnpm test` 12/12, `pnpm e2e` 8/8, 2026-12-30 |

## Pendiente del autor
- [ ] Revisar las 250 frases en `app/data/phrases.ts` (antes de publicar; ya redactadas)
- [ ] Subdominio, acceso al VPS y servidor web (tarea 6)
- [ ] Permiso para publicar y para la release en `main`

## Etapa 2: base generada más IA en vivo ([diseño](superpowers/specs/2026-12-31-etapa-2-hibrida-design.md))
- [ ] 2A: base ampliada, web estática ([plan](superpowers/plans/2026-12-31-etapa-2a.md), rama `feat/etapa-2a`)
- [ ] 2B: frases nuevas en vivo (sin plan todavía)

## Etapas siguientes (sin plan todavía)
- [ ] Etapa 3: cuentas

## Notas y decisiones tomadas al construir
- Contraste: en claro, `--ui-primary` pasa al rojo 700 y `--ui-text-muted` se oscurece (el 500 con texto blanco no llega a 4.5:1).
- `UApp` usa el idioma `es` de Nuxt UI para las etiquetas propias de sus componentes.
- Los enlaces a Favoritas y Guía se añaden con sus páginas: `nuxt generate` falla si hay enlaces sin página.
- Playwright arranca `serve` con `exec node_modules/.bin/serve`: con `pnpm exec` la suite no terminaba.

### Menores pendientes de la revisión final
- Al recargar se pierden el modo y el tono elegidos (no van a la URL).
- "Restablecer favoritas" no explica nada si el almacenamiento está bloqueado.
- El texto "Copiada" no se borra.
- "Ver otras" deja la vista al final de la lista.
- La página 404 sale en inglés.
- Frases a mirar al revisarlas: "Ahora te toca demostrarme…", "No lo desaproveches" y regionalismos (boliche, te late, te provoca, se me da fatal, tranqui, tapas, papas).
