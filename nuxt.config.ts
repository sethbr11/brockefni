// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Brockefni',
      htmlAttrs: {
        lang: 'en',
      },
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'gsap',
        'jspdf',
        'lucide-vue-next',
      ],
    },
    build: {
      // only needed by browsers from before 2023, which still work without it;
      // Nuxt's plugin for it logs a needless sourcemap warning on every build
      modulePreload: { polyfill: false },
      // keep small icons as files: inlined, each one is repeated in the HTML
      // everywhere it appears (undefined = Vite's default for the rest)
      assetsInlineLimit: (file) =>
        /\.(webp|png|jpe?g)$/.test(file) ? false : undefined,
    },
  },
  nitro: {
    prerender: {
      // dev-only scene preview (404s in production), not part of the static site
      ignore: ['/commonplace/_scenes'],
    },
  },
  hooks: {
    // don't prefetch images: a page would fetch every image its code mentions
    // (all the Commonplace covers), not just the ones it shows
    'build:manifest': (manifest) => {
      for (const file of Object.values(manifest)) {
        if (file.resourceType === 'image') file.prefetch = false
      }
    },
  },
  experimental: {
    defaults: {
      // GitHub Pages redirects /page to /page/, so link straight to the latter
      nuxtLink: { trailingSlash: 'append' },
    },
  },
  features: {
    // link CSS files rather than inlining styles into server-rendered HTML:
    // the static 404/200 fallback pages aren't server-rendered, and with
    // inlining they shipped no styles at all
    inlineStyles: false,
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint'],
})
