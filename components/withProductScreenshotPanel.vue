<script setup lang="ts">
// SAP-Übersicht: CMS-Leistungen, Bild und optionaler Buchungslink.
import { CheckBadgeIcon } from "@heroicons/vue/20/solid";

const props = withDefaults(defineProps<{
  title: string
  subtitle: string
  description: string
  image: string
  imagealt: string
  features: { title: string }[]
  bookings?: string
}>(), {
  title: '',
  subtitle: '',
  description: '',
  image: '',
  imagealt: '',
  features: () => []
})
</script>

<template>
  <PageIntro title-id="feature-section-title" :title="props.title" :eyebrow="props.subtitle">
    <p>{{ props.description }}</p>
    <ul v-if="props.features.length" class="grid gap-x-6 gap-y-4" :class="{ 'md:grid-cols-2': props.features.length > 4 }">
      <li v-for="feature in props.features" :key="feature.title" class="flex items-start gap-3">
        <CheckBadgeIcon class="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <span class="font-semibold text-foreground">{{ feature.title }}</span>
      </li>
    </ul>
    <template #actions>
      <Bookings :bookings="props.bookings" />
    </template>
    <template v-if="props.image" #media>
      <LightboxImage
        :src="props.image"
        :alt="props.imagealt"
        img-class="w-full rounded-lg object-cover"
        button-class="w-full rounded-lg"
        loading="eager"
      />
    </template>
  </PageIntro>
</template>
