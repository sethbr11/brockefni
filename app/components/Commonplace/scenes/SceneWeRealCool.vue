<!--
  We Real Cool (Brooks) — "The Pool Players. Seven at the Golden Shovel." A smoky Chicago pool hall
  at night, a golden-shovel sign glowing on the brick. Seven young men knock their cues on the
  floor in a jazz rhythm; one breaks and the balls scatter; they lean back, real cool. Then the
  lamp over the table swings and dies, and they are left as shadows: "We / Die soon."
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="night"
      wall="brick-2"
      parlor-window="none"
    />
    <path :d="bricks" :stroke="c('ink')" stroke-width="3" opacity="0.25" />
    <!-- the Golden Shovel, in neon -->
    <g data-part="neon" transform="translate(1300 220)">
      <path
        :d="SHOVEL"
        fill="none"
        :stroke="c('glow')"
        stroke-width="16"
        opacity="0.25"
        stroke-linejoin="round"
      />
      <path
        :d="SHOVEL"
        fill="none"
        :stroke="c('gold')"
        stroke-width="6"
        stroke-linejoin="round"
      />
    </g>

    <!-- the pool table under its lamp -->
    <Lamp
      part="lamp"
      kind="hanging"
      :x="800"
      :y="200"
      :scale="1.15"
      shade="green-2"
    />
    <!-- the players behind the table -->
    <Figure
      v-for="pl in back"
      :key="pl.part"
      :part="pl.part"
      :x="pl.x"
      :y="700"
      :scale="0.6"
      v-bind="pl.look"
      :arm-r="-12"
      :look="pl.lookDir"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <path
          d="M 0 30 L 0 -230"
          :stroke="c('wood-3')"
          stroke-width="6"
          stroke-linecap="round"
        />
      </template>
    </Figure>
    <path d="M 500 650 L 1100 650 L 1180 760 L 420 760 Z" :fill="c('wood-2')" />
    <path
      d="M 520 660 L 1080 660 L 1148 748 L 452 748 Z"
      :fill="c('green-2')"
    />
    <path
      d="M 450 760 L 460 830 M 1150 760 L 1140 830"
      :stroke="c('wood-2')"
      stroke-width="22"
    />
    <g
      v-for="(b, i) in balls"
      :key="i"
      :data-part="`ball-${i}`"
      :transform="`translate(${b[0]} ${b[1]})`"
    >
      <ellipse rx="13" ry="9" :fill="c(b[2])" />
    </g>
    <g data-part="cue-ball" transform="translate(620 712)"
      ><ellipse rx="13" ry="9" :fill="c('highlight')"
    /></g>

    <!-- the players in front -->
    <Figure
      v-for="pl in front"
      :key="pl.part"
      :part="pl.part"
      :x="pl.x"
      :y="840"
      :scale="0.8"
      v-bind="pl.look"
      :arm-r="-12"
      :look="pl.lookDir"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <path
          d="M 0 30 L 0 -230"
          :stroke="c('wood-3')"
          stroke-width="6"
          stroke-linecap="round"
        />
      </template>
    </Figure>

    <!-- smoke, and the dark when the lamp goes -->
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.12" />
    <rect
      data-part="dark"
      width="1600"
      height="900"
      :fill="c('ink')"
      opacity="0"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, Lamp, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a 1950s look for each of the seven: jackets, caps, rolled sleeves */
const looks = [
  {
    body: 'coat',
    robe: 'cloth-a',
    trim: 'highlight',
    legs: 'ink',
    hat: 'cap',
    hatColor: 'ink',
    skin: 'skin-3',
    skin2: 'skin-3-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'stone-2',
    trim: 'cloth-b',
    legs: 'ink',
    skin: 'skin-4',
    skin2: 'skin-4-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'cloth-b',
    trim: 'highlight',
    legs: 'stone-2',
    hat: 'fedora',
    hatColor: 'ink',
    skin: 'skin-3',
    skin2: 'skin-3-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'highlight',
    shirt: 'highlight',
    trim: 'ink',
    legs: 'ink',
    skin: 'skin-4',
    skin2: 'skin-4-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'cloth-d',
    trim: 'highlight',
    legs: 'ink',
    hat: 'cap',
    hatColor: 'stone-2',
    skin: 'skin-3',
    skin2: 'skin-3-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'ink',
    trim: 'cloth-a',
    legs: 'stone-2',
    skin: 'skin-4',
    skin2: 'skin-4-shade',
    hairColor: 'ink',
  },
  {
    body: 'coat',
    robe: 'gold-2',
    trim: 'ink',
    legs: 'ink',
    hat: 'fedora',
    hatColor: 'wood-2',
    skin: 'skin-3',
    skin2: 'skin-3-shade',
    hairColor: 'ink',
  },
] as const
const back = [560, 700, 900, 1040].map((x, i) => ({
  part: `p${i}`,
  x,
  look: looks[i]!,
  lookDir: x < 800 ? 0.5 : -0.5,
}))
const front = [
  { part: 'p4', x: 260, look: looks[4], lookDir: 0.7 },
  { part: 'p5', x: 1240, look: looks[5], lookDir: -0.7 },
  { part: 'p6', x: 1420, look: looks[6], lookDir: -0.7 },
]
const players = [...back, ...front]

const SHOVEL =
  'M 0 -110 L 0 20 M -18 -110 L 18 -110 M -40 20 C -40 60 -20 90 0 100 C 20 90 40 60 40 20 Z'
const bricks = (() => {
  let d = ''
  for (let y = 60; y < 560; y += 40) {
    d += `M 0 ${y} L 1600 ${y} `
    for (let x = (y / 40) % 2 ? 0 : 50; x < 1600; x += 100)
      d += `M ${x} ${y} L ${x} ${y + 40} `
  }
  return d
})()
/** the rack, and where each ball goes on the break */
const balls: [number, number, string][] = [
  [900, 700, 'gold'],
  [918, 692, 'cloth-b'],
  [918, 708, 'cloth-a'],
  [936, 684, 'cloth-d'],
  [936, 700, 'ink'],
  [936, 716, 'green'],
]
const breakTo: [number, number][] = [
  [140, -30],
  [190, -12],
  [90, 36],
  [210, -44],
  [40, 4],
  [160, 34],
]

function build({ tl, p, establish, turn, sway }: SceneApi) {
  establish()

  // they knock their cues on the floor, in rhythm
  players.forEach((pl, i) => {
    for (let k = 0; k < 3; k++) {
      const at = 0.15 + k * 0.32 + (i % 2) * 0.16
      tl.to(
        p(pl.part, 'pose'),
        { y: -10, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' },
        at
      )
    }
  })

  // one leans in and breaks: the balls scatter
  turn(p('p1', 'arm-r'), 0.95, -70, 0.2, 'power2.out')
  turn(p('p1', 'arm-r'), 1.15, -40, 0.08, 'power3.in')
  tl.to(p('cue-ball'), { x: 880, duration: 0.15, ease: 'power2.in' }, 1.2)
  balls.forEach((_, i) => {
    tl.to(
      p(`ball-${i}`),
      {
        x: `+=${breakTo[i]![0]}`,
        y: `+=${breakTo[i]![1]}`,
        duration: 0.45,
        ease: 'power2.out',
      },
      1.33
    )
  })
  tl.to(p('cue-ball'), { x: 830, duration: 0.3, ease: 'power2.out' }, 1.35)

  // and they lean back, real cool
  players.forEach((pl, i) => {
    tl.to(p(pl.part, 'face'), { opacity: 0, duration: 0.12 }, 1.6 + i * 0.03)
    tl.to(
      p(pl.part, 'face-alt'),
      { opacity: 1, duration: 0.12 },
      1.6 + i * 0.03
    )
    tl.to(
      p(pl.part, 'pose'),
      { rotation: i % 2 ? -5 : 5, duration: 0.25 },
      1.6 + i * 0.03
    )
  })

  // then the lamp swings, and dies
  sway(p('lamp'), 1.9, 0.5, 10, 0.5)
  tl.to(
    `${p('lamp', 'halo')}, ${p('lamp', 'light')}`,
    { opacity: 0, duration: 0.08 },
    2.3
  )
  tl.to(p('dark'), { opacity: 0.62, duration: 0.15 }, 2.3)
  tl.to(p('neon'), { opacity: 0.5, duration: 0.15 }, 2.3)
}
</script>
