import { expect, test } from 'vitest'
import { createFavorites } from '../app/utils/favorites'

const KEY = 'ligueai:favoritas'

function fake(initial?: string): Storage {
  const data = new Map<string, string>(initial === undefined ? [] : [[KEY, initial]])
  return {
    get length() { return data.size },
    key: i => [...data.keys()][i] ?? null,
    getItem: k => data.get(k) ?? null,
    setItem: (k, v) => { data.set(k, v) },
    removeItem: (k) => { data.delete(k) },
    clear: () => data.clear()
  }
}

test('guarda sin duplicar y quita', () => {
  const s = fake(), f = createFavorites(() => s)
  f.add('a')
  f.add('a')
  expect(f.read()).toEqual(['a'])
  f.remove('a')
  expect(f.read()).toEqual([])
})

test('dos instancias no se pisan', () => {
  const s = fake(), one = createFavorites(() => s), two = createFavorites(() => s)
  one.add('a')
  two.add('b')
  expect(one.read()).toEqual(['a', 'b'])
})

test.each(['{roto', '{"a":1}', '[1,2]'])('datos dañados: %s', (raw) => {
  const s = fake(raw), f = createFavorites(() => s)
  expect(f.read()).toBeNull()
  expect(f.add('a')).toBe(false)
  expect(f.remove('a')).toBe(false)
  expect(s.getItem(KEY)).toBe(raw)
  expect(f.reset()).toBe(true)
  expect(f.read()).toEqual([])
})

test('almacenamiento bloqueado o lleno', () => {
  const blocked = createFavorites(() => {
    throw new Error('SecurityError')
  })
  expect(blocked.read()).toBeNull()
  expect(blocked.add('a')).toBe(false)
  expect(blocked.reset()).toBe(false)
  const full = fake()
  full.setItem = () => {
    throw new Error('QuotaExceededError')
  }
  expect(createFavorites(() => full).add('a')).toBe(false)
})
