<script setup lang="ts">
// Rechtstexte werden unverändert aus Pages CMS geladen und sicher gerendert.
import { useSeoMeta } from '~/composables/seo'
import page from '~/data/pages/datenschutz.json'
import { cmsBlock } from '~/utils/cms-html'

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: page.title }]" />
    <LayoutContainer as="section" aria-labelledby="privacy-policy-title">
      <PageIntro title-id="privacy-policy-title" eyebrow="Rechtliches" :title="page.title">
        <div class="article-copy" v-html="cmsBlock(page.intro)" />
      </PageIntro>

      <!-- Die IDs der Abschnitte bleiben als Ziele für bestehende Links erhalten. -->
      <div class="article-copy">
        <template v-for="(section, index) in page.sections" :key="section.id || index">
          <h2 :id="section.id || `privacy-section-${index + 1}`">{{ section.title }}</h2>
          <div v-if="section.body" v-html="cmsBlock(section.body)" />
          <template v-for="(subsection, subIndex) in section.subsections" :key="subsection.id || subIndex">
            <h3 :id="subsection.id || `privacy-section-${index + 1}-${subIndex + 1}`">{{ subsection.title }}</h3>
            <div v-if="subsection.body" v-html="cmsBlock(subsection.body)" />
          </template>
        </template>
      </div>
    </LayoutContainer>
  </div>
</template>
