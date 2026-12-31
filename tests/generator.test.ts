import { expect, test } from 'vitest'
import { copyText } from '../app/utils/copyText'
import { pickPhrases } from '../app/utils/pickPhrases'
import { parseSelection } from '../app/utils/selection'

test('parámetros inválidos usan los valores por defecto', () => {
  const def = { mode: 'romper-hielo', tone: 'divertido' }
  expect(parseSelection({})).toEqual(def)
  expect(parseSelection({ modo: 'xyz', tono: ['casual', 'x'] })).toEqual(def)
  expect(parseSelection({ modo: 'buenos-dias', tono: 'casual' })).toEqual({ mode: 'buenos-dias', tone: 'casual' })
})

test('confianza y contexto solo si son válidos', () => {
  expect(parseSelection({ confianza: 'poca', contexto: 'citas' })).toMatchObject({ confidence: 'poca', context: 'citas' })
  const none = parseSelection({ confianza: 'x', contexto: ['citas'] })
  expect(none.confidence).toBeUndefined()
  expect(none.context).toBeUndefined()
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
