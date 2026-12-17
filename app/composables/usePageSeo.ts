import { useSeoMeta } from '#imports'
import { toValue, type MaybeRefOrGetter } from 'vue'

interface PageSeo {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** keep the page out of search results (and so out of the sitemap) */
  noindex?: MaybeRefOrGetter<boolean>
}

/**
 * A page's title and description, for search results and link previews alike.
 * The canonical URL and og:url come from the route, in app.vue.
 */
export function usePageSeo({ title, description, noindex }: PageSeo) {
  useSeoMeta({
    title: () => toValue(title),
    ogTitle: () => toValue(title),
    description: () => toValue(description),
    ogDescription: () => toValue(description),
    robots: () => (toValue(noindex) ? 'noindex, follow' : undefined),
  })
}
