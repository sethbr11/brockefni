<!--
  Foreground field: a soft, uneven band of ground with grass tufts (and optional flowers) so
  figures stand IN a field rather than on a flat colour edge. Anchor (x, y) = left end of the
  ground line; it runs `width` to the right and fills down to the bottom of the stage.
  grass: 'long' (summer meadow) | 'short' (mown stubble / grazed). season recolours it.
  Static (no parts); draw it after the backdrop and before figures, or after figures for grass
  that hides their feet.
-->
<template>
  <KitPlace v-bind="place(props)">
    <path :d="ground" :fill="c(base)" />
    <path
      :d="ground"
      :fill="c(top)"
      opacity="0.35"
      transform="translate(0 -6)"
    />
    <path
      :d="tufts"
      fill="none"
      :stroke="c(blade)"
      :stroke-width="grass === 'long' ? 5 : 3.5"
      stroke-linecap="round"
    />
    <g v-if="flowers">
      <circle
        v-for="(f, i) in blooms"
        :key="i"
        :cx="f.x"
        :cy="f.y"
        :r="f.r"
        :fill="c(f.c)"
      />
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, rng, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      width?: number
      /** how far below the anchor the field reaches (default: to the stage bottom from y ≈ 760) */
      depth?: number
      grass?: 'long' | 'short'
      flowers?: boolean
      season?: 'summer' | 'autumn' | 'winter'
      seed?: number
    }
  >(),
  {
    width: 1600,
    depth: 160,
    grass: 'long',
    flowers: false,
    season: 'summer',
    seed: 4,
  }
)

const PALETTE = {
  // landscape roles, so the field darkens in step with the backdrop hills in dark mode
  summer: { base: 'near', top: 'mid', blade: 'green-5' },
  autumn: { base: 'green-5', top: 'gold-2', blade: 'wood-3' },
  winter: { base: 'snow-2', top: 'snow', blade: 'stone-2' },
} as const
const base = computed(() => PALETTE[props.season].base)
const top = computed(() => PALETTE[props.season].top)
const blade = computed(() => PALETTE[props.season].blade)

const ground = computed(() => {
  const r = rng(props.seed)
  let d = 'M 0 0'
  for (let x = 0; x <= props.width; x += 80)
    d += ` Q ${x + 40} ${-6 - r() * 10} ${x + 80} ${(r() - 0.5) * 8}`
  return d + ` L ${props.width} ${props.depth} L 0 ${props.depth} Z`
})

const tufts = computed(() => {
  const r = rng(props.seed + 1)
  const h = props.grass === 'long' ? 34 : 14
  const n = Math.round(props.width / (props.grass === 'long' ? 28 : 22))
  let d = ''
  for (let i = 0; i < n; i++) {
    const x = r() * props.width
    const y = 4 + r() * (props.depth - 20)
    const k = 0.6 + (y / props.depth) * 0.8
    d += `M ${x} ${y} q ${-3 * k} ${-h * 0.6 * k} ${-8 * k} ${-h * k} `
    d += `M ${x} ${y} q ${1 * k} ${-h * 0.7 * k} ${3 * k} ${-h * 1.15 * k} `
    d += `M ${x} ${y} q ${4 * k} ${-h * 0.5 * k} ${10 * k} ${-h * 0.85 * k} `
  }
  return d
})

const blooms = computed(() => {
  const r = rng(props.seed + 2)
  const cols = ['highlight', 'gold', 'cloth-d', 'highlight']
  return Array.from({ length: Math.round(props.width / 60) }, () => ({
    x: r() * props.width,
    y: 6 + r() * (props.depth - 30),
    r: 4 + r() * 3,
    c: cols[Math.floor(r() * cols.length)]!,
  }))
})
</script>
