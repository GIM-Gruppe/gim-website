<script setup lang="ts">
// Hierarchie der aktuellen Seite aus den übergebenen Routen rendern.
interface BreadcrumbItem {
  label: string
  to?: string
}

const props = defineProps<{
  items: BreadcrumbItem[]
}>()

// Der erste Link ist auf jeder Unterseite gleich. Die Seite gibt nur ihren
// eigenen Pfad an, zum Beispiel Leistungen, SAP Basis und SAP Beratung.
const trail = computed(() => [{ label: 'Startseite', to: '/' }, ...props.items])
</script>

<template>
  <nav aria-label="Brotkrumennavigation" class="py-4 md:py-6">
    <LayoutContainer>
      <ol class="flex flex-wrap items-center gap-2 text-sm text-muted">
        <li v-for="(item, index) in trail" :key="`${item.label}-${index}`" class="flex items-center gap-2">
          <NuxtLink
            v-if="item.to && index !== trail.length - 1"
            :to="item.to"
            class="transition-colors hover:text-secondary"
          >
            {{ item.label }}
          </NuxtLink>
          <span v-else class="font-medium text-secondary" :aria-current="index === trail.length - 1 ? 'page' : undefined">
            {{ item.label }}
          </span>
          <span v-if="index !== trail.length - 1" aria-hidden="true" class="text-subtle">/</span>
        </li>
      </ol>
    </LayoutContainer>
  </nav>
</template>
