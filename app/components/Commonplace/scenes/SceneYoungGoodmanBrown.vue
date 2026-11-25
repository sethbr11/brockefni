<!--
  Young Goodman Brown — Salem village, night, the dark forest road. Brown walks beside the old
  traveler, whose staff writhes into a living serpent. Then something flutters down out of the
  dark and catches on a bough: a pink ribbon, one of his wife Faith's. Brown reaches for it,
  horror-struck.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="forest" time="night" :celestial="[1350, 120]" />

    <!-- an old dark trunk with a low bough over the road -->
    <path d="M 1010 800 L 1030 150 L 1080 150 L 1100 800 Z" :fill="c('ink')" />
    <path
      d="M 1040 500 C 960 500 860 485 760 470"
      fill="none"
      :stroke="c('ink')"
      stroke-width="18"
      stroke-linecap="round"
    />
    <path
      d="M 860 487 L 830 447 M 920 496 L 900 534"
      :stroke="c('ink')"
      stroke-width="9"
      stroke-linecap="round"
    />

    <!-- the old traveler, with his staff -->
    <Figure
      part="traveler"
      :x="420"
      :y="810"
      :scale="0.85"
      body="coat"
      robe="ink"
      shirt="highlight"
      trim="highlight"
      legs="ink"
      hat="hat"
      hair-color="metal"
      beard
      beard-color="metal"
      :look="0.7"
      mood="happy"
    >
      <template #hand-l>
        <g data-part="staff">
          <path
            d="M 0 110 C 4 20 -4 -80 2 -200"
            fill="none"
            :stroke="c('wood-2')"
            stroke-width="12"
            stroke-linecap="round"
          />
        </g>
        <g data-part="serpent" opacity="0">
          <!-- head turned outward, clear of his face, against the night -->
          <Serpent
            :x="-10"
            :y="110"
            :scale="0.85"
            flip
            color="ink"
            pattern="green-2"
          />
        </g>
      </template>
    </Figure>

    <!-- Goodman Brown -->
    <Figure
      part="brown"
      :x="700"
      :y="815"
      :scale="0.88"
      body="coat"
      robe="wood-2"
      shirt="highlight"
      trim="highlight"
      legs="ink"
      hat="hat"
      :look="-0.5"
      mood="neutral"
      :mood-to="['alarmed', 'sad']"
    />

    <!-- Faith's pink ribbon -->
    <KitPlace part="ribbon" :x="800" :y="478" :scale="1.3">
      <!-- a tied bow: the band loops over the bough, two loops and two notched tails hang from the knot -->
      <path
        d="M -5 16 C -14 -16 14 -16 5 16"
        fill="none"
        :stroke="c('pink')"
        stroke-width="7"
      />
      <path
        d="M -3 22 C -6 38 -11 52 -19 68 L -11 65 L -8 75 C -1 58 2 40 3 22 Z
           M 3 22 C 7 36 12 50 22 62 L 13 62 L 13 72 C 4 58 -1 40 -3 22 Z"
        :fill="c('pink')"
      />
      <path
        d="M 0 18 C -12 2 -34 4 -33 18 C -32 32 -12 32 0 18 Z
           M 0 18 C 12 2 34 4 33 18 C 32 32 12 32 0 18 Z"
        :fill="c('pink')"
      />
      <path
        d="M -6 17 C -14 11 -24 12 -25 18 M 6 17 C 14 11 24 12 25 18"
        fill="none"
        :stroke="c('ink')"
        stroke-width="2.5"
        stroke-linecap="round"
        opacity="0.3"
      />
      <ellipse cy="18" rx="6.5" ry="7.5" :fill="c('pink')" />
      <ellipse
        cy="18"
        rx="6.5"
        ry="7.5"
        fill="none"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.3"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import Serpent from './kit/props/Serpent.vue'
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, sway, blink, turn }: SceneApi) {
  tl.set(p('ribbon'), { y: -80, opacity: 0 }, 0)
  establish()

  // the two of them walk the darkening road together
  tl.from(
    `${p('traveler')}, ${p('brown')}`,
    { x: '-=300', duration: 0.8, ease: 'power1.out' },
    0
  )
  bob(p('traveler', 'pose'), 0, 0.8, 7, 0.34)
  bob(p('brown', 'pose'), 0.05, 0.8, 7, 0.34)

  // the staff twists and wriggles like a living serpent
  tl.to(p('traveler', 'staff'), { opacity: 0, duration: 0.2 }, 0.85)
  tl.to(p('traveler', 'serpent'), { opacity: 1, duration: 0.2 }, 0.85)
  sway(p('traveler', 'serpent') + ' [data-part="body"]', 0.85, 1.6, 8, 0.36)
  blink('brown', 0.95)
  tl.to(p('brown', 'face'), { opacity: 0, duration: 0.12 }, 1.05)
  tl.to(p('brown', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.05)
  tl.to(p('brown', 'pose'), { rotation: 6, duration: 0.2 }, 1.05)

  // something flutters down out of the dark and catches on the bough
  tl.to(p('ribbon'), { opacity: 1, duration: 0.15 }, 1.35)
  tl.to(p('ribbon'), { y: 478, duration: 0.7, ease: 'sine.out' }, 1.35)
  tl.fromTo(
    p('ribbon'),
    { rotation: -25 },
    { rotation: 25, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    1.35
  )
  tl.to(p('ribbon'), { rotation: 0, duration: 0.15 }, 2.07)

  // Brown sees it, and knows it: "My Faith is gone!"
  tl.to(p('brown', 'pose'), { rotation: 0, duration: 0.2 }, 1.9)
  tl.to(p('brown', 'head'), { rotation: 10, duration: 0.25 }, 1.9)
  tl.to(p('brown', 'eyes'), { x: 8, y: -8, duration: 0.2 }, 1.9)
  turn(p('brown', 'arm-r'), 2.0, -158, 0.35, 'back.out(1.6)')
  tl.to(p('brown', 'face-alt'), { opacity: 0, duration: 0.15 }, 2.15)
  tl.to(p('brown', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 2.15)
}
</script>
