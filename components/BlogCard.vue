<script setup lang="ts">
import type { BlogPostSummary } from '~/composables/blog'

// Die Überschriftenebene richtet sich nach dem Kontext (Blogliste oder Vorschau).
const props = withDefaults(defineProps<{
  post: BlogPostSummary
  readLabel: string
  heading?: 'h2' | 'h3'
}>(), { heading: 'h3' })
</script>

<template>
  <article class="group min-w-0 border-t border-line pt-4">
    <NuxtLink :to="props.post.path" class="flex h-full flex-col gap-4">
      <div v-if="props.post.image" class="aspect-[16/9] overflow-hidden rounded-lg bg-surface-hover">
        <img :src="props.post.image" :alt="props.post.imageAlt" class="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" loading="lazy" decoding="async" />
      </div>
      <div class="flex flex-1 flex-col items-start">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span class="font-semibold text-primary">{{ props.post.category }}</span>
          <time v-if="props.post.date" :datetime="props.post.date">{{ formatBlogDate(props.post.date) }}</time>
        </div>
        <component :is="props.heading" class="card-title mt-3 transition-colors group-hover:text-primary">{{ props.post.title }}</component>
        <p class="mb-5 mt-3">{{ props.post.description }}</p>
        <span class="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
          {{ props.readLabel }} <span class="transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true">→</span>
        </span>
      </div>
    </NuxtLink>
  </article>
</template>
