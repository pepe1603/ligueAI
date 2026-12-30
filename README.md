# ligueAI

Frases en español para iniciar una conversación, sacar una sonrisa o invitar a salir. Web estática, sin backend: Nuxt 4 y Nuxt UI.

## Ejecutar

Requiere Node 24 y pnpm 12.6.0.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Probar

```bash
pnpm test         # datos y lógica (Vitest)
pnpm lint
pnpm typecheck
pnpm exec playwright install chromium   # solo la primera vez
pnpm e2e          # genera el sitio y lo prueba en el navegador (puerto 4173)
```

## Publicar

```bash
pnpm generate     # deja el sitio en .output/public/
```

El servidor web debe servir esa carpeta con HTTPS y entregar el `index.html` de cada subcarpeta. Sin HTTPS no funciona el botón de copiar.

## Contenido

Las frases están en `app/data/phrases.ts`: 10 por cada modo y tono. `pnpm test` comprueba que no falten ni se repitan.

Ramas y releases: ver [CONTRIBUTING.md](CONTRIBUTING.md).
