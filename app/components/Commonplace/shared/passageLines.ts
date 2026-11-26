import type { Highlight, Passage } from '@/assets/data/commonplaceData'

/** one emphasized phrase occurrence; its parts share `id` (a phrase may span lines) */
export interface Mark {
  id: string
  note?: string
  /** the first part of this occurrence (carries the gloss and the flecks) */
  first: boolean
}

/** a run of text on one line */
export interface LinePart {
  text: string
  /** one of the lines around the quote (before/after), shown light gray */
  context: boolean
  mark?: Mark
}

export interface PassageLine {
  parts: LinePart[]
  number?: number
}

interface Range {
  start: number
  end: number
  id: string
  note?: string
}

const isLetter = (ch: string | undefined) => !!ch && /[\p{L}\p{N}]/u.test(ch)

/** whole-word occurrences of each highlight within [from, to), earlier phrases claiming first */
function findRanges(
  full: string,
  from: number,
  to: number,
  highlights: Highlight[]
): Range[] {
  const ranges: Range[] = []
  highlights.forEach((h, hi) => {
    const { text, note } =
      typeof h === 'string' ? { text: h, note: undefined } : h
    if (!text) return
    let at = full.indexOf(text, from)
    let n = 0
    while (at !== -1 && at + text.length <= to) {
      const end = at + text.length
      const whole = !isLetter(full[at - 1]) && !isLetter(full[end])
      const free = ranges.every((r) => end <= r.start || at >= r.end)
      if (whole && free)
        ranges.push({ start: at, end, id: `${hi}.${n++}`, note })
      at = full.indexOf(text, at + 1)
    }
  })
  return ranges.sort((a, b) => a.start - b.start)
}

/**
 * Lay a passage out as lines of styled parts: the quote, its light-gray context
 * and its emphasized phrases, with line numbers when the passage has a startLine.
 */
export function passageLines(p: Passage, translation: boolean): PassageLine[] {
  const before = (translation ? p.translationBefore : p.before) ?? ''
  const text = (translation ? p.translation : p.text) ?? ''
  const after = (translation ? p.translationAfter : p.after) ?? ''
  const full = before + text + after
  const quoteStart = before.length
  const quoteEnd = quoteStart + text.length
  const ranges = findRanges(
    full,
    quoteStart,
    quoteEnd,
    (translation ? p.translationHighlights : p.highlights) ?? []
  )

  // cut the text wherever its styling changes, then split those runs on line breaks
  const cuts = new Set([0, quoteStart, quoteEnd, full.length])
  ranges.forEach((r) => cuts.add(r.start).add(r.end))
  const points = [...cuts].sort((a, b) => a - b)

  const lines: LinePart[][] = [[]]
  const started = new Set<string>()
  for (let i = 0; i < points.length - 1; i++) {
    const [start, end] = [points[i]!, points[i + 1]!]
    if (start === end) continue
    const context = start < quoteStart || start >= quoteEnd
    const range = ranges.find((r) => start >= r.start && start < r.end)
    full
      .slice(start, end)
      .split('\n')
      .forEach((piece, j) => {
        if (j > 0) lines.push([])
        if (!piece) return
        const mark = range && {
          id: range.id,
          note: range.note,
          first: !started.has(range.id),
        }
        if (range) started.add(range.id)
        lines[lines.length - 1]!.push({ text: piece, context, mark })
      })
  }

  const first = p.startLine
  if (first == null) return lines.map((parts) => ({ parts }))
  const step = p.lineStep ?? 1
  let count = first
  return lines.map((parts) => {
    if (parts.every((part) => part.text.trim() === '')) return { parts }
    const n = count++
    const show = step <= 1 || n === first || n % step === 0
    return { parts, number: show ? n : undefined }
  })
}
