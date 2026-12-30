import { expect, test } from '@playwright/test'

test('cinco pasos y un ejemplo', async ({ page }) => {
  await page.goto('/guia')
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(5)
  await page.getByRole('button', { name: 'Ver un ejemplo' }).click()
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(1)
})
