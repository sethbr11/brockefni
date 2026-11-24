<!--
  The Road Not Taken — a yellow wood where the path forks. Frost walks up to the fork, looks
  down one road as far as he can, then the other, and takes the right-hand one; leaves keep
  falling on the road he leaves behind.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="forest" season="autumn" />

    <!-- the fork: one trunk road splitting into two, running back into the wood -->
    <g :fill="c('paper-2')">
      <path d="M 560 900 L 1040 900 L 860 716 L 740 716 Z" />
      <path
        data-part="road-l"
        d="M 740 724 L 830 716 C 720 668 600 628 500 596 L 450 600 C 560 648 650 690 740 724 Z"
      />
      <path
        data-part="road-r"
        d="M 770 716 L 860 724 C 950 690 1040 648 1150 600 L 1100 596 C 1000 628 880 668 770 716 Z"
      />
    </g>
    <!-- a few leaves on the roads, "no step had trodden black" -->
    <g :fill="c('autumn-2')">
      <ellipse
        cx="560"
        cy="636"
        rx="12"
        ry="6"
        transform="rotate(20 560 636)"
      />
      <ellipse
        cx="660"
        cy="690"
        rx="12"
        ry="6"
        transform="rotate(-30 660 690)"
      />
      <ellipse
        cx="980"
        cy="660"
        rx="12"
        ry="6"
        transform="rotate(40 980 660)"
      />
      <ellipse
        cx="1080"
        cy="626"
        rx="12"
        ry="6"
        transform="rotate(-10 1080 626)"
      />
      <ellipse
        cx="860"
        cy="820"
        rx="14"
        ry="7"
        transform="rotate(15 860 820)"
      />
    </g>

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="800"
      :y="880"
      :scale="0.9"
      mood="neutral"
      mood-to="happy"
    />

    <Particles part="falling" kind="leaf" :count="22" :seed="3" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  Particles,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, fall, bob, blink, turn }: SceneApi) {
  establish()
  fall(p('falling'), 0, undefined, 5)

  // he walks up the trunk road to the fork
  tl.from(
    p('frost'),
    { x: '-=420', y: '+=40', duration: 0.7, ease: 'power2.out' },
    0
  )
  bob(p('frost', 'pose'), 0, 0.7, 10, 0.35)

  // long I stood… looking down one as far as I could
  tl.to(p('frost', 'eyes'), { x: -10, duration: 0.2 }, 0.8)
  tl.to(p('frost', 'head'), { rotation: -12, duration: 0.3 }, 0.8)
  turn(p('frost', 'arm-l'), 0.85, 70, 0.3)
  tl.to(p('road-l'), { opacity: 0.75, duration: 0.3 }, 0.85)

  // …then took the other
  tl.to(p('frost', 'eyes'), { x: 10, duration: 0.2 }, 1.35)
  tl.to(p('frost', 'head'), { rotation: 12, duration: 0.3 }, 1.35)
  turn(p('frost', 'arm-l'), 1.35, 0, 0.25)
  turn(p('frost', 'arm-r'), 1.4, -75, 0.3, 'back.out(2)')
  blink('frost', 1.6)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.15 }, 1.75)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.75)

  // and steps onto the right-hand road
  turn(p('frost', 'arm-r'), 2.0, -20, 0.3)
  tl.to(
    p('frost'),
    { x: 1010, y: 676, scale: 0.6, duration: 0.75, ease: 'power1.inOut' },
    2.0
  )
  bob(p('frost', 'pose'), 2.0, 0.7, 8, 0.35)
}
</script>
