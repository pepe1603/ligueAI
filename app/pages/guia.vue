<script setup lang="ts">
import { PHRASES } from '../data/phrases'

useSeoMeta({ title: 'Guía · ligueAI' })

const steps = [
  'Empieza con algo ligero.',
  'Busca un detalle personal.',
  'Coquetea sin presionar.',
  'Propón un plan concreto.',
  'Deja una salida cómoda para decir que no.'
]

const examples = Object.values(PHRASES['invitar-salir']).flat()
const example = ref('')
let seen: string[] = []

function showExample() {
  const result = pickPhrases(examples, seen, 1)
  example.value = result.picked[0] ?? ''
  seen = result.seen
}
</script>

<template>
  <UPage>
    <div class="mx-auto max-w-md py-8">
      <h1 class="text-highlighted text-2xl font-bold">
        Guía para invitar a salir
      </h1>

      <ol class="mt-6 list-decimal space-y-3 ps-5">
        <li
          v-for="step in steps"
          :key="step"
        >
          {{ step }}
        </li>
      </ol>

      <UButton
        label="Ver un ejemplo"
        size="lg"
        block
        class="mt-6"
        @click="showExample"
      />

      <PhraseCard
        v-if="example"
        :key="example"
        :text="example"
        class="mt-4"
      />
    </div>
  </UPage>
</template>
