<script setup lang="ts">
// Gemeinsame Inhaltsbreite; der Wrapper kann auch als semantischer Abschnitt dienen.
const props = withDefaults(defineProps<{
  topMargin?: boolean
  bottomMargin?: boolean
  as?: string
}>(), { topMargin: false, bottomMargin: false, as: 'div' })
</script>

<template>
  <component
    :is="props.as"
    class="mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8"
    :class="{
      'mt-12 md:mt-16': props.topMargin,
      'mb-12 md:mb-16': props.bottomMargin
    }"
  >
    <slot />
  </component>
</template>
