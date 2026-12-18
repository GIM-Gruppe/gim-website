<script setup lang="ts">
// Einheitlicher Seitenanfang unter den Breadcrumbs. Jede Seite liefert ihre
// eigenen Inhalte. Nur bei einem Bild wird rechts eine zweite Spalte angelegt.
defineProps<{
  title: string
  titleId?: string
  eyebrow?: string
}>()
</script>

<template>
  <header
    class="grid grid-cols-1 items-start gap-10 pb-12 pt-5 md:pb-16 md:pt-8"
    :class="{ 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]': $slots.media }"
  >
    <div class="max-w-4xl">
      <p v-if="eyebrow" class="section-eyebrow">{{ eyebrow }}<slot name="meta" /></p>
      <h1 :id="titleId" :class="{ 'mt-3': eyebrow }">{{ title }}</h1>
      <div v-if="$slots.default" class="editorial-copy mt-5">
        <slot />
      </div>
      <div v-if="$slots.actions" class="mt-8 flex flex-wrap gap-4">
        <slot name="actions" />
      </div>
    </div>
    <slot name="media" />
  </header>
</template>
