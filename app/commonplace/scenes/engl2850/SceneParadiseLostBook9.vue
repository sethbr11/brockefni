<!--
  Paradise Lost, Book 9 — in Eden, Eve stands behind a flowering bush (seen only from the
  shoulders up). The serpent rears up "fold above fold", crested, with carbuncle eyes, and
  speaks; it turns her eyes to the fruit, and she reaches up to take it.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="garden" time="day" :celestial="[1420, 150]" />

    <!-- the tree of knowledge; its lowest fruit is within her reach -->
    <Tree
      part="tree"
      kind="apple"
      :x="780"
      :y="800"
      :scale="1.4"
      leaves="green-3"
    />
    <Burst part="glint" :x="668" :y="464" :scale="0.6" color="glow" />

    <!-- Eve, behind the bush -->
    <Figure
      part="eve"
      :x="500"
      :y="790"
      :scale="1.1"
      robe="skin"
      sleeve="skin"
      hair="long"
      hair-color="gold"
      mood="neutral"
      mood-to="happy"
      :look="1"
    >
      <!-- the fruit once picked; turned against the raised arm so it hangs upright -->
      <template #held-r
        ><Apple part="held" :rotate="125" :scale="0.85" color="red"
      /></template>
    </Figure>
    <KitPlace part="bush" :x="500" :y="862">
      <circle
        v-for="(b, i) in bush"
        :key="i"
        :cx="b[0]"
        :cy="b[1]"
        :r="b[2]"
        :fill="c(i % 3 ? 'green-2' : 'green-3')"
      />
      <circle
        v-for="(f, i) in flowers"
        :key="`f${i}`"
        :cx="f[0]"
        :cy="f[1]"
        r="9"
        :fill="c(i % 2 ? 'highlight' : 'cloth-a')"
      />
    </KitPlace>

    <!-- the serpent, towering "fold above fold" -->
    <KitPlace part="serpent" :x="1070" :y="810" :scale="1.25">
      <ellipse
        v-for="(f, i) in folds"
        :key="i"
        :cy="f[0]"
        :rx="f[1]"
        :ry="f[2]"
        :fill="c(i % 2 ? 'gold' : 'green-4')"
      />
      <path
        d="M 10 -150 C 60 -220 -40 -260 -60 -330"
        fill="none"
        :stroke="c('gold')"
        stroke-width="38"
        stroke-linecap="round"
      />
      <path
        d="M 10 -150 C 60 -220 -40 -260 -60 -330"
        fill="none"
        :stroke="c('green-4')"
        stroke-width="38"
        stroke-dasharray="14 22"
      />
      <g data-part="head" transform="translate(-66 -344)">
        <path
          d="M 18 -18 L 8 -40 L -4 -20 L -14 -38 L -22 -16 Z"
          :fill="c('cloth-a')"
        />
        <ellipse rx="44" ry="26" :fill="c('green-4')" />
        <ellipse cx="-14" cy="6" rx="30" ry="14" :fill="c('gold')" />
        <circle cx="-8" cy="-8" r="8" :fill="c('red')" />
        <circle cx="-10" cy="-10" r="3" :fill="c('highlight')" />
        <path
          data-part="tongue"
          d="M -42 6 L -70 6 L -80 -2 M -70 6 L -80 14"
          :stroke="c('red')"
          stroke-width="4"
          fill="none"
        />
      </g>
    </KitPlace>

    <!-- what it says: the fruit -->
    <KitPlace part="speech" :x="830" :y="270">
      <rect
        x="-80"
        y="-60"
        width="160"
        height="110"
        rx="40"
        :fill="c('highlight')"
      />
      <path d="M 40 46 L 90 90 L 66 40 Z" :fill="c('highlight')" />
      <Apple :y="-4" :scale="0.75" color="red" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Apple,  Backdrop,  Burst,  Figure,  KitPlace,  SceneStage,  Tree,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [cx, cy, r] — the bush rises to just under her shoulders */
const bush: [number, number, number][] = [
  [-170, -60, 90],
  [170, -60, 90],
  [-110, -120, 100],
  [110, -120, 100],
  [0, -150, 110],
  [-60, -172, 80],
  [60, -172, 80],
  [-60, -60, 110],
  [60, -60, 110],
]
const flowers: [number, number][] = [
  [-140, -150],
  [-60, -210],
  [40, -230],
  [120, -170],
  [190, -100],
  [-200, -90],
  [10, -120],
]
/** [cy, rx, ry] of each coil, bottom up */
const folds: [number, number, number][] = [
  [-20, 120, 32],
  [-62, 100, 30],
  [-100, 80, 26],
  [-134, 60, 22],
]

function build({ tl, p, establish, bob, pop, turn, blink }: SceneApi) {
  tl.set(p('serpent'), { scaleY: 0.15, opacity: 0 }, 0)
  tl.set(p('speech'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('glint'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('held'), { scale: 0 }, 0)

  establish()
  blink('eve', 0.3)

  // the serpent rears up, fold above fold
  tl.to(p('serpent'), { opacity: 1, duration: 0.15 }, 0.4)
  tl.to(p('serpent'), { scaleY: 1, duration: 0.6, ease: 'back.out(1.5)' }, 0.4)
  bob(p('serpent', 'head'), 1.0, undefined, 6, 0.8)

  // it speaks of the fruit
  tl.fromTo(
    p('serpent', 'tongue'),
    // flick out from the mouth, not the tip
    { scaleX: 0.3, transformOrigin: '100% 50%' },
    { scaleX: 1, duration: 0.12, yoyo: true, repeat: 3 },
    1.0
  )
  pop(p('speech'), 1.05)
  tl.to(p('eve', 'head'), { rotation: 8, duration: 0.3 }, 1.2)

  // her eyes go to the fruit, and she reaches up for it
  tl.to(p('speech'), { opacity: 0, scale: 0.6, duration: 0.25 }, 1.9)
  tl.to(p('eve', 'face'), { opacity: 0, duration: 0.15 }, 2.0)
  tl.to(p('eve', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.0)
  turn(p('eve', 'arm-r'), 2.1, -125, 0.45, 'back.out(1.4)')

  // she plucks it: a flash, the lowest apple leaves the tree and is in her hand
  pop(p('glint'), 2.5)
  tl.to(
    `${p('tree', 'apples')} circle:first-child`,
    { opacity: 0, duration: 0.08 },
    2.55
  )
  tl.to(p('held'), { scale: 1, duration: 0.25, ease: 'back.out(2)' }, 2.55)
  tl.to(p('glint'), { opacity: 0, duration: 0.35 }, 2.8)
}
</script>
