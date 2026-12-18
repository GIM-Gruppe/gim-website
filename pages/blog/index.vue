<script setup lang="ts">
// Blogliste: Lade-, Fehler- und Leerzustand getrennt darstellen.
import { useSeoMeta } from '~/composables/seo'
import page from '~/data/pages/blog.json'

const { data: posts, pending, error } = await useAsyncData('blog-posts', () => getPublishedBlogPosts())

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: 'Blog' }]" />
    <LayoutContainer>
      <PageIntro title-id="blog-title" :eyebrow="page.eyebrow" :title="page.title">
        <p>{{ page.description }}</p>
      </PageIntro>
      <section class="pb-12 md:pb-16" aria-label="Blogartikel">
        <div v-if="pending" role="status" aria-live="polite" class="py-8 text-secondary">
          Blogartikel werden geladen …
        </div>

        <div v-else-if="error" role="status" aria-live="assertive" class="py-8 text-red-700">
          Die Blogartikel konnten nicht geladen werden.
        </div>

        <div
          v-else-if="!posts?.length"
          class="border-t border-line pt-8"
        >
          <h2 class="mb-3">{{ page.emptyTitle }}</h2>
          <p class="mb-0">
            {{ page.emptyText }}
          </p>
        </div>

        <div v-else class="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <BlogCard v-for="post in posts" :key="post.path" :post="post" :read-label="page.readLabel" heading="h2" v-reveal />
        </div>
      </section>
    </LayoutContainer>
  </div>
</template>
