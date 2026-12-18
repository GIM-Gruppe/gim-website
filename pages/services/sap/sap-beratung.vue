<script setup lang="ts">
// Leistungsseite: SEO und sämtliche redaktionellen Inhalte bleiben in data/pages/services/.
import { useSeoMeta } from '~/composables/seo'
import { cmsInline } from '~/utils/cms-html'
import page from '~/data/pages/services/sap/sap-beratung.json'

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[
      { label: 'Leistungen', to: '/services' },
      { label: 'SAP Basis', to: '/services/sap' },
      { label: 'SAP Beratung' }
    ]" />

    <ServiceLead
      :eyebrow="page.hero.eyebrow"
      :title="page.hero.title"
      :paragraphs="page.hero.paragraphs"
      :cta-label="page.hero.ctaLabel"
      cta-href="/contact"
      :image-src="page.hero.image"
      :image-alt="page.hero.imageAlt"
      :description="page.hero.description"
    />

    <!-- CMS-Abschnitt: relevance. -->
    <section class="bg-surface-muted">
      <LayoutContainer class="section-space" v-reveal>
        <div class="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] lg:items-center">
          <div class="max-w-3xl">
            <p class="section-eyebrow">{{ page.relevance.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.relevance.title }}</h2>
            <div class="mt-6 editorial-copy">
              <p v-html="cmsInline(page.relevance.paragraph)"></p>
              <p v-html="cmsInline(page.relevance.paragraph2)"></p>
              <p v-html="cmsInline(page.relevance.paragraph3)"></p>
            </div>
            <div class="mt-8">
              <UiButton href="/contact" :label="page.relevance.ctaLabel" />
            </div>
          </div>
          <LightboxImage :src="page.relevance.image" :alt="page.relevance.imageAlt" img-class="h-[300px] w-full rounded-lg object-cover md:h-[420px]" button-class="w-full rounded-lg" loading="lazy" />
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: services. -->
    <section class="bg-surface">
      <LayoutContainer class="section-space" v-reveal>
        <div class="max-w-3xl">
          <p class="section-eyebrow">{{ page.services.eyebrow }}</p>
          <h2 class="mt-3 font-semibold">{{ page.services.title }}</h2>
          <div class="mt-6 editorial-copy">
            <p v-html="cmsInline(page.services.paragraph)"></p>
          </div>
        </div>

        <div class="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
          <div
            v-for="service in page.services.consultingServices"
            :key="service"
            class="flex gap-4 border-t border-line pt-5"
          >
            <span class="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <p class="text-secondary leading-relaxed">{{ service }}</p>
          </div>
        </div>

        <div class="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <p class="max-w-3xl text-secondary leading-relaxed [&_strong]:font-semibold" v-html="cmsInline(page.services.paragraph2)"></p>
          <UiButton href="/contact" :label="page.services.ctaLabel" />
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: audience. -->
    <section class="bg-surface-muted">
      <LayoutContainer class="section-space" v-reveal>
        <div class="grid gap-10 lg:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.18fr)] lg:items-start">
          <LightboxImage :src="page.audience.image" :alt="page.audience.imageAlt" img-class="h-[320px] w-full rounded-lg object-cover md:h-[460px]" button-class="w-full rounded-lg" class="lg:sticky lg:top-24" loading="lazy" />
          <div>
            <p class="section-eyebrow">{{ page.audience.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.audience.title }}</h2>
            <div class="mt-6 editorial-copy">
              <p v-html="cmsInline(page.audience.paragraph)"></p>
            </div>
            <div class="mt-8 space-y-6">
              <article
                v-for="item in page.audience.targetGroups"
                :key="item.title"
                class="border-l-2 border-primary/50 pl-5"
              >
                <h3 class="font-semibold">{{ item.title }}</h3>
                <p class="mt-2 text-secondary leading-relaxed">{{ item.text }}</p>
              </article>
            </div>
            <div class="mt-8 editorial-copy">
              <p v-html="cmsInline(page.audience.paragraph2)"></p>
            </div>
            <div class="mt-8">
              <UiButton href="/contact" :label="page.audience.ctaLabel" />
            </div>
          </div>
        </div>
      </LayoutContainer>
    </section>

    <ProcessSteps
      :title="page.process.title"
      :intro="page.process.intro"
      :steps="page.process.steps"
      :cta-label="page.process.ctaLabel"
      cta-href="/contact"
    />

    <!-- CMS-Abschnitt: topics. -->
    <section class="bg-surface">
      <LayoutContainer class="section-space" v-reveal>
        <div class="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <p class="section-eyebrow">{{ page.topics.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.topics.title }}</h2>
            <div class="mt-6 editorial-copy">
              <p v-html="cmsInline(page.topics.paragraph)"></p>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <div
              v-for="topic in page.topics.topicItems"
              :key="topic"
              class="rounded-full border border-line px-5 py-3 text-sm font-semibold text-secondary"
            >
              {{ topic }}
            </div>
          </div>
        </div>

        <div class="mt-10 max-w-4xl space-y-4 border-t border-line pt-8 text-secondary leading-relaxed [&_strong]:font-semibold">
          <p v-html="cmsInline(page.topics.paragraph2)"></p>
          <p>{{ page.topics.paragraph3 }}</p>
        </div>
        <div class="mt-8">
          <UiButton href="/contact" :label="page.topics.ctaLabel" />
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: quality. -->
    <section class="bg-surface-muted">
      <LayoutContainer class="section-space" v-reveal>
        <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.85fr)] lg:items-center">
          <div class="max-w-4xl">
            <p class="section-eyebrow">{{ page.quality.eyebrow }}</p>
            <h2 class="mt-3 font-semibold">{{ page.quality.title }}</h2>
            <div class="mt-6 editorial-copy">
              <p v-html="cmsInline(page.quality.paragraph)"></p>
              <p v-html="cmsInline(page.quality.paragraph2)"></p>
            </div>
            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              <div
                v-for="quality in page.quality.qualityItems"
                :key="quality"
                class="flex gap-3"
              >
                <span class="mt-2 h-px w-7 shrink-0 bg-primary" aria-hidden="true" />
                <p class="text-secondary leading-relaxed">{{ quality }}</p>
              </div>
            </div>
            <div class="mt-8 editorial-copy">
              <p v-html="cmsInline(page.quality.paragraph3)"></p>
            </div>
            <div class="mt-8">
              <UiButton href="/contact" :label="page.quality.ctaLabel" />
            </div>
          </div>
          <LightboxImage :src="page.quality.image" :alt="page.quality.imageAlt" img-class="h-[320px] w-full rounded-lg object-cover md:h-[420px]" button-class="w-full rounded-lg" loading="lazy" />
        </div>
      </LayoutContainer>
    </section>

    <!-- CMS-Abschnitt: regional. -->
    <LayoutContainer as="section" topMargin bottomMargin v-reveal>
      <div class="overflow-hidden rounded-lg bg-[#27551d] px-6 py-8 text-white md:px-8 md:py-10 lg:px-10 lg:py-12">
        <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
          <div class="max-w-4xl">
            <h2 class="font-semibold text-white">{{ page.regional.title }}</h2>
            <div class="mt-6 space-y-4 leading-relaxed text-white/90 [&_strong]:font-semibold [&_strong]:text-white">
              <p v-html="cmsInline(page.regional.paragraph)"></p>
              <p v-html="cmsInline(page.regional.paragraph2)"></p>
              <p v-html="cmsInline(page.regional.paragraph3)"></p>
              <p v-html="cmsInline(page.regional.paragraph4)"></p>
            </div>
            <div class="mt-8">
              <UiButton href="/contact" :label="page.regional.ctaLabel" class="!border-white !bg-white !text-[#27551d] hover:!bg-white/90" />
            </div>
          </div>
          <LightboxImage :src="page.regional.image" :alt="page.regional.imageAlt" img-class="h-72 w-full rounded-lg object-cover" button-class="w-full rounded-lg" loading="lazy" />
        </div>
      </div>
    </LayoutContainer>

    <FaqAccordion
      :title="page.faq.title"
      :items="page.faq.items"
    />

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
