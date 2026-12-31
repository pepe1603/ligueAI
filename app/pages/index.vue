<script setup lang="ts">
import { MODES } from '../data/options'
</script>

<template>
  <UPage>
    <div class="mx-auto max-w-md py-12 text-center">
      <UCard class="mb-6">
        <UIcon
          name="i-lucide-message-circle-heart"
          class="text-primary size-12"
          aria-hidden="true"
        />
        <GradientTitle
          size="sm"
          class="mt-3"
        >
          ligueAI · Frases para ligar con IA
        </GradientTitle>
        <p class="text-muted mt-4">
          Elige un momento y un tono, y copia una frase para romper el hielo o invitar a salir, con el toque justo de coqueteo.
        </p>
      </UCard>

      <ul class="mt-8 flex flex-col gap-3">
        <li
          v-for="mode in MODES"
          :key="mode.id"
        >
          <UButton
            :to="`/generador?modo=${mode.id}`"
            :label="mode.label"
            size="xl"
            block
          />
        </li>
      </ul>
    </div>
  </UPage>
</template>
