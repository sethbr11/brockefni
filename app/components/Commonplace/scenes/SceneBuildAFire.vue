<!--
  To Build a Fire (London) — the Yukon trail, seventy-five below. The man, his beard frozen white,
  crouches under a spruce warming his hands at the small fire he has finally coaxed alight, his
  husky watching. The laden bough above shudders and lets go its snow; the fire is blotted out. He
  recoils; the dog tilts its head.
-->
<template>
  <SceneStage :build="build">
    <!-- "no sun nor hint of sun": the sun is kept below the horizon -->
    <Backdrop
      variant="forest"
      season="winter"
      time="day"
      :celestial="[1350, 1200]"
    />
    <!-- the grey, sunless cold -->
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.3" />
    <Particles part="snowfall" kind="snow" :count="45" :seed="11" />

    <!-- the big spruce, and the bough over the fire heavy with snow -->
    <Tree
      kind="pine"
      season="winter"
      :x="1010"
      :y="800"
      :scale="1.35"
      leaves="green-4"
    />
    <g data-part="bough" data-pivot transform="translate(960 470)">
      <path
        d="M 0 0 C -80 4 -160 14 -250 30"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="16"
        stroke-linecap="round"
      />
      <path
        d="M -60 6 L -90 40 M -130 14 L -160 46 M -190 22 L -214 54 M -60 6 L -96 -18 M -150 18 L -186 -4"
        :stroke="c('green-4')"
        stroke-width="12"
        stroke-linecap="round"
      />
      <path
        data-part="load"
        d="M -20 -6 C -60 -40 -200 -30 -250 20 C -180 8 -80 4 -20 -6 Z"
        :fill="c('snow')"
      />
    </g>
    <g data-part="clump" transform="translate(800 470)">
      <ellipse cx="0" cy="0" rx="70" ry="30" :fill="c('snow')" />
      <ellipse cx="-30" cy="-10" rx="36" ry="20" :fill="c('snow')" />
    </g>

    <!-- the fire, and the snow that buries it -->
    <Fire part="fire" :x="790" :y="805" :scale="0.75" />
    <g data-part="mound" transform="translate(790 805)">
      <path d="M -80 0 C -70 -50 70 -56 84 0 Z" :fill="c('snow')" />
      <path
        d="M -60 -20 C -30 -40 30 -40 60 -24"
        fill="none"
        :stroke="c('snow-2')"
        stroke-width="5"
      />
    </g>
    <g data-part="steam" :fill="c('snow-2')">
      <circle cx="770" cy="740" r="18" />
      <circle cx="800" cy="710" r="24" />
      <circle cx="780" cy="670" r="30" />
    </g>

    <!-- the husky -->
    <Wolf
      part="dog"
      :x="330"
      :y="810"
      :scale="0.85"
      color="metal-2"
      eyes="ink"
    />

    <!-- the man, crouched at the fire -->
    <Figure
      part="man"
      :x="590"
      :y="815"
      :scale="0.92"
      body="coat"
      robe="wood"
      shirt="cloth-c"
      trim="wood"
      legs="stone-2"
      belt="ink"
      hat="fur-cap"
      hat-color="wood-2"
      beard
      beard-color="snow"
      :look="0.7"
      :lean="10"
      :arm-r="-55"
      mood="neutral"
      mood-to="alarmed"
    />
    <g data-part="breath" :fill="c('snow')" opacity="0">
      <circle cx="660" cy="560" r="10" />
      <circle cx="690" cy="545" r="14" />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import Wolf from './kit/props/Wolf.vue'
import {
  Backdrop,
  Figure,
  Fire,
  Particles,
  SceneStage,
  Tree,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({
  tl,
  p,
  establish,
  flicker,
  fall,
  pop,
  turn,
  shake,
}: SceneApi) {
  tl.set(`${p('clump')}, ${p('mound')}, ${p('steam')}`, { opacity: 0 }, 0)
  establish()
  fall(p('snowfall'), 0, undefined, 7)
  flicker(p('fire', 'flame'), 0, 1.5)
  flicker(p('fire', 'glow'), 0.05, 1.45)

  // his breath smokes in the cold as he warms his hands
  for (const at of [0.2, 0.9]) {
    tl.fromTo(
      p('breath'),
      { opacity: 0.8, x: 0, y: 0 },
      { opacity: 0, x: 30, y: -30, duration: 0.6, ease: 'power1.out' },
      at
    )
  }
  tl.to(
    p('man', 'arm-r'),
    { rotation: -62, duration: 0.25, yoyo: true, repeat: 3 },
    0.2
  )

  // the laden bough above him shudders…
  tl.to(
    p('bough'),
    { rotation: 3, duration: 0.07, yoyo: true, repeat: 5 },
    0.95
  )

  // …and lets go its whole load of snow onto the fire
  tl.set(p('load'), { opacity: 0 }, 1.3)
  tl.set(p('clump'), { opacity: 1 }, 1.3)
  tl.to(p('bough'), { rotation: -8, duration: 0.15, ease: 'power2.out' }, 1.3)
  tl.to(
    p('bough'),
    { rotation: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' },
    1.45
  )
  tl.to(p('clump'), { y: 760, duration: 0.25, ease: 'power2.in' }, 1.3)
  tl.set(p('clump'), { opacity: 0 }, 1.55)
  tl.to(
    `${p('fire', 'flame')}, ${p('fire', 'glow')}`,
    { opacity: 0, duration: 0.08 },
    1.55
  )
  tl.set(p('mound'), { opacity: 1 }, 1.55)
  pop(p('mound'), 1.55, 0.25)
  shake(1.56, 6, 0.2)
  tl.to(p('steam'), { opacity: 0.7, duration: 0.15 }, 1.6)
  tl.to(
    p('steam'),
    { y: -60, opacity: 0, duration: 0.7, ease: 'power1.out' },
    1.7
  )

  // he recoils; the dog cocks its head at him
  tl.to(p('man', 'face'), { opacity: 0, duration: 0.1 }, 1.6)
  tl.to(p('man', 'face-alt'), { opacity: 1, duration: 0.1 }, 1.6)
  turn(p('man', 'arm-r'), 1.6, -10, 0.25)
  tl.to(
    p('man', 'pose'),
    { rotation: -12, duration: 0.25, ease: 'back.out(2)' },
    1.6
  )
  tl.to(p('dog', 'head'), { rotation: 16, duration: 0.25 }, 1.95)
}
</script>
