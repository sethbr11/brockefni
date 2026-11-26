<!--
  An Occurrence at Owl Creek Bridge — a railroad bridge in northern Alabama, 1862. Peyton Farquhar
  stands bound on a loose plank under a rope, Union soldiers on either side. The plank tips — and
  the rope snaps. He plunges into the creek, surfaces with his hands free and swims for it while
  the astonished soldiers lean over the rail and fire after him; he scrambles up the far bank and
  runs for the woods and home. (The escape as he lives it in the story's long middle section.)
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="river" time="day" :celestial="[520, 130]" />

    <!-- the muddy far bank -->
    <path
      d="M 1120 690 C 1200 672 1300 666 1400 664 C 1480 663 1560 662 1600 662 L 1600 680 C 1500 682 1400 684 1300 688 C 1220 692 1160 696 1120 690 Z"
      :fill="c('ground')"
    />

    <!-- in the creek: splash, the swimmer, the soldiers' shots falling short -->
    <Burst part="splash" :x="830" :y="740" :scale="0.75" color="foam" />
    <g data-part="swimmer" transform="translate(830 744)">
      <circle cx="0" cy="-14" r="20" :fill="c('skin')" />
      <path
        d="M -20 -18 C -20 -40 20 -40 20 -18 C 10 -28 -10 -28 -20 -18 Z"
        :fill="c('hair')"
      />
      <path
        d="M -20 -2 L -44 -24 M 20 -2 L 44 -24"
        :stroke="c('skin')"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path
        d="M -46 4 C -20 -6 20 -6 46 4"
        fill="none"
        :stroke="c('foam')"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>
    <g
      v-for="(s, i) in shots"
      :key="i"
      :data-part="`shot-${i}`"
      :transform="`translate(${s[0]} ${s[1]})`"
    >
      <path d="M -8 0 L -4 -26 L 0 -8 L 4 -30 L 8 0 Z" :fill="c('foam')" />
    </g>
    <!-- out on the far bank and away -->
    <Figure
      part="runner"
      :x="1300"
      :y="676"
      :scale="0.34"
      body="coat"
      robe="cloth-c"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair-color="hair"
      beard
      :look="0.8"
    />

    <!-- the woods on the far bank, in front of him as he runs into them -->
    <Tree
      v-for="(t, i) in farWoods"
      :key="i"
      kind="pine"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      :leaves="i % 2 ? 'green-4' : 'green-2'"
    />

    <!-- the trestle: timber bents down to the creek -->
    <g :stroke="c('wood-2')" stroke-width="16" stroke-linecap="square">
      <path
        v-for="x in [120, 440, 1220, 1540]"
        :key="x"
        :d="`M ${x - 50} 490 L ${x - 70} 770 M ${x + 50} 490 L ${x + 70} 770 M ${x - 55} 520 L ${x + 62} 740 M ${x + 55} 520 L ${x - 62} 740`"
      />
    </g>

    <!-- the frame above the plank, and the rope -->
    <path
      d="M 740 470 L 740 210 M 920 470 L 920 210 M 720 210 L 940 210"
      :stroke="c('wood-2')"
      stroke-width="18"
      stroke-linecap="square"
    />
    <path d="M 830 212 L 830 262" :stroke="c('wood-3')" stroke-width="6" />
    <path
      data-part="rope-end"
      d="M 830 262 L 830 304"
      :stroke="c('wood-3')"
      stroke-width="6"
    />
    <Burst part="snap" :x="830" :y="262" :scale="0.28" color="highlight" />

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
      mood="neutral"
      mood-to="alarmed"
    />

    <!-- the deck, rails and ties, and the plank -->
    <rect x="0" y="470" width="1600" height="24" :fill="c('wood')" />
    <path :d="ties" :stroke="c('wood-2')" stroke-width="6" />
    <rect x="0" y="462" width="1600" height="6" :fill="c('metal-2')" />
    <KitPlace part="plank" :x="760" :y="470">
      <rect x="0" y="-6" width="140" height="10" :fill="c('wood-3')" />
    </KitPlace>

    <!-- the soldiers -->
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
      mood="stern"
      mood-to="alarmed"
    >
      <template #hand-r>
        <!-- at order arms -->
        <g data-part="rest"><Tools kind="rifle" :scale="0.8" :rotate="24" /></g>
        <!-- aimed: muzzle out along the arm, smoke at the muzzle when it fires -->
        <g data-part="aim" opacity="0">
          <Tools kind="rifle" :scale="0.8" :rotate="180" />
          <g data-part="muzzle" :fill="c('highlight')" opacity="0">
            <circle cx="0" cy="176" r="16" />
            <circle cx="10" cy="198" r="20" />
          </g>
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Burst,  Figure,  KitPlace,  SceneStage,  Tools,  Tree,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** aim: arm angle that points each rifle down at the swimmer in the creek */
const soldiers = [
  { part: 's1', x: 620, look: 0.6, beard: false, aim: -55 },
  { part: 's2', x: 1040, look: -0.6, beard: true, aim: -18 },
  { part: 's3', x: 1180, look: -0.6, beard: false, aim: 14 },
]
const farWoods: [number, number, number][] = [
  [1460, 668, 0.5],
  [1540, 670, 0.62],
  [1600, 666, 0.55],
]
/** where the soldiers' shots strike the water behind him */
const shots: [number, number][] = [
  [960, 752],
  [1080, 760],
  [1170, 748],
]
const ties = Array.from(
  { length: 41 },
  (_, i) => `M ${i * 40} 470 L ${i * 40} 494`
).join(' ')

function build({ tl, p, establish, bob, pop, blink }: SceneApi) {
  const shotParts = shots.map((_, i) => p(`shot-${i}`))
  tl.set(
    [p('splash'), p('snap'), p('swimmer'), p('runner'), ...shotParts].join(
      ', '
    ),
    { opacity: 0 },
    0
  )
  establish()
  bob(p('ripples'), 0, undefined, 4, 1.2)
  blink('farquhar', 0.25)

  // the sergeant steps off; the plank tips…
  tl.to(p('s1'), { x: 570, duration: 0.25 }, 0.35)
  tl.to(p('plank'), { rotation: 28, duration: 0.16, ease: 'power2.in' }, 0.5)

  // …and the rope snaps
  tl.set(p('snap'), { opacity: 1 }, 0.62)
  pop(p('snap'), 0.62, 0.2)
  tl.to(p('snap'), { opacity: 0, duration: 0.15 }, 0.8)
  tl.to(
    p('rope-end'),
    { y: 320, rotation: 30, opacity: 0, duration: 0.45, ease: 'power2.in' },
    0.62
  )
  tl.to(p('farquhar', 'face'), { opacity: 0, duration: 0.08 }, 0.62)
  tl.to(p('farquhar', 'face-alt'), { opacity: 1, duration: 0.08 }, 0.62)
  tl.to(p('farquhar'), { y: 770, duration: 0.32, ease: 'power2.in' }, 0.64)
  tl.set(p('farquhar'), { opacity: 0 }, 0.96)
  tl.set(p('splash'), { opacity: 1 }, 0.96)
  pop(p('splash'), 0.96, 0.25)
  tl.to(p('splash'), { opacity: 0, scale: 1.3, duration: 0.3 }, 1.15)

  // the soldiers lean over the rail, astonished
  soldiers.forEach((s, i) => {
    const at = 0.98 + i * 0.05
    tl.to(p(s.part, 'face'), { opacity: 0, duration: 0.1 }, at)
    tl.to(p(s.part, 'face-alt'), { opacity: 1, duration: 0.1 }, at)
    tl.to(
      p(s.part, 'pose'),
      { rotation: s.x < 830 ? 8 : -8, duration: 0.2 },
      at
    )
    tl.to(p(s.part, 'eyes'), { y: 8, x: s.x < 830 ? 6 : -6, duration: 0.2 }, at)
  })

  // he comes up, hands free, and swims hard downstream
  tl.set(p('swimmer'), { opacity: 1 }, 1.15)
  tl.from(p('swimmer'), { y: '+=30', duration: 0.2 }, 1.15)
  tl.to(
    p('swimmer'),
    { x: 1270, y: 712, duration: 0.85, ease: 'power1.in' },
    1.2
  )
  bob(p('swimmer'), 1.2, 0.85, 5, 0.22)

  // they bring their rifles up, aim down at the water and fire; the shots fall short
  soldiers.forEach((s, i) => {
    const at = 1.3 + i * 0.12
    tl.set(p(s.part, 'rest'), { opacity: 0 }, at - 0.12)
    tl.set(p(s.part, 'aim'), { opacity: 1 }, at - 0.12)
    tl.to(p(s.part, 'arm-r'), { rotation: s.aim, duration: 0.12 }, at - 0.12)
    tl.to(
      p(s.part, 'arm-r'),
      {
        rotation: s.aim + (s.aim < 0 ? -6 : 6),
        duration: 0.05,
        yoyo: true,
        repeat: 1,
      },
      at
    )
    tl.fromTo(
      p(s.part, 'muzzle'),
      { opacity: 0.95, scale: 0.4, transformOrigin: '50% 30%' },
      { opacity: 0, scale: 1.5, duration: 0.5 },
      at
    )
    tl.set(shotParts[i]!, { opacity: 1 }, at + 0.1)
    pop(shotParts[i]!, at + 0.1, 0.15)
    tl.to(shotParts[i]!, { opacity: 0, duration: 0.2 }, at + 0.3)
  })

  // as he swims past beneath them, the two downstream soldiers swing round after him: lean,
  // eyes and rifles all turn from the water below to the far bank; the sergeant raises his aim
  for (const [part, at, aim] of [
    ['s2', 1.74, -62],
    ['s3', 1.86, -58],
  ] as const) {
    const swing = { duration: 0.2, ease: 'power2.inOut' }
    tl.to(p(part, 'pose'), { rotation: 8, ...swing }, at)
    tl.to(p(part, 'eyes'), { x: 8, y: 4, ...swing }, at)
    tl.to(p(part, 'head'), { rotation: 6, ...swing }, at)
    tl.to(p(part, 'arm-r'), { rotation: aim, ...swing }, at)
  }
  tl.to(p('s1', 'arm-r'), { rotation: -72, duration: 0.3 }, 1.75)

  // he scrambles out on the far bank and runs for the woods
  tl.set(p('swimmer'), { opacity: 0 }, 2.05)
  tl.set(p('runner'), { opacity: 1 }, 2.05)
  tl.from(p('runner'), { y: '+=40', duration: 0.15 }, 2.05)
  tl.to(p('runner'), { x: 1470, duration: 0.55, ease: 'power1.in' }, 2.15)
  bob(p('runner', 'pose'), 2.15, 0.5, 6, 0.18)
}
</script>
