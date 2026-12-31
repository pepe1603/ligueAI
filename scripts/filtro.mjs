// shortcut: lista corta de términos; no sustituye la revisión del autor. Ampliarla antes de la 2B.
const VETADOS = /\b(sexo|sexual|desnud\w*|cama|nudes?|excit\w*|cuerpazo|me debes|me enfado|obligad\w*|no acepto un no)\b|si no (contestas|respondes)/i

const clave = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

/** Deja las frases con texto, de hasta 200 caracteres, sin términos vetados y sin repetir. */
export function filterPhrases(candidates, existing = []) {
  const seen = new Set(existing.map(clave))
  const kept = []
  for (const raw of candidates) {
    const phrase = typeof raw === 'string' ? raw.trim() : ''
    if (!phrase || phrase.length > 200 || VETADOS.test(clave(phrase)) || seen.has(clave(phrase))) continue
    seen.add(clave(phrase))
    kept.push(phrase)
  }
  return kept
}
