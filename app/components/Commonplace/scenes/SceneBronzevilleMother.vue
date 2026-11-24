<!--
  A Bronzeville Mother Loiters in Mississippi. Meanwhile, a Mississippi Mother Burns Bacon (Brooks)
  — objects only, by design: no real people. Close on a Mississippi kitchen in the morning: the
  bacon burning in the skillet on the iron stove, and beside it the ballad book she has lived by.
  Out of its pages the ballad rises like a pale ghost — the fine prince galloping to rescue the
  milk-white maid — until the bacon smoke rolls over it and it blackens and comes apart as ash.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="cloth-c" parlor-window="none" />
    <!-- a shelf of jars over the stove -->
    <rect x="80" y="210" width="380" height="14" :fill="c('wood-3')" />
    <g>
      <rect
        v-for="(j, i) in jars"
        :key="i"
        :x="j[0]"
        :y="210 - j[1]"
        width="46"
        :height="j[1]"
        rx="8"
        :fill="c(j[2])"
        opacity="0.85"
      />
    </g>

    <!-- the iron cookstove and its pipe -->
    <rect x="610" y="0" width="56" height="470" :fill="c('ink')" />
    <rect x="600" y="300" width="76" height="16" :fill="c('metal-2')" />
    <rect x="110" y="470" width="660" height="330" rx="14" :fill="c('ink')" />
    <rect x="96" y="452" width="688" height="30" rx="8" :fill="c('metal-2')" />
    <rect
      x="160"
      y="530"
      width="250"
      height="180"
      rx="10"
      :fill="c('metal-2')"
      opacity="0.55"
    />
    <rect
      x="200"
      y="566"
      width="170"
      height="20"
      rx="6"
      :fill="c('ink')"
      opacity="0.5"
    />
    <circle cx="285" cy="650" r="12" :fill="c('gold-2')" />
    <!-- the firebox, coals glowing through its grate -->
    <rect
      x="470"
      y="560"
      width="250"
      height="90"
      rx="10"
      :fill="c('metal-2')"
      opacity="0.4"
    />
    <path
      data-part="coals"
      d="M 490 640 C 520 600 540 640 570 596 C 600 640 630 600 660 640 C 680 610 690 630 700 640 Z"
      :fill="c('autumn-2')"
    />
    <path
      d="M 500 560 L 500 650 M 550 560 L 550 650 M 600 560 L 600 650 M 650 560 L 650 650"
      :stroke="c('ink')"
      stroke-width="8"
    />
    <path
      d="M 140 800 L 140 850 M 740 800 L 740 850"
      :stroke="c('ink')"
      stroke-width="22"
    />

    <!-- the skillet, the bacon burning in it -->
    <Tools part="skillet" kind="skillet" :x="470" :y="456" :scale="2.1" />
    <g data-part="bacon" fill="none" stroke-linecap="round">
      <path
        v-for="(b, i) in bacon"
        :key="i"
        :d="b"
        :stroke="c('brick')"
        stroke-width="14"
      />
      <path
        v-for="(b, i) in bacon"
        :key="`f${i}`"
        :d="b"
        :stroke="c('paper')"
        stroke-width="4"
        opacity="0.7"
      />
    </g>

    <!-- the side table and the ballad book, open -->
    <rect x="900" y="600" width="600" height="22" :fill="c('wood-3')" />
    <path
      d="M 940 622 L 940 800 M 1460 622 L 1460 800"
      :stroke="c('wood-2')"
      stroke-width="18"
    />
    <Book part="book" :x="1200" :y="602" :scale="2" open cover="cloth-a" />
    <ellipse
      data-part="book-glow"
      cx="1200"
      cy="400"
      rx="320"
      ry="230"
      :fill="c('glow')"
      opacity="0"
    />

    <!-- the ballad, rising pale out of the pages: the fine prince rides to the milk-white maid -->
    <g data-part="ballad" opacity="0">
      <g transform="translate(1200 500) scale(0.68)">
        <Figure
          part="maid"
          :x="330"
          :y="0"
          robe="highlight"
          trim="gold"
          hair="long"
          hair-color="gold"
          skin="paper"
          skin2="stone-3"
          :arm-l="30"
          :arm-r="-30"
          :look="-0.6"
          mood="alarmed"
          mood-to="happy"
        />
        <KitPlace part="prince" :x="-300" :y="0">
          <Horse coat="highlight" mane="gold" saddle="cloth-b" />
          <Figure
            part="rider"
            :x="0"
            :y="-120"
            body="tunic"
            robe="cloth-b"
            trim="gold"
            hat="helmet"
            hat-color="metal"
            hair="short"
            hair-color="gold"
            :arm-r="-100"
            :arm-l="20"
            :look="0.6"
            mood="stern"
          >
            <template #hand-r><Sword :scale="0.9" :rotate="180" /></template>
          </Figure>
        </KitPlace>
      </g>
    </g>

    <!-- the smoke: up from the pan and across, over the ballad -->
    <g data-part="smoke" :fill="c('stone-2')">
      <circle
        v-for="(m, i) in smoke"
        :key="i"
        :data-part="`puff-${i}`"
        :cx="m[0]"
        :cy="m[1]"
        :r="m[2]"
        :opacity="m[3]"
      />
    </g>
    <!-- ash, drifting down on the book -->
    <g data-part="ash" :fill="c('ink')" opacity="0">
      <rect
        v-for="(a, i) in ash"
        :key="i"
        :x="a[0]"
        :y="a[1]"
        width="12"
        height="8"
        :transform="`rotate(${a[2]} ${a[0]} ${a[1]})`"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Book,
  Figure,
  Horse,
  KitPlace,
  SceneStage,
  Sword,
  Tools,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const jars: [number, number, string][] = [
  [100, 70, 'gold-2'],
  [160, 56, 'red'],
  [220, 80, 'green-2'],
  [290, 60, 'cloth-a'],
  [350, 74, 'gold'],
]
const bacon = [
  'M 370 400 C 395 388 420 410 445 398 C 470 386 490 404 510 396',
  'M 420 416 C 445 404 470 426 495 414 C 520 402 540 420 565 410',
]
/** [cx, cy, r, opacity]: first the column over the pan, then the bank that rolls over the ballad */
const smoke: [number, number, number, number][] = [
  [470, 330, 46, 0.55],
  [440, 240, 62, 0.45],
  [500, 150, 78, 0.35],
  [620, 90, 90, 0.28],
  [960, 330, 90, 0.5],
  [1100, 300, 110, 0.5],
  [1260, 330, 110, 0.5],
  [1400, 360, 90, 0.5],
  [1180, 430, 100, 0.45],
]
const ash: [number, number, number][] = [
  [1060, 380, 20],
  [1140, 340, -30],
  [1230, 400, 45],
  [1320, 360, 10],
  [1180, 300, -15],
  [1280, 440, 60],
  [1100, 450, 30],
  [1360, 420, -40],
]

function build({ tl, p, establish, bob }: SceneApi) {
  const column = [0, 1, 2, 3].map((i) => p(`puff-${i}`))
  const bank = [4, 5, 6, 7, 8].map((i) => p(`puff-${i}`))
  tl.set(
    bank,
    { opacity: 0, scale: 0.4, x: -320, y: -60, transformOrigin: '50% 50%' },
    0
  )
  establish()

  // the bacon spits and burns; the smoke climbs off the pan
  tl.to(p('bacon'), { y: -3, duration: 0.07, yoyo: true, repeat: 9 }, 0.1)
  tl.to(p('bacon'), { opacity: 0.6, duration: 1.6 }, 0.4)
  tl.from(
    column,
    {
      scale: 0.3,
      opacity: 0,
      transformOrigin: '50% 100%',
      duration: 0.5,
      stagger: 0.12,
    },
    0
  )
  tl.to(column, { y: -30, duration: 2.3, ease: 'none' }, 0)
  tl.to(p('coals'), { opacity: 0.5, duration: 0.2, yoyo: true, repeat: 5 }, 0)

  // the book glows, and the ballad rises out of its pages, pale as a ghost
  tl.to(p('book-glow'), { opacity: 0.35, duration: 0.3 }, 0.25)
  tl.to(p('ballad'), { opacity: 0.62, duration: 0.3 }, 0.35)
  tl.from(p('ballad'), { y: 70, duration: 0.45, ease: 'power2.out' }, 0.35)

  // the fine prince gallops in to the milk-white maid
  tl.to(p('prince'), { x: 40, duration: 0.8, ease: 'power1.out' }, 0.55)
  const legs = ['leg-fl', 'leg-br', 'leg-fr', 'leg-bl']
  legs.forEach((l, i) =>
    tl.fromTo(
      p('prince', l),
      { rotation: i % 2 ? -24 : 24 },
      {
        rotation: i % 2 ? 24 : -24,
        duration: 0.12,
        yoyo: true,
        repeat: 5,
        ease: 'sine.inOut',
      },
      0.55 + (i > 1 ? 0.04 : 0)
    )
  )
  bob(p('prince', 'body'), 0.55, 0.72, 8, 0.24)
  tl.to(
    legs.map((l) => p('prince', l)).join(','),
    { rotation: 0, duration: 0.12 },
    1.3
  )
  // she is saved: up onto the horse behind him
  tl.to(p('maid', 'face'), { opacity: 0, duration: 0.12 }, 1.3)
  tl.to(p('maid', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.3)
  tl.to(p('maid'), { x: 160, y: -90, duration: 0.18, ease: 'power2.out' }, 1.36)
  tl.to(p('maid'), { x: -20, y: -110, duration: 0.18, ease: 'power2.in' }, 1.54)

  // then the bacon smoke rolls across and over it: the ballad blackens and comes apart
  tl.to(
    bank,
    {
      opacity: 0.55,
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.5,
      stagger: 0.06,
      ease: 'power2.out',
    },
    1.62
  )
  tl.to(`${p('ballad')} *`, { fill: 'var(--scene-ink)', duration: 0.35 }, 1.8)
  tl.to(
    p('ballad'),
    { opacity: 0, scale: 1.08, transformOrigin: '50% 100%', duration: 0.35 },
    2.05
  )
  tl.to(p('book-glow'), { opacity: 0, duration: 0.3 }, 2.0)
  tl.set(p('ash'), { opacity: 0.8 }, 2.1)
  tl.to(
    p('ash'),
    { y: 140, opacity: 0, duration: 0.6, ease: 'power1.in' },
    2.15
  )
}
</script>
