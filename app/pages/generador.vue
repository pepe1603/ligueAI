<script setup lang="ts">
import { MODES, TONES } from '../data/options'
import { PHRASES } from '../data/phrases'

useSeoMeta({ title: 'Generador · ligueAI' })

const route = useRoute()
const mode = ref(parseSelection({}).mode)
const tone = ref(parseSelection({}).tone)
const phrases = ref<string[]>([])
let seen: string[] = []

function next() {
  const result = pickPhrases(PHRASES[mode.value][tone.value], seen, 5)
  phrases.value = result.picked
  seen = result.seen
}

function restart() {
  seen = []
  next()
}

function applyQuery() {
  const selection = parseSelection(route.query)
  mode.value = selection.mode
  tone.value = selection.tone
}

// Solo en el cliente: la pagina pregenerada no conoce la consulta ni puede sortear frases.
onMounted(() => {
  applyQuery()
  restart()
  watch([mode, tone], restart)
  // Al recargar, Nuxt aplica la consulta despues de hidratar.
  watch(() => route.query, applyQuery)
})
</script>

<template>
  <UPage>
    <div class="mx-auto max-w-md py-8">
      <h1 class="text-highlighted text-2xl font-bold">
        Generador de frases
      </h1>

      <div class="mt-4 grid grid-cols-2 gap-3">
        <UFormField label="Modo">
          <USelect
            v-model="mode"
            :items="[...MODES]"
            value-key="id"
            class="w-full"
          />
        </UFormField>
        <UFormField label="Tono">
          <USelect
            v-model="tone"
            :items="[...TONES]"
            value-key="id"
            class="w-full"
          />
        </UFormField>
      </div>

      <ul class="mt-6 flex flex-col gap-3">
        <li
          v-for="phrase in phrases"
          :key="phrase"
        >
          <PhraseCard :text="phrase" />
        </li>
      </ul>

      <UButton
        label="Ver otras"
        icon="i-lucide-refresh-cw"
        size="lg"
        block
        class="mt-4"
        @click="next"
      />
    </div>
  </UPage>
</template>
