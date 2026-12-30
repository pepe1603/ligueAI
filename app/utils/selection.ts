import { MODES, TONES, type ModeId, type ToneId } from '../data/options'

export function parseSelection(query: Record<string, unknown>): { mode: ModeId, tone: ToneId } {
  return {
    mode: MODES.find(m => m.id === query.modo)?.id ?? MODES[0].id,
    tone: TONES.find(t => t.id === query.tono)?.id ?? TONES[0].id
  }
}
