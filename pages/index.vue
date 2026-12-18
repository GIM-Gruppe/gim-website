<script setup lang="ts">
// Startseiten-Inhalte kommen aus der JSON-Datei von Pages CMS.
import { useSeoMeta } from '~/composables/seo'
import data from '~/content/home/content.json'

useSeoMeta(data.seo.title, data.seo.description)

// Strukturierte Daten für das DIIND-Siegel – Inhalt unverändert vom Anbieter übernommen.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: `
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "GIM GmbH",
  "award": "Business Innovator",
  "hasCertification": {
    "@type": "Certification",
    "name": "Business Innovator",
    "description": "Auszeichnung für visionäre Unternehmen.",
    "dateIssued": "2026-11-12",
    "issuedBy": {
      "@type": "Organization",
      "name": "diind – Deutsches Innovationsinstitut"
    },
    "url": "https://diind.de"
  }
}
      `.trim()
    }
  ]
})
</script>

<template>
  <div>
    <Carousel :slides="(data?.carousel ?? [])" />
    <LayoutContainer>
      <!-- Jede Inhaltsgruppe nutzt genau einen gemeinsamen Seitencontainer. -->
      <TextWithCta
        class="section-space" v-reveal
        :title="data?.textwithcta?.title"
        :description="data.textwithcta.text"
        :appointment-label="data.textwithcta.appointmentLabel"
        :services-label="data.textwithcta.servicesLabel"
      />

      <Features
        class="section-space border-t border-line" v-reveal
        :title="data?.serviceoverview?.title"
        :services="data?.serviceoverview?.services"
      />

      <ImageWithText
        class="section-space border-t border-line" v-reveal
        :imgsrc="data?.textimageleft?.image"
        :imgalt="data?.textimageleft?.imagealt"
        :title="data?.textimageleft?.title"
        :description="data?.textimageleft?.text"
        :imgPos="'left'"
      >
        <template #after-text>
          <AwardBadge
            :image="data.award.image"
            :image-alt="data.award.imageAlt"
            :title="data.award.caption"
            :description="data.award.description"
          />
        </template>
      </ImageWithText>

      <!-- <PartnerShowcase :copy="data.partnerShowcase" class="border-t border-line" /> -->

      <BlogPreview :copy="data.blogPreview" class="section-space border-t border-line" />

    </LayoutContainer>
  </div>
</template>
