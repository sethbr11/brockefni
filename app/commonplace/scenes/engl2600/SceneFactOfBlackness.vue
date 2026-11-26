<!--
  The Fact of Blackness (Fanon) — a cold, modest room in Lyon, early 1950s, a winter street outside.
  A man in a plain suit stands at the wall mirror over his washstand, looking at his own reflection.
  He raises a hand to his own face, then lays it on the glass, meeting his reflection.
  (The man in the glass is the same Figure, part "man", flipped, so his hand meets its reflection at the glass.)
-->
<template>
  <SceneStage :build="build" :caption-at="2.4">
    <!-- cold distempered walls, bare boards -->
    <rect width="1600" height="900" :fill="c('snow-2')" />
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.18" />
    <rect width="1600" height="30" :fill="c('stone-3')" />
    <rect y="730" width="1600" height="170" :fill="c('wood-2')" />
    <path d="M 0 780 L 1600 780 M 0 835 L 1600 835" :stroke="c('ink')" stroke-width="4" opacity="0.2" />
    <rect y="724" width="1600" height="12" :fill="c('stone')" />

    <!-- the window onto the winter street -->
    <rect x="124" y="124" width="352" height="412" :fill="c('stone-3')" />
    <clipPath id="fanon-window"><rect x="140" y="140" width="320" height="380" /></clipPath>
    <g clip-path="url(#fanon-window)">
      <rect x="140" y="140" width="320" height="380" :fill="c('metal')" />
      <!-- the house fronts opposite: grey stone, shutters, snow on the sills -->
      <rect x="140" y="200" width="320" height="320" :fill="c('stone')" />
      <g v-for="(w, i) in FACADE" :key="i">
        <rect :x="w[0]" :y="w[1]" width="44" height="72" :fill="c('stone-2')" />
        <rect :x="w[0] - 14" :y="w[1]" width="12" height="72" :fill="c('green-4')" opacity="0.7" />
        <rect :x="w[0] + 46" :y="w[1]" width="12" height="72" :fill="c('green-4')" opacity="0.7" />
        <rect :x="w[0] - 16" :y="w[1] + 70" width="76" height="8" :fill="c('snow')" />
      </g>
      <path d="M 140 196 L 460 196 L 460 206 L 140 206 Z" :fill="c('snow')" />
      <rect x="140" y="460" width="320" height="60" :fill="c('snow')" />
      <Lamp kind="street" :x="420" :y="490" :scale="0.6" color="ink" :on="false" />
      <Particles part="snow" kind="snow" :x="140" :y="140" :width="320" :height="380" :count="28" />
    </g>
    <path d="M 300 140 L 300 520 M 140 330 L 460 330" :stroke="c('stone-3')" stroke-width="10" />
    <rect x="112" y="530" width="376" height="16" :fill="c('stone')" />
    <!-- a radiator under it, cold -->
    <g :fill="c('metal-2')">
      <rect v-for="k in 9" :key="k" :x="150 + k * 30" y="600" width="20" height="110" rx="8" />
      <rect x="170" y="690" width="280" height="10" />
    </g>

    <!-- the iron bed and a shelf of books over it -->
    <rect x="1290" y="330" width="250" height="12" :fill="c('wood')" />
    <g v-for="(b, i) in BOOKS" :key="`b${i}`">
      <rect :x="b[0]" :y="330 - b[1]" width="22" :height="b[1]" :fill="c(b[2])" />
    </g>
    <g :fill="c('metal-2')">
      <rect x="1300" y="520" width="14" height="210" rx="5" />
      <rect x="1300" y="540" width="300" height="10" />
    </g>
    <rect x="1310" y="600" width="300" height="50" rx="8" :fill="c('stone-2')" />
    <rect x="1310" y="600" width="300" height="50" rx="8" :fill="c('ink')" opacity="0.15" />
    <ellipse cx="1370" cy="596" rx="52" ry="16" :fill="c('highlight')" />
    <rect x="1310" y="646" width="300" height="10" :fill="c('metal-2')" />
    <rect x="1320" y="656" width="10" height="74" :fill="c('metal-2')" />

    <!-- the washstand under the mirror: enamel basin and jug -->
    <rect x="890" y="642" width="270" height="14" :fill="c('wood-3')" />
    <rect x="904" y="656" width="242" height="30" :fill="c('wood')" />
    <path d="M 912 686 L 912 730 M 1138 686 L 1138 730" :stroke="c('wood')" stroke-width="12" />
    <path d="M 950 642 C 950 610 1040 610 1040 642 Z" :fill="c('highlight')" />
    <path d="M 1080 642 L 1076 600 C 1074 590 1086 580 1100 580 L 1112 572 L 1116 588 C 1124 600 1124 620 1120 642 Z" :fill="c('highlight')" />

    <!-- one bare bulb -->
    <rect x="818" y="30" width="4" height="120" :fill="c('ink')" />
    <circle cx="820" cy="160" r="14" :fill="c('paper')" />
    <circle cx="820" cy="160" r="40" :fill="c('paper')" opacity="0.15" />

    <!-- the mirror: his reflection -->
    <Mirror
      part="glass-wall"
      kind="wall"
      :x="1024"
      :y="439"
      :scale="1.29"
      frame="wood"
    >
      <rect x="-110" y="-140" width="220" height="280" :fill="c('snow-2')" opacity="0.6" />
      <Figure v-bind="MAN" part="man" :x="48" :y="229" :scale="0.95" flip />
    </Mirror>

    <!-- the man -->
    <Figure v-bind="MAN" part="man" :x="700" :y="740" :scale="1.25" />
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, Lamp, Mirror, Particles, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const MAN = {
  body: 'suit',
  robe: 'stone-2',
  legs: 'stone-2',
  shirt: 'highlight',
  trim: 'ink',
  skin: 'skin-4',
  skin2: 'skin-4-shade',
  hairColor: 'ink',
  look: 0.7,
  mood: 'neutral',
} as const

/** windows in the house fronts opposite: [x, y] */
const FACADE: [number, number][] = [
  [180, 230],
  [290, 230],
  [400, 230],
  [180, 360],
  [290, 360],
  [400, 360],
]
const BOOKS: [number, number, string][] = [
  [1310, 70, 'cloth-a'],
  [1334, 60, 'cloth-b'],
  [1358, 76, 'stone'],
  [1382, 64, 'green-4'],
  [1406, 70, 'paper-2'],
]

function build({ tl, p, establish, fall, blink }: SceneApi) {
  establish()
  fall(p('snow'), 0, undefined, 5, 380)
  tl.set(p('man', 'arm-r'), { rotation: 0, scaleY: 1 }, 0)
  blink('man', 0.35)

  // he touches his own face…
  tl.to(
    p('man', 'arm-r'),
    { rotation: 158, scaleY: 0.7, duration: 0.32, ease: 'power2.inOut' },
    0.8
  )
  // …then lays his hand on the glass, meeting his reflection
  tl.to(
    p('man', 'arm-r'),
    { rotation: 270, scaleY: 1, duration: 0.35, ease: 'power2.inOut' },
    1.3
  )

  // light glints across the glass under his hand
  tl.fromTo(
    p('glass-wall', 'sheen'),
    { x: -220 },
    { x: 120, duration: 0.45, ease: 'power2.inOut' },
    1.65
  )
  blink('man', 1.8)
}
</script>
