<script setup lang="ts">
// UHeader y UFooter traen su propio contenedor; solo el contenido necesita UContainer.
// El ancho sale de --ui-container (assets/css/main.css).
const links = [
  { label: 'Inicio', to: '/' },
  { label: 'Favoritas', to: '/favoritas' },
  { label: 'Guía', to: '/guia' }
]
</script>

<template>
  <div class="flex min-h-svh flex-col">
    <UHeader
      title="ligueAI"
      :menu="{ title: 'Menú', description: 'Navegación principal' }"
    >
      <UNavigationMenu :items="links" />

      <template #right>
        <ColorModeToggle />
      </template>

      <template #body>
        <UNavigationMenu
          :items="links"
          orientation="vertical"
          class="-mx-2.5"
        />
      </template>
    </UHeader>

    <UMain class="flex-1">
      <UContainer>
        <slot />
      </UContainer>
    </UMain>

    <USeparator />

    <UFooter>
      <p class="text-muted text-center text-sm">
        Úsalo como inspiración, con respeto y según el contexto.
      </p>
    </UFooter>
  </div>
</template>
