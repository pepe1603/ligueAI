import { expect, test } from 'vitest'
import { CONFIDENCES, CONTEXTS, MODES, TONES } from '../app/data/options'

test('confianzas y contextos', () => {
  expect(CONFIDENCES.map(c => c.id)).toEqual(['poca', 'media', 'mucha'])
  expect(CONTEXTS.map(c => c.id)).toEqual(['whatsapp', 'instagram', 'citas', 'persona'])
})

test('modos y tonos', () => {
  expect(MODES.map(m => m.id)).toEqual(['romper-hielo', 'sacar-sonrisa', 'buenos-dias', 'invitar-salir', 'coqueteo-sutil'])
  expect(TONES.map(t => t.id)).toEqual(['divertido', 'atrevido', 'romantico', 'casual', 'elegante'])
})
