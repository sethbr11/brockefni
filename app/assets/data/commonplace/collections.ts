import { engl2600 } from './engl2600'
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
