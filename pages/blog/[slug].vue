<script setup lang="ts">
// Einzelner Blogbeitrag; Entwürfe und unbekannte URLs liefern einen Fehler.
import { useSeoMeta } from '~/composables/seo'
import page from '~/data/pages/blog.json'

const route = useRoute()
const path = `/blog/${String(route.params.slug)}`

const { data: post } = await useAsyncData(`blog-${String(route.params.slug)}`, () => getPublishedBlogPost(path))

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Blogartikel nicht gefunden' })
}

const meta = computed(() => (post.value?.meta && typeof post.value.meta === 'object' ? post.value.meta : {}) as Record<string, unknown>)
const date = computed(() => String(meta.value.date || ''))
const category = computed(() => String(meta.value.category || 'Aktuelles'))
const image = computed(() => String(meta.value.image || ''))
const imageAlt = computed(() => String(meta.value.imageAlt || post.value?.title || ''))

useSeoMeta(
  post.value.title || 'Blog | GIM GmbH',
  post.value.description || 'Blogartikel der GIM GmbH.'
)
</script>

<template>
  <div v-if="post">
    <Breadcrumbs :items="[{ label: 'Blog', to: '/blog' }, { label: post.title }]" />
    <LayoutContainer as="article">
      <PageIntro :eyebrow="category" :title="post.title">
        <template v-if="date" #meta>
          <time :datetime="date" class="ml-3 font-normal tracking-normal text-muted">{{ formatBlogDate(date) }}</time>
        </template>
        <p v-if="post.description">{{ post.description }}</p>
      </PageIntro>

      <figure v-if="image" class="mb-10 max-w-4xl overflow-hidden rounded-lg bg-surface-hover">
        <img :src="image" :alt="imageAlt" class="h-auto w-full object-cover" decoding="async" />
      </figure>
      <ArticleBody :entry="post" />

      <NuxtLink to="/blog" class="mt-10 inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">
        <span aria-hidden="true">←</span>
        {{ page.backLabel }}
      </NuxtLink>
    </LayoutContainer>
  </div>
</template>
