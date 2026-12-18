import { useNuxtApp } from '#app'
import type { RouterConfig } from '@nuxt/schema'

/**
 * Where the window lands after a navigation. Differs from Nuxt's default in two ways:
 *  - staying on a page (a tab's #hash, a filter's ?query) leaves the scroll alone
 *  - a #hash naming nothing on the new page goes to its top, rather than keeping
 *    the last page's scroll
 * Commonplace pages scroll inside a pane instead: see plugins/scroll-pane.client.ts.
 */
export default {
  scrollBehavior(to, from, savedPosition) {
    const path = (p: string) => p.replace(/\/$/, '')
    if (path(to.path) === path(from.path)) return savedPosition ?? false

    const nuxtApp = useNuxtApp()
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:loading:end', () => {
        requestAnimationFrame(() => {
          // On the first load Nuxt holds the #hash back from the route while
          // the page hydrates, so read it from the address bar instead
          const hash =
            to.hash || (from.matched.length ? '' : window.location.hash)
          const target =
            hash && document.getElementById(decodeURIComponent(hash.slice(1)))
          if (savedPosition) resolve(savedPosition)
          else if (target) {
            const margin = getComputedStyle(target).scrollMarginTop
            resolve({ el: target, top: Number.parseFloat(margin) || 0 })
          } else resolve({ left: 0, top: 0 })
        })
      })
    })
  },
} satisfies RouterConfig
