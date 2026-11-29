<!--
  The Faerie Queene — the Redcrosse Knight marches into the dark wood and strikes at
  the serpent Error as she lunges from her cave, while Una and her lamb look on.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="forest" :celestial="[540, 155]" />

    <!-- Error's cave: layered stone arch, dark mouth, and hanging roots -->
    <KitPlace :x="CAVE_X" :y="785">
      <path
        d="M -290 0 C -290 -265 -140 -430 40 -430 C 220 -430 330 -265 330 0 Z"
        :fill="c('stone-2')"
      />
      <path
        d="M -245 0 C -245 -235 -115 -380 40 -380 C 195 -380 285 -235 285 0 Z"
        :fill="c('stone-3')"
        opacity="0.55"
      />
      <path
        d="M -185 0 C -185 -175 -90 -305 40 -305 C 170 -305 225 -175 225 0 Z"
        :fill="c('ink')"
      />
      <!-- hanging roots at the cave mouth -->
      <path
        d="M -60 -285 Q -54 -245 -64 -215 M 18 -302 Q 26 -258 14 -226 M 98 -286 Q 90 -248 102 -220"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="6"
        stroke-linecap="round"
        opacity="0.7"
      />
      <circle
        data-part="cave-eyes"
        cx="16"
        cy="-165"
        r="10"
        :fill="c('glow')"
      />
      <circle
        data-part="cave-eyes"
        cx="66"
        cy="-165"
        r="10"
        :fill="c('glow')"
      />
      <!-- her brood, glinting in the den once she slithers out -->
      <g data-part="brood">
        <g
          v-for="(b, i) in BROOD"
          :key="i"
          :transform="`translate(${b[0]} ${b[1]})`"
        >
          <circle cx="-5" cy="0" r="3.5" :fill="c('glow')" />
          <circle cx="5" cy="0" r="3.5" :fill="c('glow')" />
        </g>
      </g>
    </KitPlace>

    <!-- Error: "Halfe like a serpent horribly displaide, / But th'other halfe did womans shape retaine" (I.i.14) -->
    <Serpent
      part="error"
      :x="ERR_X"
      :y="785"
      :scale="1.9"
      flip
      color="green-2"
      pattern
    >
      <template #head>
        <!-- sweeping wild hair behind shoulders -->
        <path
          d="M -18 -56 C -34 -78 -20 -98 2 -94 C 18 -92 26 -76 20 -58 C 16 -46 18 -36 12 -26 C 0 -32 -12 -34 -24 -18 C -28 -30 -24 -42 -36 -38 C -30 -48 -24 -52 -18 -56 Z"
          :fill="c('ink')"
        />
        <!-- tapered torso & shoulders flowing seamlessly from the angled serpent neck -->
        <path
          d="M -18 18 C -22 4 -19 -20 -22 -40 C -22 -48 -12 -52 0 -52 C 12 -52 20 -48 20 -40 C 17 -22 15 -4 11 10 C 6 20 -8 24 -18 18 Z"
          :fill="c('green-2')"
        />
        <!-- scale bands & gold spots bridging the serpent-to-torso transition -->
        <path
          d="M -14 2 C -4 5 4 4 12 0 M -15 -14 C -4 -11 4 -11 15 -14 M -16 -30 C -4 -27 4 -27 16 -30"
          fill="none"
          :stroke="c('gold')"
          stroke-width="2.2"
          stroke-linecap="round"
          opacity="0.8"
        />
        <circle cx="-6" cy="11" r="2.6" :fill="c('gold')" opacity="0.85" />
        <circle cx="4" cy="8" r="2.2" :fill="c('gold')" opacity="0.85" />
        <!-- far clawing arm -->
        <g data-part="error-arms" data-pivot>
          <path
            d="M 12 -44 C 24 -44 34 -38 42 -34 C 36 -28 24 -32 14 -36 Z"
            :fill="c('skin-2')"
          />
          <path
            d="M 40 -34 L 54 -40 L 44 -31 L 56 -32 L 43 -27 L 52 -22 L 38 -27 Z"
            :fill="c('ink')"
          />
          <!-- near clawing arm -->
          <path
            d="M -10 -42 C 4 -34 22 -24 38 -22 C 34 -14 16 -18 -6 -30 Z"
            :fill="c('skin-2')"
          />
          <path
            d="M 36 -22 L 50 -26 L 40 -19 L 52 -17 L 39 -14 L 47 -8 L 33 -14 Z"
            :fill="c('ink')"
          />
        </g>
        <!-- neck + sculpted face -->
        <path d="M -6 -50 L -5 -62 L 7 -62 L 8 -50 Z" :fill="c('skin-2')" />
        <path
          d="M -12 -74 C -12 -86 14 -88 18 -74 C 20 -64 16 -54 8 -52 C -2 -50 -12 -58 -12 -74 Z"
          :fill="c('skin')"
        />
        <!-- wild forelock + fierce brows, glowing eyes, and fanged snarl -->
        <path
          d="M -14 -76 C -8 -88 12 -90 18 -78 C 12 -82 0 -82 -8 -74 Z"
          :fill="c('ink')"
        />
        <path
          d="M -2 -74 L 6 -70 M 11 -70 L 17 -74"
          :stroke="c('ink')"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <g data-part="error-eyes">
          <circle cx="4" cy="-67" r="2.6" :fill="c('ink')" />
          <circle cx="13" cy="-67" r="2.6" :fill="c('ink')" />
        </g>
        <g
          data-part="error-eyes-dead"
          fill="none"
          :stroke="c('ink')"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M 1.5 -69.5 L 6.5 -64.5 M 6.5 -69.5 L 1.5 -64.5" />
          <path d="M 10.5 -69.5 L 15.5 -64.5 M 15.5 -69.5 L 10.5 -64.5" />
        </g>
        <path
          d="M 2 -58 C 7 -61 12 -61 16 -58"
          fill="none"
          :stroke="c('ink')"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M 5 -59 L 6.5 -55 L 8 -59 M 11 -59 L 12.5 -55 L 14 -59"
          :fill="c('highlight')"
        />
      </template>
    </Serpent>

    <!-- Una and her lamb -->
    <Figure
      part="una"
      :x="UNA_X"
      :y="790"
      flip
      :scale="0.95"
      robe="highlight"
      trim="gold"
      hat="wimple"
      hat-color="highlight"
      mood="neutral"
      :mood-to="['alarmed', 'happy']"
      :look="1"
      :arm-r="-14"
      :arm-l="14"
    />
    <Sheep part="lamb" :x="LAMB_X" :y="790" :scale="1.15" flip />

    <!-- Redcrosse's "glistring armor" light + the knight himself -->
    <g
      data-part="knight-glow"
      data-pivot
      :transform="`translate(${KNIGHT_X} 560)`"
    >
      <circle r="190" :fill="c('glow')" opacity="0.2" />
      <circle r="110" :fill="c('glow')" opacity="0.28" />
    </g>

    <Figure
      part="knight"
      :x="KNIGHT_START_X"
      :y="788"
      :scale="1.2"
      body="tunic"
      robe="metal"
      sleeve="metal-2"
      trim="metal-2"
      legs="metal-2"
      belt="gold"
      hat="helmet"
      cape="cloth-a"
      mood="stern"
      :arm-r="-65"
      :arm-l="34"
    >
      <template #hand-r><Sword :rotate="180" :scale="0.82" /></template>
      <template #held-l
        ><Shield
          shape="heater"
          color="highlight"
          emblem="cross"
          mark="red"
          :scale="0.72"
          :rotate="-24"
          :x="-6"
          :y="6"
      /></template>
    </Figure>

    <Burst part="burst" :x="BURST_X" :y="BURST_Y" :scale="1.0" />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Burst,  Figure,  KitPlace,  SceneStage,  Serpent,  Sheep,
  Shield,  Sword,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

// stage layout, left to right: Redcrosse · Error (in front of her cave) · lamb · Una
const CAVE_X = 960
const ERR_X = 935
const KNIGHT_START_X = 210
const KNIGHT_X = 590
const KNIGHT_LUNGE_X = 650
const LAMB_X = 1320
const UNA_X = 1475
const BURST_X = 805
const BURST_Y = 445

/** tiny eye-pairs of Error's brood in the cave dark (cave-local coords) */
const BROOD: [number, number][] = [
  [-65, -62],
  [-10, -100],
  [44, -44],
  [98, -84],
  [136, -34],
  [-115, -28],
]

function build({
  tl,
  p,
  establish,
  sway,
  blink,
  turn,
  pop,
  shake,
  flicker,
}: SceneApi) {
  tl.set(p('burst'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('knight-glow'), { x: KNIGHT_START_X, scale: 0.65, opacity: 0 }, 0)
  // Error waits unseen in the dark of her cave
  tl.set(p('error'), { x: ERR_X + 100, scale: 0.72, opacity: 0 }, 0)
  tl.set(p('error', 'error-eyes-dead'), { opacity: 0 }, 0)
  tl.set(p('brood'), { opacity: 0 }, 0)

  establish()
  sway(p('trees'), 0, undefined, 1.5, 2)
  flicker(p('cave-eyes'), 0, 0.4)
  blink('una', 0.4)

  // Redcrosse marches in from the left with a steady stride and glowing armor
  tl.to(
    p('knight'),
    { x: KNIGHT_X, duration: 0.85, ease: 'power2.out' },
    0.25
  )
  tl.to(
    p('knight-glow'),
    { x: KNIGHT_X, opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' },
    0.25
  )
  tl.to(
    p('knight', 'pose'),
    { y: -12, duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    0.25
  )

  // Error slithers out of the dark, towering and writhing toward the knight
  tl.to(p('cave-eyes'), { opacity: 0, duration: 0.2 }, 0.48)
  tl.to(p('error'), { opacity: 1, duration: 0.25 }, 0.45)
  tl.to(
    p('error'),
    { x: ERR_X, scale: 1, duration: 0.75, ease: 'power2.out' },
    0.45
  )
  sway(p('error', 'body'), 0.9, undefined, 3, 1.1)
  tl.to(p('brood'), { opacity: 0.85, duration: 0.3 }, 0.8)
  tl.to(p('brood'), { opacity: 0, duration: 0.12 }, 2.02)
  tl.to(
    p('error', 'head'),
    { rotation: -12, duration: 0.28, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0.85
  )
  tl.to(
    p('error', 'error-arms'),
    { rotation: -16, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0.95
  )

  // Una gasps as Error rears up
  turn(p('una', 'head'), 0.5, 6, 0.4, 'sine.inOut')
  tl.to(p('una', 'face'), { opacity: 0, duration: 0.12 }, 1.0)
  tl.to(p('una', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.0)
  tl.to(
    p('una', 'eyes'),
    { scale: 1.3, duration: 0.15, ease: 'back.out(2)' },
    1.0
  )
  turn(p('una', 'arm-r'), 1.0, -78, 0.28, 'back.out(2)')
  turn(p('una', 'arm-l'), 1.0, 78, 0.28, 'back.out(2)')
  turn(p('una', 'pose'), 1.0, 8, 0.28, 'back.out(2)')
  tl.to(p('lamb'), { y: '-=14', duration: 0.12, yoyo: true, repeat: 3 }, 1.0)

  // Redcrosse winds up… his armor brightens… and he lunges into the strike
  turn(p('knight', 'arm-r'), 1.4, -185, 0.35, 'power2.out')
  turn(p('knight', 'pose'), 1.45, -10, 0.3, 'power2.out')
  tl.to(p('knight-glow'), { scale: 1.25, duration: 0.35 }, 1.45)

  tl.to(
    p('knight'),
    { x: KNIGHT_LUNGE_X, duration: 0.16, ease: 'power3.in' },
    1.88
  )
  tl.to(
    p('knight-glow'),
    { x: KNIGHT_LUNGE_X, scale: 1.45, duration: 0.16, ease: 'power3.in' },
    1.88
  )
  turn(p('knight', 'arm-r'), 1.88, -90, 0.14, 'power4.in')
  turn(p('knight', 'pose'), 1.88, 12, 0.14, 'power4.in')

  pop(p('burst'), 2.02, 0.28)
  shake(2.02, 16)
  tl.to(p('burst'), { opacity: 0, scale: 1.45, duration: 0.24 }, 2.28)
  tl.to(p('error'), { x: '+=45', duration: 0.2, ease: 'power2.out' }, 2.04)
  tl.to(p('error', 'head'), { rotation: 24, duration: 0.2 }, 2.04)
  tl.to(p('error', 'error-eyes'), { opacity: 0, duration: 0.1 }, 2.04)
  tl.to(p('error', 'error-eyes-dead'), { opacity: 1, duration: 0.1 }, 2.04)
  // Error collapses back into the shadow of her cave
  tl.to(
    p('error'),
    {
      y: '+=95',
      x: '+=35',
      scale: 0.8,
      rotation: 22,
      opacity: 0.22,
      duration: 0.55,
      ease: 'power2.in',
    },
    2.2
  )
  tl.to(
    p('error', 'error-arms'),
    { rotation: 35, duration: 0.4, ease: 'power2.in' },
    2.2
  )
  tl.to(p('knight-glow'), { scale: 1.05, duration: 0.35 }, 2.2)

  // Una's fear turns to joy as the strike lands
  tl.to(p('una', 'face-alt'), { opacity: 0, duration: 0.12 }, 2.16)
  tl.to(p('una', 'face-alt-2'), { opacity: 1, duration: 0.12 }, 2.16)
  tl.to(p('una', 'eyes'), { scale: 1, duration: 0.15 }, 2.16)
  turn(p('una', 'arm-r'), 2.16, -158, 0.3, 'back.out(2)')
  turn(p('una', 'arm-l'), 2.16, 158, 0.3, 'back.out(2)')
  turn(p('una', 'pose'), 2.16, -3, 0.3, 'back.out(2)')
  tl.to(
    p('una', 'pose'),
    { y: -16, duration: 0.1, yoyo: true, repeat: 3, ease: 'power1.out' },
    2.22
  )
  tl.to(
    p('lamb'),
    { y: '-=18', duration: 0.1, yoyo: true, repeat: 3, ease: 'power1.out' },
    2.25
  )
}
</script>
