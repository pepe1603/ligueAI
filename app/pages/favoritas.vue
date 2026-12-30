<script setup lang="ts">
useSeoMeta({ title: 'Favoritas · ligueAI' })

const { items, available, toggle, reset } = useFavorites()
const confirming = ref(false)
// La pagina pregenerada no conoce las favoritas: hasta montar no se dice que esta vacia.
const loaded = ref(false)
onMounted(() => loaded.value = true)

function confirmReset() {
  reset()
  confirming.value = false
}
</script>

<template>
  <UPage>
    <div class="mx-auto max-w-md py-8">
      <h1 class="text-highlighted text-2xl font-bold">
        Favoritas
      </h1>

      <UAlert
        v-if="!available"
        class="mt-4"
        color="neutral"
        variant="subtle"
        title="No se pueden guardar favoritas en este navegador."
      />
      <UButton
        v-if="!available"
        label="Restablecer favoritas"
        color="neutral"
        variant="outline"
        class="mt-3"
        @click="confirming = true"
      />

      <p
        v-if="loaded && available && !items.length"
        class="text-muted mt-6"
      >
        Todavía no tienes favoritas.
      </p>

      <ul class="mt-6 flex flex-col gap-3">
        <li
          v-for="phrase in items"
          :key="phrase"
        >
          <PhraseCard :text="phrase">
            <UButton
              label="Quitar"
              icon="i-lucide-trash-2"
              color="neutral"
              variant="ghost"
              @click="toggle(phrase)"
            />
          </PhraseCard>
        </li>
      </ul>

      <AppModal
        v-model:open="confirming"
        title="Restablecer favoritas"
        description="Se borrarán todas las favoritas guardadas en este navegador."
        confirm-label="Restablecer"
        @confirm="confirmReset"
      />
    </div>
  </UPage>
</template>
