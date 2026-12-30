/** Elige `count` frases no vistas al azar; cuando no queda ninguna, vuelve a empezar. */
export function pickPhrases(all: string[], seen: string[], count: number, random: () => number = Math.random) {
  let past = seen
  let pool = all.filter(p => !past.includes(p))
  if (!pool.length) {
    past = []
    pool = [...all]
  }
  const picked: string[] = []
  while (picked.length < count && pool.length) {
    picked.push(...pool.splice(Math.floor(random() * pool.length), 1))
  }
  return { picked, seen: [...past, ...picked] }
}
