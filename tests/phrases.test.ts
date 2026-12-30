import { expect, test } from 'vitest'
import { MODES, TONES } from '../app/data/options'
import { PHRASES } from '../app/data/phrases'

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

test('sin género ni presión en las frases señaladas en la revisión', () => {
  const all = Object.values(PHRASES).flatMap(tones => Object.values(tones).flat())
  expect(all.filter(p => /\bjunt[oa]s\b|para otros|puntos imaginarios|mejor contéstame/i.test(p))).toEqual([])
})
