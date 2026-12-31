import { expect, test } from 'vitest'
import { generate, readText } from '../scripts/generar.mjs'

const answer = (tag: string) => ['poca', 'media', 'mucha'].flatMap(confianza =>
  ['whatsapp', 'instagram', 'citas', 'persona'].map(contexto => ({
    confianza, contexto, frases: [1, 2, 3].map(n => `${tag} ${confianza} ${contexto} ${n}`)
  })))

test('guarda 12 combinaciones y no vuelve a pedir lo ya generado', async () => {
  const files: Record<string, Record<string, string[]>> = {}
  let calls = 0
  const run = () => generate({
    modes: ['buenos-dias'],
    tones: ['casual'],
    existing: [],
    ask: async () => (calls++, answer('a')),
    load: (mode: string) => files[mode] ?? {},
    save: (mode: string, data: Record<string, string[]>) => { files[mode] = data }
  })
  expect(await run()).toEqual([])
  await run()
  expect(calls).toBe(1)
  expect(Object.keys(files['buenos-dias']!)).toHaveLength(12)
  expect(files['buenos-dias']!['buenos-dias/casual/poca/citas']).toHaveLength(3)
})

test('una combinación incompleta queda pendiente', async () => {
  const items = answer('b')
  items[0]!.frases = ['solo una']
  const missing = await generate({
    modes: ['buenos-dias'], tones: ['casual'], existing: [],
    ask: async () => items, load: () => ({}), save: () => {}
  })
  expect(missing).toEqual(['buenos-dias/casual/poca/whatsapp'])
})

test('lee el texto de la respuesta y falla si está incompleta', () => {
  const body = { status: 'completed', steps: [{ type: 'thought' }, { type: 'model_output', content: [{ type: 'text', text: '{"a":1}' }] }] }
  expect(readText(body)).toBe('{"a":1}')
  expect(() => readText({ ...body, status: 'incomplete' })).toThrow('incomplete')
})
