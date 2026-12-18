<script setup lang="ts">
import { cmsInline } from '~/utils/cms-html'

// Gemeinsame Einleitung aller SEO-Leistungsseiten; Rich Text wird bereinigt.
const props = defineProps<{
  eyebrow?: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
}>();
</script>

<template>
  <LayoutContainer as="section">
    <PageIntro :eyebrow="props.eyebrow" :title="props.title">
      <p v-if="props.description" v-html="cmsInline(props.description)" />
      <p v-for="paragraph in props.paragraphs" :key="paragraph" v-html="cmsInline(paragraph)" />

      <template v-if="props.ctaLabel && props.ctaHref" #actions>
        <UiButton :href="props.ctaHref" :label="props.ctaLabel" />
      </template>
      <template v-if="props.imageSrc" #media>
        <LightboxImage
          :src="props.imageSrc"
          :alt="props.imageAlt || props.title"
          img-class="aspect-[4/3] w-full rounded-lg object-cover"
          button-class="w-full rounded-lg"
          loading="eager"
        />
      </template>
    </PageIntro>
  </LayoutContainer>
</template>
