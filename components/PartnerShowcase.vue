<script setup lang="ts">
import { normalizePartner, type Partner } from '~/utils/partners'

const props = defineProps<{
  copy?: {
    title?: string
    description?: string
    partners?: Partner[]
  }
}>()

// Ungültige CMS-Einträge ausfiltern, ohne die Inhaltsdatei zu verändern.
const partners = computed(() => {
  const entries = props.copy?.partners
  if (!Array.isArray(entries)) return []
  return entries.map(normalizePartner).filter((entry): entry is Partner => entry !== null)
})
</script>

<template>
  <section v-if="partners.length" class="section-space" v-reveal aria-labelledby="partner-showcase-title">
    <div class="mb-8">
      <h2 id="partner-showcase-title" class="mb-0">
        {{ props.copy?.title || 'Unsere Partner' }}
      </h2>
      <p v-if="props.copy?.description" class="mb-0 mt-3 max-w-3xl text-left text-secondary">
        {{ props.copy.description }}
      </p>
    </div>

    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
      <li v-for="(partner, index) in partners" :key="`${partner.url}-${index}`" class="min-w-0">
        <a
          :href="partner.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-full min-h-24 items-center justify-center rounded-md border border-line bg-white p-3 transition-colors hover:border-primary sm:min-h-28 sm:p-4"
          :aria-label="`${partner.name} (öffnet in neuem Tab)`"
        >
          <img
            :src="partner.logo"
            :alt="partner.name"
            width="240"
            height="100"
            loading="lazy"
            decoding="async"
            class="h-12 w-full max-w-44 object-contain sm:h-14"
          />
        </a>
      </li>
    </ul>
  </section>
</template>
