// prettier-ignore
import {
  periods,  schools,  type Entry,  type Grouping,  type GroupingKey,
} from './index'

/** One section of a contents page. */
export interface EntryGroup {
  id: string
  label: string
  detail?: string // shown small beside the label, e.g. a period's date range
  order: number // sections sort by this, within their kind (see groupEntries)
  color?: string // CSS colour of the heading and numbers; omit → the accent ink
}

/**
 * Each way of sectioning works: given a work, the section it belongs in, or
 * undefined if it has none (it then goes in the "other" section).
 * To add a categorization, add its key to GroupingKey in ./index.ts
 * and its function here, then set `grouping: { by: '<key>' }` on a collection or theme.
 */
const groupers: Record<GroupingKey, (entry: Entry) => EntryGroup | undefined> =
  {
    period: (entry) => {
      const p = periods[entry.period]
      return {
        id: p.id,
        label: p.label,
        detail: p.range,
        order: p.order,
        color: `var(--cp-period-${p.id})`,
      }
    },
    school: (entry) => {
      const s = entry.school && schools[entry.school]
      return s ? { id: s.id, label: s.label, order: s.order } : undefined
    },
    'school-chrono': (entry) => {
      const s = entry.school && schools[entry.school]
      return s ? { id: s.id, label: s.label, order: s.chronoOrder } : undefined
    },
  }

export interface Section<T> {
  group?: EntryGroup // undefined → an unheaded list (no grouping)
  items: T[]
}

// where each kind of section sits on the page
const RANK = { otherFirst: 0, picked: 1, grouped: 2, otherLast: 3 }

/**
 * Split items into sections by `grouping` (see Grouping in ./index.ts):
 * hand-picked sections first, then the grouper's, with "other" last (or first).
 * Items keep their given order within each section. No grouping → one unheaded section.
 */
export function groupEntries<T>(
  items: T[],
  entryOf: (item: T) => Entry,
  grouping?: Grouping
): Section<T>[] {
  if (!grouping) return [{ items }]
  const picked = grouping.sections ?? []
  const groupOf = grouping.by && groupers[grouping.by]
  const other: EntryGroup = {
    id: 'other',
    label: grouping.otherLabel ?? 'Other',
    order: 0,
  }

  const map = new Map<string, { rank: number; section: Section<T> }>()
  for (const item of items) {
    const entry = entryOf(item)
    const i = picked.findIndex((s) => s.ids.includes(entry.id))
    let rank: number
    let group: EntryGroup | undefined
    if (i >= 0) {
      rank = RANK.picked
      group = { id: `picked-${i}`, label: picked[i]!.label, order: i }
    } else if ((group = groupOf?.(entry))) {
      rank = RANK.grouped
    } else {
      rank = grouping.otherFirst ? RANK.otherFirst : RANK.otherLast
      group = other
    }
    if (!map.has(group.id))
      map.set(group.id, { rank, section: { group, items: [] } })
    map.get(group.id)!.section.items.push(item)
  }
  return [...map.values()]
    .sort(
      (a, b) =>
        a.rank - b.rank || a.section.group!.order - b.section.group!.order
    )
    .map((v) => v.section)
}
