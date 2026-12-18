<script setup lang="ts">
// Inhalte des Sliders stammen aus der Startseiten-Konfiguration.
interface Slide {
  title1: string
  title2?: string
  text?: string
  background_image: string
}
const props = withDefaults(defineProps<{ slides?: Slide[] }>(), { slides: () => [] })
const activeIndex = ref(0)
const activeSlide = computed(() => props.slides[activeIndex.value])
const paused = ref(false)
const hovering = ref(false)
const focused = ref(false)
const reducedMotion = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
let motionQuery: MediaQueryList | undefined

// Modulo ermöglicht den Wechsel vom letzten zum ersten Bild und umgekehrt.
function changeSlide(offset: number) {
  const count = props.slides.length
  if (count) activeIndex.value = (activeIndex.value + offset + count) % count
}
function onFocusOut(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) focused.value = false
}
function syncMotion() { reducedMotion.value = motionQuery?.matches ?? false }
function stopTimer() {
  if (timer !== undefined) clearInterval(timer)
  timer = undefined
}
onMounted(() => {
  motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  syncMotion()
  motionQuery?.addEventListener?.('change', syncMotion)
  // Ein einzelner Timer, der bei Nutzerinteraktion oder ausgeblendeter Seite nichts tut.
  timer = setInterval(() => {
    if (!paused.value && !hovering.value && !focused.value && !reducedMotion.value && !document.hidden) changeSlide(1)
  }, 6000)
})
onUnmounted(() => {
  stopTimer()
  motionQuery?.removeEventListener?.('change', syncMotion)
})
</script>

<template>
  <section v-if="activeSlide" class="relative isolate overflow-hidden bg-[#17241a] text-white" aria-label="Highlight-Bereich"
    aria-roledescription="Karussell" @mouseenter="hovering = true" @mouseleave="hovering = false" @focusin="focused = true" @focusout="onFocusOut">
    <!-- Alle Bilder nutzen denselben Hintergrundbereich. Nur das aktive Bild ist sichtbar. -->
    <img v-for="(slide, index) in props.slides" :key="index" :src="slide.background_image" alt="" aria-hidden="true"
      class="absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-500"
      :class="index === activeIndex ? 'opacity-100' : 'opacity-0'" :loading="index === 0 ? 'eager' : 'lazy'" decoding="async" />
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-[#101d14]/95 via-[#101d14]/80 to-[#101d14]/35" aria-hidden="true" />
    <LayoutContainer class="flex min-h-[25rem] flex-col justify-end py-12 md:min-h-[30rem] md:py-16">
      <!-- Ein H1; keine versteckten doppelten Überschriften. Bei langen Texten wächst die Fläche. -->
      <div class="max-w-4xl" :aria-live="paused || focused ? 'polite' : 'off'">
        <h1 class="text-white [font-size:clamp(2rem,4.7vw,3.8rem)] leading-tight">
          {{ activeSlide.title1.replace(/\s+([-–—])$/, '\u00a0$1') }} <span v-if="activeSlide.title2" class="block text-[#b3e38e]">{{ activeSlide.title2 }}</span>
        </h1>
        <p v-if="activeSlide.text" class="mt-4 max-w-xl text-lg text-white/90">{{ activeSlide.text }}</p>
      </div>
      <!-- Steuerung in einer Zeile unterhalb des Textes statt über dem Inhalt. -->
      <div v-if="props.slides.length > 1" class="mt-8 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Foliensteuerung">
        <button type="button" class="slide-control" aria-label="Vorherige Folie" @click="changeSlide(-1)">←</button>
        <span class="min-w-12 text-center tabular-nums" aria-hidden="true">{{ activeIndex + 1 }} / {{ props.slides.length }}</span>
        <button type="button" class="slide-control" aria-label="Nächste Folie" @click="changeSlide(1)">→</button>
        <!-- <button v-if="!reducedMotion" type="button" class="slide-control px-3" :aria-label="paused ? 'Automatische Wiedergabe starten' : 'Automatische Wiedergabe pausieren'" @click="paused = !paused">
          {{ paused ? 'Abspielen' : 'Pause' }}
        </button> -->
        <div class="ml-1 flex gap-1" role="group" aria-label="Folie auswählen">
          <button v-for="(_, index) in props.slides" :key="index" type="button" class="flex h-9 w-8 items-center justify-center rounded"
            :aria-label="`Folie ${index + 1} von ${props.slides.length}`" :aria-current="index === activeIndex ? 'true' : undefined" @click="activeIndex = index">
            <span class="h-1 w-6 rounded-full" :class="index === activeIndex ? 'bg-white' : 'bg-white/40'" aria-hidden="true" />
          </button>
        </div>
      </div>
    </LayoutContainer>
  </section>
</template>

<style scoped>
/* Bedienelemente bleiben auf dem dunklen Bildhintergrund gut lesbar. */
.slide-control {
  min-width: 2.5rem;
  min-height: 2.5rem;
  border: 1px solid rgb(255 255 255 / .45);
  border-radius: .375rem;
  color: white;
  transition: background-color 180ms ease;
}
.slide-control:hover { background-color: rgb(255 255 255 / .14); }
.slide-control:focus-visible { outline-color: white; }
</style>
