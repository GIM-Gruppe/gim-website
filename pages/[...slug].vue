<script setup lang="ts">
// Nuxt Content v3: Markdown-Dokumente anhand der URL laden. Unbekannte Routen
// erhalten einen echten 404 statt einer leeren Seite mit dem entfernten ContentDoc.
// Beim statischen Aufruf kann ein abschließender Schrägstrich hinzukommen.
// Für das Laden und den Seitenschlüssel muss der Pfad identisch bleiben.
const path = useRoute().path.replace(/\/+$/, '')
const { data: page } = await useAsyncData(`content-${path}`, () => queryCollection('content').path(path).first())
if (!page.value || page.value.meta?.published === false) {
  throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
}
useHead({ title: page.value.title, meta: [{ name: 'description', content: page.value.description || '' }] })
</script>

<template>
  <div v-if="page">
    <Breadcrumbs :items="[{ label: page.title }]" />
    <LayoutContainer as="article">
      <PageIntro :title="page.title" eyebrow="GIM GmbH" />
      <ArticleBody :entry="page" />
    </LayoutContainer>
  </div>
</template>
