<!--
  Directive — back out of all this now too much for us, up the road to a farm that is no more:
  a cellar hole closing like a dent in dough, a lilac gone wild. By the spring under the cedar
  Frost finds the broken goblet he hid there, kneels, and drinks. Drink and be whole again.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[1460, 140]" />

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
    <Wall :x="760" :y="800" :width="420" :rows="2" :seed="21" />
    <path
      d="M 610 760 C 680 744 840 744 910 760"
      fill="none"
      :stroke="c('ink')"
      stroke-width="10"
      opacity="0.3"
    />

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
    <Goblet part="grail" :x="1260" :y="800" :scale="0.8" color="gold" />
    <Burst part="glint" :x="1260" :y="760" :scale="0.25" color="highlight" />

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
        <g data-part="cup" opacity="0">
          <Goblet :scale="0.8" color="gold" :y="10" />
        </g>
      </template>
    </Figure>

    <Lettering
      part="drink"
      :x="560"
      :y="240"
      :size="66"
      italic
      text="Drink and be whole again"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import Goblet from './kit/props/Goblet.vue'
import {
  Backdrop,
  Burst,
  Figure,
  Lettering,
  SceneStage,
  Tree,
  Wall,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, pop, turn, blink }: SceneApi) {
  const words = p('drink') + ' [data-part^="word-"]'
  tl.set(words, { opacity: 0, y: '+=24' }, 0)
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

  // he kneels and takes up the goblet
  tl.to(p('frost', 'pose'), { rotation: 16, scaleY: 0.86, duration: 0.3 }, 1.15)
  turn(p('frost', 'arm-r'), 1.2, -40, 0.25)
  tl.to(p('grail'), { opacity: 0, duration: 0.05 }, 1.45)
  tl.to(p('frost', 'cup'), { opacity: 1, duration: 0.05 }, 1.45)
  tl.to(p('frost', 'pose'), { rotation: 0, scaleY: 1, duration: 0.3 }, 1.5)

  // and drinks
  turn(p('frost', 'arm-r'), 1.65, -150, 0.4, 'power2.inOut')
  tl.to(p('frost', 'head'), { rotation: -14, duration: 0.35 }, 1.75)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.15 }, 2.0)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.0)
  turn(p('frost', 'arm-r'), 2.15, -110, 0.3)
  tl.to(p('frost', 'head'), { rotation: 0, duration: 0.3 }, 2.15)

  tl.to(
    words,
    {
      opacity: 1,
      y: '-=24',
      duration: 0.35,
      stagger: 0.1,
      ease: 'back.out(2)',
    },
    2.0
  )
}
</script>
