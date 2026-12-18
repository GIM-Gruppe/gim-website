<script setup lang="ts">
// Impressum: Originaldaten und vorhandener E-Mail-Fallback bleiben erhalten.
import { useSeoMeta } from '~/composables/seo'
import page from '~/data/pages/impressum.json'

useSeoMeta(page.seo.title, page.seo.description)
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: page.title }]" />
    <LayoutContainer as="section" aria-labelledby="imprint-title">
      <PageIntro title-id="imprint-title" eyebrow="Rechtliches" :title="page.title" />
      <div class="grid gap-x-12 gap-y-10 md:grid-cols-2">
        <!-- Angaben gemäß § 5 TMG -->
        <section class="border-t border-line pt-6" aria-labelledby="imprint-company">
          <h2 id="imprint-company">{{ page.company.title }}</h2>
          <address class="mt-4 not-italic leading-relaxed">
            <strong>{{ page.company.name }}</strong><br />
            {{ page.company.street }}<br />
            {{ page.company.city }}<br />
            {{ page.company.country }}
          </address>
        </section>

        <!-- Vertretung -->
        <section class="border-t border-line pt-6" aria-labelledby="imprint-directors">
          <h2 id="imprint-directors">{{ page.directors.title }}</h2>
          <ul class="mt-4 space-y-1 leading-relaxed">
            <li v-for="(name, index) in page.directors.names" :key="index">{{ name }}</li>
          </ul>
        </section>

        <!-- Kontakt -->
        <section class="border-t border-line pt-6" aria-labelledby="imprint-contact">
          <h2 id="imprint-contact">{{ page.contact.title }}</h2>
          <p class="mt-4">
            {{ page.contact.phoneLabel }}
            <a
              :href="`tel:${page.contact.phone.replace(/[^+0-9]/g, '')}`"
              class="underline hover:no-underline"
            >
              {{ page.contact.phone }}
            </a>
            <br />
            {{ page.contact.emailLabel }}
            <!-- Erst im Browser wird die ausgeschriebene Adresse zum Link. -->
            <span id="email-container">
              <ClientOnly>
                <a :href="`mailto:${page.contact.email}`" class="underline hover:no-underline">{{ page.contact.email }}</a>
                <template #fallback>
                  {{ page.contact.email.replace('@', ' [at] ').replace(/\./g, ' [dot] ') }}
                </template>
              </ClientOnly>
            </span>
          </p>
        </section>

        <!-- Registereintrag -->
        <section class="border-t border-line pt-6" aria-labelledby="imprint-register">
          <h2 id="imprint-register">{{ page.register.title }}</h2>
          <p class="mt-4">
            {{ page.register.text }}<br />
            {{ page.register.court }}<br />
            {{ page.register.number }}
          </p>
        </section>

        <!-- USt-ID -->
        <section class="border-t border-line pt-6 md:col-span-2" aria-labelledby="imprint-vat">
          <h2 id="imprint-vat">{{ page.vat.title }}</h2>
          <p class="mt-4">
            {{ page.vat.number }}
          </p>
        </section>
      </div>
    </LayoutContainer>
  </div>
</template>
