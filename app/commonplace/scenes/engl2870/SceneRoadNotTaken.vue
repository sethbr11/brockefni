<!--
  The Road Not Taken — two roads diverge in a yellow wood. Frost stands where the road forks,
  looks down one as far as he can see, then the other, and sets off along the right-hand road
  into the trees while leaves keep falling on the one he leaves.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="hills"
      time="day"
      season="autumn"
      :celestial="[1180, 150]"
    />

    <!-- the fork: one road in the foreground splitting into two that run off into the wood -->
    <g :fill="c('paper-2')">
      <path d="M 620 900 L 980 900 L 860 790 L 760 790 Z" />
      <path
        d="M 760 796 L 836 790 C 640 716 380 664 -20 634 L -20 648 C 360 678 620 742 760 796 Z"
      />
      <path
        d="M 784 790 L 860 796 C 1000 742 1240 678 1620 648 L 1620 634 C 1220 664 960 716 784 790 Z"
      />
    </g>

    <!-- the wood: far trees standing over both roads as they wind away -->
    <Tree
      v-for="(t, i) in farTrees"
      :key="`f${i}`"
      kind="round"
      season="autumn"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      :leaves="i % 3 ? 'autumn' : 'autumn-2'"
    />

    <g :fill="c('autumn-2')">
      <ellipse
        cx="470"
        cy="690"
        rx="10"
        ry="5"
        transform="rotate(20 470 690)"
      />
      <ellipse
        cx="610"
        cy="736"
        rx="10"
        ry="5"
        transform="rotate(-30 610 736)"
      />
      <ellipse
        cx="1000"
        cy="732"
        rx="10"
        ry="5"
        transform="rotate(40 1000 732)"
      />
      <ellipse
        cx="830"
        cy="850"
        rx="12"
        ry="6"
        transform="rotate(15 830 850)"
      />
    </g>

    <!-- nearer trees framing the fork -->
    <Tree
      kind="round"
      season="autumn"
      :x="560"
      :y="790"
      :scale="0.62"
      leaves="autumn-2"
    />
    <Tree kind="round" season="autumn" :x="1380" :y="830" :scale="0.6" />
    <Tree kind="round" season="autumn" :x="90" :y="900" :scale="1.25" />
    <Tree
      kind="round"
      season="autumn"
      :x="1520"
      :y="900"
      :scale="1.3"
      leaves="autumn-2"
    />

    <Figure part="frost" v-bind="cast.frost" :x="810" :y="860" :scale="0.7" />

    <Particles part="falling" kind="leaf" :count="14" :seed="3" />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  Particles,  SceneStage,  Tree,  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, base y, scale] */
const farTrees: [number, number, number][] = [
  [180, 670, 0.42],
  [380, 650, 0.36],
  [470, 660, 0.3],
  [690, 655, 0.38],
  [800, 648, 0.34],
  [920, 655, 0.38],
  [1140, 660, 0.3],
  [1240, 650, 0.36],
  [1420, 670, 0.44],
]

function build({ tl, p, establish, fall, bob, blink }: SceneApi) {
  establish()
  fall(p('falling'), 0, undefined, 6)

  // he comes up the road and stops where it divides
  tl.from(
    p('frost'),
    { y: '+=70', scale: 0.8, duration: 0.6, ease: 'power1.out' },
    0
  )
  bob(p('frost', 'pose'), 0, 0.6, 6, 0.3)

  // looks down one road as far as he can…
  tl.to(p('frost', 'head'), { rotation: -10, duration: 0.3 }, 0.65)
  tl.to(p('frost', 'eyes'), { x: -9, y: -3, duration: 0.25 }, 0.65)
  tl.to(p('frost', 'pose'), { rotation: -4, duration: 0.35 }, 0.65)

  // …then the other
  tl.to(p('frost', 'head'), { rotation: 10, duration: 0.35 }, 1.2)
  tl.to(p('frost', 'eyes'), { x: 9, duration: 0.3 }, 1.2)
  tl.to(p('frost', 'pose'), { rotation: 4, duration: 0.35 }, 1.2)
  blink('frost', 1.6)

  // and takes the right-hand road, getting smaller as he walks into the wood
  tl.to(p('frost', 'pose'), { rotation: 0, duration: 0.2 }, 1.75)
  tl.to(
    p('frost'),
    { x: 1225, y: 682, scale: 0.36, duration: 0.85, ease: 'sine.inOut' },
    1.75
  )
  bob(p('frost', 'pose'), 1.75, 0.85, 6, 0.28)
}
</script>
