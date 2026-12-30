export function useFavorites() {
  const store = createFavorites(() => window.localStorage)
  const items = ref<string[]>([])
  const available = ref(true)
  const { notify } = useAppNotify()

  function refresh() {
    const saved = store.read()
    items.value = saved ?? []
    available.value = saved !== null
  }

  function toggle(text: string) {
    const removing = items.value.includes(text)
    const ok = removing ? store.remove(text) : store.add(text)
    refresh()
    if (!ok) {
      available.value = false
      // El aviso de la pagina puede quedar fuera de la vista; el toast no.
      notify(removing ? 'No se pudo quitar la favorita.' : 'No se pudo guardar la favorita.', 'error')
    }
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
