<!--
  Mowing — "There was never a sound beside the wood but one, / And that was my long scythe
  whispering to the ground." Frost swings his scythe through the tall grass; a swath falls,
  pale orchises with it, and a bright green snake slips away.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" />
    <Tree kind="round" :x="1450" :y="720" :scale="0.9" />

    <!-- the swath already mown, lying in rows -->
    <path
      d="M 0 800 C 200 790 420 796 640 792 L 640 820 C 420 826 200 820 0 828 Z"
      :fill="c('green-5')"
    />

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="560"
      :y="800"
      :scale="0.9"
      :look="0.8"
      :arm-r="20"
      :arm-l="-10"
    >
      <template #hand-r>
        <Tools kind="scythe" :scale="0.8" :rotate="172" color="wood" />
      </template>
    </Figure>

    <Serpent part="snake" :x="980" :y="800" :scale="0.3" color="green-3" />

    <!-- standing grass -->
    <g
      v-for="(b, i) in blades"
      :key="i"
      :data-part="b.cut ? 'cut' : 'stand'"
      data-pivot
      :transform="`translate(${b.x} ${b.y})`"
    >
      <path
        :d="`M -7 0 C -6 ${-b.h * 0.6} -2 ${-b.h * 0.9} ${b.lean} ${-b.h} C 2 ${-b.h * 0.9} 6 ${-b.h * 0.6} 7 0 Z`"
        :fill="c(b.col)"
      />
      <circle
        v-if="b.flower"
        :cx="b.lean"
        :cy="-b.h"
        r="9"
        :fill="c(b.flower)"
      />
    </g>

    <!-- the scythe's whisper -->
    <path
      data-part="swish"
      pathLength="1"
      d="M 640 760 C 720 820 860 830 960 780"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="8"
      stroke-linecap="round"
      opacity="0.8"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  SceneStage,
  Serpent,
  Tools,
  Tree,
  c,
  cast,
  type SceneApi,
} from './kit'
import { rng } from './kit/util'

defineProps<{ period: string; title: string; initial?: string }>()

const r = rng(14)
const blades = Array.from({ length: 70 }, (_, i) => {
  const x = 660 + i * 13 + r() * 8
  return {
    x,
    y: 800 + r() * 30,
    h: 130 + r() * 70,
    lean: (r() - 0.5) * 20,
    col: r() > 0.5 ? 'green' : 'green-3',
    flower: r() > 0.88 ? (r() > 0.5 ? 'cloth-d' : 'highlight') : undefined,
    cut: x < 1000,
  }
})

function build({ tl, p, establish, sway, draw, turn }: SceneApi) {
  tl.set(p('swish'), { opacity: 0 }, 0)
  establish()
  sway(p('stand'), 0, undefined, 4, 1.4)

  // wind up…
  turn(p('frost', 'arm-r'), 0.3, 35, 0.4, 'power2.inOut')
  tl.to(p('frost', 'pose'), { rotation: -6, duration: 0.4 }, 0.3)

  // …and the long swing: the scythe whispers through the grass
  turn(p('frost', 'arm-r'), 0.75, -55, 0.45, 'power3.out')
  tl.to(
    p('frost', 'pose'),
    { rotation: 8, duration: 0.45, ease: 'power3.out' },
    0.75
  )
  tl.to(p('swish'), { opacity: 0.8, duration: 0.05 }, 0.75)
  draw(p('swish'), 0.75, 0.4)
  tl.to(p('swish'), { opacity: 0, duration: 0.3 }, 1.2)
  tl.to(
    p('cut'),
    { rotation: 82, duration: 0.3, stagger: 0.012, ease: 'power2.in' },
    0.85
  )

  // a bright green snake slips away through the stubble
  tl.from(p('snake'), { opacity: 0, duration: 0.2 }, 1.2)
  sway(p('snake', 'body'), 1.2, 1.2, 10, 0.4)
  tl.to(p('snake'), { x: '+=420', duration: 1.2, ease: 'power1.in' }, 1.3)
  tl.to(p('snake'), { opacity: 0, duration: 0.3 }, 2.2)

  // Frost steps forward into the new swath, ready for the next stroke
  turn(p('frost', 'arm-r'), 1.8, 25, 0.5, 'power1.inOut')
  tl.to(p('frost', 'pose'), { rotation: 0, duration: 0.5 }, 1.8)
  tl.to(p('frost'), { x: '+=120', duration: 0.6, ease: 'power1.inOut' }, 1.9)
}
</script>
