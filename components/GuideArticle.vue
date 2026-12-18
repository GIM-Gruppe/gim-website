<script setup lang="ts">
import { useSeoMeta } from '~/composables/seo'
import { cmsBlock } from '~/utils/cms-html'

// Dieselben vier Felder bilden die Kopfzeile und jede Datenzeile der Modelltabelle.
const columns = ['provider', 'internal', 'suitable'] as const
type ModelRow = Record<'model' | typeof columns[number], string>
interface GuideSection {
  title: string
  body: string
  ctaLabel?: string
  comparison?: { columns: ModelRow; rows: ModelRow[]; after?: string }
}

const props = defineProps<{
  label: string
  page: {
    seo: { title: string; description: string }
    hero: {
      title: string; eyebrow?: string; description?: string; paragraphs?: string[]
      ctaLabel?: string; image?: string; imageAlt?: string
    }
    summary: { title: string; body: string }
    sections: GuideSection[]
    faq: { title: string; items: { question: string; answer: string }[] }
    note?: string
  }
}>()

// Der Menüname ist für beide Artikel gleich, ihre Zielpfade sind unterschiedlich.
const canonical = new URL(useRoute().path, useSiteConfig().url).href
useSeoMeta(props.page.seo.title, props.page.seo.description)
useHead({
  link: [{ rel: 'canonical', href: canonical }],
  meta: [{ property: 'og:url', content: canonical }]
})
</script>

<template>
  <article class="guide">
    <Breadcrumbs :items="[{ label: 'IT-Ratgeber' }, { label }]" />
    <ServiceLead
      :title="page.hero.title"
      :eyebrow="page.hero.eyebrow"
      :description="page.hero.description"
      :paragraphs="page.hero.paragraphs"
      :image-src="page.hero.image"
      :image-alt="page.hero.imageAlt"
      :cta-label="page.hero.ctaLabel"
      cta-href="/contact"
    />

    <section class="bg-surface-muted">
      <LayoutContainer class="guide-grid py-10 md:py-14" v-reveal>
        <h2>{{ page.summary.title }}</h2>
        <div class="article-copy" v-html="cmsBlock(page.summary.body)" />
      </LayoutContainer>
    </section>

    <LayoutContainer>
      <section
        v-for="(section, index) in page.sections"
        :key="index"
        class="border-b border-line py-10 md:py-14"
        v-reveal
      >
        <div class="guide-grid">
          <h2 class="lg:sticky lg:top-28">{{ section.title }}</h2>
          <div>
            <div class="article-copy" v-html="cmsBlock(section.body)" />
            <UiButton v-if="section.ctaLabel" class="mt-7" href="/contact" :label="section.ctaLabel" />
          </div>
        </div>

        <!-- Auf kleinen Bildschirmen stehen die Spaltenbezeichnungen direkt bei den Werten. -->
        <template v-if="section.comparison?.rows?.length">
          <table class="mt-8 w-full table-fixed text-left leading-relaxed" :aria-label="section.title">
            <thead class="sr-only md:not-sr-only">
              <tr class="bg-surface-muted text-foreground">
                <th scope="col" class="p-4 font-semibold">{{ section.comparison.columns.model }}</th>
                <th v-for="key in columns" :key="key" scope="col" class="p-4 font-semibold">
                  {{ section.comparison.columns[key] }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, rowIndex) in section.comparison.rows" :key="rowIndex" class="border-b border-line align-top">
                <th scope="row" class="p-4 font-semibold text-foreground">{{ row.model }}</th>
                <td v-for="key in columns" :key="key" class="p-4" :data-label="section.comparison.columns[key]">
                  {{ row[key] }}
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="section.comparison.after" class="article-copy mt-8" v-html="cmsBlock(section.comparison.after)" />
        </template>
      </section>
    </LayoutContainer>

    <FaqAccordion :title="page.faq.title" :items="page.faq.items" />
    <LayoutContainer v-if="page.note" class="mb-10">
      <p class="max-w-4xl text-muted">{{ page.note }}</p>
    </LayoutContainer>
  </article>
</template>

<style scoped>
.guide-grid {
  @apply grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16;
}
.guide :deep(.article-copy li::marker) { @apply font-semibold text-primary; }
.guide :deep(.article-copy a), .guide :deep(.editorial-copy a) {
  @apply text-primary underline underline-offset-4 hover:no-underline;
}
@media (max-width: 767px) {
  table, tbody, tr, th, td { display: block; }
  tbody th { @apply bg-surface-muted; }
  td { @apply py-3; }
  td::before { content: attr(data-label); @apply block text-sm font-semibold text-foreground; }
  tr + tr { @apply mt-5; }
}
</style>
