<script setup lang="ts">
// Kompakte optionale Leistungsdarstellung mit Bild und Text.
const props = defineProps<{
  imgsrc?: string;
  imgalt?: string;
  title?: string;
  description?: string;
}>();
</script>

<template>
  <LayoutContainer as="section" topMargin bottomMargin>
    <div class="flex flex-wrap gap-6 justify-center">
      <figure
        class="h-full relative overflow-hidden group max-w-md w-full rounded-lg  bg-surface"
      >
        <!-- Background Image -->
        <LightboxImage
          :src="props.imgsrc"
          :alt="props.imgalt || (props.title ? `Illustration zu ${props.title}` : '')"
          img-class="w-full h-64 object-cover"
          button-class="w-full"
          loading="lazy"
        />

        <!-- Text Overlay -->
        <figcaption
          class="p-5"
        >
          <div class="w-full p-5 text-left space-y-2">
            <h2 class="text-xl font-bold">
              {{ props.title }}
            </h2>
            <p class="text-sm leading-relaxed">
              {{ props.description }}
            </p>
          </div>
        </figcaption>
      </figure>
    </div>
  </LayoutContainer>
</template>
