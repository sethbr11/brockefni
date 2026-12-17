import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineNuxtModule } from '@nuxt/kit'

/**
 * Writes sitemap.xml from the prerendered pages, so it never goes stale:
 * every page listed is one whose HTML names a canonical URL and isn't
 * `noindex`. (The fallback pages and redirects have no canonical.)
 */
export default defineNuxtModule({
  meta: { name: 'sitemap' },
  setup(_options, nuxt) {
    nuxt.hook('nitro:init', (nitro) => {
      const urls = new Set<string>()

      nitro.hooks.hook('prerender:generate', (route) => {
        const html = route.contents
        if (!route.fileName?.endsWith('.html') || !html) return
        if (/<meta name="robots" content="noindex/.test(html)) return
        const canonical = html.match(
          /<link rel="canonical" href="([^"]+)"/
        )?.[1]
        if (canonical) urls.add(canonical)
      })

      nitro.hooks.hook('prerender:done', async () => {
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...[...urls].sort().map((url) => `  <url><loc>${url}</loc></url>`),
          '</urlset>',
          '',
        ].join('\n')
        await writeFile(
          join(nitro.options.output.publicDir, 'sitemap.xml'),
          xml
        )
      })
    })
  },
})
