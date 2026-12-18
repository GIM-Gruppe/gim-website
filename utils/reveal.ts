/** Alle mit v-reveal markierten Komponenten teilen sich einen Observer. */
export function createRevealObserver(win: Window & typeof globalThis) {
  const reducedMotion = win.matchMedia?.('(prefers-reduced-motion: reduce)')
  const observed = new Set<Element>()
  let observer: IntersectionObserver | undefined

  function stop(element: Element) {
    if (!observed.delete(element)) return
    element.classList.remove('reveal-pending')
    observer?.unobserve(element)
    if (!observed.size) {
      observer?.disconnect()
      observer = undefined
    }
  }

  function onVisibilityChange(entries: IntersectionObserverEntry[]) {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!observed.has(target)) continue

      // Die erste Meldung kommt nach dem Layout. Beim Seitenwechsel kann Vue
      // die Komponente noch an der Scrollposition der alten Seite einhängen.
      if (!isIntersecting && !reducedMotion?.matches) {
        // Den Innenabstand nur prüfen, wenn der obere Rand schon im Bild ist.
        const visibleHeight = win.innerHeight - boundingClientRect.top
        if (visibleHeight <= 0 || visibleHeight <= parseFloat(win.getComputedStyle(target).paddingTop)) {
          target.classList.add('reveal-pending')
          continue
        }
      }

      // Nur zuvor ausgeblendete Komponenten einblenden. Was beim Laden schon
      // sichtbar war, bleibt unverändert. Danach ist die Beobachtung beendet.
      if (!reducedMotion?.matches) target.classList.replace('reveal-pending', 'reveal-active')
      stop(target)
    }
  }

  function observe(element: Element) {
    if (!win.IntersectionObserver || reducedMotion?.matches) return
    if (!observer) {
      // Bis zu 80 px Innenabstand liegen vor der Überschrift. Erst starten,
      // wenn auch ein Teil des Inhalts über dem unteren Bildschirmrand liegt.
      const inset = Math.min(112, Math.floor(win.innerHeight / 4))
      observer = new win.IntersectionObserver(onVisibilityChange, {
        rootMargin: `0px 0px -${inset}px 0px`
      })
    }
    observed.add(element)
    observer.observe(element)
  }

  return { observe, stop }
}
