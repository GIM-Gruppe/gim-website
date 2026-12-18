/** Einheitliche Seitentitel und Open-Graph-Metadaten aus den CMS-Inhalten. */

export function useSeoMeta(title: string, description: string) {
  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
    ],
  })
}
