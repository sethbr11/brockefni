<!--
  Mending Wall — spring mending-time, a stone wall between an apple orchard and a pine wood.
  Frost sets a stone back on the wall; another tumbles off by itself ("Something there is that
  doesn't love a wall"); Frost shrugs, while his neighbor hoists a boulder like an old-stone
  savage armed. Good fences make good neighbors.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[1000, 150]" />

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
      :look="0.4"
      mood="stern"
    >
      <template #hand-r>
        <g transform="rotate(180)">
          <ellipse cx="0" cy="-40" rx="44" ry="36" :fill="c('stone-2')" />
          <ellipse cx="-8" cy="-48" rx="30" ry="22" :fill="c('stone')" />
        </g>
      </template>
    </Figure>

    <Wall part="wall" :x="800" :y="830" :width="1240" :seed="4" />
    <!-- the stone Frost puts back -->
    <KitPlace part="placed" :x="660" :y="700">
      <ellipse rx="40" ry="26" :fill="c('stone-3')" />
      <ellipse cx="-6" cy="-6" rx="28" ry="16" :fill="c('stone')" />
    </KitPlace>

    <Lettering
      part="fences"
      :x="800"
      :y="190"
      :size="64"
      text="Good fences make good neighbors."
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  KitPlace,
  Lettering,
  SceneStage,
  Tree,
  Wall,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, root, establish, shake, blink, turn }: SceneApi) {
  const words = p('fences') + ' [data-part^="word-"]'
  tl.set(words, { opacity: 0, scale: 0 }, 0)
  tl.set(p('placed'), { x: 520, y: 760, opacity: 0 }, 0)

  establish()

  // Frost stoops and sets a stone back on the wall
  tl.to(p('frost', 'pose'), { rotation: 14, duration: 0.3 }, 0.3)
  tl.to(p('placed'), { opacity: 1, duration: 0.1 }, 0.35)
  tl.to(
    p('placed'),
    { x: 660, y: 700, duration: 0.45, ease: 'back.out(1.6)' },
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

  // the neighbor hoists a boulder, an old-stone savage armed
  turn(p('neighbor', 'arm-r'), 1.75, -168, 0.45, 'back.out(1.6)')
  tl.to(
    p('neighbor', 'pose'),
    { y: -10, duration: 0.2, yoyo: true, repeat: 1 },
    1.9
  )

  tl.to(
    words,
    {
      opacity: 1,
      scale: 1,
      duration: 0.35,
      stagger: 0.1,
      ease: 'back.out(2.5)',
    },
    2.05
  )
}
</script>
