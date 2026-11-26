<!--
  Hills Like White Elephants (Hemingway) — a railway station bar in the Ebro valley, Spain, a hot
  afternoon. The American and the girl sit at a table outside with two glasses of beer, a bead
  curtain stirring in the doorway. She looks across the dry valley at the long white hills, and
  for a moment they look like white elephants. He smiles and reaches across for her hand, coaxing; she looks away, and
  they are only hills again.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1300, 120]" />
    <!-- the dry, treeless valley floor -->
    <path
      d="M 0 560 C 400 540 900 556 1600 540 L 1600 900 L 0 900 Z"
      :fill="c('wood-3')"
    />

    <!-- the long white hills across the valley -->
    <g data-part="white-hills" :fill="c('highlight')">
      <path
        d="M 520 560 C 600 470 720 460 800 500 C 860 470 960 470 1020 560 Z"
      />
      <path
        d="M 1020 560 C 1100 480 1220 470 1300 510 C 1360 480 1460 490 1520 560 Z"
      />
    </g>
    <!-- for a moment, they are white elephants -->
    <g data-part="elephants" :fill="c('highlight')" opacity="0">
      <g
        v-for="(e, i) in elephants"
        :key="i"
        :transform="`translate(${e[0]} 560) scale(${e[1]})`"
      >
        <path :d="ELEPHANT" />
        <circle cx="64" cy="-86" r="3" :fill="c('ink')" />
      </g>
    </g>
    <!-- the railway line -->
    <path
      d="M 0 600 L 1600 592 M 0 616 L 1600 608"
      :stroke="c('metal-2')"
      stroke-width="5"
    />
    <path :d="sleepers" :stroke="c('wood-2')" stroke-width="6" />

    <!-- the station wall and its doorway with the bead curtain -->
    <rect x="0" y="260" width="380" height="640" :fill="c('paper')" />
    <rect x="0" y="240" width="400" height="28" :fill="c('wood-2')" />
    <rect
      x="110"
      y="420"
      width="160"
      height="340"
      :fill="c('ink')"
      opacity="0.75"
    />
    <g data-part="beads">
      <path
        v-for="x in [122, 142, 162, 182, 202, 222, 242, 262]"
        :key="x"
        :d="`M ${x} 420 L ${x} 760`"
        :stroke="c(x % 40 === 2 ? 'cloth-a' : 'gold')"
        stroke-width="5"
        stroke-dasharray="10 8"
      />
    </g>

    <!-- the girl (Jig) and the American, at the table with their beer -->
    <Figure
      part="jig"
      :x="760"
      :y="820"
      :scale="0.82"
      robe="cloth-b"
      trim="cloth-c"
      hair="short"
      hair-color="ink"
      :look="-0.4"
      :tilt="-6"
      mood="neutral"
      :mood-to="['happy', 'sad']"
    />
    <Figure
      part="american"
      :x="1080"
      :y="820"
      :scale="0.86"
      body="coat"
      robe="stone-3"
      shirt="highlight"
      trim="cloth-b"
      legs="stone-3"
      hat="fedora"
      hat-color="wood-3"
      hair-color="hair"
      :look="-0.6"
      mood="neutral"
      mood-to="happy"
    />
    <Table :x="920" :y="830" :width="330" cloth="cloth-c" :items="false" />
    <g v-for="x in [840, 1012]" :key="x" :transform="`translate(${x} 700)`">
      <ellipse cx="0" cy="0" rx="26" ry="6" :fill="c('cloth-a')" />
      <path
        d="M -14 -2 L -12 -60 L 12 -60 L 14 -2 Z"
        :fill="c('gold')"
        opacity="0.85"
      />
      <path
        d="M -12 -60 L 12 -60 L 12 -50 L -12 -50 Z"
        :fill="c('highlight')"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, SceneStage, Table, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** an elephant standing, facing right, feet on y = 0 (back, head, ear, trunk, four legs) */
const ELEPHANT =
  'M -90 0 L -90 -50 C -100 -90 -70 -120 -20 -120 C 20 -122 50 -112 62 -100 C 86 -108 100 -86 96 -60 C 96 -40 104 -20 114 -4 L 102 0 C 90 -16 82 -30 80 -46 L 60 -46 L 60 0 L 40 0 L 40 -40 L -40 -40 L -40 0 L -60 0 L -60 -44 C -70 -40 -80 -30 -70 0 Z'
const elephants: [number, number][] = [
  [700, 0.95],
  [960, 0.85],
  [1260, 1.0],
]
const sleepers = Array.from(
  { length: 54 },
  (_, i) => `M ${i * 30} 594 L ${i * 30 - 4} 622`
).join(' ')

function build({ tl, p, establish, sway, blink, turn }: SceneApi) {
  establish()
  sway(`${p('beads')} path`, 0, undefined, 3, 1.4)

  // she looks across the valley at the long white hills
  tl.to(p('jig', 'head'), { rotation: -12, duration: 0.4 }, 0.2)
  tl.to(p('jig', 'eyes'), { x: 6, y: -10, duration: 0.3 }, 0.2)
  blink('jig', 0.55)

  // and they look like white elephants
  tl.to(p('white-hills'), { opacity: 0, duration: 0.45 }, 0.7)
  tl.to(p('elephants'), { opacity: 1, duration: 0.45 }, 0.7)
  tl.to(p('jig', 'face'), { opacity: 0, duration: 0.15 }, 0.9)
  tl.to(p('jig', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.9)

  // he smiles and reaches across for her hand, coaxing
  tl.to(p('american', 'face'), { opacity: 0, duration: 0.15 }, 1.3)
  tl.to(p('american', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.3)
  tl.to(p('american', 'head'), { rotation: -6, duration: 0.3 }, 1.35)
  // (high enough that the hand shows above the tabletop, reaching across toward hers)
  turn(p('american', 'arm-l'), 1.4, 80, 0.35, 'power2.out')

  // she looks away, and they are only hills again
  tl.to(p('elephants'), { opacity: 0, duration: 0.45 }, 2.1)
  tl.to(p('white-hills'), { opacity: 1, duration: 0.45 }, 2.1)
  tl.to(p('jig', 'head'), { rotation: 6, duration: 0.4 }, 2.15)
  tl.to(p('jig', 'eyes'), { x: 0, y: 4, duration: 0.3 }, 2.15)
  tl.to(p('jig', 'face-alt'), { opacity: 0, duration: 0.15 }, 2.3)
  tl.to(p('jig', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 2.3)
}
</script>
