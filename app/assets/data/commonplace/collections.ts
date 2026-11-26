import { engl2600 } from './engl2600'
import { engl2800 } from './engl2800'
import { engl2850 } from './engl2850'
import { engl2870 } from './engl2870'
import { engl3090 } from './engl3090'
import { themes } from './themes'
// prettier-ignore
import type {
  Collection,  CoverImage,  Entry,  Passage,  SequenceSource,  Theme,
} from './types'

export const collections: Collection[] = [
  engl2600,
  engl2800,
  engl2850,
  engl2870,
  engl3090,
]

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
  const seen = new Map<string, Entry>()
  for (const collection of collections) {
    for (const entry of collection.entries) {
      if (!seen.has(entry.id)) seen.set(entry.id, entry)
    }
  }
  return [...seen.values()]
}

export function getCollectionsForEntry(id: string): Collection[] {
  return collections.filter((c) => c.entries.some((e) => e.id === id))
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

export function isFilled(entry: Entry, collectionId?: string): boolean {
  if (!collectionId) return entry.passages.length > 0
  return entry.passages.some((p) => passageInCollection(p, collectionId))
}

export function entryAssigned(
  entry: Entry,
  collectionId?: string
): string | undefined {
  if (!entry.assigned) return undefined
  if (typeof entry.assigned === 'string') return entry.assigned
  if (collectionId) return entry.assigned[collectionId]
  const parts = Object.entries(entry.assigned).map(
    ([cid, date]) => `${getCollection(cid)?.title ?? cid}: ${date}`
  )
  return parts.length ? parts.join(' · ') : undefined
}

export function passageInCollection(
  passage: Passage,
  collectionId?: string
): boolean {
  if (!collectionId || !passage.collections?.length) return true
  return passage.collections.includes(collectionId)
}

export function orderedPassages(
  entry: Entry,
  collectionId?: string
): Passage[] {
  if (!collectionId) return entry.passages
  const matching = entry.passages.filter((p) =>
    passageInCollection(p, collectionId)
  )
  const rest = entry.passages.filter(
    (p) => !passageInCollection(p, collectionId)
  )
  return [...matching, ...rest]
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
