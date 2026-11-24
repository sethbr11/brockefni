<!--
  An Occurrence at Owl Creek Bridge — a railroad bridge in northern Alabama, 1862. Peyton Farquhar
  stands bound on a loose plank under a rope, Union soldiers at either side. The plank tips; in
  his mind the rope breaks and he plunges into the creek, surfaces, swims for the far bank where
  his wife waits with open arms… a white flash, and we are back on the bridge: only the taut,
  swaying rope and its shadow on the water. (The body is never shown.)
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="river" time="day" :celestial="[520, 130]" />

    <!-- the swimmer's head, and his wife on the far bank (his imagined escape) -->
    <g data-part="dream">
      <g data-part="wife-glow">
        <circle cx="1440" cy="600" r="150" :fill="c('glow')" opacity="0.35" />
      </g>
      <Figure
        part="wife"
        :x="1440"
        :y="700"
        :scale="0.48"
        robe="highlight"
        trim="cloth-c"
        hair="long"
        hair-color="hair"
        :look="-0.8"
        mood="happy"
      />
      <g data-part="swimmer" transform="translate(830 744)">
        <circle cx="0" cy="-14" r="20" :fill="c('skin')" />
        <path
          d="M -20 -18 C -20 -40 20 -40 20 -18 C 10 -28 -10 -28 -20 -18 Z"
          :fill="c('hair')"
        />
        <path
          d="M -40 2 C -20 -6 20 -6 40 2"
          fill="none"
          :stroke="c('foam')"
          stroke-width="5"
          stroke-linecap="round"
        />
      </g>
    </g>
    <Burst part="splash" :x="830" :y="740" :scale="0.7" color="foam" />
    <!-- the rope's shadow on the water, after -->
    <ellipse
      data-part="shadow"
      cx="830"
      cy="760"
      rx="12"
      ry="46"
      :fill="c('ink')"
      opacity="0"
    />

    <!-- the trestle: timber bents down to the creek -->
    <g :stroke="c('wood-2')" stroke-width="16" stroke-linecap="square">
      <path
        v-for="x in [120, 440, 1220, 1540]"
        :key="x"
        :d="`M ${x - 50} 490 L ${x - 70} 770 M ${x + 50} 490 L ${x + 70} 770 M ${x - 55} 520 L ${x + 62} 740 M ${x + 55} 520 L ${x - 62} 740`"
      />
    </g>

    <!-- the frame above the plank, the rope -->
    <path
      d="M 740 470 L 740 210 M 920 470 L 920 210 M 720 210 L 940 210"
      :stroke="c('wood-2')"
      stroke-width="18"
      stroke-linecap="square"
    />
    <path
      data-part="rope"
      d="M 830 212 L 830 300"
      :stroke="c('wood-3')"
      stroke-width="6"
    />
    <path
      data-part="rope-end"
      d="M 830 300 L 830 330"
      :stroke="c('wood-3')"
      stroke-width="6"
    />

    <!-- Farquhar, a planter, bound -->
    <Figure
      part="farquhar"
      :x="830"
      :y="476"
      :scale="0.62"
      body="coat"
      robe="cloth-c"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair-color="hair"
      beard
      :look="0"
      mood="neutral"
      mood-to="sad"
    />
    <!-- after: the rope, taut, running down past the deck -->
    <g data-part="taut" opacity="0">
      <path d="M 830 212 L 830 490" :stroke="c('wood-3')" stroke-width="6" />
    </g>

    <!-- the deck, rails and ties, and the plank -->
    <rect x="0" y="470" width="1600" height="24" :fill="c('wood')" />
    <path :d="ties" :stroke="c('wood-2')" stroke-width="6" />
    <rect x="0" y="462" width="1600" height="6" :fill="c('metal-2')" />
    <KitPlace part="plank" :x="760" :y="470">
      <rect x="0" y="-6" width="140" height="10" :fill="c('wood-3')" />
    </KitPlace>

    <!-- Union soldiers at either side, and their captain -->
    <Figure
      v-for="s in soldiers"
      :key="s.part"
      :part="s.part"
      :x="s.x"
      :y="472"
      :scale="0.56"
      body="coat"
      robe="cloth-b"
      trim="ink"
      legs="water-2"
      hat="kepi"
      hat-color="cloth-b"
      :look="s.look"
      :beard="s.beard"
    >
      <template #hand-r>
        <Tools kind="rifle" :scale="0.8" />
      </template>
    </Figure>

    <rect
      data-part="flash"
      width="1600"
      height="900"
      :fill="c('highlight')"
      opacity="0"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Burst,
  Figure,
  KitPlace,
  SceneStage,
  Tools,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const soldiers = [
  { part: 's1', x: 620, look: 0.6, beard: false },
  { part: 's2', x: 1040, look: -0.6, beard: true },
  { part: 's3', x: 1180, look: -0.6, beard: false },
]
const ties = Array.from(
  { length: 41 },
  (_, i) => `M ${i * 40} 470 L ${i * 40} 494`
).join(' ')

function build({ tl, p, establish, bob, pop, blink }: SceneApi) {
  tl.set(`${p('dream')}, ${p('splash')}`, { opacity: 0 }, 0)
  establish()
  bob(p('ripples'), 0, undefined, 4, 1.2)
  blink('farquhar', 0.3)

  // the sergeant steps off; the plank tips…
  tl.to(p('s1'), { x: 560, duration: 0.25 }, 0.45)
  tl.to(p('plank'), { rotation: 28, duration: 0.18, ease: 'power2.in' }, 0.6)

  // …and in his mind the rope breaks and he plunges into the creek
  tl.to(p('rope-end'), { opacity: 0, duration: 0.05 }, 0.66)
  tl.to(p('farquhar'), { y: 760, duration: 0.3, ease: 'power2.in' }, 0.66)
  tl.set(p('farquhar'), { opacity: 0 }, 0.96)
  tl.set(p('splash'), { opacity: 1 }, 0.96)
  pop(p('splash'), 0.96, 0.25)
  tl.to(p('splash'), { opacity: 0, scale: 1.3, duration: 0.3 }, 1.15)

  // he surfaces and swims downstream toward home; his wife waits with open arms
  tl.to(p('dream'), { opacity: 1, duration: 0.2 }, 1.1)
  tl.from(p('swimmer'), { y: '+=30', duration: 0.2 }, 1.1)
  tl.to(p('swimmer'), { x: 1280, duration: 0.95, ease: 'power1.inOut' }, 1.15)
  bob(p('swimmer'), 1.15, 0.95, 5, 0.25)
  tl.to(
    `${p('s2', 'eyes')}, ${p('s3', 'eyes')}`,
    { x: 10, y: 6, duration: 0.25 },
    1.2
  )
  tl.from(
    p('wife-glow'),
    { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.5 },
    1.4
  )
  tl.to(
    p('wife', 'arm-l'),
    { rotation: 110, duration: 0.35, ease: 'back.out(1.6)' },
    1.6
  )
  tl.to(
    p('wife', 'arm-r'),
    { rotation: -110, duration: 0.35, ease: 'back.out(1.6)' },
    1.6
  )

  // a white flash — and only the rope on the bridge, taut and swaying, and its shadow
  tl.to(p('flash'), { opacity: 1, duration: 0.07 }, 2.1)
  tl.set(`${p('dream')}`, { opacity: 0 }, 2.17)
  tl.set(`${p('taut')}`, { opacity: 1 }, 2.17)
  tl.set(`${p('rope')}`, { opacity: 0 }, 2.17)
  tl.set(p('shadow'), { opacity: 0.35 }, 2.17)
  tl.set(`${p('s1')}`, { x: 620 }, 2.17)
  tl.to(p('flash'), { opacity: 0, duration: 0.4 }, 2.2)
  tl.fromTo(
    `${p('taut')}, ${p('shadow')}`,
    { rotation: -2, transformOrigin: '50% 0%' },
    { rotation: 2, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' },
    2.2
  )
}
</script>
