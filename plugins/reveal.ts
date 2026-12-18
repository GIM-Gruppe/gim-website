import { createRevealObserver } from '~/utils/reveal'

export default defineNuxtPlugin(nuxtApp => {
  // Auf dem Server gibt die Direktive keine Attribute aus. Der Client beobachtet
  // nur markierte Elemente und räumt sie beim Wechsel der Route wieder auf.
  const reveal = import.meta.client ? createRevealObserver(window) : undefined
  nuxtApp.vueApp.directive('reveal', {
    mounted(element: Element) { reveal?.observe(element) },
    unmounted(element: Element) { reveal?.stop(element) }
  })
})
