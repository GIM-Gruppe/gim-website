<script setup lang="ts">
// Eine Bildkomponente für alle Seiten. Der native Dialog übernimmt Fokusfalle und Escape.
const props = withDefaults(defineProps<{
  src?: string | null
  alt?: string | null
  imgClass?: string
  buttonClass?: string
  loading?: 'lazy' | 'eager'
}>(), { src: '', alt: '', imgClass: '', buttonClass: '', loading: 'lazy' })
const dialogRef = ref<HTMLDialogElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const imageAlt = computed(() => props.alt || 'Bild')
function open() { dialogRef.value?.showModal() }
function close() { dialogRef.value?.close() }
function restoreFocus() { triggerRef.value?.focus() }
</script>

<template>
  <div class="min-w-0 max-w-full">
    <!-- Kein Bild bedeutet auch keine leere, funktionslose Schaltfläche. -->
    <button v-if="props.src" ref="triggerRef" type="button" class="group relative block max-w-full overflow-hidden text-left"
      :class="props.buttonClass" :aria-label="`${imageAlt} im Vollbild anzeigen`" @click="open">
      <img :src="props.src" :alt="props.alt || ''" class="block max-w-full" :class="props.imgClass" :loading="props.loading" decoding="async" />
      <span class="pointer-events-none absolute bottom-3 right-3 rounded bg-black/70 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">Vollbild ↗</span>
    </button>
    <!-- showModal legt den Dialog über alle Stacking-Kontexte (auch Sticky-Header). -->
    <dialog v-if="props.src" ref="dialogRef" class="image-dialog m-auto max-h-[95dvh] max-w-[95vw] overflow-auto rounded-lg bg-surface p-3 text-secondary" :aria-label="`${imageAlt} im Vollbild`" @close="restoreFocus" @click.self="close">
      <div class="flex justify-end pb-2">
        <button type="button" class="rounded px-3 py-2 text-sm font-semibold hover:bg-surface-hover" @click="close">Schließen</button>
      </div>
      <img :src="props.src" :alt="props.alt || ''" class="max-h-[80dvh] max-w-full object-contain" loading="lazy" />
    </dialog>
  </div>
</template>

<style scoped>
.image-dialog::backdrop { background: rgb(0 0 0 / .8); }
</style>
