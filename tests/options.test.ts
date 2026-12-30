import { expect, test } from 'vitest'
import { MODES, TONES } from '../app/data/options'

test('modos y tonos', () => {
  expect(MODES.map(m => m.id)).toEqual(['romper-hielo', 'sacar-sonrisa', 'buenos-dias', 'invitar-salir', 'coqueteo-sutil'])
  expect(TONES.map(t => t.id)).toEqual(['divertido', 'atrevido', 'romantico', 'casual', 'elegante'])
})
