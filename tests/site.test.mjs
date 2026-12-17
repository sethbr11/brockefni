/**
 * Checks the generated site: run `npm run generate`, then `npm test`.
 */
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const SITE = 'https://brockefni.com'
const root = join(import.meta.dirname, '../.output/public')
const read = (file) => readFileSync(join(root, file), 'utf8')
const first = (html, re) => html.match(re)?.[1]

assert.ok(
  existsSync(join(root, 'sitemap.xml')),
  'No built site found: run `npm run generate` first'
)

/** every real page, leaving out redirects such as /startup-article */
const pages = readdirSync(root, { recursive: true })
  .filter((file) => /(^|[\\/])index\.html$/.test(file))
  .map((file) => ({
    path: `/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`,
    html: read(file),
  }))
  .filter(({ html }) => !html.includes('http-equiv="refresh"'))
const isHidden = ({ html }) => /<meta name="robots" content="noindex/.test(html)

const sitemap = read('sitemap.xml')
const listed = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])

/** the items that fail a check, so a failure names the pages at fault */
const failing = (items, ok) => items.filter((item) => !ok(item))
const paths = (list) => list.map((p) => p.path)

test('sitemap is a well-formed list with no repeats', () => {
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset /)
  assert.match(sitemap, /<\/urlset>\s*$/)
  assert.ok(listed.length > 0)
  assert.equal(new Set(listed).size, listed.length)
})

test('sitemap lists exactly the pages open to search engines', () => {
  const open = pages.filter((p) => !isHidden(p)).map((p) => SITE + p.path)
  assert.deepEqual([...listed].sort(), open.sort())
})

test('robots.txt points to the sitemap', () => {
  assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`))
})

test('every page ends where its HTML does', () => {
  const bad = failing(
    pages,
    ({ html }) =>
      html.trimEnd().indexOf('</html>') === html.trimEnd().length - 7
  )
  assert.deepEqual(paths(bad), [])
})

test('every page names its own address as canonical', () => {
  const bad = failing(
    pages,
    ({ path, html }) =>
      first(html, /<link rel="canonical" href="([^"]*)"/) === SITE + path &&
      first(html, /<meta property="og:url" content="([^"]*)"/) === SITE + path
  )
  assert.deepEqual(paths(bad), [])
})

test('every page has its own title and description', () => {
  for (const re of [
    /<title>([^<]+)<\/title>/,
    /<meta name="description" content="([^"]+)"/,
  ]) {
    const seen = new Map()
    for (const { path, html } of pages) {
      const text = first(html, re)
      assert.ok(text, `${path} has no match for ${re}`)
      assert.ok(!seen.has(text), `${path} repeats ${seen.get(text)}: ${text}`)
      seen.set(text, path)
    }
  }
})

test('internal links and files exist, without a redirect', () => {
  const missing = new Set()
  for (const { path, html } of pages) {
    const urls = html.matchAll(
      /(?:href|src|content)="(?:https:\/\/brockefni\.com)?(\/(?!\/)[^"#?]*)/g
    )
    for (const [, url] of urls) {
      // a page's address ends in a slash; GitHub Pages redirects without it
      const file = url.endsWith('/') ? `${url}index.html` : url
      const isFile = /\.\w+$/.test(file)
      if (!isFile || !existsSync(join(root, decodeURIComponent(file))))
        missing.add(`${url} (on ${path})`)
    }
  }
  assert.deepEqual([...missing], [])
})
