<!--
  Criticism and Fiction (Howells) — the parable of the grasshopper. In his studio an artist paints
  the "ideal" grasshopper, a stiff model of wire and pasteboard on a stand. A real grasshopper hops
  in at the window and lands beside it; the pasteboard one topples over, and the artist, delighted,
  paints the real thing instead.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="day"
      wall="paper-2"
      curtain="cloth-c"
      parlor-window="right"
    />

    <!-- the easel and canvas -->
    <path
      d="M 470 780 L 540 300 M 650 780 L 580 300 M 560 300 L 560 790"
      :stroke="c('wood-2')"
      stroke-width="12"
      stroke-linecap="round"
    />
    <rect x="420" y="320" width="280" height="210" :fill="c('wood-3')" />
    <rect x="432" y="332" width="256" height="186" :fill="c('paper')" />
    <rect x="410" y="526" width="300" height="14" :fill="c('wood-2')" />
    <!-- on the canvas: first the pasteboard grasshopper, then the real one -->
    <g data-part="paint-ideal" transform="translate(560 430)">
      <path
        d="M -70 0 L -10 -26 L 60 -10 L 70 6 L -10 16 Z"
        :fill="c('cloth-d')"
      />
      <path
        d="M -20 10 L -40 50 M 10 12 L 0 52 M 30 6 L 60 50 M -10 -20 L 40 -60"
        :stroke="c('ink')"
        stroke-width="4"
      />
    </g>
    <g
      data-part="paint-real"
      transform="translate(556 452) scale(1.25)"
      opacity="0"
    >
      <path :d="HOPPER.wing" :fill="c('green-2')" />
      <path :d="HOPPER.body" :fill="c('green-5')" />
      <path
        :d="HOPPER.femur"
        fill="none"
        :stroke="c('green-5')"
        stroke-width="10"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.shin"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.legs"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.feelers"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <circle cx="51" cy="-24" r="3.5" :fill="c('ink')" />
    </g>

    <!-- the pasteboard-and-wire model on its stand -->
    <rect x="980" y="590" width="120" height="170" :fill="c('wood-3')" />
    <rect x="964" y="576" width="152" height="18" :fill="c('wood-2')" />
    <KitPlace part="model" :x="1040" :y="576">
      <path
        d="M -60 -30 L -10 -56 L 50 -40 L 62 -24 L -10 -14 Z"
        :fill="c('cloth-d')"
      />
      <path
        d="M -60 -30 L -10 -14 L -10 -56 Z"
        :fill="c('ink')"
        opacity="0.15"
      />
      <path
        d="M -20 -18 L -34 0 M 6 -16 L 0 0 M 30 -22 L 50 0 M -8 -50 L 30 -86"
        :stroke="c('metal-2')"
        stroke-width="4"
      />
    </KitPlace>

    <!-- the real grasshopper -->
    <KitPlace part="hopper" :x="1210" :y="490" :scale="0.8">
      <path :d="HOPPER.wing" :fill="c('green-2')" />
      <path :d="HOPPER.body" :fill="c('green-5')" />
      <path
        :d="HOPPER.femur"
        fill="none"
        :stroke="c('green-5')"
        stroke-width="10"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.shin"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.legs"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        :d="HOPPER.feelers"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <circle cx="51" cy="-24" r="3.5" :fill="c('ink')" />
    </KitPlace>

    <!-- the artist, in smock and beret -->
    <Figure
      part="artist"
      :x="790"
      :y="805"
      :scale="0.92"
      robe="cloth-b"
      trim="cloth-c"
      hat="cap"
      hat-color="ink"
      hair-color="hair"
      beard
      :look="-0.6"
      :arm-l="145"
      mood="neutral"
      :mood-to="['alarmed', 'happy']"
    >
      <!-- the brush runs on along his forearm (+y in the hand slot), so the bristles point at the canvas and the fist closes round the handle -->
      <template #hand-l>
        <g>
          <rect x="-4" y="-28" width="8" height="90" :fill="c('wood-3')" />
          <rect x="-5" y="60" width="10" height="12" :fill="c('metal-2')" />
          <path
            d="M -5 72 C -6 82 -2 90 0 94 C 2 90 6 82 5 72 Z"
            :fill="c('cloth-d')"
            data-part="brush-tip"
          />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/**
 * A real grasshopper, facing right, standing on y = 0: a long abdomen, thorax and head; a folded
 * wing over the back; the big jumping hind leg (thigh up and back, shin down to the ground);
 * short front and middle legs; long antennae.
 */
const HOPPER = {
  body: 'M -70 -18 C -70 -30 -20 -32 6 -30 C 20 -36 40 -38 52 -34 C 62 -30 62 -14 52 -10 C 40 -6 20 -8 6 -8 C -20 -6 -70 -6 -70 -18 Z',
  wing: 'M 22 -34 C 0 -46 -50 -42 -76 -24 C -50 -30 -10 -32 22 -28 Z',
  femur: 'M 8 -14 C -6 -32 -22 -46 -34 -50',
  shin: 'M -34 -50 L -46 0 L -58 2',
  legs: 'M 28 -10 L 34 0 L 40 2 M 40 -10 L 50 0 L 56 2 M 16 -10 L 12 0 L 6 2',
  feelers: 'M 54 -34 C 64 -60 78 -68 92 -72 M 50 -36 C 56 -62 64 -72 74 -80',
}

function build({ tl, p, establish, turn, blink }: SceneApi) {
  tl.set(p('hopper'), { opacity: 0 }, 0)
  establish()

  // he dabs away at the ideal grasshopper
  for (const at of [0.2, 0.45]) {
    turn(p('artist', 'arm-l'), at, 152, 0.1, 'power1.out')
    turn(p('artist', 'arm-l'), at + 0.12, 145, 0.1, 'power1.in')
  }

  // a real one hops in at the window…
  tl.to(p('hopper'), { opacity: 1, duration: 0.1 }, 0.6)
  tl.to(p('hopper'), { x: 1110, duration: 0.45, ease: 'none' }, 0.65)
  tl.to(p('hopper'), { y: 420, duration: 0.22, ease: 'power2.out' }, 0.65)
  tl.to(p('hopper'), { y: 575, duration: 0.23, ease: 'power2.in' }, 0.87)

  // …and bumps the pasteboard model off its stand
  tl.to(
    p('model'),
    { rotation: -95, x: 980, y: 760, duration: 0.4, ease: 'power2.in' },
    1.1
  )

  // the artist turns, startled — then delighted
  tl.to(p('artist', 'eyes'), { x: 12, duration: 0.2 }, 1.15)
  tl.to(p('artist', 'head'), { rotation: 8, duration: 0.25 }, 1.15)
  tl.to(p('artist', 'face'), { opacity: 0, duration: 0.12 }, 1.2)
  tl.to(p('artist', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.2)
  blink('artist', 1.45)
  tl.to(p('artist', 'face-alt'), { opacity: 0, duration: 0.12 }, 1.55)
  tl.to(p('artist', 'face-alt-2'), { opacity: 1, duration: 0.12 }, 1.55)

  // and paints the real thing
  tl.to(p('artist', 'eyes'), { x: -10, duration: 0.2 }, 1.75)
  tl.to(p('artist', 'head'), { rotation: -4, duration: 0.25 }, 1.75)
  for (const at of [1.85, 2.05, 2.25]) {
    turn(p('artist', 'arm-l'), at, 152, 0.09, 'power1.out')
    turn(p('artist', 'arm-l'), at + 0.1, 143, 0.09, 'power1.in')
  }
  tl.to(p('paint-ideal'), { opacity: 0, duration: 0.4 }, 1.9)
  tl.to(p('paint-real'), { opacity: 1, duration: 0.4 }, 2.0)
}
</script>
