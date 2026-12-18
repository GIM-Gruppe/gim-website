<script setup>
import { ref, watch } from "vue";

const route = useRoute();

const open = ref(false);
const submenuOpen = ref(null);
const menuButton = ref(null);

// Gemeinsame Datenquelle für Desktop- und Mobilnavigation. Trainings bleiben deaktiviert.
const menuitems = [
  {
    title: "IT-Infrastruktur",
    path: "/services/it-infrastrukturmanagement",
  },
  {
    title: "Managed Services",
    path: "/services/it-abteilung-outsourcen",
  },
  {
    title: "SAP Basis",
    path: "/services/sap",
    children: [
      {
        title: "SAP Beratung",
        path: "/services/sap/sap-beratung",
      },
      {
        title: "SAP-Basisdienstleister",
        path: "/services/sap/sap-basisdienstleister",
      },
      {
        title: "S4/Hana Migration",
        path: "/services/sap/s4hana-migration",
      },
    ],
  },
  {
    title: "Datenschutz",
    path: "/services/datenschutzberatung",
  },
  {
    title: "KIS-Guard",
    path: "/services/kis-guard",
  },
  {
    title: "Shop",
    path: "https://shop.gim-gruppe.com/",
  },
  {
    title: "IT-Ratgeber",
    children: [
      { title: "IT-Outsourcing", path: "/wissen/it-outsourcing" },
      { title: "Vorteile der S/4HANA-Migration", path: "/ratgeber/warum-s4hana-migration-vorteile" },
    ],
  },
  {
    title: "Blog",
    path: "/blog",
  },
  {
    title: "Über uns",
    path: "/about",
  },
  {
    title: "Kontakt",
    path: "/contact",
  },
];

// Beide Menüebenen beim Navigieren schließen.
function closeMenu() {
  open.value = false;
  submenuOpen.value = null;
}

function toggleMenu() {
  if (open.value) closeMenu();
  else open.value = true;
}

function handleEscape(event) {
  // Am Desktop nach Escape den Fokus aus dem Untermenü zurück auf den Schalter setzen.
  if (!open.value && submenuOpen.value !== null) {
    event.currentTarget.querySelector('nav button[aria-expanded="true"]')?.focus();
  }
  const wasOpen = open.value;
  closeMenu();
  if (wasOpen) menuButton.value?.focus();
}

// Auch bei Browser-Zurück/Vorwärts und programmatischer Navigation schließen.
watch(() => route.fullPath, closeMenu);
</script>

<template>
  <header class="sticky top-0 z-50 w-full bg-surface border-b border-line" @keydown.esc="handleEscape">
    <div class="max-w-7xl mx-auto flex min-w-0 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 h-20">
      <NuxtLink to="/" class="flex min-w-0 items-center gap-3 xl:shrink-0" @click="closeMenu">
        <img src="/assets/img/GIM-Logo.jpg" alt="GIM Logo" class="h-11 sm:h-12 w-auto shrink-0 rounded-sm" />
        <span class="text-secondary font-medium text-sm sm:text-base text-left">
          GIM GmbH
        </span>
      </NuxtLink>

      <!-- Desktop: Dropdown bleibt per Tastatur und Klick bedienbar. -->
      <nav class="hidden xl:flex items-center gap-3" aria-label="Hauptnavigation">
        <div v-for="(item, index) in menuitems" :key="index" class="relative group shrink-0">
          <div v-if="item.children" class="relative"
            @focusout="!$event.currentTarget.contains($event.relatedTarget) && (submenuOpen = null)"
          >
            <div class="flex items-center gap-1">
              <NuxtLink @click="closeMenu" v-if="item.path" :to="item.path" class="text-secondary hover:text-primary text-sm">
                {{ item.title }}
              </NuxtLink>

              <button
                @click="submenuOpen = submenuOpen === index ? null : index"
                :aria-expanded="submenuOpen === index"
                :aria-label="`${item.title} Untermenü ${submenuOpen === index ? 'schließen' : 'öffnen'}`"
                class="flex items-center gap-1 text-secondary hover:text-primary text-sm"
                type="button"
              >
                <span v-if="!item.path">{{ item.title }}</span>
                <svg
                  class="w-4 h-4 transform transition-transform duration-300"
                  :class="{ 'rotate-180': submenuOpen === index }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            <ul
              class="absolute left-0 top-full min-w-60 rounded-md border border-line bg-surface shadow-sm invisible opacity-0 transition-[opacity,visibility] duration-200"
              :inert="submenuOpen !== index"
              :class="{ '!visible !opacity-100 !transition-opacity': submenuOpen === index }"
            >
              <li v-for="child in item.children" :key="child.path" class="border-b border-line last:border-0">
                <NuxtLink @click="closeMenu"
                  :to="child.path"
                  class="block px-4 py-2 text-sm text-secondary hover:bg-surface-hover hover:text-foreground"
                >
                  {{ child.title }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <NuxtLink @click="closeMenu" v-else :to="item.path" class="text-secondary hover:text-primary text-sm" exact-active-class="!text-primary font-semibold">
            {{ item.title }}
          </NuxtLink>
        </div>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
        <UiThemeToggle />
        <button
          ref="menuButton"
          type="button"
          @click="toggleMenu"
          :aria-expanded="open"
          aria-controls="mobile-navigation"
          :aria-label="open ? 'Menü schließen' : 'Menü öffnen'"
          class="flex h-11 w-11 shrink-0 items-center justify-center text-secondary xl:hidden"
        >
          <svg v-if="!open" class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobil: normale Navigation, keine zweite Datenquelle. -->
    <nav
      v-show="open"
      id="mobile-navigation"
      aria-label="Mobile Hauptnavigation"
      class="mobile-navigation xl:hidden overflow-y-auto"
    >
      <ul class="flex flex-col bg-surface border-t border-line">
        <li v-for="(item, index) in menuitems" :key="index">
          <div v-if="item.children" class="flex flex-col">
            <div class="flex items-center justify-between gap-2 px-4 py-3">
              <NuxtLink @click="closeMenu"
                v-if="item.path"
                :to="item.path"
                class="text-sm text-secondary hover:text-foreground"
              >
                {{ item.title }}
              </NuxtLink>

              <button
                @click="submenuOpen = submenuOpen === index ? null : index"
                :class="item.path ? 'w-10 justify-center' : 'w-full justify-between text-sm'"
                class="flex h-10 shrink-0 items-center text-secondary hover:text-foreground"
                :aria-expanded="submenuOpen === index"
                :aria-label="`${item.title} Untermenü ${submenuOpen === index ? 'schließen' : 'öffnen'}`"
                type="button"
              >
                <span v-if="!item.path">{{ item.title }}</span>
                <svg
                  class="w-4 h-4 transform transition-transform duration-300"
                  :class="{ 'rotate-180': submenuOpen === index }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
            <ul v-show="submenuOpen === index" class="pl-6 bg-surface-muted overflow-hidden">
              <li v-for="child in item.children" :key="child.path" class="border-b border-line last:border-0">
                <NuxtLink @click="closeMenu" :to="child.path" class="block px-4 py-2 text-sm text-secondary hover:bg-surface-hover" exact-active-class="bg-surface-hover font-semibold">
                  {{ child.title }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <NuxtLink @click="closeMenu" v-else :to="item.path" class="block px-4 py-3 text-sm text-secondary hover:bg-surface-hover" exact-active-class="bg-surface-hover font-semibold">
            {{ item.title }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.mobile-navigation {
  max-height: calc(100vh - 5rem);
  max-height: calc(100dvh - 5rem);
}
</style>
