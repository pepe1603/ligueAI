import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  use: {
    baseURL: 'http://localhost:4173',
    viewport: { width: 360, height: 740 }
  },
  webServer: {
    // Sin `pnpm exec`: dejaria a serve en otro grupo de procesos y Playwright no podria cerrarlo.
    command: 'pnpm generate && exec node_modules/.bin/serve .output/public -l 4173',
    url: 'http://localhost:4173',
    timeout: 180_000
  }
})
