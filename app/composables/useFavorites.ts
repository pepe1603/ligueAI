export function useFavorites() {
  const store = createFavorites(() => window.localStorage)
  const items = ref<string[]>([])
  const available = ref(true)

  function refresh() {
    const saved = store.read()
    items.value = saved ?? []
    available.value = saved !== null
  }

  function toggle(text: string) {
    const ok = items.value.includes(text) ? store.remove(text) : store.add(text)
    refresh()
    if (!ok) available.value = false
  }

  function reset() {
    const ok = store.reset()
    refresh()
    if (!ok) available.value = false
  }

  onMounted(refresh)
  // Cambios hechos desde otra pestaña.
  useEventListener('storage', refresh)

  return { items, available, toggle, reset }
}
