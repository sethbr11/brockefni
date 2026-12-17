// The small part of Markdown the essays use. Pandoc reads the same files to
// make the PDFs (scripts/essays), so keep to syntax that both understand:
//   ## Heading            ### Subheading
//   *italics*             **bold**, for stressed syllables
//   [label](https://…)    a link out
//   ([Dick 7–8](#dick))   a citation, tied to a source below
//   > quoted lines, each but the last ending in \
//   []{#dick}Dick, …      a source, under "## Works Cited"

export interface Inline {
  text: string
  em?: boolean
  strong?: boolean
  href?: string // a link out
  cite?: string // a citation: the id of its source
}

export interface EssaySection {
  id: string
  heading?: Inline[]
  blocks: EssayBlock[]
}
export type EssayBlock =
  | { type: 'p'; inlines: Inline[] }
  | { type: 'h3'; id: string; inlines: Inline[] }
  | { type: 'quote'; lines: Inline[][] }

export interface Source {
  id: string
  inlines: Inline[]
}

export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let last = 0
  for (const m of text.matchAll(
    /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g
  )) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    if (m[1]) out.push({ text: m[1], strong: true })
    else if (m[2]) out.push({ text: m[2], em: true })
    else if (m[4]!.startsWith('#'))
      out.push({ text: m[3]!, cite: m[4]!.slice(1) })
    else out.push({ text: m[3]!, href: m[4] })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

/** the text alone, for page titles and the like */
export const plain = (inlines: Inline[]) => inlines.map((i) => i.text).join('')

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** the settings at the top of the file, between --- lines */
export function parseFrontMatter(raw: string) {
  const [, head = '', body = ''] = raw.split(/^---$/m)
  const data: Record<string, string> = {}
  for (const m of head.matchAll(/^(\w+): (?:\|\n((?: {2}.*\n?)+)|(.*))$/gm))
    data[m[1]!] = (m[2] ?? m[3]!).trim().replace(/^"(.*)"$/, '$1')
  return { data, body }
}

export function parseBody(body: string) {
  const sections: EssaySection[] = []
  const sources: Source[] = []
  for (const block of body.trim().split(/\n{2,}/)) {
    const source = block.match(/^\[\]\{#([^}]+)\}([^]*)$/)
    if (source) {
      sources.push({ id: source[1]!, inlines: parseInline(source[2]!) })
      continue
    }
    if (block.startsWith('## ')) {
      const heading = parseInline(block.slice(3))
      const id = slug(plain(heading))
      if (id !== 'works-cited') sections.push({ id, heading, blocks: [] })
      continue
    }
    if (!sections.length) sections.push({ id: 'opening', blocks: [] })
    const { blocks } = sections.at(-1)!
    if (block.startsWith('### ')) {
      const inlines = parseInline(block.slice(4))
      blocks.push({ type: 'h3', id: slug(plain(inlines)), inlines })
    } else if (block.startsWith('> '))
      blocks.push({
        type: 'quote',
        lines: block
          .split('\n')
          .map((l) => parseInline(l.replace(/^> ?|\\$/g, ''))),
      })
    else blocks.push({ type: 'p', inlines: parseInline(block) })
  }
  return { sections, sources }
}
