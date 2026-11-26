<!--
  Directive — back out of all this now too much for us, up the road to a farm that is no more:
  a cellar hole closing like a dent in dough, a lilac gone wild. By the spring under the cedar
  Frost finds the broken goblet he hid there, stoops for it, and drinks: be whole again.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1460, 140]" />

    <!-- the woods coming back over the far hill, and an old wall that ran along it -->
    <Tree
      v-for="(t, i) in returningWoods"
      :key="`w${i}`"
      kind="pine"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      :leaves="i % 2 ? 'green-4' : 'green-2'"
    />
    <Wall :x="700" :y="652" :width="1500" :rows="1" :scale="0.3" :seed="12" />
    <!-- the farm's orchard, gone wild -->
    <Tree kind="apple" :x="200" :y="740" :scale="0.6" leaves="green-5" />
    <Tree kind="apple" :x="1540" :y="760" :scale="0.5" leaves="green-5" />

    <!-- long grass over everything -->
    <Meadow :x="0" :y="780" :width="1600" :depth="120" flowers :seed="15" />

    <!-- the road, going up -->
    <path
      d="M 0 860 C 240 830 420 812 640 800 L 640 816 C 420 830 260 852 0 900 Z"
      :fill="c('paper-2')"
    />

    <!-- what is left of the house: a ring of cellar stones and a wild lilac -->
    <g :fill="c('cloth-d')">
      <circle cx="520" cy="660" r="54" />
      <circle cx="580" cy="620" r="46" />
      <circle cx="610" cy="680" r="50" />
    </g>
    <path d="M 560 760 L 560 690" :stroke="c('wood-2')" stroke-width="12" />
    <!-- birch saplings growing up out of the cellar hole -->
    <Tree kind="birch" :x="700" :y="780" :scale="0.32" />
    <Tree kind="birch" :x="830" :y="776" :scale="0.26" :rotate="8" />
    <Wall :x="760" :y="800" :width="420" :rows="2" :seed="21" />
    <path
      d="M 610 760 C 680 744 840 744 910 760"
      fill="none"
      :stroke="c('ink')"
      stroke-width="10"
      opacity="0.3"
    />

    <!-- the children's playhouse: a few boards and some shattered dishes -->
    <g transform="translate(960 800)">
      <path
        d="M -40 0 L -10 -60 M -10 -60 L 20 0"
        :stroke="c('wood-3')"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M -50 -4 L 30 -10"
        :stroke="c('wood')"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M 34 -6 L 48 -12 L 52 -2 Z M 56 -4 L 66 -9 L 66 0 Z"
        :fill="c('highlight')"
      />
      <path
        d="M 40 -10 L 46 -14 M 58 -8 L 63 -10"
        :stroke="c('cloth-b')"
        stroke-width="2"
      />
    </g>

    <!-- the cedar and the spring -->
    <Tree kind="pine" :x="1340" :y="790" :scale="0.95" leaves="green-4" />
    <ellipse cx="1220" cy="808" rx="90" ry="16" :fill="c('water')" />
    <ellipse
      cx="1210"
      cy="804"
      rx="50"
      ry="6"
      :fill="c('foam')"
      opacity="0.6"
    />
    <!-- a flat stone at the spring's edge, the goblet hidden on it -->
    <ellipse cx="1213" cy="786" rx="38" ry="9" :fill="c('stone-2')" />
    <Goblet part="grail" :x="1213" :y="778" :scale="0.8" color="gold" />
    <Burst part="glint" :x="1213" :y="738" :scale="0.25" color="highlight" />

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="1080"
      :y="810"
      :look="0.7"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <g data-part="cup" data-pivot opacity="0">
          <Goblet :scale="0.8" color="gold" :y="10" />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import Goblet from '../kit/props/Goblet.vue'
// prettier-ignore
import {
  Backdrop,  Burst,  Figure,  SceneStage,  Meadow,  Tree,  Wall,  c,  cast,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, base y, scale]: small pines crowding back onto the far hill */
const returningWoods: [number, number, number][] = [
  [80, 640, 0.42],
  [170, 630, 0.36],
  [260, 640, 0.4],
  [960, 610, 0.32],
  [1040, 600, 0.38],
  [1120, 610, 0.34],
  [1200, 600, 0.4],
]

const TIP = -72

function build({ tl, p, establish, bob, pop, turn, blink }: SceneApi) {
  tl.set(p('glint'), { opacity: 0 }, 0)

  establish()

  // up the road to the vanished farm
  tl.from(p('frost'), { x: '-=520', duration: 0.9, ease: 'power2.out' }, 0)
  bob(p('frost', 'pose'), 0, 0.9, 10, 0.36)

  // something gleams under the cedar
  tl.to(p('glint'), { opacity: 1, duration: 0.05 }, 0.9)
  pop(p('glint'), 0.9, 0.3)
  tl.to(p('glint'), { opacity: 0, duration: 0.25 }, 1.15)
  blink('frost', 1.0)

  // he stoops and takes up the goblet
  tl.to(p('frost', 'pose'), { rotation: 28, duration: 0.3 }, 1.15)
  turn(p('frost', 'arm-r'), 1.2, -25, 0.25)
  tl.set(p('grail'), { opacity: 0 }, 1.45)
  tl.set(p('frost', 'cup'), { opacity: 1 }, 1.45)

  // straightens with it held upright at his side…
  tl.to(p('frost', 'pose'), { rotation: 0, duration: 0.3 }, 1.5)
  turn(p('frost', 'arm-r'), 1.5, 0, 0.3)

  // …then brings it up to his lips, the cup turned against the arm so it rises upright…
  turn(p('frost', 'arm-r'), 1.8, 100, 0.45, 'power2.inOut')
  tl.to(
    p('frost', 'cup'),
    { rotation: -100, duration: 0.45, ease: 'power2.inOut' },
    1.8
  )
  // …and only tips it toward his mouth as he drinks, head back
  tl.to(
    p('frost', 'cup'),
    { rotation: TIP, duration: 0.3, ease: 'power1.inOut' },
    2.2
  )
  tl.to(p('frost', 'head'), { rotation: -10, duration: 0.3 }, 2.05)
  tl.to(p('frost', 'eyes'), { scaleY: 0.1, duration: 0.15 }, 2.1)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.15 }, 2.1)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.1)
}
</script>
