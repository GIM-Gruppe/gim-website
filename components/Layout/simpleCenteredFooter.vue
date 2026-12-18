<script setup lang="ts">
// Footer-Links zentral halten. Alle SVG-Pfade erhalten dieselbe sichtbare Größe.
const navigation = [
  { name: 'Über Uns', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Kontakt', href: '/contact' },
  { name: 'Impressum', href: '/impressum' },
  { name: 'Datenschutz', href: '/datenschutz' }
]
// Die LinkedIn-Pfadkoordinaten reichen bis 26; der eigene ViewBox verhindert den Beschnitt.
const socials = [
  {"name": "Facebook", "href": "https://www.facebook.com/GIMmbH/", "viewBox": "1 1 22 22", "path": "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"},
  {"name": "LinkedIn", "href": "https://linkedin.com/company/gim-gruppe-gmbh", "viewBox": "2.9 2.9 24.2 24.2", "path": "M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95 v-9.492h2.95V22z M9.449,11.151c-0.951,0-1.72-0.771-1.72-1.72c0-0.949,0.77-1.719,1.72-1.719c0.948,0,1.719,0.771,1.719,1.719 C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-0.02-2.517-1.533-2.517 c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-0.746,1.356-1.533,2.791-1.533 c2.987,0,3.539,1.966,3.539,4.522V22z"},
  {"name": "Instagram", "href": "https://www.instagram.com/gimgruppe/", "viewBox": "1 1 22 22", "path": "M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.8h8.5a3.95 3.95 0 0 1 3.95 3.95v8.5a3.95 3.95 0 0 1-3.95 3.95h-8.5a3.95 3.95 0 0 1-3.95-3.95v-8.5A3.95 3.95 0 0 1 7.75 3.8zm9.1 1.35a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 1.8A3.2 3.2 0 1 1 8.8 12 3.2 3.2 0 0 1 12 8.8z"}
]
</script>

<template>
  <footer class="border-t border-line bg-footer-surface">
    <LayoutContainer class="py-10">
      <div class="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <NuxtLink to="/" class="flex w-fit items-center gap-3 font-semibold text-foreground">
          <img src="/assets/img/GIM-Logo.jpg" alt="" class="h-12 w-auto rounded-sm" loading="lazy" />
          GIM GmbH
        </NuxtLink>
        <nav aria-label="Fußzeilennavigation" class="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <NuxtLink v-for="item in navigation" :key="item.href" :to="item.href" class="hover:text-primary hover:underline underline-offset-4">
            {{ item.name }}
          </NuxtLink>
        </nav>
        <!-- Gleiche Klickfläche und optisch zentrierte, vollständig sichtbare Logos. -->
        <div class="flex items-center gap-2" aria-label="Social Media">
          <a v-for="item in socials" :key="item.href" :href="item.href" :aria-label="item.name + ' (öffnet in neuem Tab)'"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface-hover hover:text-foreground"
            target="_blank" rel="noopener noreferrer">
            <svg :viewBox="item.viewBox" class="block h-6 w-6" fill="currentColor" aria-hidden="true">
              <path :d="item.path" fill-rule="evenodd" clip-rule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
      <p class="mb-0 mt-8 border-t border-line pt-5 text-sm text-muted">&copy; GIM GmbH. All rights reserved.</p>
    </LayoutContainer>
  </footer>
</template>
