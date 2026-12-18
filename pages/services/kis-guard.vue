<script setup lang="ts">
// Leistungsseite: SEO und sämtliche redaktionellen Inhalte bleiben in data/pages/services/.
import { useSeoMeta } from '~/composables/seo'
import { cmsInline } from '~/utils/cms-html'
import page from '~/data/pages/services/kis-guard.json'

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[
      { label: 'Leistungen', to: '/services' },
      { label: 'KIS-Guard' }
    ]" />

    <ServiceLead
      :eyebrow="page.hero.eyebrow"
      :title="page.hero.title"
      :description="page.hero.description"
      :paragraphs="page.hero.paragraphs"
      :cta-label="page.hero.ctaLabel"
      cta-href="/contact"
      :image-src="page.hero.image"
      :image-alt="page.hero.imageAlt"
    />

    <!-- CMS-Abschnitt: resilience. -->
    <section class="bg-surface-muted">
      <LayoutContainer class="section-space" v-reveal>
        <div class="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <p class="section-eyebrow">{{ page.resilience.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.resilience.title }}</h2>
            <div class="mt-6 editorial-copy">
              <p v-html="cmsInline(page.resilience.paragraph)"></p>
              <p v-html="cmsInline(page.resilience.paragraph2)"></p>
            </div>

            <div class="mt-8 rounded-lg bg-surface p-6 border border-line">
              <p class="section-eyebrow">{{ page.resilience.eyebrow2 }}</p>
              <h3 class="mt-3">{{ page.resilience.subheading }}</h3>
              <div class="mt-4 editorial-copy">
                <p>{{ page.resilience.paragraph3 }}</p>
                <p v-html="cmsInline(page.resilience.paragraph4)"></p>
              </div>
            </div>
          </div>
          <LightboxImage
            :src="page.resilience.image"
            :alt="page.resilience.imageAlt"
            img-class="w-full rounded-lg bg-surface object-cover"
            button-class="w-full rounded-lg"
          />
        </div>

        <div class="mt-10">
          <p class="section-eyebrow">{{ page.resilience.eyebrow3 }}</p>
          <div class="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <article
              v-for="feature in page.resilience.solutionFeatures"
              :key="feature.title"
              class="rounded-lg bg-surface p-6 border border-line"
            >
              <h3>{{ feature.title }}</h3>
              <ul class="mt-4 space-y-3 leading-relaxed">
                <li v-for="point in feature.points" :key="point" class="flex gap-2">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: capabilities. -->
    <LayoutContainer as="section" class="section-space" v-reveal>
      <div class="max-w-4xl">
        <p class="section-eyebrow">{{ page.capabilities.eyebrow }}</p>
        <h2 class="mt-3 font-semibold">{{ page.capabilities.title }}</h2>
        <p class="mt-5 text-secondary leading-relaxed" v-html="cmsInline(page.capabilities.paragraph)"></p>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2">
        <article
          v-for="capability in page.capabilities.capabilities"
          :key="capability.title"
          class="rounded-lg border border-line bg-surface p-6"
        >
          <h3 class="font-semibold">{{ capability.title }}</h3>
          <p class="mt-3 text-secondary leading-relaxed">{{ capability.text }}</p>
        </article>
      </div>
    </LayoutContainer>

    <!-- CMS-Abschnitt: audience. -->
    <section class="bg-surface-muted">
      <LayoutContainer class="section-space">
        <div class="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <LightboxImage
            :src="page.audience.image"
            :alt="page.audience.imageAlt"
            img-class="w-full rounded-lg bg-surface object-cover"
            button-class="w-full rounded-lg"
          />
          <div>
            <p class="section-eyebrow">{{ page.audience.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.audience.title }}</h2>
            <p class="mt-5 text-secondary leading-relaxed" v-html="cmsInline(page.audience.paragraph)"></p>
            <ul class="mt-6 space-y-3 text-secondary leading-relaxed">
              <li v-for="targetGroup in page.audience.targetGroups" :key="targetGroup" class="flex gap-3">
                <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{{ targetGroup }}</span>
              </li>
            </ul>
            <div class="mt-8">
              <UiButton href="/contact" :label="page.audience.ctaLabel" />
            </div>
          </div>
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: security. -->
    <LayoutContainer as="section" class="section-space" v-reveal>
      <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.85fr)] lg:items-center">
        <div>
          <p class="section-eyebrow">{{ page.security.eyebrow }}</p>
          <h2 class="mt-3 font-semibold">{{ page.security.title }}</h2>
          <div class="mt-6 editorial-copy">
            <p v-html="cmsInline(page.security.paragraph)"></p>
            <p v-html="cmsInline(page.security.paragraph2)"></p>
          </div>
        </div>
        <LightboxImage
          :src="page.security.image"
          :alt="page.security.imageAlt"
          img-class="w-full rounded-lg bg-surface object-cover"
          button-class="w-full rounded-lg"
        />
      </div>
    </LayoutContainer>

    <ProcessSteps
      :title="page.process.title"
      :steps="page.process.steps"
      :cta-label="page.process.ctaLabel"
      cta-href="/contact"
    />

    <FaqAccordion :title="page.faq.title" :items="page.faq.items" />

    <!-- CMS-Abschnitt: cta. -->
    <LayoutContainer as="section" v-reveal class="pb-12 md:pb-16">
      <div class="border-t border-line pt-8 md:flex md:items-center md:justify-between md:gap-8">
        <div class="max-w-3xl">
          <h2>{{ page.cta.eyebrow }}</h2>
          <p class="mt-5" v-html="cmsInline(page.cta.paragraph)"></p>
          <p class="mt-3 text-secondary leading-relaxed" v-html="cmsInline(page.cta.paragraph2)"></p>
        </div>
        <div class="mt-6 shrink-0 md:mt-0">
          <UiButton href="/contact" :label="page.cta.ctaLabel" />
        </div>
      </div>
    </LayoutContainer>
  </div>
</template>
