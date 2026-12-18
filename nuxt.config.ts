import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  // Globales Design und automatisch geladene Dateien aus plugins/.
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      script: [
        {
          // Manuelle Auswahl oder Systempraeferenz vor dem ersten Rendern anwenden.
          key: 'gim-color-theme',
          tagPriority: 'critical',
          innerHTML: `(() => {
            let savedTheme = null;
            try { savedTheme = localStorage.getItem('gim-color-theme'); } catch {}
            const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
            document.documentElement.classList.toggle('dark', savedTheme === 'dark' || (savedTheme !== 'light' && systemDark));
          })();`,
          type: 'text/javascript'
        },
        {
          children: `
            _linkedin_partner_id = "7175042";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          `,
          type: 'text/javascript'
        },
        {
          src: 'https://snap.licdn.com/li.lms-analytics/insight.min.js',
          async: true,
          type: 'text/javascript'
        },
        {
          src: 'https://metrics.gim.at-gim.cloud/script.js',
          defer: true,
          'data-website-id': 'ad4913ce-64b9-44ad-9eee-9ce28dad7db1',
          'data-do-not-track': 'true'
        }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  // Die Module liefern Markdown, Sprache, Icons, Bilder und Sitemap.
  modules: ['@nuxt/content', '@nuxtjs/i18n', '@nuxt/icon', '@nuxt/image', '@nuxtjs/sitemap'],

  // Lokal gebündelte Iconify-Sammlungen.
  icon: {
    serverBundle: {
      collections: ['ph', 'heroicons']
    }
  },

  // Deutsche Website ohne Sprachpräfix.
  i18n: {
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    },
    strategy: 'prefix_except_default',
    locales: ['de'],
    defaultLocale: 'de'
  },

  // Alte Service-URLs bleiben für bestehende Links und Suchmaschinen erhalten.
  routeRules: {
    '/': { prerender: true },
    '/services/it-infrastructure': {
      redirect: {
        to: '/services/it-infrastrukturmanagement',
        statusCode: 301
      }
    },

    '/services/managed-services': {
      redirect: {
        to: '/services/it-abteilung-outsourcen',
        statusCode: 301
      }
    }
  },

  site: {
    url: 'https://gim-gruppe.com',
    name: 'GIM Gruppe',
    description: 'Willkommen bei der GIM!'
  },

  sitemap: {
    siteUrl: 'https://gim-gruppe.com',
  },

  // GitHub Pages: statische Ausgabe und die Dateien aus public/ nach docs/.
  nitro: {
    output: {
      dir: 'docs',
      publicDir: 'docs'
    },
    prerender: {
      failOnError: false
    }
  },

  compatibilityDate: '2024-09-10'
})
