import { CONFIDENCES, CONTEXTS, MODES, TONES, type ConfidenceId, type ContextId, type ModeId, type ToneId } from '../data/options'

export function parseSelection(query: Record<string, unknown>): { mode: ModeId, tone: ToneId, confidence?: ConfidenceId, context?: ContextId } {
  return {
    mode: MODES.find(m => m.id === query.modo)?.id ?? MODES[0].id,
    tone: TONES.find(t => t.id === query.tono)?.id ?? TONES[0].id,
    confidence: CONFIDENCES.find(c => c.id === query.confianza)?.id,
    context: CONTEXTS.find(c => c.id === query.contexto)?.id
  }
}
