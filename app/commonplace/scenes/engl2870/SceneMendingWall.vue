<!--
  Mending Wall — spring mending-time, a stone wall between an apple orchard and a pine wood.
  Frost sets a stone back on the wall; another tumbles off by itself ("Something there is that
  doesn't love a wall"); Frost shrugs, while his neighbor, a stone grasped in each hand, sets them
  on the wall and nods, content: good fences make good neighbors.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1000, 150]" />

    <Tree kind="apple" :x="140" :y="720" :scale="0.75" />
    <Tree kind="apple" :x="330" :y="700" :scale="0.6" />
    <Tree kind="pine" :x="1290" :y="700" :scale="0.7" leaves="green-4" />
    <Tree kind="pine" :x="1480" :y="720" :scale="0.85" leaves="green-4" />

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="480"
      :y="790"
      :scale="0.9"
      :look="0.6"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="neighbor"
      :x="1120"
      :y="790"
      :scale="0.95"
      flip
      body="coat"
      robe="green-2"
      legs="wood-2"
      hat="brim"
      hat-color="wood-2"
      beard
      :look="0"
      :arm-r="-50"
      :arm-l="50"
      mood="neutral"
      mood-to="happy"
    >
      <!-- "a stone grasped firmly by the top / In each hand" -->
      <template v-for="side in ['hand-r', 'hand-l']" :key="side" #[side]>
        <ellipse cx="0" cy="14" rx="40" ry="32" :fill="c('stone-2')" />
        <ellipse cx="-8" cy="6" rx="24" ry="17" :fill="c('stone')" />
      </template>
    </Figure>

    <!-- the wall's packed core, so the farmers' boots don't show through the chinks -->
    <path
      d="M 192 830 L 1408 830 L 1392 772 L 1362 736 L 238 736 L 208 772 Z"
      :fill="c('stone-3')"
    />
    <path
      d="M 192 830 L 1408 830 L 1392 772 L 1362 736 L 238 736 L 208 772 Z"
      :fill="c('ink')"
      opacity="0.3"
    />
    <Wall part="wall" :x="800" :y="830" :width="1240" :seed="4" />
    <!-- the stone Frost puts back -->
    <KitPlace part="placed" :x="610" :y="700">
      <ellipse rx="40" ry="26" :fill="c('stone-3')" />
      <ellipse cx="-6" cy="-6" rx="28" ry="16" :fill="c('stone')" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  SceneStage,  Tree,  Wall,  c,  cast,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, root, establish, shake, blink, turn }: SceneApi) {
  tl.set(p('placed'), { x: 470, y: 704, opacity: 0 }, 0)

  establish()

  // Frost stoops and sets a stone back on the wall
  tl.to(p('frost', 'pose'), { rotation: 14, duration: 0.3 }, 0.3)
  tl.to(p('placed'), { opacity: 1, duration: 0.1 }, 0.35)
  tl.to(
    p('placed'),
    { x: 610, y: 700, duration: 0.45, ease: 'back.out(1.6)' },
    0.45
  )
  tl.to(p('frost', 'pose'), { rotation: 0, duration: 0.3 }, 0.8)

  // …and another stone drops off all by itself
  const stones = root.querySelectorAll(p('wall') + ' [data-part^="stone-"]')
  const loose = stones[stones.length - 6]
  if (loose) {
    tl.to(loose, { rotation: 10, duration: 0.06, yoyo: true, repeat: 3 }, 1.0)
    tl.to(
      loose,
      {
        y: '+=150',
        x: '+=50',
        rotation: 110,
        duration: 0.4,
        ease: 'power2.in',
      },
      1.25
    )
    shake(1.62, 8, 0.25)
  }
  blink('frost', 1.5)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.15 }, 1.6)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.6)
  turn(p('frost', 'arm-l'), 1.6, 55, 0.3, 'back.out(2)')
  turn(p('frost', 'arm-r'), 1.6, -55, 0.3, 'back.out(2)')

  // the neighbor sets his two stones on the wall, steady and unbothered…
  turn(p('neighbor', 'arm-r'), 1.7, -30, 0.35, 'power2.inOut')
  turn(p('neighbor', 'arm-l'), 1.7, 30, 0.35, 'power2.inOut')
  tl.to(
    p('neighbor', 'pose'),
    { rotation: 6, duration: 0.35, yoyo: true, repeat: 1 },
    1.7
  )
  // …and nods, pleased with his father's saying
  tl.to(p('neighbor', 'face'), { opacity: 0, duration: 0.15 }, 2.2)
  tl.to(p('neighbor', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.2)
  tl.to(
    p('neighbor', 'head'),
    { rotation: 6, duration: 0.14, yoyo: true, repeat: 1 },
    2.25
  )
}
</script>
