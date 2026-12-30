const KEY = 'ligueai:favoritas'

/** Recibe un getter porque acceder a `localStorage` ya puede lanzar. */
export function createFavorites(getStorage: () => Storage) {
  // null = el almacenamiento no sirve o sus datos no son una lista de textos.
  function read(): string[] | null {
    try {
      const data: unknown = JSON.parse(getStorage().getItem(KEY) ?? '[]')
      return Array.isArray(data) && data.every(item => typeof item === 'string') ? data : null
    } catch {
      return null
    }
  }

  function write(items: string[]) {
    try {
      getStorage().setItem(KEY, JSON.stringify(items))
      return true
    } catch {
      return false
    }
  }

  return {
    read,
    add(text: string) {
      const items = read()
      if (!items) return false
      return items.includes(text) || write([...items, text])
    },
    remove(text: string) {
      const items = read()
      if (!items) return false
      return write(items.filter(item => item !== text))
    },
    reset: () => write([])
  }
}
