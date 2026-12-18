<script setup lang="ts">
// Inhalte und Button-Beschriftungen kommen aus Pages CMS.
const props = defineProps<{
  title: string
  description: string
  appointmentLabel?: string
  servicesLabel?: string
}>()
</script>

<template>
  <!-- Kein zweiter Container innerhalb der Startseite: die volle Inhaltsbreite nutzen. -->
  <section class="min-w-0" aria-labelledby="welcome-title">
    <div class="grid gap-8" :class="{ 'lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center': $slots.aside }">
      <div class="min-w-0">
        <h2 id="welcome-title">{{ props.title }}</h2>
        <p class="mt-4">{{ props.description }}</p>
        <!-- CSS übernimmt die responsive Anordnung; keine Media-Query-Listener nötig. -->
        <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <UiButton href="/contact" :label="props.appointmentLabel || 'Termin vereinbaren'" />
          <UiButton href="/services" style="outline" :label="props.servicesLabel || 'Zu den Leistungen'" />
        </div>
      </div>
      <div v-if="$slots.aside" class="lg:border-l lg:border-line lg:pl-8">
        <slot name="aside" />
      </div>
    </div>
  </section>
</template>
