<!--
  We Real Cool (Brooks) — "The Pool Players. Seven at the Golden Shovel." A smoky Chicago pool hall
  at night, a golden-shovel sign glowing on the brick. Seven young men knock their cues on the
  floor in a jazz rhythm; one bends over the table, strikes the cue ball and breaks the rack; they
  settle back on their cues, heavy-lidded, real cool. Then the lamp over the table swings and
  dies, and they are left as shadows: "We / Die soon."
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
    <!-- hung from the ceiling trim (y 26): the drop rod swings from its ceiling plate.
         `lamp` drifts slowly the whole time; `lamp-swing` (same pivot) adds the big swing -->
    <KitPlace part="lamp" :x="800" :y="26">
      <KitPlace part="lamp-swing">
        <rect x="-2.3" y="0" width="4.6" height="176" :fill="c('ink')" />
        <Lamp kind="hanging" :y="174" :scale="1.15" shade="green-2" />
      </KitPlace>
    </KitPlace>
    <path
      d="M -22 0 L 22 0 L 14 10 L -14 10 Z"
      transform="translate(800 26)"
      :fill="c('ink')"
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
      mood-to="cool"
    >
      <template #hand-r>
        <path
          d="M 0 30 L 0 -230"
          transform="rotate(16)"
          :stroke="c('wood-3')"
          stroke-width="6"
          stroke-linecap="round"
        />
      </template>
    </Figure>
    <!-- the shooter, bent over the left end of the table -->
    <Figure
      part="shooter"
      v-bind="looks[1]"
      :x="436"
      :y="742"
      :scale="0.66"
      :lean="14"
      :arm-r="-62"
      :arm-l="20"
      :look="0.6"
      mood="neutral"
      mood-to="cool"
    >
      <!-- once he straightens up he leans on his cue like the rest (it takes over from the one laid on the felt) -->
      <template #hand-r>
        <path
          data-part="shooter-cue"
          d="M 0 30 L 0 -230"
          transform="rotate(18)"
          :stroke="c('wood-3')"
          stroke-width="6"
          stroke-linecap="round"
          opacity="0"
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
      <circle r="11" :fill="c(b[2])" />
      <path :d="BALL_SHADE" :fill="c('ink')" opacity="0.28" />
      <circle cx="-3.6" cy="-4" r="2.6" :fill="c('highlight')" opacity="0.75" />
    </g>
    <!-- his cue, laid along the felt toward the cue ball -->
    <g data-part="cue">
      <path
        d="M 440 676 L 604 708"
        :stroke="c('wood-3')"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M 440 676 L 486 685"
        :stroke="c('ink')"
        stroke-width="8"
        stroke-linecap="round"
      />
    </g>
    <g data-part="cue-ball" transform="translate(620 712)">
      <circle r="11" :fill="c('highlight')" />
      <path :d="BALL_SHADE" :fill="c('ink')" opacity="0.2" />
    </g>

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
      mood-to="cool"
    >
      <template #hand-r>
        <path
          d="M 0 30 L 0 -230"
          transform="rotate(16)"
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
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  Lamp,  SceneStage,  c,  type SceneApi,
} from '../kit'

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
const back = [640, 830, 1020].map((x, i) => ({
  part: `p${i}`,
  x,
  look: looks[[0, 2, 3][i]!]!,
  lookDir: x < 800 ? 0.4 : -0.4,
}))
const front = [
  { part: 'p4', x: 260, look: looks[4], lookDir: 0.7 },
  { part: 'p5', x: 1240, look: looks[5], lookDir: -0.7 },
  { part: 'p6', x: 1420, look: looks[6], lookDir: -0.7 },
]
const players = [...back, ...front]
const everyone = [...players.map((pl) => pl.part), 'shooter']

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
/** the rack (balls r 11, packed in a triangle), and where each ball goes on the break */
const balls: [number, number, string][] = [
  [940, 704, 'gold'],
  [959, 693, 'cloth-b'],
  [959, 715, 'cloth-a'],
  [978, 682, 'cloth-d'],
  [978, 704, 'ink'],
  [978, 726, 'green'],
]
/** a ball's shaded underside: a crescent between its lower rim and a flatter inner arc */
const BALL_SHADE = 'M -11 0 A 11 11 0 0 0 11 0 A 12 7.5 0 0 1 -11 0 Z'
/** where each ball rolls on the break: all of them stay on the felt */
const breakTo: [number, number][] = [
  [-110, -32],
  [96, -20],
  [60, 18],
  [-70, -4],
  [100, 16],
  [-30, 10],
]

function build({ tl, p, establish, turn, sway }: SceneApi) {
  establish()
  // the lamp over the table drifts slowly on its rod, start to finish
  sway(p('lamp'), 0, undefined, 5, 3.2)

  // they knock their cues on the floor, in rhythm
  players.forEach((pl, i) => {
    for (let k = 0; k < 3; k++) {
      const at = 0.15 + k * 0.3 + (i % 2) * 0.15
      tl.to(
        p(pl.part, 'pose'),
        { y: -10, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' },
        at
      )
    }
  })

  // the shooter lines up — two practice strokes — and strikes the cue ball
  for (const at of [0.3, 0.62]) {
    tl.to(p('cue'), { x: -18, y: -3.5, duration: 0.14, ease: 'sine.inOut' }, at)
    tl.to(
      p('cue'),
      { x: 0, y: 0, duration: 0.14, ease: 'sine.inOut' },
      at + 0.14
    )
  }
  tl.to(p('cue'), { x: -34, y: -6.6, duration: 0.2, ease: 'power1.out' }, 0.95)
  turn(p('shooter', 'arm-r'), 0.95, -50, 0.2)
  tl.to(p('cue'), { x: 10, y: 2, duration: 0.07, ease: 'power3.in' }, 1.15)
  turn(p('shooter', 'arm-r'), 1.15, -70, 0.07, 'power3.in')
  // the cue ball runs into the rack…
  tl.to(p('cue-ball'), { x: 918, y: 705, duration: 0.18, ease: 'none' }, 1.22)
  // …and the break: every ball rolls away across the felt
  balls.forEach((_, i) => {
    tl.to(
      p(`ball-${i}`),
      {
        x: `+=${breakTo[i]![0]}`,
        y: `+=${breakTo[i]![1]}`,
        duration: 0.55,
        ease: 'power2.out',
      },
      1.4
    )
  })
  tl.to(
    p('cue-ball'),
    // it kicks back down-left, clear of the scattering rack
    { x: 885, y: 728, duration: 0.4, ease: 'power2.out' },
    1.4
  )

  // and they settle back on their cues: heavy-lidded, chins up, real cool
  everyone.forEach((part, i) => {
    const at = 1.6 + i * 0.04
    tl.to(p(part, 'face'), { opacity: 0, duration: 0.12 }, at)
    tl.to(p(part, 'face-alt'), { opacity: 1, duration: 0.12 }, at)
    tl.to(p(part, 'head'), { rotation: i % 2 ? 6 : -6, duration: 0.3 }, at)
    if (part !== 'shooter')
      tl.to(p(part, 'pose'), { rotation: i % 2 ? -4 : 4, duration: 0.3 }, at)
  })
  tl.to(
    p('shooter', 'pose'),
    { rotation: -18, duration: 0.35, ease: 'power2.out' },
    1.6
  )
  turn(p('shooter', 'arm-r'), 1.6, -14, 0.3)
  turn(p('shooter', 'arm-l'), 1.6, 34, 0.3)
  tl.to(p('cue'), { opacity: 0, duration: 0.2 }, 1.6)
  tl.to(p('shooter-cue'), { opacity: 1, duration: 0.2 }, 1.65)

  // then the lamp swings, and dies (still drifting as it goes out)
  tl.to(
    p('lamp-swing'),
    {
      keyframes: [
        { rotation: 7, duration: 0.2, ease: 'sine.out' },
        { rotation: -4, duration: 0.22, ease: 'sine.inOut' },
        { rotation: 0, duration: 0.18, ease: 'sine.inOut' },
      ],
    },
    1.85
  )
  tl.to(
    `${p('lamp', 'halo')}, ${p('lamp', 'light')}`,
    { opacity: 0, duration: 0.08 },
    2.3
  )
  tl.to(p('dark'), { opacity: 0.62, duration: 0.15 }, 2.3)
  tl.to(p('neon'), { opacity: 0.5, duration: 0.15 }, 2.3)
}
</script>
