<script setup lang="ts">
import type { PageCollectionItemBase } from '@nuxt/content'

const props = defineProps<{ entry: PageCollectionItemBase }>()

// Nuxt Content übernimmt die erste Markdown-Überschrift oft auch als Seitentitel.
// Nur ein wortgleicher Titel entfällt im Text. Die CMS-Datei bleibt unangetastet.
const article = computed(() => {
  const { title, body } = props.entry
  const first = body.value[0]
  if (!Array.isArray(first) || first[0] !== 'h1' || first.length !== 3 || first[2] !== title) {
    return props.entry
  }
  return { ...props.entry, body: { ...body, value: body.value.slice(1) } }
})
</script>

<template>
  <!-- Die H1 gehört dem Seitenkopf. Weitere Titel im Artikel sind Abschnitte. -->
  <ContentRenderer
    :value="article"
    :components="{ h1: 'h2' }"
    class="article-copy prose dark:prose-invert prose-img:rounded-lg"
  />
</template>
