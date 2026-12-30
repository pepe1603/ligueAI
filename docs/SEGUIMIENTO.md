# Seguimiento

Leer al empezar cada sesión, junto con el [diseño](superpowers/specs/2026-12-30-liggo-design.md) y el [plan](superpowers/plans/2026-12-30-liggo-etapa-1.md).
Una tarea solo se marca cuando su validación pasó; anotar el comando y el resultado.

## Etapa 1 (rama local `feat/etapa-1`)

| Hecha | Tarea | Validación exigida | Resultado y fecha |
|---|---|---|---|
| [ ] | 0. Grafo inicial con graphify | existe `graphify-out/graph.json` | |
| [ ] | 1. Base, opciones e inicio | `pnpm test`, `pnpm lint`, `pnpm typecheck` | |
| [ ] | 2. Las 250 frases | `pnpm test` | |
| [ ] | 3. Generador y copiar | `pnpm test`, `pnpm e2e` | |
| [ ] | 4. Favoritas | `pnpm test`, `pnpm e2e` | |
| [ ] | 5. Guía para invitar a salir | `pnpm e2e` | |
| [ ] | 6. Repaso y publicación | todo lo anterior, Lighthouse y prueba en móvil | |
| [ ] | Revisión final independiente | sin fallos graves pendientes | |

## Pendiente del autor
- [ ] Revisar las 250 frases (antes de publicar)
- [ ] Subdominio, acceso al VPS y servidor web (tarea 6)
- [ ] Permiso para publicar y para la release en `main`

## Etapas siguientes (sin plan todavía)
- [ ] Etapa 2: IA con límites (falta elegir proveedor)
- [ ] Etapa 3: cuentas

## Notas y decisiones tomadas al construir
