# Seguimiento

Leer al empezar cada sesión, junto con el [diseño](superpowers/specs/2026-12-30-liggo-design.md) y el [plan](superpowers/plans/2026-12-30-liggo-etapa-1.md).
Una tarea solo se marca cuando su validación pasó; anotar el comando y el resultado.

## Etapa 1 (rama local `feat/etapa-1`)

| Hecha | Tarea | Validación exigida | Resultado y fecha |
|---|---|---|---|
| [x] | 0. Grafo inicial con graphify | existe `graphify-out/graph.json` | grafo creado (175 nodos), 2026-12-30 |
| [x] | 1. Base, opciones e inicio | `pnpm test`, `pnpm lint`, `pnpm typecheck` | los tres en verde; `pnpm dev`: 5 enlaces en el inicio, 2026-12-30 |
| [x] | 2. Las 250 frases | `pnpm test` | en verde, 2026-12-30; pendiente la revisión del autor |
| [ ] | 3. Generador y copiar | `pnpm test`, `pnpm e2e` | |
| [ ] | 4. Favoritas | `pnpm test`, `pnpm e2e` | |
| [ ] | 5. Guía para invitar a salir | `pnpm e2e` | |
| [ ] | 6. Repaso y publicación | todo lo anterior, Lighthouse y prueba en móvil | |
| [ ] | Revisión final independiente | sin fallos graves pendientes | |

## Pendiente del autor
- [ ] Revisar las 250 frases en `app/data/phrases.ts` (antes de publicar; ya redactadas)
- [ ] Subdominio, acceso al VPS y servidor web (tarea 6)
- [ ] Permiso para publicar y para la release en `main`

## Etapas siguientes (sin plan todavía)
- [ ] Etapa 2: IA con límites (falta elegir proveedor)
- [ ] Etapa 3: cuentas

## Notas y decisiones tomadas al construir
- Contraste: en claro, `--ui-primary` pasa al rojo 700 y `--ui-text-muted` se oscurece (el 500 con texto blanco no llega a 4.5:1).
- `UApp` usa el idioma `es` de Nuxt UI para las etiquetas propias de sus componentes.
