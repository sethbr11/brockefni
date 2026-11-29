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
  | 'rhetorical-theory'
  | 'pedagogy-and-literacy'
  | 'new-historicism'

/** A school of theory or criticism: what a critical reading is filed under (Entry.school). */
export interface School {
  id: SchoolId
  label: string
  description: string
  order: number // the order the schools are introduced (ENGL 2600's syllabus)
  chronoOrder: number // chronological order across literary criticism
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
  comment?: string // optional personal comment on this passage, shown beneath it
  summary?: string // optional summary specific to this passage; falls back to Entry.summary
  commentary?: string // optional commentary specific to this passage; falls back to Entry.commentary
  tags?: string[] // optional theme ids specific to this passage
  collections?: string[] // optional collection ids this passage belongs to; omit → all collections
  link?: TextLink // optional edition of this passage; the reader falls back to the work's link
  devices?: string[] // optional formal/poetic devices at work in this passage (see devices.ts)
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
  assigned?: string | Record<string, string> // class reading date, or per-collection dates keyed by collection id
  tags: string[] // theme ids
  passages: Passage[] // empty = not yet filled in
  summary?: string
  commentary?: string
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
 *   by        how to section the rest, via a grouper in ./groupings.ts:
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
export type GroupingKey = 'period' | 'school' | 'school-chrono'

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

export type SequenceSource = { type: 'collection' | 'tag'; id: string }
