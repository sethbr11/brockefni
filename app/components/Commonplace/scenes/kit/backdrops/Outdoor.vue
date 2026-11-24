<template>
  <g v-for="m in modes" :key="m" :class="cls(m)">
    <g data-part="sky">
      <rect
        width="1600"
        height="900"
        :fill="c(m === 'night' ? 'night' : 'sky')"
      />
      <ellipse
        cx="800"
        cy="760"
        rx="1200"
        ry="420"
        :fill="c(m === 'night' ? 'night-2' : 'sky-2')"
        opacity="0.9"
      />
      <ellipse
        cx="800"
        cy="820"
        rx="900"
        ry="300"
        :fill="c(m === 'night' ? 'night-2' : 'sky-2')"
      />
      <g v-if="m === 'night'" data-part="stars">
        <circle
          v-for="(s, i) in stars"
          :key="i"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          :fill="c('star')"
          :opacity="s.o"
        />
      </g>
      <g
        v-if="m === 'night'"
        data-part="moon"
        data-pivot
        :transform="`translate(${cel[0]} ${cel[1]})`"
      >
        <circle r="110" :fill="c('moon')" opacity="0.12" />
        <circle r="64" :fill="c('moon')" />
        <circle cx="-18" cy="-14" r="12" :fill="c('ink')" opacity="0.06" />
        <circle cx="20" cy="18" r="8" :fill="c('ink')" opacity="0.06" />
      </g>
      <g
        v-else
        data-part="sun"
        data-pivot
        :transform="`translate(${cel[0]} ${cel[1]})`"
      >
        <circle r="150" :fill="c('sun')" opacity="0.12" />
        <circle r="120" :fill="c('sun')" opacity="0.2" />
        <path
          v-for="i in 12"
          :key="i"
          d="M -9 -96 L 0 -134 L 9 -96 Z"
          :fill="c('sun')"
          opacity="0.55"
          :transform="`rotate(${i * 30})`"
        />
        <circle r="72" :fill="c('sun')" />
      </g>
      <g
        v-if="m === 'day'"
        data-part="clouds"
        :fill="c('highlight')"
        opacity="0.85"
      >
        <path :d="cloud" transform="translate(300 170)" />
        <path :d="cloud" transform="translate(800 110) scale(0.7)" />
        <path :d="cloud" transform="translate(1480 320) scale(0.6)" />
      </g>
    </g>

    <!-- hills / night-sky -->
    <g v-if="variant === 'hills' || variant === 'night-sky'">
      <path
        d="M 0 560 C 200 470 380 500 560 540 C 760 585 900 480 1120 470 C 1320 460 1460 520 1600 500 L 1600 900 L 0 900 Z"
        v-bind="layer(0, m)"
      />
      <path
        d="M 0 650 C 180 600 360 610 520 640 C 720 680 880 600 1080 590 C 1280 580 1440 640 1600 630 L 1600 900 L 0 900 Z"
        v-bind="layer(1, m)"
      />
      <path
        d="M 0 760 C 240 700 480 720 700 750 C 960 785 1200 700 1600 730 L 1600 900 L 0 900 Z"
        v-bind="layer(2, m)"
      />
    </g>

    <!-- sea -->
    <g v-if="variant === 'sea'">
      <rect
        y="540"
        width="1600"
        height="360"
        :fill="c(m === 'night' ? 'night-2' : 'water')"
      />
      <rect
        v-if="m === 'night'"
        y="540"
        width="1600"
        height="360"
        :fill="c('ink')"
        opacity="0.25"
      />
      <rect
        y="540"
        width="1600"
        height="10"
        :fill="c(m === 'night' ? 'moon' : 'water-2')"
        opacity="0.5"
      />
      <rect
        x="1190"
        y="550"
        width="120"
        height="350"
        :fill="c(m === 'night' ? 'moon' : 'sun')"
        :opacity="m === 'night' ? 0.1 : 0.14"
        :transform="`translate(${cel[0] - 1250} 0)`"
      />
      <g
        v-for="(row, i) in waveRows"
        :key="i"
        :data-part="`waves-${i + 1}`"
        data-pivot
      >
        <path
          :d="row.d"
          fill="none"
          :stroke="c(m === 'night' ? 'water-2' : 'foam')"
          :stroke-width="row.w"
          stroke-linecap="round"
          :opacity="row.o"
        />
      </g>
    </g>

    <!-- forest -->
    <g v-if="variant === 'forest'">
      <path
        d="M 0 600 C 300 560 700 590 1000 570 C 1250 555 1450 580 1600 570 L 1600 900 L 0 900 Z"
        v-bind="layer(0, m)"
      />
      <g data-part="trees">
        <template v-if="season === 'autumn'">
          <g v-for="(row, k) in [roundFar, roundMid]" :key="k">
            <g v-for="(t, i) in row" :key="i">
              <rect
                :x="t.x - t.w / 2"
                :y="t.base - t.h"
                :width="t.w"
                :height="t.h"
                :fill="c(m === 'night' ? 'ink' : 'wood-2')"
                :opacity="m === 'night' ? 0.6 : 1"
              />
              <circle
                :cx="t.x"
                :cy="t.base - t.h"
                :r="t.r"
                v-bind="foliage(k, m)"
              />
            </g>
          </g>
        </template>
        <template v-else>
          <path
            v-for="(t, i) in pinesFar"
            :key="`f${i}`"
            :d="t"
            v-bind="foliage(0, m)"
          />
          <path
            v-for="(t, i) in pinesMid"
            :key="`m${i}`"
            :d="t"
            v-bind="foliage(1, m)"
          />
          <!-- snow on the boughs -->
          <template v-if="season === 'winter'">
            <path
              v-for="(t, i) in pineSnow"
              :key="`s${i}`"
              :d="t"
              :fill="c('snow')"
              :opacity="m === 'night' ? 0.55 : 0.95"
            />
          </template>
        </template>
      </g>
      <path
        d="M 0 770 C 300 740 600 760 900 750 C 1200 740 1400 760 1600 750 L 1600 900 L 0 900 Z"
        v-bind="layer(2, m)"
      />
    </g>

    <!-- city: a far skyline and a near row of brick townhouses on a pavement (floor ~780) -->
    <g v-if="variant === 'city'">
      <g v-if="skyline" data-part="skyline">
        <rect
          v-for="(b, i) in skylineBlocks"
          :key="i"
          :x="b.x"
          :y="b.y"
          :width="b.w"
          :height="900 - b.y"
          v-bind="layer(0, m)"
        />
      </g>
      <g data-part="buildings">
        <g v-for="(h, i) in houses" :key="i" :transform="`translate(${h.x} 0)`">
          <rect
            :y="h.top"
            :width="h.w"
            :height="780 - h.top"
            :fill="c(h.brick)"
          />
          <rect
            v-if="m === 'night'"
            :y="h.top"
            :width="h.w"
            :height="780 - h.top"
            :fill="c('ink')"
            opacity="0.45"
          />
          <rect
            x="-8"
            :y="h.top - 18"
            :width="h.w + 16"
            height="22"
            :fill="c(m === 'night' ? 'stone-2' : 'stone')"
          />
          <g data-part="windows">
            <g v-for="(w, j) in h.windows" :key="j">
              <rect
                :x="w.x - 6"
                :y="w.y - 6"
                width="72"
                height="102"
                :fill="c('stone-3')"
                :opacity="m === 'night' ? 0.35 : 1"
              />
              <rect
                :x="w.x"
                :y="w.y"
                width="60"
                height="90"
                :fill="
                  c(m === 'night' ? (w.lit ? 'glow' : 'night-2') : 'sky-2')
                "
                :opacity="m === 'night' && w.lit ? 0.85 : 1"
              />
              <path
                :d="`M ${w.x + 30} ${w.y} L ${w.x + 30} ${w.y + 90} M ${w.x} ${w.y + 45} L ${w.x + 60} ${w.y + 45}`"
                :stroke="c('stone-3')"
                stroke-width="5"
                :opacity="m === 'night' ? 0.5 : 1"
              />
            </g>
          </g>
          <!-- front door + steps -->
          <rect
            :x="h.door - 50"
            y="550"
            width="100"
            height="210"
            :fill="c('stone-3')"
            :opacity="m === 'night' ? 0.35 : 1"
          />
          <rect
            :x="h.door - 42"
            y="558"
            width="84"
            height="202"
            rx="6"
            :fill="c(h.doorColor)"
            :opacity="m === 'night' ? 0.7 : 1"
          />
          <rect
            :x="h.door - 50"
            y="760"
            width="100"
            height="20"
            :fill="c('stone-2')"
          />
        </g>
      </g>
      <rect
        y="780"
        width="1600"
        height="40"
        :fill="c(m === 'night' ? 'stone-2' : 'stone')"
      />
      <path
        v-for="x in 16"
        :key="x"
        :d="`M ${x * 100 - 20} 780 L ${x * 100 - 40} 820`"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.15"
      />
      <rect
        y="820"
        width="1600"
        height="80"
        :fill="c(m === 'night' ? 'ink' : 'stone-2')"
        :opacity="m === 'night' ? 0.85 : 1"
      />
    </g>

    <!-- river: hills with a river across the middle ground (near bank ~840, wading ~760) -->
    <g v-if="variant === 'river'">
      <path
        d="M 0 540 C 200 470 380 500 560 520 C 760 545 900 470 1120 460 C 1320 450 1460 500 1600 490 L 1600 900 L 0 900 Z"
        v-bind="layer(0, m)"
      />
      <path
        d="M 0 640 C 240 600 480 615 700 635 C 960 655 1200 600 1600 620 L 1600 900 L 0 900 Z"
        v-bind="layer(1, m)"
      />
      <g data-part="river">
        <path
          d="M 0 680 C 300 665 600 690 900 680 C 1200 670 1400 685 1600 678 L 1600 800 C 1300 810 1000 790 700 805 C 400 815 200 798 0 806 Z"
          :fill="c(m === 'night' ? 'night-2' : 'water')"
        />
        <g data-part="ripples" data-pivot>
          <path
            v-for="(r, i) in ripples"
            :key="i"
            :d="r"
            fill="none"
            :stroke="c(m === 'night' ? 'water-2' : 'foam')"
            stroke-width="5"
            stroke-linecap="round"
            opacity="0.6"
          />
        </g>
      </g>
      <path
        d="M 0 800 C 300 790 600 812 900 800 C 1200 790 1400 806 1600 798 L 1600 900 L 0 900 Z"
        v-bind="layer(2, m)"
      />
    </g>

    <!-- mountains: granite peaks with snowcaps, pines on the slopes, slab ground (~780) -->
    <g v-if="variant === 'mountains'">
      <path
        d="M 0 600 L 180 360 L 300 470 L 520 200 L 700 430 L 860 300 L 1060 520 L 1260 240 L 1440 440 L 1600 360 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'night-2' : 'stone-2')"
      />
      <path
        d="M 520 200 L 580 275 L 550 268 L 520 300 L 490 262 L 462 272 Z M 1260 240 L 1314 310 L 1282 300 L 1256 330 L 1230 296 L 1206 306 Z M 180 360 L 220 414 L 196 408 L 176 430 L 150 400 Z"
        :fill="c('snow')"
        :opacity="m === 'night' ? 0.6 : 1"
      />
      <path
        d="M 0 640 L 240 500 L 420 600 L 640 470 L 860 620 L 1100 500 L 1340 610 L 1600 520 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'ink' : 'stone')"
        :opacity="m === 'night' ? 0.55 : 1"
      />
      <g data-part="trees">
        <path
          v-for="(t, i) in slopePines"
          :key="i"
          :d="t"
          v-bind="foliage(1, m)"
        />
      </g>
      <path
        d="M 0 770 C 200 740 420 760 640 750 L 760 742 C 980 730 1200 760 1600 740 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'stone-2' : 'stone-3')"
      />
      <path
        d="M 120 820 L 380 800 M 700 840 L 980 816 M 1200 860 L 1500 830"
        :stroke="c('ink')"
        stroke-width="4"
        stroke-linecap="round"
        opacity="0.15"
      />
    </g>

    <!-- savanna: flat golden grassland, distant acacias (~780) -->
    <g v-if="variant === 'savanna'">
      <path
        d="M 0 600 C 400 590 800 606 1200 596 C 1400 592 1500 598 1600 596 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'ink' : 'green-5')"
        :opacity="m === 'night' ? 0.35 : 1"
      />
      <g
        v-for="(a, i) in acacias"
        :key="i"
        :transform="`translate(${a[0]} 600) scale(${a[1]})`"
      >
        <path
          d="M -4 0 L -2 -60 L -30 -96 M -2 -60 L 26 -100"
          fill="none"
          :stroke="c(m === 'night' ? 'ink' : 'wood-2')"
          stroke-width="8"
          stroke-linecap="round"
        />
        <ellipse
          cx="0"
          cy="-104"
          rx="90"
          ry="18"
          :fill="c(m === 'night' ? 'ink' : 'green-4')"
          :opacity="m === 'night' ? 0.6 : 1"
        />
      </g>
      <path
        d="M 0 680 C 300 660 700 680 1000 668 C 1300 658 1500 676 1600 670 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'ink' : 'wood-3')"
        :opacity="m === 'night' ? 0.55 : 1"
      />
      <path
        d="M 0 770 C 400 750 900 772 1600 755 L 1600 900 L 0 900 Z"
        :fill="c(m === 'night' ? 'ink' : 'gold')"
        :opacity="m === 'night' ? 0.75 : 1"
      />
      <path
        :d="grassTufts"
        fill="none"
        :stroke="c(m === 'night' ? 'ink' : 'gold-2')"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>

    <!-- garden -->
    <g v-if="variant === 'garden'">
      <path
        d="M 0 600 C 300 560 600 590 900 560 C 1200 540 1400 580 1600 560 L 1600 900 L 0 900 Z"
        v-bind="layer(0, m)"
      />
      <g
        v-for="(t, i) in [180, 520, 1080, 1420]"
        :key="i"
        :transform="`translate(${t} 600)`"
      >
        <rect
          x="-8"
          y="-90"
          width="16"
          height="90"
          :fill="c(m === 'night' ? 'ink' : 'wood-2')"
        />
        <circle cx="0" cy="-120" r="62" v-bind="layer(1, m)" />
      </g>
      <rect
        x="0"
        y="640"
        width="1600"
        height="90"
        rx="40"
        v-bind="layer(2, m)"
      />
      <circle
        v-for="(f, i) in flowers"
        :key="i"
        :cx="f.x"
        :cy="f.y"
        r="9"
        :fill="c(f.c)"
        :opacity="m === 'night' ? 0.55 : 1"
      />
      <path d="M 0 730 L 1600 730 L 1600 900 L 0 900 Z" v-bind="layer(1, m)" />
      <path
        d="M 560 900 C 680 820 740 760 800 730 C 860 760 920 820 1040 900 Z"
        :fill="c(m === 'night' ? 'stone-2' : 'paper-2')"
        :opacity="m === 'night' ? 0.5 : 0.9"
      />
    </g>
  </g>
</template>

<script setup lang="ts">
import { c, rng } from '../util'
import { cloud, stars } from './shared'
import { useBackdropTime, type Time } from './useBackdropTime'

export type Season = 'summer' | 'autumn' | 'winter'
export type OutdoorVariant =
  | 'night-sky'
  | 'hills'
  | 'sea'
  | 'forest'
  | 'garden'
  | 'city'
  | 'river'
  | 'mountains'
  | 'savanna'

const props = withDefaults(
  defineProps<{
    variant: OutdoorVariant
    time?: Time
    night?: boolean
    celestial?: [number, number]
    /** recolours ground and foliage: autumn = gold leaves, winter = snow on the ground and the pines */
    season?: Season
    /** city: the far block skyline (false for pre-1900 towns) */
    skyline?: boolean
  }>(),
  {
    time: 'auto',
    night: false,
    celestial: () => [1250, 185],
    season: 'summer',
    skyline: true,
  }
)

const { modes, cls, cel } = useBackdropTime(props)

const GROUND: Record<Season, readonly string[]> = {
  summer: ['far', 'mid', 'near'],
  autumn: ['far', 'green-5', 'wood-3'],
  winter: ['far', 'snow-2', 'snow'],
}
const LEAVES: Record<Season, readonly string[]> = {
  summer: ['far', 'mid'],
  autumn: ['autumn-2', 'autumn'],
  winter: ['green-4', 'green-2'],
}

/** landscape layer i (0 far → 2 near): day tones, or washes over the night sky (snow stays pale) */
function layer(i: number, m: string) {
  if (m === 'night')
    return props.season === 'winter' && i > 0
      ? { fill: c('snow-2'), opacity: [0, 0.45, 0.7][i] }
      : { fill: c('ink'), opacity: [0.3, 0.52, 0.78][i] }
  return { fill: c(GROUND[props.season][i]) }
}
/** tree layer i (0 far, 1 mid) */
function foliage(i: number, m: string) {
  if (m === 'night') return { fill: c('ink'), opacity: [0.3, 0.52][i] }
  return { fill: c(LEAVES[props.season][i]) }
}

const waveRows = [540, 600, 680, 780].map((y, i) => {
  const step = 60 + i * 30
  let d = ''
  for (let x = -40 - i * 23; x < 1640; x += step * 2.2)
    d += `M ${x} ${y + 20 + i * 8} q ${step / 2} ${-12 - i * 4} ${step} 0 `
  return { d, w: 4 + i * 2, o: 0.35 + i * 0.15 }
})

const pinesFar = Array.from({ length: 22 }, (_, i) => {
  const x = i * 78 - 20
  const h = 150 + ((i * 53) % 90)
  return `M ${x - 44} 610 L ${x} ${610 - h} L ${x + 44} 610 Z`
})
const pinesMid = Array.from({ length: 12 }, (_, i) => {
  const x = i * 150 + 30
  const h = 260 + ((i * 71) % 100)
  return `M ${x - 70} 780 L ${x - 30} ${780 - h * 0.55} L ${x - 50} ${780 - h * 0.55} L ${x} ${780 - h} L ${x + 50} ${780 - h * 0.55} L ${x + 30} ${780 - h * 0.55} L ${x + 70} 780 Z`
})

const pineSnow = Array.from({ length: 12 }, (_, i) => {
  const x = i * 150 + 30
  const h = 260 + ((i * 71) % 100)
  const t = 780 - h
  return `M ${x} ${t} L ${x + 24} ${t + h * 0.12} L ${x + 8} ${t + h * 0.1} L ${x} ${t + h * 0.14} L ${x - 10} ${t + h * 0.1} L ${x - 24} ${t + h * 0.12} Z`
})
const roundFar = Array.from({ length: 16 }, (_, i) => ({
  x: i * 104 - 10,
  base: 610,
  h: 110 + ((i * 37) % 60),
  r: 56 + ((i * 13) % 20),
  w: 10,
}))
const roundMid = Array.from({ length: 9 }, (_, i) => ({
  x: i * 200 + 40,
  base: 780,
  h: 200 + ((i * 59) % 90),
  r: 96 + ((i * 17) % 30),
  w: 18,
}))

/* city */
const sk = rng(21)
const skylineBlocks = Array.from({ length: 18 }, (_, i) => ({
  x: i * 92 - 20,
  w: 70 + sk() * 50,
  y: 130 + sk() * 170,
}))
const BRICKS = ['brick', 'brick-2', 'brick', 'stone-2', 'brick-2']
const DOORS = ['ink', 'green-2', 'cloth-b', 'wood-2', 'cloth-a']
const houses = [0, 320, 640, 960, 1280].map((x, i) => {
  const w = 320
  const top = 260 + ((i * 47) % 3) * 40
  const windows: { x: number; y: number; lit: boolean }[] = []
  for (let y = top + 50; y + 90 < 600; y += 150)
    for (const wx of [50, 210]) windows.push({ x: wx, y, lit: sk() > 0.35 })
  return {
    x,
    w,
    top,
    windows,
    brick: BRICKS[i]!,
    door: 160,
    doorColor: DOORS[i]!,
  }
})

/* river */
const ripples = Array.from({ length: 14 }, (_, i) => {
  const x = (i * 131) % 1600
  const y = 700 + ((i * 37) % 90)
  return `M ${x} ${y} q 30 -8 60 0`
})

/* mountains */
const slopePines = Array.from({ length: 14 }, (_, i) => {
  const x = i * 120 + 20
  const base = 700 + ((i * 29) % 40)
  const h = 120 + ((i * 43) % 70)
  return `M ${x - 34} ${base} L ${x} ${base - h} L ${x + 34} ${base} Z`
})

/* savanna */
const acacias: [number, number][] = [
  [260, 0.9],
  [880, 0.6],
  [1380, 1.1],
]
const grassTufts = Array.from({ length: 40 }, (_, i) => {
  const x = (i * 83) % 1600
  const y = 790 + ((i * 47) % 100)
  return `M ${x} ${y} l -8 -22 M ${x} ${y} l 2 -28 M ${x} ${y} l 10 -20`
}).join(' ')

const fr = rng(3)
const flowers = Array.from({ length: 34 }, () => ({
  x: fr() * 1600,
  y: 650 + fr() * 70,
  c: ['red', 'highlight', 'gold', 'cloth-d'][Math.floor(fr() * 4)]!,
}))
</script>
