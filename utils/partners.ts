export interface Partner {
  name: string
  logo: string
  url: string
}

/** Nur explizite HTTP(S)-Links und lokale, vom CMS verwaltete Bildpfade zulassen. */
export function normalizePartner(value: unknown): Partner | null {
  if (!value || typeof value !== 'object') return null
  const { name, logo, url } = value as Partial<Partner>
  if (typeof name !== 'string' || typeof logo !== 'string' || typeof url !== 'string') return null

  const label = name.trim()
  const href = url.trim()
  const image = `/${logo.trim().replace(/^\/+/, '')}`
  if (!label || !/^https?:\/\//i.test(href) || /[\\\u0000-\u0020\u007f]/.test(href)) return null
  if (!image.startsWith('/assets/img/') || /%2f|%5c/i.test(image) || /[\\?#\u0000-\u001f\u007f]/.test(image)) return null

  try {
    const parsedUrl = new URL(href)
    if (!['http:', 'https:'].includes(parsedUrl.protocol) || parsedUrl.username || parsedUrl.password) return null
    // Auch URL-kodierte Traversal-Pfade, Schrägstriche und Steuerzeichen abweisen.
    const decoded = decodeURIComponent(image)
    if (!decoded.startsWith('/assets/img/') || /[\\?#%\u0000-\u001f\u007f]/.test(decoded) || decoded.split('/').some(part => part === '.' || part === '..')) return null
    if (!/\.(?:png|jpe?g|webp|svg|gif|avif)$/i.test(decoded)) return null
    return { name: label, logo: image, url: parsedUrl.href }
  } catch {
    return null
  }
}
