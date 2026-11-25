<!--
  Baudrillard, "The Precession of Simulacra" — Borges's map as his opening image. Two surveyors
  push a roll of paper across the countryside, unrolling a map as big as the land itself (no
  writing on it: field tints, a river, contour lines, a village in red). Once the map is down the
  land beneath it loses its colour and cracks and crumbles at the margins, while the map stays
  bright: the territory rots under the map.
-->
<template>
  <SceneStage :build="build">
    <!-- sky, sun and the living hills -->
    <rect width="1600" height="900" :fill="c('sky')" />
    <ellipse cx="800" cy="520" rx="1000" ry="200" :fill="c('sky-2')" opacity="0.8" />
    <circle cx="1280" cy="150" r="52" :fill="c('sun')" />
    <path d="M 160 170 Q 160 140 200 144 Q 230 116 270 140 Q 316 130 316 170 Z" :fill="c('highlight')" />
    <path d="M 560 110 Q 560 84 596 88 Q 624 66 660 88 Q 700 80 700 110 Z" :fill="c('highlight')" />
    <path :d="hillFar" :fill="c('far')" />
    <path :d="hillMid" :fill="c('mid')" />
    <path :d="lawn" :fill="c('near')" />

    <!-- the territory: fields, a river, trees and a village on the meadow -->
    <g data-part="territory">
      <path :d="blob" :fill="c('green-4')" />
      <path v-for="(f, i) in fields" :key="`f${i}`" :d="f.d" :fill="c(f.land)" stroke-linejoin="round" />
      <ellipse cx="560" cy="650" rx="230" ry="62" :fill="c('green-3')" opacity="0.55" />
      <ellipse cx="1160" cy="590" rx="190" ry="48" :fill="c('green-3')" opacity="0.55" />
      <path :d="river" fill="none" :stroke="c('water')" stroke-width="40" stroke-linecap="round" />
      <path :d="river" fill="none" :stroke="c('water-2')" stroke-width="16" stroke-linecap="round" opacity="0.7" />
      <rect v-for="(h, i) in houses" :key="`h${i}`" :x="h.x" :y="h.y" width="30" height="20" :fill="c('cloth-c')" />
      <path v-for="(h, i) in houses" :key="`r${i}`" :d="`M ${h.x - 3} ${h.y} L ${h.x + 15} ${h.y - 14} L ${h.x + 33} ${h.y} Z`" :fill="c('brick')" />
    </g>

    <!-- the territory as it dries out: dust, cracks -->
    <g data-part="land-dry" opacity="0">
      <path :d="hillFar" :fill="c('stone-3')" />
      <path :d="hillMid" :fill="c('stone-2')" />
      <path :d="lawn" :fill="c('stone-3')" />
      <path :d="lawn" :fill="c('wood-3')" opacity="0.25" />
      <path :d="blob" :fill="c('stone-3')" />
      <path :d="blob" :fill="c('wood-3')" opacity="0.35" />
      <path
        v-for="(k, i) in cracks"
        :key="i"
        :data-part="`crack-${i}`"
        :d="k"
        pathLength="1"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.55"
      />
    </g>

    <!-- trees: leaves drop and they stand bare -->
    <g v-for="(t, i) in allTrees" :key="`t${i}`" :transform="`translate(${t.x} ${t.y}) scale(${t.k})`">
      <path d="M 0 14 L 0 -16 M 0 -4 L -16 -22 M 0 -10 L 14 -28 M 0 -16 L -4 -34" :stroke="c('wood-3')" stroke-width="4" stroke-linecap="round" fill="none" data-part="twigs" opacity="0" />
      <rect x="-3" y="-4" width="6" height="18" :fill="c('wood-3')" />
      <circle data-part="leaves" cx="0" cy="-14" :r="t.r" :fill="c('green-2')" />
    </g>

    <!-- the margin crumbs away into a pale void -->
    <KitPlace v-for="(v, i) in voids" :key="`v${i}`" :part="`void-${i}`" :x="v.x" :y="v.y" :flip="v.flip">
      <path d="M 0 -190 Q 80 -170 110 -100 Q 130 -60 96 -20 Q 150 30 110 90 Q 80 130 90 190 L 0 190 Z" :fill="c('paper')" />
      <path d="M 0 -190 Q 80 -170 110 -100 Q 130 -60 96 -20 Q 150 30 110 90 Q 80 130 90 190" fill="none" :stroke="c('stone-3')" stroke-width="6" stroke-linejoin="round" />
    </KitPlace>

    <!-- bits of the margin crumbling away -->
    <KitPlace v-for="(m, i) in crumbs" :key="`m${i}`" :part="`crumb-${i}`" :x="m.x" :y="m.y">
      <path :d="`M -16 -6 L 6 -14 L 20 -2 L 12 14 L -10 12 Z`" :fill="c('stone-3')" stroke-linejoin="round" :transform="`rotate(${m.r})`" />
    </KitPlace>

    <!-- the map: lies over the land exactly -->
    <clipPath id="sim-sheet"><rect data-part="map-reveal" :x="mx" :y="my" width="0" :height="mh" /></clipPath>
    <g clip-path="url(#sim-sheet)">
      <rect :x="mx + 6" :y="my + 8" :width="mw" :height="mh" :fill="c('ink')" opacity="0.25" />
      <rect :x="mx" :y="my" :width="mw" :height="mh" :fill="c('paper')" />
      <path v-for="(f, i) in fields" :key="`mf${i}`" :d="f.d" :fill="c(f.map)" stroke-linejoin="round" :stroke="c('paper-ink')" stroke-width="1.5" opacity="0.95" />
      <ellipse v-for="(cn, i) in contours" :key="`cn${i}`" :cx="cn.x" :cy="cn.y" :rx="cn.rx" :ry="cn.ry" fill="none" :stroke="c('paper-ink')" stroke-width="2.5" opacity="0.7" />
      <path :d="river" fill="none" :stroke="c('water')" stroke-width="30" stroke-linecap="round" />
      <path :d="river" fill="none" :stroke="c('highlight')" stroke-width="5" stroke-linecap="round" opacity="0.6" />
      <rect v-for="(h, i) in houses" :key="`mh${i}`" :x="h.x" :y="h.y - 6" width="28" height="22" :fill="c('cloth-a')" />
      <circle v-for="(t, i) in trees" :key="`mt${i}`" :cx="t.x" :cy="t.y" :r="6" :fill="c('green-3')" />
      <rect :x="mx + 14" :y="my + 14" :width="mw - 28" :height="mh - 28" fill="none" :stroke="c('paper-ink')" stroke-width="3" opacity="0.75" />
    </g>

    <!-- the roll of paper, standing along the leading edge of the map -->
    <KitPlace part="roll" :x="mx" :y="0">
      <rect x="-15" :y="my - 8" width="30" :height="mh + 16" :fill="c('paper-2')" />
      <rect x="-15" :y="my - 8" width="9" :height="mh + 16" :fill="c('ink')" opacity="0.18" />
      <rect x="6" :y="my - 8" width="9" :height="mh + 16" :fill="c('highlight')" opacity="0.5" />
      <ellipse cx="0" :cy="my - 8" rx="15" ry="7" :fill="c('paper')" />
      <ellipse cx="0" :cy="my + mh + 8" rx="15" ry="7" :fill="c('paper-2')" />
      <ellipse cx="0" :cy="my - 8" rx="6" ry="3" :fill="c('ink')" opacity="0.4" />
    </KitPlace>

    <!-- the surveyors push it along -->
    <Figure
      part="surveyor-far"
      :x="mx - 70"
      :y="574"
      :scale="0.5"
      body="coat"
      robe="wood-2"
      trim="cloth-c"
      legs="wood-3"
      hat="brim"
      hat-color="wood-2"
      hair="short"
      hair-color="hair"
      :arm-r="-86"
      :arm-l="-10"
      :look="0.8"
      mood="neutral"
    />
    <Figure
      part="surveyor-near"
      :x="mx - 140"
      :y="848"
      :scale="0.88"
      body="coat"
      robe="green-4"
      trim="cloth-c"
      legs="wood-3"
      hat="brim"
      hat-color="wood-2"
      hair="short"
      hair-color="gold-2"
      beard
      beard-color="gold-2"
      :arm-r="-86"
      :arm-l="-10"
      :look="0.8"
      mood="neutral"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

// the map sheet (stage coordinates); the land runs a little beyond it on every side
const mx = 170
const my = 490
const mw = 1260
const mh = 360

let seed = 7
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)

const hillFar = 'M 0 470 Q 220 350 480 420 T 940 400 T 1300 410 T 1600 380 L 1600 900 L 0 900 Z'
const hillMid = 'M 0 520 Q 300 420 640 480 T 1240 450 T 1600 490 L 1600 900 L 0 900 Z'
const lawn = 'M 0 600 Q 400 560 800 580 T 1600 590 L 1600 900 L 0 900 Z'
const voids = [
  { x: 0, y: 560, flip: false },
  { x: 1600, y: 400, flip: true },
]
const blob =
  'M 64 480 Q 160 440 300 458 Q 420 430 560 452 Q 700 428 840 450 Q 1000 432 1150 454 Q 1330 436 1440 460 Q 1540 450 1534 540 Q 1558 680 1530 800 Q 1546 880 1470 890 Q 800 912 130 892 Q 50 880 70 800 Q 40 660 64 480 Z'

const landTints = ['green-3', 'green-4', 'autumn-2', 'green-5', 'ground', 'green-3']
const mapTints = ['highlight', 'sun', 'pink', 'sky', 'glow', 'green-5']
const fields = (() => {
  const out: { d: string; land: string; map: string }[] = []
  const cols = 9
  const rows = 3
  const x0 = 80
  const x1 = 1520
  const y0 = 470
  const y1 = 880
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const xa = x0 + ((x1 - x0) / cols) * k + 6
      const xb = x0 + ((x1 - x0) / cols) * (k + 1) - 6
      const ya = y0 + ((y1 - y0) / rows) * r + 8
      const yb = y0 + ((y1 - y0) / rows) * (r + 1) - 8
      const j = () => (rnd() - 0.5) * 22
      out.push({
        d: `M ${xa + j()} ${ya + j()} L ${xb + j()} ${ya + j()} L ${xb + j()} ${yb + j()} L ${xa + j()} ${yb + j()} Z`,
        land: landTints[(r * 2 + k) % landTints.length]!,
        map: mapTints[(r + k * 2) % mapTints.length]!,
      })
    }
  }
  return out
})()

const river = 'M 40 530 C 300 470 420 640 700 600 S 1060 740 1560 640'
const contours = [
  { x: 560, y: 660, rx: 210, ry: 54 },
  { x: 560, y: 660, rx: 150, ry: 38 },
  { x: 560, y: 660, rx: 90, ry: 22 },
  { x: 1160, y: 600, rx: 170, ry: 42 },
  { x: 1160, y: 600, rx: 110, ry: 27 },
  { x: 1160, y: 600, rx: 52, ry: 13 },
]
const houses = [
  [820, 700],
  [868, 716],
  [916, 698],
  [966, 722],
  [850, 760],
  [906, 770],
  [958, 764],
  [1010, 748],
].map(([x, y]) => ({ x: x!, y: y! }))
const trees = Array.from({ length: 44 }, () => ({
  x: 90 + rnd() * 1420,
  y: 480 + rnd() * 390,
  r: 11 + rnd() * 7,
}))
const cracks = [
  'M 120 520 Q 150 570 128 620 Q 100 660 130 720',
  'M 1490 540 Q 1460 600 1486 660 Q 1510 720 1480 780',
  'M 160 470 Q 220 500 280 480',
  'M 1380 470 Q 1320 492 1260 474',
  'M 110 800 Q 160 780 190 820',
]
const outTrees = [
  [90, 420], [250, 405], [420, 430], [610, 410], [790, 395], [980, 405], [1150, 400], [1320, 395], [1470, 385], [1560, 600], [40, 640], [30, 760],
]
const allTrees = [
  ...trees.map((t) => ({ x: t.x, y: t.y + 4, r: t.r, k: 1 })),
  ...outTrees.map(([x, y]) => ({ x: x!, y: y!, r: 17, k: 1.1 })),
]
const crumbs = [
  { x: 86, y: 560, r: 10 },
  { x: 98, y: 700, r: -20 },
  { x: 300, y: 466, r: 30 },
  { x: 1250, y: 466, r: -10 },
]

function build({ tl, p, establish, draw, bob }: SceneApi) {
  establish()

  // the surveyors push the roll across: the map unrolls behind it
  const T0 = 0.5
  const T1 = 2.0
  tl.to(p('map-reveal'), { attr: { width: mw }, duration: T1 - T0, ease: 'power1.inOut' }, T0)
  tl.to(p('roll'), { x: mx + mw, duration: T1 - T0, ease: 'power1.inOut' }, T0)
  tl.to(p('surveyor-far'), { x: mx + mw - 70, duration: T1 - T0, ease: 'power1.inOut' }, T0)
  tl.to(p('surveyor-near'), { x: mx + mw - 140, duration: T1 - T0, ease: 'power1.inOut' }, T0)
  bob(p('surveyor-far', 'pose'), T0, T1 - T0, 4, 0.18)
  bob(p('surveyor-near', 'pose'), T0, T1 - T0, 6, 0.2)

  // the land beneath loses its colour and cracks, the margins crumble
  tl.to(p('land-dry'), { opacity: 1, duration: 1.0, ease: 'power1.in' }, 1.2)
  tl.to(p('leaves'), { opacity: 0, duration: 0.6 }, 1.3)
  tl.to(p('twigs'), { opacity: 1, duration: 0.4 }, 1.6)
  tl.set(p('void-0') + ',' + p('void-1'), { scale: 0 }, 0)
  tl.to(p('void-0'), { scale: 1, duration: 0.7, ease: 'power2.out' }, 1.9)
  tl.to(p('void-1'), { scale: 1, duration: 0.7, ease: 'power2.out' }, 2.0)
  for (let i = 0; i < cracks.length; i++) draw(p(`crack-${i}`), 1.5 + i * 0.08, 0.5)
  crumbs.forEach((m, i) => {
    tl.to(p(`crumb-${i}`), { y: m.y + 110, rotation: m.r * 3, duration: 0.5, ease: 'power2.in' }, 2.0 + i * 0.08)
    tl.to(p(`crumb-${i}`), { opacity: 0, duration: 0.2 }, 2.35 + i * 0.08)
  })
  tl.set(p('crumb-0') + ',' + p('crumb-1') + ',' + p('crumb-2') + ',' + p('crumb-3'), { opacity: 0 }, 0)
  crumbs.forEach((_, i) => tl.to(p(`crumb-${i}`), { opacity: 1, duration: 0.3 }, 1.6 + i * 0.08))

  // the surveyors step off the map onto the bare land and look back at their work
  tl.to(p('surveyor-far'), { x: mx + mw + 24, y: 606, scale: 0.56, duration: 0.35, ease: 'power1.inOut' }, T1)
  tl.to(p('surveyor-near'), { x: mx + mw + 118, duration: 0.35, ease: 'power1.inOut' }, T1)
  bob(p('surveyor-far', 'pose'), T1, 0.35, 3, 0.15)
  bob(p('surveyor-near', 'pose'), T1, 0.35, 5, 0.17)
  tl.to(`${p('surveyor-far', 'arm-r')}, ${p('surveyor-near', 'arm-r')}`, { rotation: -10, duration: 0.25 }, T1)
  tl.to(p('surveyor-far', 'eyes'), { x: -10, duration: 0.2 }, T1 + 0.3)
  tl.to(p('surveyor-near', 'eyes'), { x: -10, duration: 0.2 }, T1 + 0.3)
}
</script>
