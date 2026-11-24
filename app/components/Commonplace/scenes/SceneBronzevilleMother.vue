<!--
  A Bronzeville Mother Loiters in Mississippi. Meanwhile, a Mississippi Mother Burns Bacon (Brooks)
  — objects only, by design. A Mississippi kitchen in the morning: on the iron stove the bacon is
  burning, smoke pouring up from the skillet. Beside it lies the ballad book she has lived by — the
  milk-white maid, the dark villain, the fine prince on his horse — and its pages lift into the
  smoke, curl, blacken and fall away as ash.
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
    <!-- gingham on the curtains -->
    <g
      transform="translate(1080 0)"
      :stroke="c('highlight')"
      stroke-width="4"
      opacity="0.5"
    >
      <path
        d="M -36 160 L -36 500 M -16 160 L -16 500 M 244 160 L 244 500 M 264 160 L 264 500"
      />
    </g>

    <!-- the iron cookstove, its pipe, the skillet of bacon -->
    <rect x="610" y="190" width="40" height="420" :fill="c('ink')" />
    <rect x="460" y="600" width="400" height="160" rx="10" :fill="c('ink')" />
    <rect x="450" y="590" width="420" height="22" rx="6" :fill="c('metal-2')" />
    <rect
      x="500"
      y="640"
      width="150"
      height="90"
      rx="8"
      :fill="c('metal-2')"
      opacity="0.6"
    />
    <circle cx="575" cy="685" r="8" :fill="c('gold-2')" />
    <path
      d="M 480 760 L 480 800 M 840 760 L 840 800"
      :stroke="c('ink')"
      stroke-width="16"
    />
    <Tools part="skillet" kind="skillet" :x="760" :y="590" :scale="1.2" />
    <path
      d="M 712 538 C 730 530 750 544 770 536 C 790 528 800 540 812 534"
      fill="none"
      :stroke="c('wood-2')"
      stroke-width="8"
      stroke-linecap="round"
    />
    <g data-part="smoke" :fill="c('stone-2')">
      <circle cx="760" cy="480" r="40" opacity="0.5" />
      <circle cx="730" cy="400" r="54" opacity="0.4" />
      <circle cx="780" cy="320" r="66" opacity="0.32" />
      <circle cx="740" cy="230" r="78" opacity="0.24" />
    </g>

    <!-- the ballad book on the side table, and its pages -->
    <rect x="960" y="640" width="240" height="18" :fill="c('wood-3')" />
    <path
      d="M 980 658 L 980 790 M 1180 658 L 1180 790"
      :stroke="c('wood-2')"
      stroke-width="12"
    />
    <Book :x="1080" :y="640" :scale="1.1" open cover="cloth-a" />
    <g
      v-for="(pg, i) in pages"
      :key="i"
      :data-part="`page-${i}`"
      :transform="`translate(${pg.x} 600)`"
    >
      <g :data-part="`paper-${i}`">
        <rect
          x="-36"
          y="-46"
          width="72"
          height="92"
          rx="3"
          :fill="c('paper')"
        />
        <rect
          x="-36"
          y="-46"
          width="72"
          height="92"
          rx="3"
          fill="none"
          :stroke="c('gold-2')"
          stroke-width="3"
        />
        <path :d="pg.d" :fill="c(pg.col)" />
      </g>
    </g>
    <!-- ash -->
    <g data-part="ash" :fill="c('stone-2')" opacity="0">
      <rect
        v-for="(a, i) in ash"
        :key="i"
        :x="a[0]"
        :y="a[1]"
        width="10"
        height="7"
        :transform="`rotate(${a[2]} ${a[0]} ${a[1]})`"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Book, SceneStage, Tools, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the ballad's figures in miniature: the milk-white maid, the dark villain, the prince on horseback */
const pages = [
  {
    x: 1040,
    col: 'highlight',
    d: 'M -10 34 L 10 34 L 6 -6 C 10 -14 8 -26 0 -26 C -8 -26 -10 -14 -6 -6 Z M -12 -22 C -14 -4 -12 6 -8 14 L -6 -10 Z',
  },
  {
    x: 1080,
    col: 'ink',
    d: 'M -12 34 L 12 34 L 8 -4 C 12 -12 10 -26 0 -26 C -10 -26 -12 -12 -8 -4 Z M -6 -28 L 0 -40 L 6 -28 Z',
  },
  {
    x: 1120,
    col: 'gold-2',
    d: 'M -26 30 L -24 10 C -24 0 -10 -4 8 -2 L 20 -14 L 26 -8 L 18 4 L 18 30 L 12 30 L 12 12 L -16 12 L -18 30 Z M -4 -2 L -4 -26 L 6 -26 L 6 -2 Z M -2 -30 L 1 -38 L 4 -30 Z',
  },
]
const ash: [number, number, number][] = [
  [700, 300, 20],
  [760, 260, -30],
  [820, 340, 45],
  [680, 380, 10],
  [800, 220, -15],
  [740, 330, 60],
]

function build({ tl, p, establish, pop }: SceneApi) {
  establish()

  // the bacon burns, the smoke pours up
  tl.from(
    `${p('smoke')} circle`,
    {
      scale: 0.3,
      opacity: 0,
      transformOrigin: '50% 100%',
      duration: 0.6,
      stagger: 0.1,
    },
    0
  )
  tl.to(p('smoke'), { y: -30, duration: 2.4, ease: 'none' }, 0)
  tl.to(
    p('skillet', 'smoke'),
    { y: -20, opacity: 0.7, duration: 0.4, yoyo: true, repeat: 4 },
    0
  )

  // the pages of the ballad lift out of the book into the smoke…
  pages.forEach((_, i) => {
    const at = 0.45 + i * 0.25
    tl.from(
      p(`page-${i}`),
      { y: 640, scale: 0.4, opacity: 0, duration: 0.25 },
      at
    )
    tl.to(
      p(`page-${i}`),
      {
        x: 680 + i * 70,
        y: 300 - i * 30,
        rotation: -30 + i * 30,
        duration: 0.9,
        ease: 'power1.inOut',
      },
      at + 0.15
    )
    // …curl, blacken, and fall away to ash
    tl.to(p(`paper-${i}`), { scaleX: 0.3, duration: 0.3 }, at + 0.9)
    tl.to(
      `${p(`paper-${i}`)} rect`,
      { fill: 'var(--scene-ink)', duration: 0.3 },
      at + 0.8
    )
    tl.to(p(`page-${i}`), { opacity: 0, duration: 0.25 }, at + 1.1)
  })
  tl.set(p('ash'), { opacity: 0.8 }, 1.6)
  pop(p('ash'), 1.6, 0.3)
  tl.to(p('ash'), { y: 120, opacity: 0, duration: 0.8, ease: 'power1.in' }, 1.8)
}
</script>
