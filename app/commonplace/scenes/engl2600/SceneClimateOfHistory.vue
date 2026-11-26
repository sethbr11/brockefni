<!--
  Chakrabarty, The Climate of History — a cliff face in cross-section. Rock strata settle one by
  one up the face, each slowly laid over the last. Then the top layer forms in a rush: a city
  skyline stood on the cliff top is pressed down into it as bricks, plastic bottles and bags, and
  bones tumble in out of the sky and pack the layer. Human history has become a geological layer.
-->
<template>
  <SceneStage :build="build">
    <!-- the sky over the cliff, day and night -->
    <g class="cp-day">
      <rect width="1600" height="900" :fill="c('sky')" />
      <g :fill="c('highlight')" opacity="0.85">
        <ellipse cx="260" cy="170" rx="90" ry="26" />
        <ellipse cx="320" cy="150" rx="56" ry="24" />
        <ellipse cx="760" cy="110" rx="80" ry="22" />
        <ellipse cx="810" cy="96" rx="48" ry="20" />
      </g>
    </g>
    <g class="cp-night">
      <rect width="1600" height="900" :fill="c('night')" />
      <circle v-for="(st, i) in stars" :key="i" :cx="st[0]" :cy="st[1]" :r="st[2]" :fill="c('star')" opacity="0.8" />
    </g>
    <Celestial :x="1290" :y="150" />

    <!-- the strata, laid down from the bottom of the face upward -->
    <g
      v-for="l in layersDrawn"
      :key="l.i"
      :data-part="`layer-${l.i}`"
      data-pivot
      transform="translate(0 900)"
    >
      <g transform="translate(0 -900)">
        <path :d="l.d" :fill="c(l.color)" />
        <path :d="l.hair" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.14" stroke-linecap="round" />
        <path :d="l.lip" fill="none" :stroke="c('highlight')" stroke-width="5" opacity="0.18" stroke-linecap="round" />
      </g>
    </g>

    <!-- the human layer: dark earth and a grass cap -->
    <g data-part="layer-top" data-pivot transform="translate(0 440)">
      <g transform="translate(0 -440)">
        <path :d="top.d" :fill="c('wood-3')" />
        <path :d="top.d" :fill="c('ink')" opacity="0.28" />
        <path :d="top.edge" fill="none" :stroke="c('green-2')" stroke-width="26" stroke-linecap="round" />
        <path :d="top.edge" fill="none" :stroke="c('green')" stroke-width="12" stroke-linecap="round" transform="translate(0 -4)" />
      </g>
    </g>

    <!-- a city skyline stood on the cliff top, about to be pressed into the rock -->
    <g data-part="skyline" data-pivot transform="translate(0 332)">
      <g :fill="c('metal')">
        <rect v-for="(b, i) in skyline" :key="i" :x="b.x" :y="-b.h" :width="b.w" :height="b.h + 14" />
      </g>
      <g :fill="c('metal-2')">
        <rect v-for="(b, i) in skyline" :key="`t${i}`" :x="b.x + b.w - 8" :y="-b.h" width="8" :height="b.h + 14" opacity="0.5" />
      </g>
      <g :fill="c('highlight')" opacity="0.5">
        <template v-for="(b, i) in skyline" :key="`w${i}`">
          <rect v-for="k in Math.floor(b.h / 26)" :key="k" :x="b.x + 8" :y="-b.h + 10 + (k - 1) * 26" :width="b.w - 28" height="8" />
        </template>
      </g>
    </g>

    <!-- what packs it: bricks, plastic, bones -->
    <g
      v-for="(it, i) in items"
      :key="`it${i}`"
      data-part="item"
      data-pivot
      :transform="`translate(${it.x} ${it.y}) rotate(${it.r})`"
    >
      <template v-if="it.kind === 'brick'">
        <rect x="-34" y="-15" width="68" height="30" rx="3" :fill="c(it.color)" />
        <rect x="-26" y="-9" width="14" height="6" rx="2" :fill="c('ink')" opacity="0.2" />
        <rect x="6" y="2" width="18" height="6" rx="2" :fill="c('ink')" opacity="0.2" />
      </template>
      <template v-else-if="it.kind === 'bottle'">
        <rect x="-13" y="-8" width="26" height="50" rx="9" :fill="c(it.color)" opacity="0.9" />
        <rect x="-6" y="-22" width="12" height="18" rx="3" :fill="c(it.color)" opacity="0.9" />
        <rect x="-7" y="-28" width="14" height="8" rx="2" :fill="c('highlight')" />
        <rect x="-9" y="8" width="5" height="26" rx="2" :fill="c('highlight')" opacity="0.5" />
      </template>
      <template v-else-if="it.kind === 'bag'">
        <path d="M -32 -10 C -20 -30 12 -26 30 -14 C 40 0 22 22 -4 20 C -28 18 -42 6 -32 -10 Z" :fill="c(it.color)" opacity="0.88" />
        <path d="M -14 -6 C -4 -10 10 -8 18 -2" fill="none" :stroke="c('highlight')" stroke-width="3" opacity="0.5" />
      </template>
      <template v-else>
        <rect x="-42" y="-5" width="84" height="10" rx="5" :fill="c('highlight')" />
        <circle cx="-44" cy="-7" r="9" :fill="c('highlight')" />
        <circle cx="-44" cy="7" r="9" :fill="c('highlight')" />
        <circle cx="44" cy="-7" r="9" :fill="c('highlight')" />
        <circle cx="44" cy="7" r="9" :fill="c('highlight')" />
        <rect x="-38" y="-2" width="76" height="4" :fill="c('paper-2')" opacity="0.6" />
      </template>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Celestial, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a wavy, organic top edge across the whole face */
function edge(y: number, amp: number, ph: number) {
  const pts: string[] = []
  for (let x = -20; x <= 1620; x += 20) {
    const dy =
      amp * (Math.sin(x / 130 + ph) + 0.5 * Math.sin(x / 47 + ph * 2.3) + 0.3 * Math.sin(x / 21 + ph * 1.7))
    pts.push(`${x} ${(y + dy).toFixed(1)}`)
  }
  return pts
}
const LAYERS: [number, string, number][] = [
  [790, 'stone-3', 0.4],
  [708, 'ground', 1.7],
  [626, 'stone-2', 2.9],
  [552, 'wood-2', 4.1],
  [482, 'stone', 5.3],
  [412, 'ground', 0.9],
]
const layers = LAYERS.map(([y, color, ph]) => {
  const e = edge(y, 7, ph)
  const lower = edge(y + 36, 6, ph + 1)
  return {
    color,
    d: `M ${e.join(' L ')} L 1620 910 L -20 910 Z`,
    lip: `M ${e.slice(0, 40).join(' L ')}`,
    hair: `M ${lower.join(' L ')}`,
  }
})
/** the youngest layer (smallest y) is drawn first, so each older layer overlaps it from below */
const layersDrawn = layers.map((l, i) => ({ ...l, i })).reverse()
const topEdge = edge(336, 8, 3.3)
const topBottom = edge(436, 7, 1.3)
const top = {
  d: `M ${topEdge.join(' L ')} L ${[...topBottom].reverse().join(' L ')} Z`,
  edge: `M ${topEdge.join(' L ')}`,
}

const stars: [number, number, number][] = Array.from({ length: 36 }, (_, i) => [
  (i * 197) % 1560 + 20,
  (i * 83) % 250 + 20,
  1.5 + (i % 3),
])
const skyline = [
  { x: 60, w: 70, h: 90 },
  { x: 140, w: 56, h: 150 },
  { x: 204, w: 80, h: 110 },
  { x: 296, w: 60, h: 190 },
  { x: 366, w: 90, h: 120 },
  { x: 470, w: 64, h: 160 },
  { x: 546, w: 84, h: 100 },
  { x: 640, w: 58, h: 210 },
  { x: 708, w: 76, h: 130 },
  { x: 796, w: 90, h: 170 },
  { x: 898, w: 62, h: 110 },
  { x: 972, w: 80, h: 200 },
  { x: 1064, w: 70, h: 120 },
  { x: 1146, w: 60, h: 160 },
  { x: 1216, w: 88, h: 100 },
  { x: 1316, w: 66, h: 180 },
  { x: 1394, w: 80, h: 120 },
  { x: 1486, w: 60, h: 90 },
]

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}
const kinds = ['brick', 'bottle', 'bone', 'bag', 'brick', 'bone', 'bottle', 'brick']
const colors: Record<string, string[]> = {
  brick: ['brick', 'brick-2', 'brick'],
  bottle: ['cloth-b', 'water-2', 'green-3'],
  bag: ['pink', 'highlight', 'cloth-b'],
  bone: ['highlight'],
}
const items = (() => {
  const r = rng(17)
  const out: { kind: string; color: string; x: number; y: number; r: number }[] = []
  const n = 34
  for (let i = 0; i < n; i++) {
    const kind = kinds[i % kinds.length]!
    const cs = colors[kind]!
    out.push({
      kind,
      color: cs[Math.floor(r() * cs.length)]!,
      x: 40 + ((i + 0.5) / n) * 1520 + (r() - 0.5) * 30,
      y: 372 + r() * 48,
      r: Math.round(r() * 160 - 80),
    })
  }
  return out
})()

function build({ tl, p, root, establish }: SceneApi) {
  const els = Array.from(root.querySelectorAll(p('item')))
  // the strata settle one by one
  const names = layers.map((_, i) => p(`layer-${i}`))
  tl.set(names.join(','), { scaleY: 0 }, 0)
  tl.set(p('layer-top'), { scaleY: 0 }, 0)
  tl.set(els, { opacity: 0 }, 0)
  tl.set(p('skyline'), { opacity: 0, y: 380 }, 0)
  establish()

  names.forEach((n, i) => {
    tl.to(n, { scaleY: 1, duration: 0.42, ease: 'power2.out' }, 0.05 + i * 0.17)
  })

  // then the top layer forms in a rush
  const t0 = 1.3
  tl.to(p('layer-top'), { scaleY: 1, duration: 0.45, ease: 'power3.out' }, t0)
  tl.to(p('skyline'), { y: 332, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.95)
  tl.to(p('skyline'), { y: 432, scaleY: 0.34, opacity: 0.7, duration: 0.5, ease: 'power2.in' }, t0 + 0.2)
  const order = els.map((_, i) => (i * 11) % els.length)
  els.forEach((el, k) => {
    const i = order[k]!
    const e = els[i]!
    const it = items[i]!
    const at = t0 + 0.1 + (k / els.length) * 0.85
    tl.fromTo(
      e,
      { opacity: 1, y: -160 - (i % 5) * 40, rotation: it.r - 120 },
      { y: it.y, rotation: it.r, duration: 0.42, ease: 'power2.in' },
      at
    )
  })
}
</script>
