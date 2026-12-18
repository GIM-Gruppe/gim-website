<script setup lang="ts">
// Optionaler Bildbanner mit dekorativer Kontrastfläche und Titel.
const props = defineProps<{
  title: string;
  subtitle: string;
  description: string;
  bgImg: string;
}>();
</script>

<template>
  <LayoutContainer
    as="section"
    :style="{ backgroundImage: `url(${props.bgImg})` }"
    class="relative min-h-[25rem] bg-cover bg-center bg-no-repeat flex items-center !max-w-full"
    aria-labelledby="hero-section-title"
  >
    <!-- White Fade Effect (rein dekorativ) -->
    <div
      class="absolute inset-0 bg-surface/75 sm:bg-gradient-to-r sm:from-surface/95 sm:to-surface/25"
      aria-hidden="true"
    ></div>

    <div
      class="relative mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:flex lg:h-full lg:items-center lg:px-8"
    >
      <div class="max-w-xl text-left text-secondary">
        <h2 id="hero-section-title" class="font-extrabold">
          {{ props.title }}
          <strong class="block font-extrabold text-secondary">
            {{ props.subtitle }}
          </strong>
        </h2>

        <p class="mt-4 max-w-lg">
          {{ props.description }}
        </p>
      </div>
    </div>
  </LayoutContainer>
</template>
