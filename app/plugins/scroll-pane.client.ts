import { defineNuxtPlugin, useRouter } from '#app'

/**
 * Commonplace pages scroll inside a pane their layout keeps from page to page
 * (marked data-scroll-pane), which the router's own scroll handling can't see.
 * Open new pages at the top, and put the pane back where it was on back/forward.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  const pane = () => document.querySelector<HTMLElement>('[data-scroll-pane]')
  /** the router numbers each history entry */
  const entry = () => Number(window.history.state?.position ?? 0)

  const tops = new Map<number, number>()
  let current = entry()
  let isPop = false
  let next: number | undefined

  router.options.history.listen((_to, _from, info) => {
    isPop = info.type === 'pop'
  })

  router.beforeEach(() => {
    tops.set(current, pane()?.scrollTop ?? 0)
  })

  router.afterEach((to, from, failure) => {
    if (!failure) {
      current = entry()
      // the same page with another ?query stays put
      if (to.path !== from.path) next = isPop ? (tops.get(current) ?? 0) : 0
    }
    isPop = false
  })

  nuxtApp.hook('page:finish', () => {
    const el = pane()
    if (el && next !== undefined) el.scrollTop = next
    next = undefined
  })
})
