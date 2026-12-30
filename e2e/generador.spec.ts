import { expect, test } from '@playwright/test'

test('genera, cambia y no falla al recargar', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error' || /hydration/i.test(m.text())) errors.push(m.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  await page.goto('/generador?modo=buenos-dias&tono=casual')
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(5)
  await expect(page.getByRole('combobox', { name: 'Modo' })).toContainText('Buenos días')
  await page.getByRole('button', { name: 'Ver otras' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Copiar' })).toHaveCount(5)
  expect(errors).toEqual([])
})

test('avisa si no puede copiar', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.goto('/generador')
  await page.getByRole('button', { name: 'Copiar' }).first().click()
  await expect(page.getByText('No se pudo copiar. Mantén pulsada la frase.')).toBeVisible()
})
