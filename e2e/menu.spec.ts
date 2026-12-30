import { expect, test } from '@playwright/test'

test('el menú móvil tiene nombre en español', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Menú')
  await expect(page.getByRole('dialog')).toHaveAccessibleDescription('Navegación principal')
})
