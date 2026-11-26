<!--
  I, Too (Hughes) — "They send me to eat in the kitchen / When company comes, / But I laugh, / And
  eat well, / And grow strong." Through the kitchen doorway the speaker eats and laughs, growing
  strong; then he walks into the dining room and takes his seat at the table with the company,
  who look at him and are ashamed. "I, too, am America."
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="day"
      wall="cloth-c"
      curtain="cloth-a"
      parlor-window="right"
    />

    <!-- framed pictures on the dining-room wall -->
    <g v-for="x in [470, 760]" :key="x" :transform="`translate(${x} 330)`">
      <rect x="-60" y="-70" width="120" height="140" :fill="c('gold-2')" />
      <rect x="-48" y="-58" width="96" height="116" :fill="c('stone-3')" />
      <path
        d="M -48 30 C -20 0 10 20 48 -10 L 48 58 L -48 58 Z"
        :fill="c('green-2')"
        opacity="0.7"
      />
    </g>

    <!-- the kitchen through its doorway: the stove, a pot, a shelf of crockery -->
    <rect x="60" y="300" width="260" height="460" :fill="c('wood-2')" />
    <rect x="76" y="316" width="228" height="444" :fill="c('paper-2')" />
    <rect x="96" y="410" width="190" height="10" :fill="c('wood-3')" />
    <g :fill="c('highlight')" :stroke="c('stone-2')" stroke-width="2">
      <ellipse
        v-for="x in [120, 160, 200]"
        :key="x"
        :cx="x"
        cy="396"
        rx="16"
        ry="14"
      />
    </g>
    <rect x="200" y="600" width="104" height="160" :fill="c('ink')" />
    <rect x="196" y="590" width="112" height="16" :fill="c('metal-2')" />
    <rect x="226" y="556" width="56" height="36" rx="6" :fill="c('metal')" />

    <!-- the empty chair waiting at the end of the table -->
    <path
      d="M 1216 800 L 1216 700 M 1216 700 L 1226 540"
      :stroke="c('wood-2')"
      stroke-width="14"
      stroke-linecap="round"
    />

    <!-- the speaker -->
    <Figure
      part="speaker"
      v-bind="cast.hughes"
      :x="170"
      :y="790"
      :scale="0.9"
      :look="0.5"
      :arm-r="20"
      mood="happy"
      mood-to="neutral"
    >
      <template #hand-r>
        <g data-part="bread"
          ><ellipse cx="0" cy="0" rx="14" ry="9" :fill="c('gold-2')"
        /></g>
      </template>
    </Figure>

    <!-- the company at the dining table -->
    <Figure
      v-for="g in guests"
      :key="g.part"
      :part="g.part"
      :x="g.x"
      :y="800"
      :scale="1"
      v-bind="g.look"
      :look="g.lookDir"
      mood="happy"
      mood-to="sad"
    />
    <Table :x="900" :y="800" :width="780" cloth="highlight" :items="false" />
    <g :fill="c('highlight')" :stroke="c('stone-2')" stroke-width="3">
      <ellipse
        v-for="x in [600, 800, 1000, 1200]"
        :key="x"
        :cx="x"
        cy="662"
        rx="40"
        ry="9"
      />
    </g>
    <g :fill="c('gold')">
      <rect x="892" y="600" width="16" height="60" />
      <rect x="878" y="652" width="44" height="10" rx="3" />
    </g>
    <path
      d="M 900 600 C 894 588 906 582 900 570"
      fill="none"
      :stroke="c('glow')"
      stroke-width="6"
      stroke-linecap="round"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  SceneStage,  Table,  cast,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const guests = [
  {
    part: 'g1',
    x: 600,
    lookDir: 0.3,
    look: {
      body: 'coat',
      robe: 'stone-2',
      trim: 'cloth-b',
      legs: 'stone-2',
      hairColor: 'gold-2',
    },
  },
  {
    part: 'g2',
    x: 800,
    lookDir: 0,
    look: {
      robe: 'cloth-d',
      trim: 'cloth-c',
      hair: 'short',
      hairColor: 'hair',
    },
  },
  {
    part: 'g3',
    x: 1000,
    lookDir: -0.3,
    look: {
      body: 'coat',
      robe: 'ink',
      trim: 'highlight',
      legs: 'ink',
      hairColor: 'metal',
      beard: true,
      beardColor: 'metal',
    },
  },
] as const

function build({ tl, p, establish, turn, bob }: SceneApi) {
  establish()

  // in the kitchen he laughs, and eats well, and grows strong
  turn(p('speaker', 'arm-r'), 0.1, 125, 0.25, 'power2.out')
  turn(p('speaker', 'arm-r'), 0.45, 20, 0.2)
  tl.to(
    p('speaker', 'pose'),
    { y: -8, duration: 0.08, yoyo: true, repeat: 3 },
    0.5
  )
  tl.to(
    p('speaker'),
    { scale: 1.04, duration: 0.5, ease: 'back.out(1.6)' },
    0.6
  )
  tl.set(p('speaker', 'bread'), { opacity: 0 }, 0.9)

  // then he walks into the dining room and takes his seat at the table
  tl.to(p('speaker', 'face'), { opacity: 0, duration: 0.15 }, 1.0)
  tl.to(p('speaker', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.0)
  tl.to(p('speaker'), { x: 1210, duration: 0.8, ease: 'power1.inOut' }, 1.05)
  bob(p('speaker', 'pose'), 1.05, 0.8, 8, 0.32)
  tl.to(p('speaker'), { y: 804, duration: 0.2 }, 1.85)

  // the company see him — and are ashamed
  guests.forEach((g, i) => {
    const at = 1.6 + i * 0.08
    tl.to(p(g.part, 'eyes'), { x: 12, duration: 0.2 }, at)
    tl.to(p(g.part, 'face'), { opacity: 0, duration: 0.15 }, at + 0.25)
    tl.to(p(g.part, 'face-alt'), { opacity: 1, duration: 0.15 }, at + 0.25)
    tl.to(p(g.part, 'head'), { rotation: 8, duration: 0.3 }, at + 0.3)
  })
}
</script>
