<script setup lang="ts">
import { cmsBlock, cmsInline } from '~/utils/cms-html';

type FaqContentBlock =
  | {
      type: 'paragraph';
      html: string;
    }
  | {
      type: 'bullets';
      items: string[];
    };

const props = defineProps<{
  title: string;
  items: {
    question: string;
    answer?: string;
    answerParagraphs?: string[];
    bullets?: string[];
    content?: FaqContentBlock[];
  }[];
}>();

// Native details/summary verwaltet Öffnen, Schließen und Tastaturbedienung selbst.
</script>

<template>
  <LayoutContainer as="section" topMargin bottomMargin v-reveal>
    <div class="max-w-3xl">
      <h2 class="font-semibold">
        {{ props.title }}
      </h2>
    </div>

    <div class="mt-8 divide-y divide-line border-y border-line">
      <details v-for="item in props.items" :key="item.question" class="group py-2">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-foreground transition-colors hover:text-primary">
          <span class="min-w-0">{{ item.question }}</span>
          <span aria-hidden="true" class="shrink-0 text-xl text-primary transition-transform group-open:rotate-45">+</span>
        </summary>
        <div class="faq-answer min-h-0">
          <!-- Alte und neue Rich-Text-Felder werden unverändert unterstützt. -->
          <div class="max-w-3xl space-y-4 pb-5 leading-relaxed text-secondary [&_strong]:font-semibold">
            <div v-if="item.answer !== undefined" class="space-y-4 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:space-y-2 [&_ol]:space-y-2 [&_ul]:pl-5 [&_ol]:pl-5 [&_a]:underline" v-html="cmsBlock(item.answer)" />
            <template v-else-if="item.content?.length">
              <template v-for="(block, contentIndex) in item.content" :key="`${item.question}-${contentIndex}`">
                <p v-if="block.type === 'paragraph'" v-html="cmsInline(block.html)" />
                <ul v-else class="list-disc space-y-2 pl-5">
                  <li v-for="bullet in block.items" :key="bullet" v-html="cmsInline(bullet)" />
                </ul>
              </template>
            </template>
            <template v-else>
              <p v-for="paragraph in item.answerParagraphs" :key="paragraph" v-html="cmsInline(paragraph)" />
              <ul v-if="item.bullets?.length" class="list-disc space-y-2 pl-5">
                <li v-for="bullet in item.bullets" :key="bullet" v-html="cmsInline(bullet)" />
              </ul>
            </template>
          </div>
        </div>
      </details>
    </div>
  </LayoutContainer>
</template>

<style scoped>
/* Safari zeichnet sonst zusätzlich einen eigenen Aufklapp-Pfeil. */
summary::-webkit-details-marker { display: none; }

@media screen and (prefers-reduced-motion: no-preference) {
  /* Der Browser hält die Antwort bis zum Ende des Zuklappens sichtbar.
     Das Raster passt sich auch langen Antworten ohne feste Höhe an. */
  details::details-content {
    display: grid;
    grid-template-rows: 0fr;
    overflow: clip;
    opacity: 0;
    transition:
      grid-template-rows 300ms ease-out,
      opacity 300ms ease-out,
      content-visibility 300ms allow-discrete;
  }

  details[open]::details-content {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}
</style>
