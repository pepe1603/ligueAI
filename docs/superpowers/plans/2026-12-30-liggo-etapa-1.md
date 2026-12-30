# ligueAI, etapa 1: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar una web estática que da frases por modo y tono, con copiar, favoritas y guía para invitar a salir.

**Architecture:** Sobre la plantilla `nuxt-ui-template` ya presente en el repo, generada con `nuxt generate`; las frases son datos del proyecto. La lógica va en funciones puras (`app/utils`), probadas con Vitest; las páginas solo las usan. Sin backend ni Supabase.

**Tech Stack:** Node 24, pnpm 12.6.0, Nuxt 4, Nuxt UI 4, Tailwind CSS 4, TypeScript (todo de la plantilla); Vitest, Playwright y `serve` para pruebas.

**Spec:** `docs/superpowers/specs/2026-12-30-liggo-design.md`

Las etapas 2 (IA) y 3 (cuentas) tendrán su propio plan.

## Forma de trabajo

**Ramas** (ver `CONTRIBUTING.md`): en remoto solo `main` y `develop`. La etapa 1 se hace en `feat/etapa-1`, creada desde `develop` y nunca subida. Al terminar cada tarea, con su validación en verde:

```bash
git add <archivos de la tarea> docs/SEGUIMIENTO.md
git commit -m "<mensaje de la tarea>"
git switch develop && git pull --ff-only origin develop
git merge --no-ff feat/etapa-1 && git push origin develop
git switch feat/etapa-1
```
`main` solo recibe la release, con permiso del autor. Al cerrar la etapa: `git branch -d feat/etapa-1`.

**Seguimiento:** `docs/SEGUIMIENTO.md` es la memoria del proyecto. Se lee al empezar y se actualiza en el mismo commit de cada tarea, con el comando de validación y su resultado. Los pasos del plan se marcan a medida que se completan.

**graphify (obligatorio):** antes de la tarea 1, ejecutar `/graphify .`. Para entender el código, consultar primero el grafo (`/graphify query "<pregunta>"`) y después leer archivos. Tras cada tarea, `/graphify . --update`. `graphify-out/` no se versiona.

## Global Constraints

- Repositorio `ligueAI`; todas las rutas son relativas a su raíz. Nombre visible: ligueAI.
- Interfaz y frases en español. Pensada primero para móvil (360 px de ancho sin desplazamiento horizontal).
- Modos (id: etiqueta): `romper-hielo`: Romper el hielo; `sacar-sonrisa`: Sacar una sonrisa; `buenos-dias`: Buenos días; `invitar-salir`: Invitar a salir; `coqueteo-sutil`: Coqueteo sutil.
- Tonos: `divertido`: Divertido; `atrevido`: Atrevido; `romantico`: Romántico; `casual`: Casual; `elegante`: Elegante.
- 10 frases por combinación (250). Nada de acoso, presión ni contenido sexual; "atrevido" es coqueto, nunca sexual. No prometer que "funcionan".
- Aviso visible en todas las páginas: "Úsalo como inspiración, con respeto y según el contexto."
- Botones con nombre accesible, uso por teclado, contraste mínimo 4.5:1.
- Sin Supabase ni servidor propio.
- Interfaz con componentes de Nuxt UI y tokens semánticos (`text-muted`, `bg-elevated`), nunca shades ni hex.
- `pnpm`, nunca `npm`. Dependencias nuevas: solo `vitest`, `@playwright/test` y `serve`.
- `app/data` no se auto-importa: usar importaciones relativas para que Vitest funcione.
- Commits sin atribución a herramientas ni coautores.

## Review Focus

1. Dirección con parámetros inválidos (`/generador?modo=xyz`): se usan los valores por defecto (tarea 3).
2. `localStorage` bloqueado, lleno o con datos dañados: la web funciona y lo indica (tarea 4).
3. Portapapeles no disponible o denegado: se avisa y la frase queda seleccionable (tarea 3).
4. Frases al azar en una página pregenerada: sin errores de hidratación al recargar (tarea 3).
5. Dos pestañas abiertas: guardar en una no borra lo guardado en la otra (tarea 4).

---

### Task 1: Base, opciones e inicio

**Files:**
- Modify: `package.json`, `nuxt.config.ts`, `.gitignore`, `.github/workflows/ci.yml`, `app/app.vue`, `app/layouts/default.vue`, `app/pages/index.vue`
- Create: `app/data/options.ts`
- Delete: `app/components/AppCommandPalette.vue`, `app/utils/commandPalette.ts`
- Test: `tests/options.test.ts`

**Interfaces:**
- Produces: `MODES`, `TONES` (arrays `as const` de `{ id, label }`), `type ModeId`, `type ToneId` en `app/data/options.ts`.

- [x] **Step 1: Comprobar la plantilla antes de tocarla**

```bash
git switch develop && git pull --ff-only origin develop && git switch -c feat/etapa-1
pnpm install && pnpm lint && pnpm typecheck
```
Expected: sin errores. Si ya fallan, anotarlo en el seguimiento y avisar antes de seguir.

- [x] **Step 2: Preparar pruebas**

`pnpm add -D vitest @playwright/test serve`. Scripts nuevos en `package.json`: `generate: nuxt generate`, `test: vitest run tests`, `e2e: playwright test`. Cambiar `name` a `ligueai`. Añadir a `.gitignore`: `graphify-out`, `test-results`, `playwright-report`. Añadir a `ci.yml` el paso `pnpm run test`.

- [x] **Step 3: Escribir la prueba que falla**

```ts
test('modos y tonos', () => {
  expect(MODES.map(m => m.id)).toEqual(['romper-hielo', 'sacar-sonrisa', 'buenos-dias', 'invitar-salir', 'coqueteo-sutil'])
  expect(TONES.map(t => t.id)).toEqual(['divertido', 'atrevido', 'romantico', 'casual', 'elegante'])
})
```
Run: `ppnpm test`. Expected: FAIL (no existe `options`).

- [x] **Step 4: Implementar**

- `options.ts` según Global Constraints.
- `app.vue`: título `ligueAI`, descripción propia y quitar `<AppCommandPalette />`.
- `default.vue`: nombre ligueAI; navegación a Inicio, Favoritas y Guía; quitar buscar y GitHub; conservar el cambio de tema; el aviso en el pie.
- `index.vue`: texto "Genera el mensaje perfecto para romper el hielo, sacarle una sonrisa o invitar a salir sin sonar intenso." y un enlace por modo a `/generador?modo=<id>`.
- `nuxt.config.ts`: `nitro.prerender.routes: ['/']` e `icon.clientBundle.scan: true` (sin servidor, los iconos deben ir en el paquete). Actualizar el comentario de la plantilla sobre no pregenerar: no hay imágenes, así que ipx no se usa.

- [x] **Step 5: Verificar y hacer commit**

Run: `ppnpm test && pnpm lint && pnpm typecheck` (PASS) y `pnpm dev` (el inicio muestra 5 enlaces). Las páginas enlazadas llegan en las tareas 3 a 5.
Commit: `feat: proyecto base e inicio` y flujo de "Forma de trabajo".

### Task 2: Las 250 frases

**Files:**
- Create: `app/data/phrases.ts`
- Test: `tests/phrases.test.ts`

**Interfaces:**
- Consumes: `MODES`, `TONES`, `ModeId`, `ToneId`.
- Produces: `PHRASES: Record<ModeId, Record<ToneId, string[]>>`.

- [x] **Step 1: Escribir la prueba que falla**

```ts
test('10 frases válidas por combinación y sin repetidas', () => {
  const all: string[] = []
  for (const m of MODES) for (const t of TONES) {
    const list = PHRASES[m.id][t.id]
    expect(list, `${m.id}/${t.id}`).toHaveLength(10)
    for (const p of list) {
      expect(p).toBe(p.trim())
      expect(p.length).toBeGreaterThan(0)
      expect(p.length).toBeLessThanOrEqual(200)
    }
    all.push(...list)
  }
  expect(new Set(all.map(p => p.toLowerCase())).size).toBe(250)
})
```
Run: `pnpm test`. Expected: FAIL (no existe `phrases`).

- [x] **Step 2: Redactar las frases**

Español neutro, sin suponer el género de quien escribe ni de quien recibe, sin nombres propios ni huecos que rellenar. Cumplen las reglas de contenido de Global Constraints. Las de `invitar-salir` proponen un plan concreto y permiten decir que no.

- [x] **Step 3: Verificar** `pnpm test` → PASS.

- [ ] **Step 4: Revisión del autor**

Pedir al autor que lea y corrija las 250 frases. Se puede seguir con las tareas 3 a 5 mientras tanto, pero no publicar sin su visto bueno.

- [x] **Step 5: Commit** `feat: frases iniciales` y flujo de "Forma de trabajo"

### Task 3: Generador y copiar

**Files:**
- Create: `app/utils/selection.ts`, `app/utils/pickPhrases.ts`, `app/utils/copyText.ts`, `app/components/PhraseCard.vue`, `app/pages/generador.vue`, `playwright.config.ts`
- Test: `tests/generator.test.ts`, `e2e/generador.spec.ts`

**Interfaces:**
- Consumes: `PHRASES`, `MODES`, `TONES`.
- Produces:
  - `parseSelection(query: Record<string, unknown>): { mode: ModeId; tone: ToneId }` (claves `modo`, `tono`)
  - `pickPhrases(all: string[], seen: string[], count: number, random?: () => number): { picked: string[]; seen: string[] }`
  - `copyText(text: string, clipboard: Pick<Clipboard, 'writeText'> | undefined): Promise<boolean>`
  - `<PhraseCard :text="string" />`, con botón "Copiar" y un `<slot />` para más botones.

- [x] **Step 1: Escribir las pruebas que fallan**

```ts
test('parámetros inválidos usan los valores por defecto', () => {
  const def = { mode: 'romper-hielo', tone: 'divertido' }
  expect(parseSelection({})).toEqual(def)
  expect(parseSelection({ modo: 'xyz', tono: ['casual', 'x'] })).toEqual(def)
  expect(parseSelection({ modo: 'buenos-dias', tono: 'casual' })).toEqual({ mode: 'buenos-dias', tone: 'casual' })
})

test('muestra las no vistas antes de repetir', () => {
  const all = Array.from({ length: 10 }, (_, i) => `f${i}`)
  const a = pickPhrases(all, [], 5)
  const b = pickPhrases(all, a.seen, 5)
  expect(new Set([...a.picked, ...b.picked]).size).toBe(10)
  const c = pickPhrases(all, b.seen, 5)
  expect(new Set(c.picked).size).toBe(5)
  expect(c.seen).toEqual(c.picked)
})

test('copiar devuelve false si no se puede', async () => {
  expect(await copyText('a', undefined)).toBe(false)
  expect(await copyText('a', { writeText: () => Promise.reject(new Error('denegado')) })).toBe(false)
  expect(await copyText('a', { writeText: () => Promise.resolve() })).toBe(true)
})
```
Run: `pnpm test`. Expected: FAIL.

- [x] **Step 2: Implementar las tres funciones** y verificar: `pnpm test` → PASS.

- [x] **Step 3: Página y tarjeta**

- Dos `USelect` dentro de `UFormField` (Modo, Tono), inicializados con `parseSelection(route.query)`.
- Las frases se eligen solo en el cliente (`onMounted` y al cambiar la selección), nunca al pregenerar.
- Cambiar modo o tono vacía `seen`. Botón "Ver otras".
- "Copiar" pasa `navigator.clipboard` a `copyText` y muestra "Copiada" o "No se pudo copiar. Mantén pulsada la frase." en una zona `aria-live="polite"`.
- Añadir `/generador` a `nitro.prerender.routes`.

- [x] **Step 4: Prueba en navegador**

`playwright.config.ts`: `testDir: 'e2e'`, `webServer.command: 'pnpm generate && pnpm exec serve .output/public -l 4173'`, `baseURL: 'http://localhost:4173'`, ventana de 360×740.

```ts
test('genera, cambia y no falla al recargar', async ({ page }) => {
  const errors: string[] = []
  page.on('console', m => { if (m.type() === 'error' || /hydration/i.test(m.text())) errors.push(m.text()) })
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
  await page.goto('/generador?modo=buenos-dias&tono=casual')
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(5)
  await page.getByRole('button', { name: 'Ver otras' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(5)
  expect(errors).toEqual([])
})
```
Run: `pnpm exec playwright install chromium && pnpm e2e`. Expected: PASS.

- [x] **Step 5: Commit** `feat: generador de frases` y flujo de "Forma de trabajo"

### Task 4: Favoritas

**Files:**
- Create: `app/utils/favorites.ts`, `app/composables/useFavorites.ts`, `app/pages/favoritas.vue`
- Modify: `app/pages/generador.vue`, `nuxt.config.ts` (añadir `/favoritas` a las rutas)
- Test: `tests/favorites.test.ts`, `e2e/favoritas.spec.ts`

**Interfaces:**
- Consumes: `<PhraseCard />`.
- Produces:
  - `createFavorites(getStorage: () => Storage)` → `{ read(): string[] | null; add(text: string): boolean; remove(text: string): boolean; reset(): boolean }`. Clave `ligueai:favoritas`. `read()` devuelve `null` si el almacenamiento no sirve; `add` y `remove` devuelven `false` sin sobrescribir nada.
  - `useFavorites()` → `{ items: Ref<string[]>; available: Ref<boolean>; toggle(text: string): void; reset(): void }`

- [x] **Step 1: Escribir las pruebas que fallan**

`fake(initial?)` es un `Storage` en memoria definido en la prueba.

```ts
test('guarda sin duplicar y quita', () => {
  const s = fake(), f = createFavorites(() => s)
  f.add('a'); f.add('a')
  expect(f.read()).toEqual(['a'])
  f.remove('a')
  expect(f.read()).toEqual([])
})

test('dos instancias no se pisan', () => {
  const s = fake(), one = createFavorites(() => s), two = createFavorites(() => s)
  one.add('a'); two.add('b')
  expect(one.read()).toEqual(['a', 'b'])
})

test.each(['{roto', '{"a":1}', '[1,2]'])('datos dañados: %s', raw => {
  const s = fake(raw), f = createFavorites(() => s)
  expect(f.read()).toBeNull()
  expect(f.add('a')).toBe(false)
  expect(s.getItem('ligueai:favoritas')).toBe(raw)
  expect(f.reset()).toBe(true)
  expect(f.read()).toEqual([])
})

test('almacenamiento bloqueado o lleno', () => {
  const blocked = createFavorites(() => { throw new Error('SecurityError') })
  expect(blocked.read()).toBeNull()
  expect(blocked.add('a')).toBe(false)
  const full = fake()
  full.setItem = () => { throw new Error('QuotaExceededError') }
  expect(createFavorites(() => full).add('a')).toBe(false)
})
```
Run: `pnpm test`. Expected: FAIL.

- [x] **Step 2: Implementar y verificar** `pnpm test` → PASS.

- [x] **Step 3: Interfaz**

- En el generador, botón "Favorita" con `aria-pressed`.
- `favoritas.vue`: lista con "Copiar" y "Quitar"; mensaje si está vacía.
- Si `available` es `false`: "No se pueden guardar favoritas en este navegador." y un botón "Restablecer favoritas" con confirmación.
- `useFavorites` lee en `onMounted` y al recibir el evento `storage`.

- [x] **Step 4: Prueba en navegador**

```ts
test('la favorita sigue tras recargar y se puede quitar', async ({ page }) => {
  await page.goto('/generador')
  await page.getByRole('button', { name: 'Favorita' }).first().click()
  await page.goto('/favoritas')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Quitar' })).toHaveCount(1)
  await page.getByRole('button', { name: 'Quitar' }).click()
  await expect(page.getByRole('button', { name: 'Quitar' })).toHaveCount(0)
})
```
Run: `pnpm e2e`. Expected: PASS.

- [x] **Step 5: Commit** `feat: favoritas` y flujo de "Forma de trabajo"

### Task 5: Guía para invitar a salir

**Files:**
- Create: `app/pages/guia.vue`
- Modify: `nuxt.config.ts` (añadir `/guia` a las rutas)
- Test: `e2e/guia.spec.ts`

**Interfaces:**
- Consumes: `PHRASES['invitar-salir']`, `pickPhrases`, `<PhraseCard />`.

- [x] **Step 1: Escribir la prueba que falla**

```ts
test('cinco pasos y un ejemplo', async ({ page }) => {
  await page.goto('/guia')
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(5)
  await page.getByRole('button', { name: 'Ver un ejemplo' }).click()
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(1)
})
```
`UMain` de la plantilla ya aporta `<main>`. Run: `pnpm e2e`. Expected: FAIL.

- [x] **Step 2: Implementar**

Lista ordenada: "Empieza con algo ligero."; "Busca un detalle personal."; "Coquetea sin presionar."; "Propón un plan concreto."; "Deja una salida cómoda para decir que no." El botón elige una frase al azar entre todos los tonos de `invitar-salir`.

- [x] **Step 3: Verificar** `pnpm e2e` → PASS.

- [x] **Step 4: Commit** `feat: guía para invitar a salir` y flujo de "Forma de trabajo"

### Task 6: Repaso y publicación

**Files:**
- Modify: `README.md`
- Modify: `app/assets/main.css` si el repaso lo pide

- [ ] **Step 1: Repaso**

Run: `ppnpm test && pnpm lint && pnpm typecheck && pnpm e2e`. Expected: todo PASS.
En las cuatro páginas: 360 px sin desplazamiento horizontal; todo alcanzable con teclado y con foco visible; accesibilidad en Lighthouse de 95 o más.

- [ ] **Step 2: Datos del servidor**

Preguntar al autor el subdominio, el acceso al VPS y qué servidor web usa. Confirmar que revisó las 250 frases.

- [ ] **Step 3: Publicar** (con permiso del autor)

`pnpm generate`, copiar `.output/public/` a una carpeta propia del subdominio y configurar un sitio nuevo en ese servidor, con HTTPS y sirviendo el `index.html` de cada carpeta. Antes de copiar, comprobar que el destino no contiene otro sitio. No tocar la configuración de los sitios existentes.

- [ ] **Step 4: Comprobar en el subdominio**

Desde un móvil: abrir cada dirección directamente, copiar una frase y guardar una favorita.

- [ ] **Step 5: Documentar y commit**

`README.md`: sustituir el de la plantilla (incluida su sección de prompt para agentes) por cómo ejecutar, probar y publicar, con los comandos usados y sin contraseñas ni claves. Commit: `docs: instrucciones de uso y publicación` y flujo de "Forma de trabajo"

- [ ] **Step 6: Release** (con permiso del autor)

Seguir "Publicar una release" de `CONTRIBUTING.md` con la etiqueta `v1.0.0` y borrar `feat/etapa-1`.
