<script setup lang="ts">
// Kontaktseite: Anschrift, Telefon und Terminbuchung bleiben CMS-gesteuert.
import { useSeoMeta } from '~/composables/seo'
import page from '~/data/pages/contact.json'

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: 'Kontakt' }]" />
    <LayoutContainer as="section" aria-labelledby="contact-heading">
      <PageIntro title-id="contact-heading" :eyebrow="page.intro.eyebrow" :title="page.intro.title">
        <!-- Ein identischer Untertitel steht bereits auf dem Buchungsbutton. -->
        <p v-if="page.intro.subtitle && page.intro.subtitle !== page.bookingLabel">{{ page.intro.subtitle }}</p>
        <p>{{ page.intro.text }}</p>

        <ul class="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
          <!-- Anschrift -->
          <li class="flex">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface-hover text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
              >
                <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
                <path
                  d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"
                ></path>
              </svg>
            </div>
            <div class="ml-4">
              <h2 class="card-title mb-2">{{ page.address.title }}</h2>
              <p>{{ page.address.street }}</p>
              <p>{{ page.address.city }}</p>
            </div>
          </li>

          <!-- Telefon -->
          <li class="flex">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface-hover text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"
                ></path>
                <path d="M15 7a2 2 0 0 1 2 2"></path>
                <path d="M15 3a6 6 0 0 1 6 6"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h2 class="card-title mb-2">{{ page.phone.title }}</h2>
              <p>
                {{ page.phone.label }}
                <a
                  :href="`tel:${page.phone.number.replace(/[^+0-9]/g, '')}`"
                  class="underline hover:no-underline"
                  :aria-label="`${page.phone.number} anrufen`"
                >
                  {{ page.phone.number }}
                </a>
              </p>
            </div>
          </li>
        </ul>
        <template #actions>
          <Bookings :label="page.bookingLabel" />
        </template>
        <template v-if="page.image" #media>
          <LightboxImage
            :src="page.image"
            :alt="page.imageAlt"
            img-class="aspect-[4/3] w-full rounded-lg object-cover"
            button-class="w-full rounded-lg"
            loading="eager"
          />
        </template>
      </PageIntro>
    </LayoutContainer>
  </div>
</template>
