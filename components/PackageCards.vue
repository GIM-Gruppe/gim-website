<script setup lang="ts">
// Jedes Paket im CMS füllt eine Spalte mit Eckdaten und einer eigenen Leistungsliste.
interface PackageItem {
  id: string
  name: string
  price: string
  priceNote?: string
  audience: string
  consultation: string
  onboarding: string
  term: string
  paragraphs: string[]
  features?: string[]
  ctaLabel: string
  ctaHref?: string
}

const props = withDefaults(defineProps<{
  packages: PackageItem[]
  featuresTitle?: string
}>(), { featuresTitle: 'Enthaltene Leistungen' })

// Die Reihenfolge der Spalten folgt den Paketen im CMS. Pro Zeile wird
// bei allen Paketen dasselbe Feld gelesen, unabhängig von der Länge der Texte.
const rows = [
  { key: 'price', label: 'Preis' },
  { key: 'audience', label: 'Mitarbeitende' },
  { key: 'consultation', label: 'Beratung pro Monat' },
  { key: 'onboarding', label: 'Onboarding', note: 'einmalig, netto' },
  { key: 'term', label: 'Mindestlaufzeit' }
] as const

// Fehlt ein Merkmal bei allen Paketen, braucht es keine leere Vergleichszeile.
const visibleRows = computed(() => rows.filter(row => props.packages.some(pkg => pkg[row.key])))
</script>

<template>
  <div v-if="props.packages?.length" class="overflow-clip rounded-lg border border-line bg-surface">
    <table class="comparison w-full table-fixed border-separate border-spacing-0 text-left text-sm text-secondary lg:text-base">
      <caption class="sr-only">Datenschutzpakete im Vergleich</caption>
      <thead class="bg-surface">
        <tr class="bg-primary/5">
          <th scope="col" class="text-foreground lg:w-44">Paket</th>
          <th v-for="pkg in props.packages" :key="pkg.id" scope="col" :aria-label="`Paket ${pkg.id} – ${pkg.name}`" class="align-top">
            <span class="font-heading text-2xl font-bold text-primary">{{ pkg.id }}</span>
            <span class="mt-1 block text-sm font-medium text-foreground">{{ pkg.name }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in visibleRows" :key="row.key">
          <th scope="row" class="font-semibold text-foreground">
            {{ row.label }}
            <span v-if="'note' in row" class="block text-sm font-normal text-muted">{{ row.note }}</span>
          </th>
          <td v-for="pkg in props.packages" :key="pkg.id" class="tabular-nums">
            <!-- Auf kleinen Bildschirmen steht die Kennung direkt am Wert. -->
            <span class="package-id" aria-hidden="true">{{ pkg.id }}</span>
            <div class="min-w-0">
              <template v-if="row.key === 'price' && pkg.price">
                <strong class="font-heading text-sm text-primary min-[360px]:max-sm:text-base md:text-lg xl:text-2xl">{{ pkg.price }}</strong>
                <span v-if="pkg.priceNote" class="block text-xs text-muted sm:text-sm">{{ pkg.priceNote }}</span>
              </template>
              <span v-else>{{ pkg[row.key] || '–' }}</span>
            </div>
          </td>
        </tr>
        <!-- Die gesamte Liste eines Pakets steht in einer Zelle. Reihenfolge
             und Länge der Stichpunkte sind in jedem Paket unabhängig. -->
        <tr class="package-details align-top">
          <th scope="row" class="font-semibold text-foreground">{{ props.featuresTitle }}</th>
          <td v-for="pkg in props.packages" :id="`package-${pkg.id}`" :key="pkg.id">
            <div class="flex h-full flex-col">
              <div class="mb-3 flex items-center gap-2 font-semibold text-foreground lg:hidden" aria-hidden="true">
                <span class="package-id">{{ pkg.id }}</span>
                <span>{{ pkg.name }}</span>
              </div>
              <CheckList v-if="pkg.features?.length" :items="pkg.features" class="grow" />
              <div class="space-y-2">
                <p v-for="paragraph in pkg.paragraphs" :key="paragraph">{{ paragraph }}</p>
              </div>
              <UiButton :href="pkg.ctaHref || '/contact'" :label="pkg.ctaLabel" size="md" block class="mt-4 lg:min-h-[3.625rem]" />
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.comparison :is(th, td) {
  @apply px-3 py-3;
  hyphens: auto;
}
.comparison tbody tr > * { @apply lg:border-t lg:border-line; }
.comparison td, .comparison th + th { @apply lg:border-l lg:border-line; }
.comparison .package-id { @apply hidden; }

.package-details td { @apply text-sm; }
.package-details ul + div { @apply mt-4 border-t border-line pt-4; }

@media (min-width: 1024px) {
  /* Die Tabelle vergrößert alle Zellen auf die Höhe der längsten Liste.
     Mit einer Mindesthöhe kann der innere Container diese Höhe ausfüllen
     und die Anfragebuttons unten auf einer Linie ausrichten. */
  .package-details td { height: 1px; }
  .package-details :deep(li) { @apply gap-1.5; }
  .package-details :deep(svg) { @apply h-4 w-4; }
}
/* Kompakte Häkchen lassen Platz für lange Begriffe in schmalen Spalten. */
@media (min-width: 1024px) and (max-width: 1239px) {
  .comparison thead th:first-child { width: 7.5rem; }
  .comparison :is(th, td) { @apply px-1.5 text-sm; }
  .package-details td { @apply text-[13px] tracking-tight; }
  .package-details :deep(li) { @apply gap-1; }
  .package-details :deep(svg) { @apply h-3 w-3; }
}

/* Beim Scrollen bleiben die Spaltennamen unter dem festen Seitenkopf. */
@media screen and (min-width: 1024px) and (min-height: 480px) {
  .comparison thead {
    position: sticky;
    top: 5rem;
    box-shadow: 0 1px rgb(var(--theme-line));
  }
}

/* Auf dem Handy stehen jeweils zwei Werte nebeneinander, auf Tablets vier.
   Dadurch bleiben alle Pakete ohne seitliches Scrollen vergleichbar. */
@media (max-width: 1023px) {
  .comparison thead { @apply sr-only; }
  .comparison, .comparison tbody { display: block; }
  .comparison tbody tr { @apply grid grid-cols-2 border-t border-line sm:grid-cols-4; }
  .comparison tbody tr:first-child { border-top: 0; }
  .comparison th { @apply col-span-full bg-primary/5 py-2; }
  .comparison th span { @apply ml-1 inline; }
  .comparison td { @apply flex items-baseline gap-1.5 px-2 py-2 md:gap-2 md:px-3; }
  .comparison .package-id {
    @apply inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary/10 text-xs font-bold text-primary;
  }

  /* Die Listen stehen auf dem Handy untereinander, auf dem Tablet zu zweit. */
  .comparison tbody .package-details { @apply grid-cols-1 md:grid-cols-2; }
  .comparison .package-details td { @apply block p-4; }
  .package-details td + td { @apply border-t border-line; }
  .package-details td:nth-of-type(even) { @apply md:border-l; }
  .package-details td:nth-of-type(2) { @apply md:border-t-0; }
}
</style>
