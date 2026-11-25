import { engl2850 } from './commonplace/engl2850'
import { engl2870 } from './commonplace/engl2870'
import { engl2600 } from './commonplace/engl2600'
import { engl3090 } from './commonplace/engl3090'

export type PeriodId =
  | 'old-english'
  | 'middle-english'
  | 'early-modern'
  | 'restoration'
  | 'revolutionary'
  | 'american-renaissance'
  | 'victorian'
  | 'realism-naturalism'
  | 'modernism'
  | 'contemporary'

export interface Period {
  id: PeriodId
  label: string
  range: string
  order: number
}

export const periods: Record<PeriodId, Period> = {
  'old-english': {
    id: 'old-english',
    label: 'Old English',
    range: 'c. 650–1066',
    order: 1,
  },
  'middle-english': {
    id: 'middle-english',
    label: 'Middle English',
    range: '1066–1500',
    order: 2,
  },
  'early-modern': {
    id: 'early-modern',
    label: 'Early Modern',
    range: '1500–1660',
    order: 3,
  },
  restoration: {
    id: 'restoration',
    label: 'Restoration & 18th Century',
    range: '1660–1800',
    order: 4,
  },
  revolutionary: {
    id: 'revolutionary',
    label: 'Revolutionary Republic',
    range: '1765–1820',
    order: 5,
  },
  'american-renaissance': {
    id: 'american-renaissance',
    label: 'American Renaissance',
    range: '1830–1865',
    order: 6,
  },
  victorian: {
    id: 'victorian',
    label: 'Victorian & Decadent',
    range: '1837–1901',
    order: 7,
  },
  'realism-naturalism': {
    id: 'realism-naturalism',
    label: 'Realism & Naturalism',
    range: '1865–1915',
    order: 8,
  },
  modernism: {
    id: 'modernism',
    label: 'Modernism & Harlem Renaissance',
    range: '1914–1945',
    order: 9,
  },
  contemporary: {
    id: 'contemporary',
    label: 'Postwar & Contemporary',
    range: '1945–present',
    order: 10,
  },
}

export type SchoolId =
  | 'structuralism'
  | 'post-structuralism'
  | 'postmodernism'
  | 'psychoanalytic-criticism'
  | 'feminist-criticism'
  | 'marxist-criticism'
  | 'foucauldian-criticism'
  | 'gender-and-sexuality'
  | 'postcolonial-studies'
  | 'race-and-ethnic-studies'
  | 'ecocriticism'

/** A school of theory or criticism: what a critical reading is filed under (Entry.school). */
export interface School {
  id: SchoolId
  label: string
  description: string
  order: number // the order the schools are introduced (ENGL 2600's syllabus)
}

export const schools: Record<SchoolId, School> = {
  structuralism: {
    id: 'structuralism',
    label: 'Structuralism',
    description:
      'Language and culture as systems of differences: Saussure’s sign, signifier and signified, and the structures beneath a text.',
    order: 1,
  },
  'post-structuralism': {
    id: 'post-structuralism',
    label: 'Post-structuralism',
    description:
      'The unravelling of fixed structure and stable meaning: the death of the author, free play of signs, and deconstruction.',
    order: 2,
  },
  postmodernism: {
    id: 'postmodernism',
    label: 'Postmodernism',
    description:
      'Simulation, the copy without an original, and the hyperreal that takes the place of the real.',
    order: 3,
  },
  'psychoanalytic-criticism': {
    id: 'psychoanalytic-criticism',
    label: 'Psychoanalytic Criticism',
    description:
      'The unconscious at work in texts: dreams, repression, the uncanny, and Lacan’s mirror stage and symbolic order.',
    order: 4,
  },
  'feminist-criticism': {
    id: 'feminist-criticism',
    label: 'Feminist Criticism',
    description:
      'Women as writers, readers and subjects: the anxiety of authorship, écriture féminine, and patriarchy in literary history.',
    order: 5,
  },
  'marxist-criticism': {
    id: 'marxist-criticism',
    label: 'Marxist Criticism',
    description:
      'Class, labour and ideology: commodity fetishism, the state apparatuses that reproduce power, and the economics of taste.',
    order: 6,
  },
  'foucauldian-criticism': {
    id: 'foucauldian-criticism',
    label: 'Foucauldian Criticism',
    description:
      'Power as discipline and discourse: surveillance, the carceral continuum, and the production of sexuality and the subject.',
    order: 7,
  },
  'gender-and-sexuality': {
    id: 'gender-and-sexuality',
    label: 'Gender & Sexuality Studies',
    description:
      'Gender as performance, homosocial desire, the closet, and queer readings of literature.',
    order: 8,
  },
  'postcolonial-studies': {
    id: 'postcolonial-studies',
    label: 'Postcolonial Studies',
    description:
      'Empire and its aftermath: Orientalism, the subaltern, strategic essentialism, and the colonised subject.',
    order: 9,
  },
  'race-and-ethnic-studies': {
    id: 'race-and-ethnic-studies',
    label: 'Race & Ethnic Studies',
    description:
      'Race, language and identity: borderlands and mestiza consciousness, Black English, and loving blackness as resistance.',
    order: 10,
  },
  ecocriticism: {
    id: 'ecocriticism',
    label: 'Ecocriticism',
    description:
      'Literature and the environment: the Anthropocene, slow violence, and ecological thinking beyond the human.',
    order: 11,
  },
}

/**
 * A phrase to emphasize in a passage, matched as whole words: every occurrence is marked.
 * Phrases claim text in the order listed, so list a longer phrase before a shorter one inside it
 * (e.g. 'eternal Lord' before 'Lord'). Use { text, note } to show a short gloss once it is gilt.
 */
export type Highlight = string | { text: string; note?: string }

export interface Passage {
  text: string // the quoted lines; use \n for line breaks
  before?: string // lines leading into the quote, shown light gray (no trailing \n: the quote starts mid-line)
  after?: string // lines following the quote, shown light gray (no leading \n: it continues the quote's last line)
  citation: string // e.g. 'lines 1–9'
  translation?: string // optional modern translation; enables a toggle in the UI
  note?: string // optional short gloss for this passage
  tags?: string[] // optional theme ids specific to this passage
  link?: TextLink // optional edition of this passage; the reader falls back to the work's link
  devices?: string[] // optional formal/poetic devices at work in this passage (see commonplaceDevices.ts)
  startLine?: number // optional number of the first line shown (counting `before`); enables line numbering
  highlights?: Highlight[] // phrases in `text` to emphasize (gilt on hover); see Highlight
  translationHighlights?: Highlight[] // the same, for `translation`
  translationBefore?: string // `before`, for `translation` (cover the same lines so numbering lines up)
  translationAfter?: string // `after`, for `translation`
  lineStep?: number // optional line numbering step/interval (default 1: every line; e.g. 5 for every 5th)
}

export interface Entry {
  id: string // url slug, e.g. 'beowulf'
  title: string
  author: string
  period: PeriodId
  school?: SchoolId // school of theory, for critical readings (see `schools`)
  composed?: string // e.g. 'c. 1000'
  language?: string
  assigned?: string // class reading date, e.g. 'Aug 25'
  tags: string[] // theme ids
  passages: Passage[] // empty = not yet filled in
  summary: string
  commentary: string
  devices?: string[] // formal/poetic devices across the whole work; prefer Passage.devices
  notes?: string // manuscript & form notes
  scene?: string // intro animation scene id; omit → fallback scene
  link?: TextLink // where to read (or buy) the text; a passage's own link takes its place
  contentNote?: string // mature work: shown as a content note, and the text link stays hidden until the reader asks for it
}

/** A link to the full text: a free online edition, or somewhere to buy it. */
export interface TextLink {
  url: string
  label: string // where it goes, e.g. 'Project Gutenberg'
  kind: 'free' | 'purchase'
}

/** A cover option for a collection. */
export interface CoverImage {
  src: string // imported image asset (or URL)
  title: string // what the picture shows
  artist?: string // who made it, if known
  date?: string // e.g. 'c. 1000'
  holder?: string // library or archive and shelfmark
  license?: string // e.g. 'Public domain', 'CC BY 2.0'
  source: string // page the image was downloaded from (the cover gallery links here)
  tint?: string // CSS colour: render as a two-tone print in this colour (for black-ink pages)
  note?: string // why it belongs: the work it ties to and how (shown in the tooltip and the cover gallery)
}

export interface Collection {
  id: string
  title: string
  subtitle: string
  kind: 'course' | 'personal'
  term?: string
  description: string
  initial: string // single letter for the generated cover
  covers?: CoverImage[] // one is picked at random per page load; omit → generated cover
  institution?: string // shown with the term on a band across image covers, e.g. 'UVU'
  institutionColor?: string // CSS colour of that band (defaults to the cover's tint)
  grouping?: Grouping // how the contents page sections its works; omit → one list in order
  entries: Entry[]
}

/**
 * How a contents page (a collection's or a theme's) splits its works into sections.
 *   sections  hand-picked sections, shown first in the order listed: each a label
 *             and the entry ids it holds (an id with no entry yet is skipped)
 *   by        how to section the rest, via a grouper in ./commonplace/groupings.ts:
 *               'period'  by Entry.period, in chronological order
 *               'school'  by Entry.school, in the order of `schools`
 * Works left over (not in `sections`, and with no value for `by`, e.g. no
 * `school`) go in a section titled `otherLabel` (default 'Other'), placed last,
 * or first with `otherFirst: true`. Every section keeps the works' given order.
 */
export interface Grouping {
  sections?: CustomSection[]
  by?: GroupingKey
  otherLabel?: string
  otherFirst?: boolean
}
export type GroupingKey = 'period' | 'school'

/** A hand-picked section of a contents page (see Grouping). */
export interface CustomSection {
  label: string
  ids: string[] // entry ids
}

export interface Theme {
  id: string
  label: string
  description?: string
  grouping?: Grouping // how its page sections its works; omit → one list in order
}

export const themes: Theme[] = [
  {
    id: 'creation-and-art',
    label: 'Creation & Poetic Craft',
    description:
      'Divine creation, cosmic architecture, and the craft or authority of the maker.',
  },
  {
    id: 'divine-authority',
    label: 'Divine Authority',
    description:
      'God’s sovereignty and command, religious devotion and obedience, and rebellion against heavenly rule.',
  },
  {
    id: 'secular-authority',
    label: 'Secular Authority',
    description:
      'Kings, lords and courts: earthly sovereignty, loyalty and judgment, and the hierarchy of worldly power.',
  },
  {
    id: 'courtly-love',
    label: 'Courtly Love & Desire',
    description:
      'Romance conventions, chivalric devotion, and desire across medieval and Renaissance verse.',
  },
  {
    id: 'theory-and-criticism',
    label: 'Theory & Criticism',
    description:
      'Critical essays, theoretical writing and scholarship about literature and culture, as distinct from the primary works they read.',
    grouping: { by: 'school', otherLabel: 'General & Introductory' },
  },
  {
    id: 'writing-and-style',
    label: 'Writing & Style',
    description:
      'Guides to the craft of writing about literature: building an argument, organising an essay, and the choices of style and rhetoric.',
  },
]

export const collections: Collection[] = [
  engl2850,
  engl2870,
  engl2600,
  engl3090,
]

export type SequenceSource = { type: 'collection' | 'tag'; id: string }

export function getCollection(id: string): Collection | undefined {
  return collections.find((c) => c.id === id)
}

/** one line describing a cover: its alt text and tooltip */
export function describeCover(cover: CoverImage): string {
  const made = [cover.artist, cover.date].filter(Boolean).join(', ')
  return [cover.title, made, cover.holder, cover.license]
    .filter(Boolean)
    .join(' · ')
}

/** a cover's hover tooltip: its description, then its note */
export function coverTooltip(cover: CoverImage): string {
  return [describeCover(cover), cover.note].filter(Boolean).join('\n\n')
}

export function allEntries(): Entry[] {
  return collections.flatMap((c) => c.entries)
}

export function getEntry(
  id: string
): { entry: Entry; collection: Collection } | undefined {
  for (const collection of collections) {
    const entry = collection.entries.find((e) => e.id === id)
    if (entry) return { entry, collection }
  }
  return undefined
}

export function isFilled(entry: Entry): boolean {
  return entry.passages.length > 0
}

export function entryTags(entry: Entry): string[] {
  const all = [...entry.tags, ...entry.passages.flatMap((p) => p.tags ?? [])]
  return [...new Set(all)]
}

export function getTheme(id: string): Theme | undefined {
  return themes.find((t) => t.id === id)
}

export function getEntriesByTag(tagId: string): Entry[] {
  return allEntries().filter((e) => entryTags(e).includes(tagId))
}

/** themes of one passage: the work's own (which cover every passage) plus the passage's */
export function passageTags(entry: Entry, passage: Passage): string[] {
  return [...new Set([...entry.tags, ...(passage.tags ?? [])])]
}

/** how many of a work's passages are filed under a theme */
export function themePassageCount(entry: Entry, tagId: string): number {
  return entry.passages.filter((p) => passageTags(entry, p).includes(tagId))
    .length
}

/** the theme's own page: its works and passage counts */
export function themeLink(tagId: string): string {
  return `/commonplace/library/themes/${tagId}`
}

export function parseFrom(q: string | undefined): SequenceSource | undefined {
  if (!q) return undefined
  const i = q.indexOf(':')
  if (i < 0) return undefined
  const type = q.slice(0, i)
  const id = q.slice(i + 1)
  if ((type !== 'collection' && type !== 'tag') || !id) return undefined
  return { type, id }
}

export function formatFrom(src: SequenceSource): string {
  return `${src.type}:${src.id}`
}

export function getSequence(src: SequenceSource): Entry[] {
  return src.type === 'collection'
    ? (getCollection(src.id)?.entries ?? [])
    : getEntriesByTag(src.id)
}

export function getNeighbors(
  entryId: string,
  src: SequenceSource
): { prev?: Entry; next?: Entry; index: number; total: number } {
  const seq = getSequence(src)
  const index = seq.findIndex((e) => e.id === entryId)
  return {
    prev: index > 0 ? seq[index - 1] : undefined,
    next: index >= 0 ? seq[index + 1] : undefined,
    index,
    total: seq.length,
  }
}
