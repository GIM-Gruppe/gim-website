<script setup lang="ts">
// Leistungsübersicht mit unveränderten CMS-Routen und Bildern.
import { useSeoMeta } from '~/composables/seo'
import data from '~/content/services/content.json'

useSeoMeta(data.seo.title, data.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: 'Leistungen' }]" />
    <LayoutContainer>
      <PageIntro :eyebrow="data.subtitle" :title="data.title" />
      <div class="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Die bestehenden CMS-Routennamen bleiben unverändert. -->
        <NuxtLink v-for="service in data.services" :key="service.name" v-reveal
          :to="['resilienz', 'coreszon'].includes(service.name) ? `/services/trainings/${service.name}` : `/services/${service.name}`"
          class="group block border-t border-line pt-4">
          <div class="aspect-[16/10] overflow-hidden rounded-lg bg-surface-muted">
            <img :src="service.image" :alt="service.imagealt" class="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" loading="lazy" decoding="async" />
          </div>
          <div class="mt-4 flex items-start justify-between gap-3">
            <h2 class="card-title group-hover:text-primary">{{ service.title }}</h2>
            <span class="shrink-0 text-primary transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true">→</span>
          </div>
        </NuxtLink>
      </div>
    </LayoutContainer>
  </div>
</template>
