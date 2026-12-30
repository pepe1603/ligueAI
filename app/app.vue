<script setup lang="ts">
import { es } from '@nuxt/ui/locale'

useSeoMeta({
  title: 'ligueAI',
  description: 'Frases en español para iniciar una conversación, sacar una sonrisa o invitar a salir.'
})

useHead({
  htmlAttrs: {
    lang: 'es'
  },
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
})
</script>

<template>
  <UApp :locale="es">
    <!-- El shell (cabecera, contenido, pie) vive en layouts/default.vue. -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
