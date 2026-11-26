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
    <!-- the grey-blue, sunless cold -->
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.22" />
    <rect width="1600" height="900" :fill="c('night-2')" opacity="0.14" />
    <!-- ice crystals glinting in the frozen air -->
    <g data-part="glints" :fill="c('highlight')">
      <path
        v-for="(g, i) in glints"
        :key="i"
        :d="`M ${g[0]} ${g[1] - 9} L ${g[0] + 2} ${g[1] - 2} L ${g[0] + 9} ${g[1]} L ${g[0] + 2} ${g[1] + 2} L ${g[0]} ${g[1] + 9} L ${g[0] - 2} ${g[1] + 2} L ${g[0] - 9} ${g[1]} L ${g[0] - 2} ${g[1] - 2} Z`"
      />
    </g>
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
        d="M -40 4 l 5 26 l 5 -26 M -100 10 l 4 22 l 4 -22 M -170 18 l 5 28 l 5 -28 M -220 26 l 4 20 l 4 -20"
        :fill="c('snow')"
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
      beard-color="hair"
      :look="0.7"
      :lean="10"
      :arm-r="-55"
      mood="neutral"
      mood-to="alarmed"
    />
    <g data-part="breath" :fill="c('snow')" opacity="0">
      <circle cx="660" cy="566" r="14" />
      <circle cx="696" cy="548" r="20" />
      <circle cx="736" cy="526" r="26" />
    </g>
    <g data-part="dog-breath" :fill="c('snow')" opacity="0">
      <circle cx="440" cy="690" r="10" />
      <circle cx="466" cy="676" r="14" />
    </g>
    <!-- spit crackling in mid-air before it can fall -->
    <circle
      data-part="spit"
      cx="690"
      cy="575"
      r="5"
      :fill="c('highlight')"
      opacity="0"
    />
    <Burst part="crackle" :x="704" :y="600" :scale="0.18" color="highlight" />
  </SceneStage>
</template>

<script setup lang="ts">
import Wolf from '../kit/props/Wolf.vue'
// prettier-ignore
import {
  Backdrop,  Burst,  Figure,  Fire,  Particles,  SceneStage,  Tree,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const glints: [number, number][] = [
  [180, 220],
  [420, 140],
  [640, 300],
  [860, 180],
  [1180, 120],
  [1400, 260],
  [300, 420],
]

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
  // "not a cloud in the sky": a clear, sunless, killing cold
  tl.set(p('clouds'), { opacity: 0 }, 0)
  establish()
  fall(p('snowfall'), 0, undefined, 7)
  flicker(p('fire', 'flame'), 0, 1.5)
  flicker(p('fire', 'glow'), 0.05, 1.45)

  tl.set(
    `${p('glints')} path`,
    { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' },
    0
  )
  tl.set(p('crackle'), { opacity: 0 }, 0)
  // ice crystals twinkle in the frozen air
  tl.to(
    `${p('glints')} path`,
    {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      stagger: { each: 0.2, yoyo: true, repeat: 1 },
    },
    0.1
  )

  // he shivers, and his breath smokes thick in the cold
  tl.fromTo(
    p('man'),
    { x: 588 },
    { x: 592, duration: 0.05, yoyo: true, repeat: 23, ease: 'none' },
    0
  )
  for (const at of [0.1, 0.65, 1.2]) {
    tl.fromTo(
      p('breath'),
      { opacity: 0.85, x: 0, y: 0, scale: 0.7, transformOrigin: '0% 100%' },
      {
        opacity: 0,
        x: 40,
        y: -40,
        scale: 1.2,
        duration: 0.6,
        ease: 'power1.out',
      },
      at
    )
  }
  for (const at of [0.35, 1.0]) {
    tl.fromTo(
      p('dog-breath'),
      { opacity: 0.8, x: 0, y: 0 },
      { opacity: 0, x: 26, y: -26, duration: 0.5, ease: 'power1.out' },
      at
    )
  }

  // he spits: it crackles in the air before it reaches the snow
  tl.set(p('spit'), { opacity: 1 }, 0.4)
  tl.to(p('spit'), { y: 25, duration: 0.15, ease: 'power1.in' }, 0.4)
  tl.set(p('spit'), { opacity: 0 }, 0.55)
  tl.set(p('crackle'), { opacity: 1 }, 0.55)
  pop(p('crackle'), 0.55, 0.15)
  tl.to(p('crackle'), { opacity: 0, duration: 0.15 }, 0.7)

  // warming his hands at the little fire
  tl.to(
    p('man', 'arm-r'),
    { rotation: -62, duration: 0.25, yoyo: true, repeat: 1 },
    0.65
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
