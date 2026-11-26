<!--
  Glowing threads between points (Barthes' tissue of quotations, Sedgwick's triangle, Morton's mesh).
  `points` are in the prop's local coordinates — with the default x = y = 0 they are stage
  coordinates. Which points are joined:
    pairs  [[a, b], …] explicit index pairs (each thread runs a → b); overrides `mode`
    mode   'chain' (0→1→2…, add `closed` to join the last back to the first) ·
           'star' (point 0 is the hub: 0→1, 0→2…; `reverse` runs them leaf → hub) ·
           'mesh' (every point to its `reach` nearest neighbours, deduplicated)
  Each thread is gently curved (`bend` × its length, alternating sides) and is its own part,
  thread-0 … thread-N (in the order listed), with pathLength="1" on its strokes, so it draws on
  with the timeline helper: draw(p('web', 'thread-2'), 1.2, 0.4). `nodes` adds a dot at every
  point, parts node-0 … node-N (pop them).
-->
<template>
  <KitPlace v-bind="place(props)">
    <g
      v-for="(t, i) in threads"
      :key="i"
      :data-part="`thread-${i}`"
      fill="none"
      :stroke="c(color)"
      stroke-linecap="round"
    >
      <path
        v-if="glow"
        :d="t"
        pathLength="1"
        :stroke-width="width * 3.2"
        opacity="0.22"
      />
      <path :d="t" pathLength="1" :stroke-width="width" />
      <path
        v-if="glow"
        :d="t"
        pathLength="1"
        :stroke="c('highlight')"
        :stroke-width="Math.max(1, width * 0.35)"
        opacity="0.7"
      />
    </g>
    <template v-if="nodes">
      <g
        v-for="(pt, i) in points"
        :key="`n${i}`"
        :data-part="`node-${i}`"
        data-pivot
        :transform="`translate(${pt[0]} ${pt[1]})`"
      >
        <circle :r="width * 3" :fill="c(color)" opacity="0.3" />
        <circle :r="width * 1.5" :fill="c(color)" />
      </g>
    </template>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      points: [number, number][]
      /** explicit index pairs; overrides `mode` */
      pairs?: [number, number][]
      mode?: 'chain' | 'star' | 'mesh'
      /** chain: join the last point back to the first */
      closed?: boolean
      /** star: run each thread leaf → hub instead of hub → leaf */
      reverse?: boolean
      /** mesh: neighbours per point (default 3) */
      reach?: number
      /** curvature as a fraction of each thread's length (0 = straight; default 0.12) */
      bend?: number
      /** colour role (default 'glow') */
      color?: string
      /** core stroke width (default 5) */
      width?: number
      /** soft halo + bright core (default true) */
      glow?: boolean
      /** dots at the points (parts node-0 … node-N) */
      nodes?: boolean
    }
  >(),
  {
    pairs: undefined,
    mode: 'chain',
    closed: false,
    reverse: false,
    reach: 3,
    bend: 0.12,
    color: 'glow',
    width: 5,
    glow: true,
    nodes: false,
  }
)

const links = computed<[number, number][]>(() => {
  const n = props.points.length
  if (props.pairs) return props.pairs
  if (props.mode === 'star')
    return Array.from({ length: Math.max(0, n - 1) }, (_, i) =>
      props.reverse ? [i + 1, 0] : [0, i + 1]
    )
  if (props.mode === 'mesh') {
    const seen = new Set<string>()
    const out: [number, number][] = []
    props.points.forEach((a, i) => {
      props.points
        .map((b, j) => ({ j, d: Math.hypot(b[0] - a[0], b[1] - a[1]) }))
        .filter((o) => o.j !== i)
        .sort((u, v) => u.d - v.d)
        .slice(0, props.reach)
        .forEach(({ j }) => {
          const k = i < j ? `${i}-${j}` : `${j}-${i}`
          if (!seen.has(k)) {
            seen.add(k)
            out.push([i, j])
          }
        })
    })
    return out
  }
  const chain = Array.from(
    { length: Math.max(0, n - 1) },
    (_, i) => [i, i + 1] as [number, number]
  )
  if (props.closed && n > 2) chain.push([n - 1, 0])
  return chain
})

const r1 = (v: number) => Math.round(v * 10) / 10

/** one quadratic curve per link, bowed to alternating sides */
const threads = computed(() =>
  links.value.flatMap(([ia, ib], i) => {
    const a = props.points[ia]
    const b = props.points[ib]
    if (!a || !b) return []
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const k = props.bend * (i % 2 ? -1 : 1)
    const cx = (a[0] + b[0]) / 2 - dy * k
    const cy = (a[1] + b[1]) / 2 + dx * k
    return [
      `M ${r1(a[0])} ${r1(a[1])} Q ${r1(cx)} ${r1(cy)} ${r1(b[0])} ${r1(b[1])}`,
    ]
  })
)
</script>
