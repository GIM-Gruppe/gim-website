<script setup lang="ts">
// Leistungsübersicht: Reihenfolge, Texte und Icons werden im CMS gepflegt.
const props = defineProps<{
  title: string
  services: { title: string; description: string; icon?: string; id?: string | number }[]
}>()
</script>

<template>
  <section aria-labelledby="feature-heading">
    <h2 id="feature-heading">{{ props.title }}</h2>
    <!-- Ein zusammenhängendes Raster statt vieler schwebender Karten. -->
    <div class="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="item in props.services" :key="item.id || item.title" class="border-t border-line pt-5">
        <div class="flex items-center gap-3">
          <Icon v-if="item.icon" :name="item.icon" class="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <h3>{{ item.title }}</h3>
        </div>
        <p class="mt-3 text-secondary">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
