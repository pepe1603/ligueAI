import { expect, test } from '@playwright/test'

const KEY = 'ligueai:favoritas'

test('la favorita sigue tras recargar y se puede quitar', async ({ page }) => {
  await page.goto('/generador')
  const first = page.getByRole('button', { name: 'Favorita' }).first()
  await first.click()
  await expect(first).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/favoritas')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Quitar' })).toHaveCount(1)
  await page.getByRole('button', { name: 'Quitar' }).click()
  await expect(page.getByRole('button', { name: 'Quitar' })).toHaveCount(0)
  await expect(page.getByText('Todavía no tienes favoritas.')).toBeVisible()
})

test('con datos dañados lo indica y permite restablecer', async ({ page }) => {
  await page.goto('/favoritas')
  await page.evaluate(key => localStorage.setItem(key, '{roto'), KEY)
  await page.reload()
  await expect(page.getByText('No se pueden guardar favoritas en este navegador.')).toBeVisible()
  await page.getByRole('button', { name: 'Restablecer favoritas' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Restablecer' }).click()
  await expect(page.getByText('Todavía no tienes favoritas.')).toBeVisible()
})

test('guardar en una pestaña no borra lo guardado en otra', async ({ context }) => {
  const one = await context.newPage()
  const two = await context.newPage()
  await one.goto('/generador')
  await two.goto('/generador?modo=buenos-dias')
  await expect(two.getByRole('button', { name: 'Favorita' })).toHaveCount(5)
  await one.getByRole('button', { name: 'Favorita' }).first().click()
  await two.getByRole('button', { name: 'Favorita' }).first().click()
  await one.goto('/favoritas')
  await expect(one.getByRole('button', { name: 'Quitar' })).toHaveCount(2)
})

test('si no se puede guardar, avisa a la vista junto al botón', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('lleno', 'QuotaExceededError')
    }
  })
  await page.goto('/generador')
  await page.getByRole('button', { name: 'Favorita' }).last().click()
  await expect(page.getByRole('listitem').filter({ hasText: 'No se pudo guardar la favorita.' })).toBeInViewport()
})
