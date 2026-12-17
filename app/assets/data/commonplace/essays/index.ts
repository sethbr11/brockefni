// Essays written for the courses. Each is a Markdown file in this folder, named
// for its address (/commonplace/essays/<file name>) and picked up automatically.
// The settings at the top of the file:
//   title        "Main title: Subtitle", with *italics* for titles of works
//   course       id of the collection it was written for
//   date         when it was finished
//   works        [ids] of the entries it discusses, which link back to it
//   description  one line for search results
//   abstract     shown under the title (optional)
// See ./markdown.ts for how to write the rest. After a change, run
// `npm run essays` to bring its PDF (public/essays) up to date.
// prettier-ignore
import {
  parseBody,  parseFrontMatter,  parseInline,  plain,  type Inline,
} from './markdown'

export type { EssayBlock, EssaySection, Inline, Source } from './markdown'

export interface Essay {
  id: string
  title: Inline[] // up to the colon
  subtitle?: Inline[]
  fullTitle: string // both, as plain text
  course: string
  date: string
  works: string[]
  description: string
  abstract: Inline[]
  minutes: number // reading time
  body: string
  link: string
  pdf: string
}

const files = import.meta.glob<string>('./*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function toEssay(path: string, raw: string): Essay {
  const id = path.replace(/^\.\/|\.md$/g, '')
  const { data, body } = parseFrontMatter(raw)
  const field = (name: string) => {
    if (!data[name]) throw new Error(`Essay ${id} has no ${name}`)
    return data[name]
  }
  const title = field('title')
  const colon = title.indexOf(': ')
  return {
    id,
    title: parseInline(colon < 0 ? title : title.slice(0, colon)),
    subtitle: colon < 0 ? undefined : parseInline(title.slice(colon + 2)),
    fullTitle: plain(parseInline(title)),
    course: field('course'),
    date: field('date'),
    works: (data.works ?? '')
      .replace(/[[\]\s]/g, '')
      .split(',')
      .filter(Boolean),
    description: field('description'),
    abstract: parseInline(data.abstract ?? ''),
    minutes: Math.round(body.split(/\s+/).length / 230),
    body,
    link: `/commonplace/essays/${id}`,
    pdf: `/essays/${id}.pdf`,
  }
}

export const essays = Object.entries(files).map(([path, raw]) =>
  toEssay(path, raw)
)

export const getEssay = (id: string) => essays.find((e) => e.id === id)
export const essaysForCourse = (id: string) =>
  essays.filter((e) => e.course === id)
export const essaysOnWork = (id: string) =>
  essays.filter((e) => e.works.includes(id))

/** an essay's sections and works cited */
export const readEssay = (essay: Essay) => parseBody(essay.body)
