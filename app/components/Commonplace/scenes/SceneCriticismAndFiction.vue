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
    <g data-part="paint-real" transform="translate(560 430)" opacity="0">
      <path :d="hopperBody" :fill="c('green-5')" />
      <path
        :d="hopperLegs"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="5"
        stroke-linecap="round"
      />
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
    <KitPlace part="hopper" :x="1210" :y="486" :scale="0.75">
      <path :d="hopperBody" :fill="c('green-5')" />
      <path
        :d="hopperLegs"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="5"
        stroke-linecap="round"
      />
      <circle cx="44" cy="-14" r="3.5" :fill="c('ink')" />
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
      :arm-l="80"
      mood="stern"
      :mood-to="['alarmed', 'happy']"
    >
      <template #hand-l>
        <g>
          <rect x="-4" y="-50" width="8" height="70" :fill="c('wood-3')" />
          <path
            d="M -6 -50 L 0 -72 L 6 -50 Z"
            :fill="c('cloth-d')"
            data-part="brush-tip"
          />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a real grasshopper, facing right: body, head, wing */
const hopperBody =
  'M -60 0 C -50 -18 10 -24 40 -18 C 56 -16 62 -4 54 4 C 30 10 -30 10 -60 0 Z M -40 -10 C -10 -30 30 -26 40 -18 C 10 -16 -20 -8 -40 -10 Z'
/** its big folded hind leg and the short front legs */
const hopperLegs =
  'M -10 -4 L 20 -40 L -40 8 M 30 6 L 36 22 M 44 4 L 54 20 M 0 -36 C 30 -60 60 -56 80 -40'

function build({ tl, p, establish, turn, blink }: SceneApi) {
  tl.set(p('hopper'), { opacity: 0 }, 0)
  establish()

  // he dabs away at the ideal grasshopper
  for (const at of [0.2, 0.45]) {
    turn(p('artist', 'arm-l'), at, 92, 0.1, 'power1.out')
    turn(p('artist', 'arm-l'), at + 0.12, 80, 0.1, 'power1.in')
  }

  // a real one hops in at the window…
  tl.to(p('hopper'), { opacity: 1, duration: 0.1 }, 0.6)
  tl.to(p('hopper'), { x: 1110, duration: 0.45, ease: 'none' }, 0.65)
  tl.to(p('hopper'), { y: 420, duration: 0.22, ease: 'power2.out' }, 0.65)
  tl.to(p('hopper'), { y: 560, duration: 0.23, ease: 'power2.in' }, 0.87)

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
    turn(p('artist', 'arm-l'), at, 95, 0.09, 'power1.out')
    turn(p('artist', 'arm-l'), at + 0.1, 82, 0.09, 'power1.in')
  }
  tl.to(p('paint-ideal'), { opacity: 0, duration: 0.4 }, 1.9)
  tl.to(p('paint-real'), { opacity: 1, duration: 0.4 }, 2.0)
}
</script>
