import { defineNuxtModule } from '@nuxt/kit'

/**
 * Nuxt prerenders both /page (from the pages folder) and /page/ (from links),
 * and both are written to page/index.html, sometimes at the same moment. The
 * longer copy can then leave its last characters after the shorter one's
 * </html>, where they show on the page. They are the same page, so keep one.
 */
export default defineNuxtModule({
  meta: { name: 'prerender-once' },
  setup(_options, nuxt) {
    nuxt.hook('nitro:init', (nitro) => {
      const written = new Set<string>()
      nitro.hooks.hook('prerender:generate', (route) => {
        if (!route.fileName || route.error) return
        if (written.has(route.fileName)) route.skip = true
        written.add(route.fileName)
      })
    })
  },
})
