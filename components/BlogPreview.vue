<script setup lang="ts">
const props = defineProps<{ copy: { eyebrow: string; title: string; allLabel: string; readLabel: string } }>()
// Nur die drei neuesten veröffentlichten Artikel auf der Startseite anzeigen.
const { data: posts } = await useAsyncData('home-blog-preview', () => getPublishedBlogPosts(3))
</script>

<template>
  <section v-if="posts?.length" v-reveal class="min-w-0" aria-labelledby="blog-preview-title">
    <div class="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="section-eyebrow">
          {{ props.copy.eyebrow }}
        </p>
        <h2 id="blog-preview-title" class="mb-0">{{ props.copy.title }}</h2>
      </div>

      <NuxtLink
        to="/blog"
        class="inline-flex w-fit items-center gap-2 text-sm font-semibold text-secondary transition hover:text-primary"
      >
        {{ props.copy.allLabel }}
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </div>

    <div class="grid gap-6 md:grid-cols-3">
      <BlogCard v-for="post in posts" :key="post.path" :post="post" :read-label="props.copy.readLabel" />
    </div>
  </section>
</template>
