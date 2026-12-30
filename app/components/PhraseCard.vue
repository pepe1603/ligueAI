<script setup lang="ts">
const props = defineProps<{ text: string }>()
const status = ref('')

async function copy() {
  // navigator.clipboard no existe en contextos sin HTTPS.
  status.value = await copyText(props.text, navigator.clipboard)
    ? 'Copiada'
    : 'No se pudo copiar. Mantén pulsada la frase.'
}
</script>

<template>
  <UCard>
    <p class="text-highlighted select-text">
      {{ text }}
    </p>

    <div class="mt-3 flex flex-wrap items-center gap-2">
      <UButton
        label="Copiar"
        icon="i-lucide-copy"
        color="neutral"
        variant="soft"
        @click="copy"
      />
      <slot />
    </div>

    <p
      class="text-muted text-sm not-empty:mt-2"
      aria-live="polite"
    >
      {{ status }}
    </p>
  </UCard>
</template>
