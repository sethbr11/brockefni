<!--
  Nothing Gold Can Stay — a time-lapse on one tree at dawn. Nature's first green is gold: the
  young leaves shine gold, flower for an hour, then subside to plain green; the blossoms fall,
  the dawn glow fades to ordinary day, and a single gold leaf drifts to the ground.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[1260, 210]" />
    <rect
      data-part="dawn"
      width="1600"
      height="900"
      :fill="c('glow')"
      opacity="0.3"
    />

    <Tree part="green" kind="round" :x="800" :y="760" :scale="1.25" />
    <Tree
      part="gold"
      kind="round"
      :x="800"
      :y="760"
      :scale="1.25"
      leaves="gold"
    />
    <!-- the early leaf's a flower -->
    <g data-part="blossoms">
      <circle
        v-for="(b, i) in blossoms"
        :key="i"
        :cx="b[0]"
        :cy="b[1]"
        r="13"
        :fill="c(i % 2 ? 'highlight' : 'cloth-c')"
      />
    </g>

    <Particles
      part="falling"
      :x="560"
      :y="0"
      :width="480"
      :height="760"
      :count="16"
      kind="leaf"
      color="green"
      color2="green-3"
      :seed="8"
    />

    <!-- the last gold leaf -->
    <KitPlace part="leaf" :x="900" :y="380">
      <path
        d="M 0 -18 C 15 -10 15 10 0 18 C -15 10 -15 -10 0 -18 Z M 0 -18 L 0 18"
        :fill="c('gold')"
        :stroke="c('ink')"
        stroke-width="2"
        stroke-opacity="0.3"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  KitPlace,
  Particles,
  SceneStage,
  Tree,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const blossoms: [number, number][] = [
  [700, 330],
  [780, 260],
  [880, 300],
  [930, 400],
  [690, 440],
  [820, 380],
  [760, 470],
  [900, 470],
]

function build({ tl, p, establish, fall, sway }: SceneApi) {
  tl.set(p('falling'), { opacity: 0 }, 0)
  tl.set(p('blossoms') + ' circle', { scale: 0, transformOrigin: '50% 50%' }, 0)

  establish()
  sway(p('gold', 'canopy'), 0, 1.4, 2, 1.2)
  sway(p('green', 'canopy'), 0, undefined, 2, 1.2)

  // so dawn goes down to day: the sun climbs out of the gold
  tl.from(
    `${p('sun')}, ${p('moon')}`,
    { y: '+=200', duration: 2.4, ease: 'power1.out' },
    0
  )
  tl.to(p('dawn'), { opacity: 0, duration: 2.0, ease: 'power1.inOut' }, 0.6)

  // her early leaf's a flower, but only so an hour
  tl.to(
    p('blossoms') + ' circle',
    { scale: 1, duration: 0.3, stagger: 0.05, ease: 'back.out(3)' },
    0.4
  )

  // then leaf subsides to leaf: gold gives way to green
  tl.to(p('gold'), { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 1.0)
  tl.to(
    p('blossoms') + ' circle',
    { y: '+=320', opacity: 0, duration: 0.8, stagger: 0.04, ease: 'power1.in' },
    1.2
  )
  tl.to(p('falling'), { opacity: 1, duration: 0.3 }, 1.3)
  fall(p('falling'), 1.3, undefined, 3)

  // nothing gold can stay
  tl.to(
    p('leaf'),
    { y: 760, x: '+=400', rotation: 200, duration: 1.3, ease: 'sine.inOut' },
    1.3
  )
  tl.to(
    p('leaf'),
    { x: '-=90', duration: 0.65, ease: 'sine.inOut', yoyo: true, repeat: 1 },
    1.3
  )
}
</script>
