<script setup lang="ts">
// Theme-Zustand bleibt im Browser; gültige manuelle Auswahl hat Vorrang.
const isDark = ref(false)
const storageKey = 'gim-color-theme'
let hasManualPreference = false
let stopWatchingSystem: (() => void) | undefined

function applyTheme(dark: boolean) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
}

onMounted(() => {
  const systemPreference = window.matchMedia?.('(prefers-color-scheme: dark)')
  let savedTheme: string | null = null

  try {
    savedTheme = localStorage.getItem(storageKey)
  } catch {
    // Auch ohne Zugriff auf localStorage gilt die Systemeinstellung.
  }

  // Nur eine gültige, manuelle Auswahl hat Vorrang vor der Systempräferenz.
  hasManualPreference = savedTheme === 'dark' || savedTheme === 'light'
  applyTheme(hasManualPreference ? savedTheme === 'dark' : (systemPreference?.matches ?? false))

  if (!systemPreference) return

  function handleSystemChange() {
    if (!hasManualPreference) applyTheme(systemPreference?.matches ?? false)
  }

  if (typeof systemPreference.addEventListener === 'function') {
    systemPreference.addEventListener('change', handleSystemChange)
    stopWatchingSystem = () => systemPreference.removeEventListener('change', handleSystemChange)
  } else {
    // Fallback für ältere Safari-Versionen.
    systemPreference.addListener(handleSystemChange)
    stopWatchingSystem = () => systemPreference.removeListener(handleSystemChange)
  }
})

onUnmounted(() => stopWatchingSystem?.())

function toggleTheme() {
  hasManualPreference = true
  applyTheme(!isDark.value)

  try {
    localStorage.setItem(storageKey, isDark.value ? 'dark' : 'light')
  } catch {
    // Bei gesperrtem Speicher bleibt die manuelle Auswahl bis zum Neuladen wirksam.
  }
}
</script>

<template>
  <button
    type="button"
    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-secondary transition-colors hover:bg-surface-hover hover:text-foreground"
    aria-label="Dunkelmodus"
    :aria-pressed="isDark"
    :title="isDark ? 'Hellmodus aktivieren' : 'Dunkelmodus aktivieren'"
    @click="toggleTheme"
  >
    <svg v-if="isDark" aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
    </svg>
    <svg v-else aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
    </svg>
  </button>
</template>
