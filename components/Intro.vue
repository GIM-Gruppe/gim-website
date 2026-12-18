<script setup lang="ts">
// Wiederverwendbare Personen-Vorstellung mit Portrait und Beschreibung.
const props = defineProps<{
  name: string;
  role: string;
  intro: string;
  image: string;
  imageAlt?: string;
}>();
</script>

<template>
  <section
    class="py-6 px-6 bg-surface"
    :aria-labelledby="`person-${props.name}-heading`"
  >
    <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
      <!-- Portrait -->
      <div class="relative aspect-square w-60 max-w-full shrink-0">
        <LightboxImage
          :src="props.image"
          :alt="props.imageAlt || `Portrait von ${props.name}`"
          img-class="w-full h-full rounded-full object-cover"
          button-class="relative block w-full h-full rounded-full"
          loading="lazy"
        />
      </div>

      <!-- Text -->
      <div class="text-center md:text-left max-w-xl">
        <h2
          class="text-2xl font-semibold text-primary mb-1"
          :id="`person-${props.name}-heading`"
        >
          {{ props.name }}
        </h2>
        <p class="text-secondary text-sm mb-4 italic">
          {{ props.role }}
        </p>
        <p class="text-medium leading-relaxed">
          {{ props.intro }}
        </p>
      </div>
    </div>
  </section>
</template>
