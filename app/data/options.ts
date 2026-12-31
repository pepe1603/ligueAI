export const MODES = [
  { id: 'romper-hielo', label: 'Romper el hielo' },
  { id: 'sacar-sonrisa', label: 'Sacar una sonrisa' },
  { id: 'buenos-dias', label: 'Buenos días' },
  { id: 'invitar-salir', label: 'Invitar a salir' },
  { id: 'coqueteo-sutil', label: 'Coqueteo sutil' }
] as const

export const TONES = [
  { id: 'divertido', label: 'Divertido' },
  { id: 'atrevido', label: 'Atrevido' },
  { id: 'romantico', label: 'Romántico' },
  { id: 'casual', label: 'Casual' },
  { id: 'elegante', label: 'Elegante' }
] as const

export const CONFIDENCES = [
  { id: 'poca', label: 'Poca' },
  { id: 'media', label: 'Media' },
  { id: 'mucha', label: 'Mucha' }
] as const

export const CONTEXTS = [
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'citas', label: 'App de citas' },
  { id: 'persona', label: 'En persona' }
] as const

export type ConfidenceId = typeof CONFIDENCES[number]['id']
export type ContextId = typeof CONTEXTS[number]['id']
export type ModeId = typeof MODES[number]['id']
export type ToneId = typeof TONES[number]['id']
