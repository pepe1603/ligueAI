<script setup lang="ts">
// ======================================================================
// SEO
// Ajusta title y description por proyecto. Las imagenes sociales (ogImage)
// se omiten a proposito: anade la tuya en public/ y descomenta abajo.
// ======================================================================

useSeoMeta({
  title: 'Nuxt UI Template',
  description: 'Plantilla de Nuxt 4 con Nuxt UI, Tailwind CSS v4 y tema claro/oscuro basado en tokens.'
})

// ogImage: coloca la imagen en public/ y descomenta la linea.
// useSeoMeta({ ogImage: '/og.png' })

useHead({
  htmlAttrs: {
    lang: 'es'
  },
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
})
</script>

<template>
  <UApp>
    <!--
      El shell (cabecera, contenido, pie) vive en layouts/default.vue, no
      aqui. Nuxt elige layout por pagina, asi que una pagina puede salirse del
      contenedor con `definePageMeta({ layout: false })`; con el shell en
      app.vue no habria forma de tener una pagina a sangre.

      <NuxtLayout> se renderiza por debajo de <NuxtPage>, asi que el orden del
      DOM es el mismo que antes: header, contenido, pie.
    -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!--
      Va aqui y FUERA de UPage, al final del template.

      Fuera de UPage porque es global: si viviera dentro, solo habria paleta
      en la pagina actual. Y al final para que en el orden del DOM quede
      despues del contenido, que es como debe estar una capa que se abre
      encima de todo.

      No hace falta ningun <ClientOnly>: el modal no se pinta hasta que se
      abre, asi que en el servidor no hay nada que hydratear.
    -->
    <AppCommandPalette />
  </UApp>
</template>
