<script setup lang="ts">
// Optionale Bildposition und Slot für weitere Vertrauenshinweise (z. B. Siegel).
const props = withDefaults(defineProps<{
  imgPos?: 'left' | 'right'
  imgsrc: string
  imgalt: string
  title: string
  description: string
}>(), { imgPos: 'right' })
</script>

<template>
  <section class="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
    <LightboxImage :src="props.imgsrc" :alt="props.imgalt"
      img-class="aspect-[4/3] w-full rounded-lg object-cover" button-class="w-full rounded-lg"
      :class="{ 'lg:order-last': props.imgPos === 'right' }" loading="lazy" />
    <div class="min-w-0">
      <h2>{{ props.title }}</h2>
      <p class="mt-4 text-secondary">{{ props.description }}</p>
      <slot name="after-text" />
    </div>
  </section>
</template>
