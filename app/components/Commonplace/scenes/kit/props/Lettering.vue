<!--
  Kinetic type, Crash-Course style: bold words with an ink outline, each word its own part so the
  timeline can pop / drop / fade them in on the beat. Anchor (x, y) = baseline of the first line.
  text: words separated by spaces; a newline (or a literal \n in a template attribute) starts a new line. align: 'left' | 'center' (default) | 'right'.
  Parts (numbered across all lines): word-0, word-1, … (pivot at the word's centre) and line-0, line-1, …
  Hide them up front and bring them in, e.g.
    pop(p('lines', 'word-0'), 1.0)   or   tl.from(p('lines') + ' [data-part^="word-"]', { … stagger }, 1)
  Words are laid out by measuring the rendered text on mount; the server render uses an estimate.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g
      ref="root"
      class="cp-serif"
      :font-size="size"
      :font-weight="weight"
      :font-style="italic ? 'italic' : undefined"
      text-anchor="middle"
      :fill="c(color)"
      :stroke="stroke ? c(stroke) : undefined"
      :stroke-width="stroke ? size * 0.16 : undefined"
      stroke-linejoin="round"
      paint-order="stroke"
    >
      <g
        v-for="(line, li) in layout"
        :key="li"
        :data-part="`line-${li}`"
        :transform="`translate(0 ${li * size * lineHeight})`"
      >
        <g
          v-for="w in line"
          :key="w.n"
          :data-part="`word-${w.n}`"
          data-pivot
          :data-w="w.n"
          :transform="`translate(${w.x} ${-size * 0.35})`"
        >
          <text :y="size * 0.35">{{ w.word }}</text>
        </g>
      </g>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      text: string
      size?: number
      weight?: number
      italic?: boolean
      /** fill and outline colour roles (stroke: false for no outline) */
      color?: string
      stroke?: string | false
      align?: 'left' | 'center' | 'right'
      /** line spacing as a multiple of size */
      lineHeight?: number
    }
  >(),
  {
    size: 72,
    weight: 800,
    italic: false,
    color: 'highlight',
    stroke: 'ink',
    align: 'center',
    lineHeight: 1.15,
  }
)

const root = ref<SVGGElement | null>(null)
const lines = computed(() =>
  props.text.split(/\n|\\n/).map((l) => l.split(' ').filter(Boolean))
)

/** x centre of every word, given each word's width */
function arrange(width: (word: string, n: number) => number) {
  const space = props.size * 0.38
  let n = 0
  return lines.value.map((words) => {
    const ws = words.map((w) => width(w, n++))
    const total =
      ws.reduce((a, b) => a + b, 0) + space * Math.max(0, ws.length - 1)
    let x =
      props.align === 'left' ? 0 : props.align === 'right' ? -total : -total / 2
    n -= words.length
    return words.map((word, i) => {
      const cx = x + ws[i]! / 2
      x += ws[i]! + space
      return { word, x: cx, n: n++ }
    })
  })
}

/** server-side / first render: average glyph width estimate */
const layout = computed(() => arrange((w) => w.length * props.size * 0.56))

/**
 * Re-lay out with real text widths. Runs before SceneStage's onMounted builds the timeline,
 * and writes the attribute directly so Vue never patches it again (GSAP owns it from then on).
 */
onMounted(() => {
  const el = root.value
  if (!el) return
  const groups = Array.from(el.querySelectorAll<SVGGElement>('[data-w]'))
  const widths = groups.map((g) => {
    try {
      return g.querySelector('text')!.getComputedTextLength()
    } catch {
      return 0
    }
  })
  if (!widths.some((w) => w > 0)) return
  arrange((_, n) => widths[n] ?? 0)
    .flat()
    .forEach((w) =>
      groups[w.n]?.setAttribute(
        'transform',
        `translate(${w.x} ${-props.size * 0.35})`
      )
    )
})
</script>
