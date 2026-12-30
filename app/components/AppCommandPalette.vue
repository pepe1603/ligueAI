<script setup lang="ts">
// ======================================================================
// AppCommandPalette
// La paleta de comandos global: ⌘K / Ctrl+K, o el boton del header.
//
// --------------------------------------------------------------------------
// QUE HACE ESTE COMPONENTE Y POR QUE ESTA SEPARADO
//
// Es global, asi que se monta UNA vez en app.vue, al final del template y
// fuera de UPage. Si viviera dentro de una pagina, solo habria paleta en
// esa pagina, y una paleta global que depende de la ruta es una paleta
// que no esta.
//
// El estado de "abierto" no vive aqui sino en utils/commandPalette.ts,
// porque el boton del header tambien tiene que abrirlo.
//
// --------------------------------------------------------------------------
// LA ESTRUCTURA: MODAL POR FUERA, PALETTE DENTRO
//
// UCommandPalette NO es un dialogo: es el contenido, sin capa ni foco
// atrapado. Por eso va dentro de UModal, que es quien pone el overlay,
// cierra con Escape y gestiona el foco. El palette solo pinta la lista.
//
// El puente entre los dos es su evento `update:open`, que emite el boton
// de cerrar. Sin ese `@update:open`, la X cerraria el palette por dentro y
// el modal se quedaria abierto encima: una capa invisible que se come los
// clics.
//
// --------------------------------------------------------------------------
// OJO: EL PALETTE NO SE CIERRA AL ELEGIR
//
// A primera vista parece que si, porque Enter elige el item. Pero al
// elegir solo se ejecuta su onSelect: `update:open` unicamente lo emite el
// boton de la X. Sin cerrarlo a mano, elegir "Formulario" navega pero deja
// el modal abierto encima de la pagina nueva.
//
// Por eso TODOS los items, tambien los que tienen `to`, llevan onSelect
// para cerrar. Un item puede tener las dos cosas a la vez: `to` navega y
// onSelect cierra.
//

const toast = useToast()
const colorMode = useColorMode()

const isOpen = useCommandPalette()

function close() {
  isOpen.value = false
}

async function copyUrl() {
  await navigator.clipboard.writeText(window.location.href)

  toast.add({
    title: 'URL copiada',
    description: 'Ya está en el portapapeles.',
    icon: 'i-lucide-circle-check',
    color: 'success'
  })
}

// ⌘K / Ctrl+K para abrir, y los atajos que el palette promete en sus kbds.
// Una sola llamada: useMagicKeys engancha listeners a window, y llamarlo
// dos veces los duplica. Ver utils/commandPalette.ts, donde esta el por que
// de que no acepte handlers en el objeto de opciones.
useCommandPaletteShortcuts({
  toggleColorMode: () => {
    colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark'
  },
  copyUrl
})

// Los grupos estaticos se declaran una vez y no dependen de nada, asi que
// no son un computed: un computed los recrearia en cada keystroke sin
// motivo, y ademas recrearia los onSelect.
const navigationGroup = {
  id: 'navigation',
  label: 'Navegación',
  items: [
    {
      label: 'Inicio',
      suffix: 'Design system completo',
      icon: 'i-lucide-house',
      to: '/',
      onSelect: close
    }
  ]
}

const actionsGroup = {
  id: 'actions',
  label: 'Acciones',
  items: [
    {
      label: 'Cambiar tema',
      suffix: 'Claro u oscuro',
      icon: 'i-lucide-sun-moon',
      kbds: ['meta', 'shift', 'l'],
      onSelect: () => {
        colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark'
        close()
      }
    },
    {
      label: 'Copiar la URL',
      suffix: 'La dirección de esta página',
      icon: 'i-lucide-clipboard',
      kbds: ['meta', 'shift', 'c'],
      onSelect: async () => {
        close()
        await copyUrl()
      }
    }
  ]
}

const groups = [navigationGroup, actionsGroup]
</script>

<template>
  <UModal
    v-model:open="isOpen"
    :ui="{ content: 'p-0 sm:p-0' }"
  >
    <template #content>
      <UCommandPalette
        :groups="groups"
        placeholder="Buscar páginas y acciones…"
        autofocus
        @update:open="isOpen = $event"
      >
        <template #footer>
          <div class="flex w-full items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <span class="text-dimmed flex items-center gap-1 text-xs">
                <UKbd>↑</UKbd>
                <UKbd>↓</UKbd>
                para moverse
              </span>

              <span class="text-dimmed flex items-center gap-1 text-xs">
                <UKbd>↵</UKbd>
                para elegir
              </span>
            </div>

            <span class="text-dimmed flex items-center gap-1 text-xs">
              <UKbd>esc</UKbd>
              para cerrar
            </span>
          </div>
        </template>
      </UCommandPalette>
    </template>
  </UModal>
</template>
