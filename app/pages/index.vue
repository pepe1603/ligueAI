<script setup lang="ts">
import { MODES } from '../data/options'
</script>

<template>
  <UPage>
    <div class="mx-auto max-w-md py-12 text-center">
      <h1 class="text-highlighted text-4xl font-bold">
        ligueAI
      </h1>

      <p class="text-muted mt-4">
        Genera el mensaje perfecto para romper el hielo, sacarle una sonrisa o invitar a salir sin sonar intenso.
      </p>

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
