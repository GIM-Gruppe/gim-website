import { defineCollection, defineContentConfig } from '@nuxt/content'

// Nur Markdown ist ein darstellbares Dokument. Die JSON-Dateien des Pages CMS
// bleiben unverändert und werden von den jeweiligen Vue-Seiten direkt importiert.
export default defineContentConfig({
  collections: {
    content: defineCollection({ type: 'page', source: '**/*.md' })
  }
})
