/** Die kompakte Vorschau wird von Blogliste und Startseite gemeinsam genutzt. */
export interface BlogPostSummary {
  path: string
  title: string
  description: string
  date: string
  category: string
  image: string
  imageAlt: string
}
interface ContentEntry {
  path: string
  title?: string
  description?: string
  meta?: Record<string, unknown> | null
}

// Nicht im Collection-Schema definierte Frontmatter-Felder liegen in meta.
function readMeta(entry: ContentEntry, key: string): unknown {
  return entry.meta?.[key]
}
function isPublished(entry: ContentEntry): boolean {
  // Bestehende Regel beibehalten: Nur ausdrücklich deaktivierte Artikel ausblenden.
  return readMeta(entry, 'published') !== false
}
function toSummary(entry: ContentEntry): BlogPostSummary {
  return {
    path: entry.path,
    title: entry.title || 'Unbenannter Artikel',
    description: entry.description || '',
    date: String(readMeta(entry, 'date') || ''),
    category: String(readMeta(entry, 'category') || 'Aktuelles'),
    image: String(readMeta(entry, 'image') || ''),
    imageAlt: String(readMeta(entry, 'imageAlt') || entry.title || '')
  }
}

// Blogartikel absteigend nach ISO-Datum sortieren; optional nur die neuesten laden.
export async function getPublishedBlogPosts(limit?: number): Promise<BlogPostSummary[]> {
  const entries = await queryCollection('content').where('path', 'LIKE', '/blog/%').all()
  const posts = entries.filter(entry => entry.path !== '/blog' && isPublished(entry)).map(toSummary)
    .sort((a, b) => b.date.localeCompare(a.date))
  return typeof limit === 'number' ? posts.slice(0, limit) : posts
}

// Ein Entwurf darf auch über die direkte URL nicht ausgeliefert werden.
export async function getPublishedBlogPost(path: string) {
  const entry = await queryCollection('content').path(path).first()
  return entry && isPublished(entry) ? entry : null
}

// Uhrzeit mittags vermeidet typische Datumsverschiebungen bei lokalen Zeitzonen.
export function formatBlogDate(date: string): string {
  if (!date) return ''
  const parsedDate = new Date(`${date}T12:00:00`)
  if (Number.isNaN(parsedDate.getTime())) return date
  return new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'long', year: 'numeric' }).format(parsedDate)
}
