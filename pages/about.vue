<script setup lang="ts">
// Unternehmensseite mit CMS-gepflegten Texten, Bildern und Teamliste.
import { useSeoMeta } from '~/composables/seo'
import data from '~/content/aboutus/content.json'

useSeoMeta(data.seo.title, data.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: 'Über uns' }]" />
    <LayoutContainer>
      <PageIntro title-id="about-hero-title" eyebrow="GIM GmbH" :title="data.intro.title">
        <p>{{ data.intro.subtitle }}</p>
        <template v-if="data.intro.images.length" #media>
          <div class="grid grid-cols-2 gap-3">
            <LightboxImage v-for="(image, index) in data.intro.images" :key="index"
              :src="image.image" :alt="image.imagealt"
              :class="index === 0 ? 'col-span-2' : ''"
              :img-class="index === 0 ? 'aspect-[16/7] w-full rounded-lg object-cover' : 'aspect-[4/3] w-full rounded-lg object-cover'"
              button-class="w-full rounded-lg" />
          </div>
        </template>
      </PageIntro>

      <!-- Die CMS-Textspalten bleiben in ihrer ursprünglichen Reihenfolge erhalten. -->
      <section v-reveal class="section-space border-t border-line" aria-labelledby="mission-title">
        <h2 id="mission-title">{{ data.mission.title }}</h2>
        <div class="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div v-for="(blocks, index) in [data.mission.leftBlocks, data.mission.rightBlocks]" :key="index" class="space-y-7">
            <div v-for="block in blocks" :key="block.title">
              <h3>{{ block.title }}</h3>
              <p class="mt-3">{{ block.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section v-reveal aria-label="Team und Arbeitsumgebung">
        <LightboxImage :src="data.breakImage" :alt="data.breakImageAlt" img-class="aspect-[5/2] w-full rounded-lg object-cover" button-class="w-full rounded-lg" />
      </section>

      <section v-reveal class="section-space" aria-labelledby="values-title">
        <h2 id="values-title">{{ data.gruende.title }}</h2>
        <p class="mt-4 max-w-3xl">{{ data.gruende.subtitle }}</p>
        <dl class="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="value in data.gruende.gruende" :key="value.title" class="border-t border-line pt-5">
            <dt class="card-title">{{ value.title }}</dt>
            <dd class="mt-3">{{ value.description }}</dd>
          </div>
        </dl>
      </section>

      <!-- Teamliste: alle CMS-Einträge und deren Bilder bleiben vorhanden. -->
      <section v-reveal class="section-space border-t border-line" aria-labelledby="team-title">
        <h2 id="team-title">{{ data.team.title }}</h2>
        <p class="mt-4 max-w-3xl">{{ data.team.subtitle }}</p>
        <ul class="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          <li v-for="person in data.team.persons" :key="person.name" class="flex flex-col items-center text-center">
            <LightboxImage :src="person.image" :alt="person.name" img-class="h-28 w-28 rounded-full object-cover" button-class="h-28 w-28 rounded-full" />
            <p class="mt-4 font-semibold text-foreground">{{ person.name }}</p>
            <p class="mt-1 text-sm text-muted">{{ person.position }}</p>
          </li>
        </ul>
      </section>
    </LayoutContainer>
  </div>
</template>
