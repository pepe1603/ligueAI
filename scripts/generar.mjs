// Genera variantes para que el autor las revise. No forma parte de la web.
// Uso: GEMINI_API_KEY=... node scripts/generar.mjs [--modo buenos-dias] [--tono casual]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { CONFIDENCES, CONTEXTS, MODES, TONES } from '../app/data/options.ts'
import { PHRASES } from '../app/data/phrases.ts'
import { filterPhrases } from './filtro.mjs'

const MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.8-flash'
const URL_API = 'https://generativelanguage.googleapis.com/v1beta/interactions'

const SYSTEM = `Escribes frases en español para iniciar una conversación o invitar a salir, pensadas para personas adultas.
Sin género de quien escribe ni de quien recibe, sin nombres ni huecos que rellenar. Máximo 200 caracteres.
Nada sexual, ni presión, insistencia, culpa o comentarios sobre el cuerpo. No prometas que funcionan.
Las de invitar a salir proponen un plan concreto y dejan salida para decir que no. Usa español neutro, sin regionalismos.
No empieces con un saludo ("Hola", "Buenas"): ve directo a la frase y varía la forma de empezar.
No des por hecho nada que no sepas: ni charlas anteriores, ni recuerdos, ni reels o mensajes enviados, ni detalles del perfil, la ropa o las fotos de la otra persona. La frase debe poder enviarse tal cual.
Sé concreto y original: plantea un dilema, una elección o una pregunta fácil y divertida de contestar. Evita "¿qué tal tu día?" y "¿cómo va tu semana?".
Si el modo no es "Invitar a salir", no propongas planes, citas ni quedar, sea cual sea la confianza.
Toda frase pide una respuesta (pregunta o reto breve) y no se refiere a nada pasado.
Confianza poca: aún no se conocen. Media: ya han hablado un poco, sin citar de qué. Mucha: hay familiaridad y se puede bromear, sin inventar hechos.`

const SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          confianza: { type: 'string', enum: CONFIDENCES.map(c => c.id) },
          contexto: { type: 'string', enum: CONTEXTS.map(c => c.id) },
          frases: { type: 'array', items: { type: 'string' } }
        },
        required: ['confianza', 'contexto', 'frases']
      }
    }
  },
  required: ['items']
}

export function readText(body) {
  if (body.status !== 'completed') throw new Error(`Respuesta sin completar: ${body.status}`)
  const step = body.steps?.find(s => s.type === 'model_output')
  const text = step?.content?.filter(c => c.type === 'text').map(c => c.text).join('')
  if (!text) throw new Error('Respuesta sin texto')
  return text
}

/** Pide lo que falta, un modo y tono cada vez, y devuelve las combinaciones que siguen incompletas. */
export async function generate({ modes, tones, existing, ask, load, save }) {
  const missing = []
  for (const mode of modes) {
    const data = load(mode)
    for (const tone of tones) {
      const combos = CONFIDENCES.flatMap(c => CONTEXTS.map(x => ({ key: `${mode}/${tone}/${c.id}/${x.id}`, confianza: c.id, contexto: x.id })))
      if (combos.every(c => data[c.key])) continue
      const items = await ask(mode, tone)
      for (const { key, confianza, contexto } of combos) {
        if (data[key]) continue
        const found = items.find(i => i.confianza === confianza && i.contexto === contexto)
        const frases = filterPhrases(found?.frases ?? [], [...existing, ...Object.values(data).flat()]).slice(0, 3)
        if (frases.length === 3) data[key] = frases
        else missing.push(key)
      }
      save(mode, data)
    }
  }
  return missing
}

async function askGemini(mode, tone) {
  const label = (list, id) => list.find(o => o.id === id).label
  const input = `Modo: ${label(MODES, mode)}. Tono: ${label(TONES, tone)}.
Para cada combinación de confianza (${CONFIDENCES.map(c => c.id).join(', ')}) y contexto (${CONTEXTS.map(c => c.id).join(', ')}), escribe 3 frases distintas entre sí y adecuadas a esa confianza y ese lugar.`
  const res = await fetch(URL_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ model: MODEL, input, system_instruction: SYSTEM, store: false, response_format: { type: 'text', mime_type: 'application/json', schema: SCHEMA } }),
    signal: AbortSignal.timeout(180_000)
  })
  if (!res.ok) throw new Error(`Gemini respondió ${res.status}: ${(await res.text()).slice(0, 300)}`)
  return JSON.parse(readText(await res.json())).items
}

const file = mode => `revision/${mode}.json`

function load(mode) {
  try {
    return JSON.parse(readFileSync(file(mode), 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

function save(mode, data) {
  mkdirSync('revision', { recursive: true })
  writeFileSync(file(mode), JSON.stringify(data, null, 2) + '\n')
  console.log(`Guardado ${file(mode)}: ${Object.keys(data).length} combinaciones`)
}

function pick(list, id) {
  const ids = list.map(o => o.id)
  if (id && !ids.includes(id)) throw new Error(`Valor no válido: ${id}. Opciones: ${ids.join(', ')}`)
  return id ? [id] : ids
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (!process.env.GEMINI_API_KEY) throw new Error('Falta GEMINI_API_KEY en el entorno')
  const { values } = parseArgs({ options: { modo: { type: 'string' }, tono: { type: 'string' } } })
  const existing = Object.values(PHRASES).flatMap(t => Object.values(t).flat())
  const missing = await generate({ modes: pick(MODES, values.modo), tones: pick(TONES, values.tono), existing, ask: askGemini, load, save })
  if (missing.length) console.log(`Faltan ${missing.length} combinaciones; vuelve a ejecutar para completarlas.`)
}
