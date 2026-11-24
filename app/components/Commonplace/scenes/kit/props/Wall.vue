<!--
  Dry-stone wall (Mending Wall). Anchor = bottom centre. width ~600 by default, rows × ~44 tall.
  Every boulder is its own part, stone-0 … stone-N (pivot at its centre), so one can tumble off
  or be lifted back: tl.to(p('wall', 'stone-7'), { x: '+=80', y: '+=120', rotation: 90 }).
  The top row is numbered last, so the highest numbers are the stones on top.
-->
<template>
  <KitPlace v-bind="place(props)">
    <path
      :d="`M ${-width / 2 - 20} 0 L ${width / 2 + 20} 0`"
      :stroke="c('ink')"
      stroke-width="10"
      opacity="0.15"
    />
    <g
      v-for="(s, i) in stones"
      :key="i"
      :data-part="`stone-${i}`"
      data-pivot
      :transform="`translate(${s.x} ${s.y})`"
    >
      <path :d="s.d" :fill="c(s.col)" />
      <path
        :d="s.d"
        :fill="c('ink')"
        opacity="0.14"
        transform="translate(3 4) scale(0.9)"
      />
      <path
        :d="s.d"
        :fill="c(s.col)"
        transform="translate(-2 -3) scale(0.82)"
      />
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, rng, type Placement } from '../util'

const props = withDefaults(
  defineProps<Placement & { width?: number; rows?: number; seed?: number }>(),
  { width: 600, rows: 3, seed: 9 }
)

/** a lumpy boulder outline around (0, 0) */
function boulder(r: () => number, w: number, h: number) {
  const pts = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2
    const k = 0.82 + r() * 0.22
    return [Math.cos(a) * (w / 2) * k, Math.sin(a) * (h / 2) * k]
  })
  return (
    pts
      .map(([x, y], i) => `${i ? 'L' : 'M'} ${x!.toFixed(1)} ${y!.toFixed(1)}`)
      .join(' ') + ' Z'
  )
}

const stones = computed(() => {
  const r = rng(props.seed)
  const out: { x: number; y: number; d: string; col: string }[] = []
  const cols = ['stone', 'stone-2', 'stone-3', 'stone']
  for (let row = 0; row < props.rows; row++) {
    const inset = row * 26
    let x = -props.width / 2 + inset
    const y = -24 - row * 40
    while (x < props.width / 2 - inset - 20) {
      const w = 56 + r() * 40
      out.push({
        x: x + w / 2,
        y,
        d: boulder(r, w, 46 + r() * 10),
        col: cols[Math.floor(r() * cols.length)]!,
      })
      x += w - 4
    }
  }
  return out
})
</script>
