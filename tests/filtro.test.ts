import { expect, test } from 'vitest'
import { filterPhrases } from '../scripts/filtro.mjs'

test('descarta vacías, largas, repetidas y vetadas', () => {
  const candidates = [
    '  Hola, ¿qué tal?  ', '', 'x'.repeat(201), 'YA EXISTE', 'hola, ¿qué tal?',
    'Mándame una foto desnuda', 'Si no contestas me enfado', '¿Te apetece un café? Si no, sin problema.', 42
  ]
  expect(filterPhrases(candidates, ['ya existe'])).toEqual(['Hola, ¿qué tal?', '¿Te apetece un café? Si no, sin problema.'])
})
