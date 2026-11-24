<!--
  After Apple-Picking — "My long two-pointed ladder's sticking through a tree / Toward heaven
  still." Barrels full, Frost holds up the pane of ice he skimmed from the trough; the world goes
  hoary through it (frost on the grass, frost ferns over everything); the ice melts and drips
  away, an apple drops, and he drifts off into winter sleep.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="hills"
      time="day"
      season="autumn"
      :celestial="[560, 170]"
    />

    <!-- the farm behind the orchard, and another tree down the row -->
    <Farmhouse kind="house" :x="250" :y="700" :scale="0.5" />
    <Farmhouse kind="barn" :x="1460" :y="710" :scale="0.46" />
    <Tree kind="apple" :x="1300" :y="730" :scale="0.6" />
    <Meadow
      :x="0"
      :y="770"
      :width="1600"
      :depth="130"
      season="autumn"
      :seed="33"
    />

    <Tree kind="round" :x="1080" :y="770" :scale="1.35" />
    <!-- the two or three apples left unpicked upon some bough -->
    <g :fill="c('red')">
      <circle cx="1215" cy="486" r="20" />
      <circle cx="999" cy="419" r="20" />
      <circle cx="1040" cy="297" r="20" />
    </g>
    <Tools kind="ladder" :x="1010" :y="780" :scale="1.05" :rotate="12" />

    <!-- barrels heaped with apples -->
    <g v-for="(b, i) in [330, 480]" :key="i" :transform="`translate(${b} 790)`">
      <path d="M -54 0 L 54 0 L 62 -120 L -62 -120 Z" :fill="c('wood')" />
      <path
        d="M -58 -30 L 58 -30 M -60 -90 L 60 -90"
        :stroke="c('wood-2')"
        stroke-width="8"
      />
      <circle
        v-for="(a, j) in [-34, -6, 22, 46, -20, 10]"
        :key="j"
        :cx="a"
        :cy="j < 4 ? -126 : -146"
        r="18"
        :fill="c('red')"
      />
    </g>

    <Apple part="drop" :x="1150" :y="480" :scale="0.65" />

    <!-- the world seen through the ice: a cold wash and hoary grass -->
    <g data-part="hoar" opacity="0">
      <rect width="1600" height="900" :fill="c('snow-2')" opacity="0.45" />
      <path
        d="M 0 760 C 300 748 700 770 1100 756 C 1300 750 1500 760 1600 756 L 1600 900 L 0 900 Z"
        :fill="c('snow')"
        opacity="0.85"
      />
      <path
        :d="tufts"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="730"
      :y="800"
      :look="0.4"
      mood="happy"
      mood-to="sad"
    >
      <template #hand-r>
        <!-- counter-rotated against the raised arm (136°) so it stands level before his eyes -->
        <g data-part="pane" opacity="0" transform="rotate(-136)">
          <rect
            x="-46"
            y="-30"
            width="92"
            height="74"
            rx="8"
            :fill="c('snow')"
            opacity="0.55"
          />
          <path
            d="M -30 -14 L -6 10 M 10 -20 L 34 4"
            :stroke="c('highlight')"
            stroke-width="4"
            opacity="0.8"
          />
        </g>
        <!-- meltwater dripping off the pane once the arm is down -->
        <g data-part="drips" opacity="0" :fill="c('water-2')">
          <ellipse cx="-14" cy="60" rx="5" ry="8" />
          <ellipse cx="12" cy="74" rx="4" ry="7" />
          <ellipse cx="0" cy="92" rx="5" ry="8" />
        </g>
      </template>
    </Figure>

    <!-- frost ferns creeping in from the corners, as if over glass -->
    <g
      data-part="ferns"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0"
    >
      <path
        v-for="(t, i) in corners"
        :key="i"
        :d="fern"
        pathLength="1"
        :transform="t"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Apple,
  Backdrop,
  Farmhouse,
  Figure,
  Meadow,
  SceneStage,
  Tools,
  Tree,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** one branching frost fern, drawn from a corner (0, 0) inward */
const fern =
  'M 0 0 L 170 130 M 40 30 L 30 90 M 40 30 L 100 18 M 85 65 L 70 130 M 85 65 L 150 52 ' +
  'M 125 96 L 118 150 M 125 96 L 180 92 M 60 46 L 48 70 M 60 46 L 84 40'
const corners = [
  'translate(0 0)',
  'translate(1600 0) scale(-1 1)',
  'translate(0 900) scale(1 -1)',
  'translate(1600 900) scale(-1 -1)',
]
/** frosted grass tufts along the ground */
const tufts = Array.from({ length: 30 }, (_, i) => {
  const x = (i * 59) % 1600
  const y = 790 + ((i * 37) % 90)
  return `M ${x} ${y} l -7 -18 M ${x} ${y} l 2 -22 M ${x} ${y} l 9 -16`
}).join(' ')

function build({ tl, p, establish, turn, sway, draw }: SceneApi) {
  establish()
  sway(p('canopy'), 0, undefined, 1.5, 1.6)

  // he holds the pane of ice up before his eyes
  turn(p('frost', 'arm-r'), 0.3, 136, 0.5, 'power2.out')
  tl.to(p('frost', 'pane'), { opacity: 1, duration: 0.15 }, 0.35)
  tl.to(p('frost', 'head'), { rotation: -8, duration: 0.4 }, 0.5)

  // and through it the world goes hoary
  tl.to(p('hoar'), { opacity: 1, duration: 0.5 }, 0.65)
  tl.to(p('ferns'), { opacity: 0.9, duration: 0.1 }, 0.65)
  draw(p('ferns') + ' path', 0.65, 0.6)

  // the ice melts: he lowers it, it drips away, the frost thins
  turn(p('frost', 'arm-r'), 1.3, 15, 0.35, 'power1.inOut')
  tl.to(p('frost', 'head'), { rotation: 0, duration: 0.3 }, 1.3)
  tl.to(
    p('frost', 'pane'),
    { scaleY: 0.2, opacity: 0, duration: 0.45, ease: 'power1.in' },
    1.55
  )
  tl.to(p('frost', 'drips'), { opacity: 1, duration: 0.1 }, 1.6)
  tl.to(
    p('frost', 'drips'),
    { y: '+=70', opacity: 0, duration: 0.45, ease: 'power2.in' },
    1.65
  )
  tl.to(p('hoar'), { opacity: 0.25, duration: 0.6 }, 1.55)
  tl.to(p('ferns'), { opacity: 0.35, duration: 0.6 }, 1.55)

  // an apple lets go of the bough
  tl.to(p('drop'), { y: 800, duration: 0.4, ease: 'power2.in' }, 1.7)
  tl.to(
    p('drop'),
    { y: 765, duration: 0.12, ease: 'power1.out', yoyo: true, repeat: 1 },
    2.1
  )

  // and he drifts off into winter sleep
  turn(p('frost', 'arm-r'), 1.85, 0, 0.3)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.2 }, 1.9)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.2 }, 1.9)
  tl.to(p('frost', 'eyes'), { scaleY: 0.1, duration: 0.3 }, 2.0)
  tl.to(
    p('frost', 'head'),
    { rotation: 16, duration: 0.5, ease: 'sine.inOut' },
    2.0
  )
  tl.to(p('frost', 'pose'), { rotation: 4, duration: 0.5 }, 2.05)
}
</script>
