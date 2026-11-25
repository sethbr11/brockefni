<!--
  Goblin Market (Christina Rossetti, 1862) — evening in the glen by the brook, among the rushes.
  The little goblin men come trooping down with their plates and baskets of fruit: one with a
  cat's face, one with a rat's, one like a wombat, one like a ratel. Lizzie puts her fingers in her
  ears, shuts her eyes and shrinks away; Laura clips a precious golden lock and trades it to the
  cat-faced goblin for his golden fruit.
-->
<template>
  <SceneStage :build="build">
    <!-- dusk sky / night sky -->
    <g class="cp-day">
      <rect width="1600" height="620" :fill="c('sky')" />
      <rect y="260" width="1600" height="360" :fill="c('glow')" opacity="0.45" />
      <rect y="380" width="1600" height="240" :fill="c('glow-2')" opacity="0.35" />
    </g>
    <g class="cp-night">
      <rect width="1600" height="620" :fill="c('night')" />
      <circle cx="1180" cy="140" r="38" :fill="c('moon')" />
      <circle v-for="(s, i) in stars" :key="i" :cx="s[0]" :cy="s[1]" r="3" :fill="c('star')" />
    </g>

    <!-- the glen: hillsides closing in, a brook along the bottom -->
    <path
      d="M 0 250 C 160 270 320 360 520 440 C 700 500 900 500 1080 440 C 1260 380 1440 280 1600 240 L 1600 900 L 0 900 Z"
      :fill="c('far')"
    />
    <path
      d="M 0 380 C 200 400 380 470 600 520 L 1000 520 C 1200 480 1400 400 1600 380 L 1600 900 L 0 900 Z"
      :fill="c('mid')"
    />
    <Tree kind="round" :x="90" :y="520" :scale="0.8" leaves="near" />
    <Tree kind="round" :x="1490" :y="510" :scale="0.85" leaves="near" />
    <Tree kind="round" :x="1330" :y="470" :scale="0.55" leaves="green-2" />
    <path
      d="M 0 560 C 300 540 600 552 900 545 C 1200 538 1400 548 1600 542 L 1600 900 L 0 900 Z"
      :fill="c('near')"
    />
    <!-- the brook -->
    <path
      d="M 0 572 C 300 556 620 566 900 560 C 1200 554 1420 562 1600 556 L 1600 590 C 1400 598 1180 588 900 596 C 600 604 300 592 0 604 Z"
      :fill="c('water')"
    />
    <path
      d="M 120 580 L 200 578 M 520 584 L 600 582 M 980 576 L 1060 575 M 1360 574 L 1440 573"
      :stroke="c('foam')"
      stroke-width="4"
      stroke-linecap="round"
      opacity="0.6"
    />
    <!-- brookside rushes -->
    <g :stroke="c('green-2')" stroke-width="6" stroke-linecap="round" fill="none">
      <path v-for="(r, i) in rushes" :key="i" :d="r" />
    </g>
    <g :fill="c('wood-2')">
      <ellipse v-for="(r, i) in rushHeads" :key="i" :cx="r[0]" :cy="r[1]" rx="6" ry="16" />
    </g>
    <!-- evening dims the glen -->
    <rect class="cp-day" width="1600" height="900" :fill="c('night')" opacity="0.12" />

    <!-- Lizzie -->
    <Figure
      part="lizzie"
      :x="300"
      :y="660"
      :scale="0.84"
      robe="cloth-b"
      trim="cloth-c"
      hair="long"
      hair-color="gold-2"
      :look="0.5"
      mood="neutral"
      mood-to="sad"
    />

    <!-- Laura -->
    <Figure
      part="laura"
      :x="640"
      :y="660"
      :scale="0.84"
      robe="cloth-a"
      trim="cloth-c"
      hair="long"
      hair-color="gold"
      :look="0.6"
      mood="neutral"
      mood-to="happy"
    />

    <!-- the goblin men, trooping in with their fruit -->
    <KitPlace
      v-for="(g, i) in goblins"
      :key="g.kind"
      :part="`goblin-${i}`"
      :x="g.x"
      :y="664"
      :scale="0.56"
    >
      <Figure
        :part="`gob-fig-${i}`"
        body="tunic"
        :robe="g.robe"
        legs="ink"
        :skin="g.fur"
        :skin2="g.fur"
        hair="bald"
        :arm-l="38"
        :arm-r="-38"
      />
      <!-- animal heads over the man's -->
      <g transform="translate(0 -262)">
        <template v-if="g.kind === 'cat'">
          <path d="M -58 -24 L -50 -86 L -12 -54 Z M 58 -24 L 50 -86 L 12 -54 Z" :fill="c(g.fur)" />
          <path d="M -48 -34 L -46 -70 L -24 -52 Z M 48 -34 L 46 -70 L 24 -52 Z" :fill="c('pink')" />
          <ellipse cx="0" cy="0" rx="66" ry="58" :fill="c(g.fur)" />
          <ellipse cx="0" cy="22" rx="30" ry="20" :fill="c('cloth-c')" />
          <path d="M -8 10 L 8 10 L 0 20 Z" :fill="c('pink')" />
          <path
            d="M -24 24 L -70 16 M -24 30 L -70 34 M 24 24 L 70 16 M 24 30 L 70 34"
            :stroke="c('ink')"
            stroke-width="3"
            opacity="0.6"
          />
          <ellipse cx="-24" cy="-10" rx="9" ry="12" :fill="c('green-3')" />
          <ellipse cx="24" cy="-10" rx="9" ry="12" :fill="c('green-3')" />
          <rect x="-26" y="-20" width="4" height="20" rx="2" :fill="c('ink')" />
          <rect x="22" y="-20" width="4" height="20" rx="2" :fill="c('ink')" />
        </template>
        <template v-else-if="g.kind === 'rat'">
          <circle cx="-46" cy="-48" r="26" :fill="c(g.fur)" />
          <circle cx="46" cy="-48" r="26" :fill="c(g.fur)" />
          <circle cx="-46" cy="-48" r="15" :fill="c('pink')" />
          <circle cx="46" cy="-48" r="15" :fill="c('pink')" />
          <path d="M -56 -10 C -56 -50 56 -50 56 -10 C 56 20 20 50 0 66 C -20 50 -56 20 -56 -10 Z" :fill="c(g.fur)" />
          <circle cx="0" cy="64" r="8" :fill="c('pink')" />
          <path d="M -10 52 L -50 46 M -10 58 L -48 64 M 10 52 L 50 46 M 10 58 L 48 64" :stroke="c('ink')" stroke-width="3" opacity="0.5" />
          <circle cx="-20" cy="-4" r="8" :fill="c('ink')" />
          <circle cx="20" cy="-4" r="8" :fill="c('ink')" />
        </template>
        <template v-else-if="g.kind === 'wombat'">
          <circle cx="-48" cy="-40" r="16" :fill="c(g.fur)" />
          <circle cx="48" cy="-40" r="16" :fill="c(g.fur)" />
          <ellipse cx="0" cy="0" rx="68" ry="60" :fill="c(g.fur)" />
          <ellipse cx="0" cy="22" rx="28" ry="20" :fill="c('ink')" opacity="0.75" />
          <circle cx="-26" cy="-12" r="7" :fill="c('ink')" />
          <circle cx="26" cy="-12" r="7" :fill="c('ink')" />
        </template>
        <template v-else>
          <!-- ratel: dark face, a pale band over the crown -->
          <circle cx="-50" cy="-30" r="14" :fill="c('ink')" />
          <circle cx="50" cy="-30" r="14" :fill="c('ink')" />
          <ellipse cx="0" cy="4" rx="62" ry="56" :fill="c('ink')" />
          <path d="M -60 -6 C -50 -60 50 -60 60 -6 C 40 -30 -40 -30 -60 -6 Z" :fill="c('stone-3')" />
          <ellipse cx="0" cy="34" rx="14" ry="10" :fill="c('stone-2')" />
          <circle cx="-22" cy="4" r="7" :fill="c('highlight')" />
          <circle cx="22" cy="4" r="7" :fill="c('highlight')" />
        </template>
      </g>
      <!-- the plate of fruit, carried in both hands -->
      <g transform="translate(0 -112)">
        <ellipse cx="0" cy="8" rx="122" ry="20" :fill="c(g.plate)" />
        <circle
          v-for="(f, j) in g.fruit"
          :key="j"
          :cx="f[0]"
          :cy="f[1]"
          :r="f[2]"
          :fill="c(f[3] as string)"
        />
        <ellipse cx="0" cy="12" rx="122" ry="14" :fill="c(g.plate)" />
      </g>
    </KitPlace>

    <!-- the golden lock, clipped and traded -->
    <KitPlace part="curl" :x="712" :y="406">
      <path
        d="M 0 -18 C 14 -18 16 -2 6 2 C -4 6 -10 -4 -2 -8 M 2 2 C 0 14 -12 18 -16 10"
        fill="none"
        :stroke="c('gold')"
        stroke-width="7"
        stroke-linecap="round"
      />
    </KitPlace>
    <!-- the goblin's golden fruit -->
    <KitPlace part="peach" :x="860" :y="560">
      <circle r="22" :fill="c('gold')" />
      <path d="M 0 -20 C -4 -6 -4 8 0 20" fill="none" :stroke="c('autumn-2')" stroke-width="3" opacity="0.6" />
      <path d="M 2 -20 C 10 -34 24 -32 26 -26 C 18 -20 8 -20 2 -20 Z" :fill="c('green')" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, SceneStage, Tree, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const stars = [
  [180, 90],
  [420, 160],
  [760, 70],
  [980, 190],
  [1420, 110],
  [1300, 260],
]
const rushes = [
  'M 40 620 C 44 580 40 550 30 520',
  'M 60 622 C 62 590 70 560 80 530',
  'M 470 616 C 474 590 470 560 462 536',
  'M 486 616 C 490 586 498 562 508 540',
  'M 1150 610 C 1154 580 1148 556 1140 530',
  'M 1170 610 C 1172 582 1180 560 1190 536',
  'M 1540 606 C 1544 578 1540 552 1532 528',
  'M 1560 606 C 1562 580 1570 556 1580 534',
]
const rushHeads = [
  [30, 518],
  [462, 534],
  [1140, 528],
  [1532, 526],
]
type Fruit = [number, number, number, string]
const goblins: {
  kind: string
  x: number
  robe: string
  fur: string
  plate: string
  fruit: Fruit[]
}[] = [
  {
    kind: 'cat',
    x: 900,
    robe: 'cloth-d',
    fur: 'autumn',
    plate: 'gold-2',
    fruit: [
      [-70, -8, 18, 'red'],
      [-30, -14, 20, 'gold'],
      [14, -10, 18, 'cloth-d'],
      [54, -8, 16, 'red'],
    ],
  },
  {
    kind: 'rat',
    x: 1080,
    robe: 'green-2',
    fur: 'stone-2',
    plate: 'metal-2',
    fruit: [
      [-60, -6, 16, 'cloth-d'],
      [-40, -10, 16, 'cloth-d'],
      [-50, -24, 16, 'cloth-d'],
      [10, -10, 20, 'autumn'],
      [56, -8, 18, 'red'],
    ],
  },
  {
    kind: 'wombat',
    x: 1250,
    robe: 'cloth-b',
    fur: 'wood',
    plate: 'wood-3',
    fruit: [
      [-56, -10, 20, 'green-3'],
      [-14, -12, 20, 'gold'],
      [30, -8, 18, 'red'],
      [64, -6, 14, 'red'],
    ],
  },
  {
    kind: 'ratel',
    x: 1420,
    robe: 'cloth-a',
    fur: 'ink',
    plate: 'gold-2',
    fruit: [
      [-58, -8, 16, 'red'],
      [-24, -12, 20, 'autumn'],
      [18, -12, 20, 'green-3'],
      [58, -8, 16, 'cloth-d'],
    ],
  },
]

function build({ tl, p, establish, bob, blink }: SceneApi) {
  establish()
  tl.set(p('curl'), { opacity: 0 }, 0)
  tl.set(p('peach'), { opacity: 0 }, 0)

  // the goblins come trooping down the glen
  goblins.forEach((g, i) => {
    tl.from(
      p(`goblin-${i}`),
      { x: g.x + 760, duration: 1.0 + i * 0.08, ease: 'power1.out' },
      0
    )
    bob(p(`gob-fig-${i}`, 'pose'), 0, 1.0 + i * 0.08, 5, 0.22)
  })

  // Lizzie stops her ears, shuts her eyes and shrinks away
  tl.to(p('lizzie', 'arm-l'), { rotation: 172, duration: 0.3, ease: 'power2.out' }, 0.55)
  tl.to(p('lizzie', 'arm-r'), { rotation: -172, duration: 0.3, ease: 'power2.out' }, 0.55)
  tl.to(p('lizzie', 'eyes'), { scaleY: 0.1, duration: 0.12 }, 0.65)
  tl.to(p('lizzie', 'face'), { opacity: 0, duration: 0.15 }, 0.65)
  tl.to(p('lizzie', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.65)
  tl.to(p('lizzie'), { x: 230, duration: 0.5, ease: 'power2.out' }, 0.75)
  tl.to(p('lizzie', 'pose'), { rotation: -8, duration: 0.4 }, 0.8)

  // Laura clips a golden lock…
  tl.to(p('laura', 'eyes'), { x: 10, duration: 0.2 }, 0.8)
  tl.to(p('laura', 'arm-r'), { rotation: -165, duration: 0.3, ease: 'power2.out' }, 1.0)
  tl.to(p('laura', 'head'), { rotation: 8, duration: 0.25 }, 1.05)
  tl.to(p('curl'), { opacity: 1, duration: 0.1 }, 1.35)
  // …and holds it out to the cat-faced goblin
  tl.to(p('laura', 'arm-r'), { rotation: -80, duration: 0.3, ease: 'power2.inOut' }, 1.5)
  tl.to(p('laura', 'head'), { rotation: 0, duration: 0.25 }, 1.5)
  tl.to(p('curl'), { x: 772, y: 504, duration: 0.3, ease: 'power2.inOut' }, 1.5)
  tl.to(p('goblin-0'), { x: 860, duration: 0.3, ease: 'power2.out' }, 1.55)

  // the trade: curl to the goblin, golden fruit to Laura
  tl.to(p('peach'), { opacity: 1, duration: 0.1 }, 1.85)
  tl.to(p('curl'), { x: 830, y: 560, duration: 0.3, ease: 'power2.inOut' }, 1.85)
  tl.to(p('curl'), { opacity: 0, duration: 0.15 }, 2.1)
  tl.to(p('peach'), { x: 772, y: 486, duration: 0.35, ease: 'power2.out' }, 1.95)
  tl.to(p('laura', 'face'), { opacity: 0, duration: 0.15 }, 2.15)
  tl.to(p('laura', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.15)
  blink('laura', 2.4)
}
</script>
