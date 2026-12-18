<script setup lang="ts">
// Je nach Buchungsart genau eine URL verwenden, auch auf Mobilgeräten.
const props = defineProps<{ bookings?: string; label?: string }>()
const bookingPages = {
  resilienz: { url: 'https://outlook.office.com/book/Resilienztraining@gim-gruppe.com/?ismsaljsauthenabled', title: 'Terminbuchung Resilienztraining' },
  coreszon: { url: 'https://outlook.office.com/book/CoreszonTraining@gim-gruppe.com/?ismsaljsauthenabled', title: 'Terminbuchung CORESZON Training' },
  default: { url: 'https://outlook.office365.com/owa/calendar/GIMGesellschaftfampuumlrintegrativesManagement@gim-gruppe.com/bookings/', title: 'Terminbuchung GIM' }
}
const booking = computed(() => props.bookings === 'resilienz' ? bookingPages.resilienz : props.bookings === 'coreszon' ? bookingPages.coreszon : bookingPages.default)
const dialogRef = ref<HTMLDialogElement | null>(null)
const isVisible = ref(false)
let trigger: HTMLElement | null = null

function openOverlay() {
  // Mobiler Browser: Buchungsseite direkt öffnen; keine abgeschnittenen Iframes.
  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    window.open(booking.value.url, '_blank', 'noopener,noreferrer')
    return
  }
  trigger = document.activeElement as HTMLElement | null
  isVisible.value = true
  dialogRef.value?.showModal()
}
function closeOverlay() { dialogRef.value?.close() }
function onClose() {
  // Iframe beim Schließen entfernen und den Fokus an den Auslöser zurückgeben.
  isVisible.value = false
  trigger?.focus()
}
</script>

<template>
  <div>
    <UiButton @click="openOverlay" :label="props.label || 'Termin vereinbaren'" />
    <dialog ref="dialogRef" class="booking-dialog m-auto max-w-[calc(100vw_-_2rem)] rounded-lg bg-surface p-4 text-secondary" :aria-label="booking.title" @close="onClose" @click.self="closeOverlay">
      <div class="mb-2 flex items-center justify-between gap-3">
        <h2 class="text-lg">{{ booking.title }}</h2>
        <button type="button" class="rounded px-3 py-2 text-sm font-semibold hover:bg-surface-hover" @click="closeOverlay">Schließen</button>
      </div>
      <!-- Externe Inhalte erst nach Klick laden; die URL ist zusätzlich direkt erreichbar. -->
      <iframe v-if="isVisible" :src="booking.url" :title="booking.title" class="h-[min(70dvh,800px)] w-[700px] max-w-full border-0" />
      <a :href="booking.url" target="_blank" rel="noopener noreferrer" class="mt-2 inline-block text-sm text-primary underline">In neuem Tab öffnen</a>
    </dialog>
  </div>
</template>

<style scoped>
.booking-dialog::backdrop { background: rgb(0 0 0 / .7); }
</style>
