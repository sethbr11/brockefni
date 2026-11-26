<!--
  Paradise Lost, Book 1 — Satan falls headlong from heaven into the burning lake and rises on
  flaming wings as the fallen host flies in from either side. Then, on the hill beside the lake,
  he raises his arm and Pandaemonium "rose like an exhalation": a golden temple heaves up out of the ground, its
  cressets kindle, and the fallen angels shrink to the smallest forms and stream in at the door.
-->
<template>
  <SceneStage :build="build">
    <!-- Hell: "no light, but rather darkness visible" — a smoky vault lit from the lake below -->
    <defs>
      <linearGradient :id="glowId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.2" :stop-color="c('red')" stop-opacity="0" />
        <stop offset="0.55" :stop-color="c('red')" stop-opacity="0.22" />
        <stop offset="0.75" :stop-color="c('glow-2')" stop-opacity="0.4" />
      </linearGradient>
      <!-- everything above the lava's surface: he plunges below it and rises out of it -->
      <clipPath :id="surfaceId">
        <path
          d="M 0 0 L 1600 0 L 1600 770 C 1450 796 1350 744 1200 770 C 1050 796 950 744 800 770 C 650 796 550 744 400 770 C 250 796 150 744 0 770 Z"
        />
      </clipPath>
      <clipPath :id="riseId">
        <rect x="560" y="0" width="900" height="650" />
      </clipPath>
    </defs>
    <rect width="1600" height="900" :fill="c('ink')" />
    <rect width="1600" height="900" :fill="`url(#${glowId})`" />
    <path
      v-for="(d, i) in smoke"
      :key="i"
      :d="d"
      :fill="c('stone-2')"
      opacity="0.12"
    />

    <!-- heaven's light, top-left, that he falls from -->
    <KitPlace part="heaven" :x="200" :y="60">
      <circle r="320" :fill="c('glow')" opacity="0.25" />
      <circle r="190" :fill="c('highlight')" opacity="0.45" />
      <path
        d="M 40 40 C 120 60 220 30 300 80 C 240 120 120 110 40 40 Z"
        :fill="c('highlight')"
        opacity="0.8"
      />
    </KitPlace>

    <!-- the hill Mammon's crew dug for gold -->
    <path
      d="M 480 780 C 600 700 680 660 760 650 L 1260 650 C 1340 660 1420 700 1560 780 Z"
      :fill="c('wood-2')"
    />
    <path
      d="M 480 780 C 600 700 680 660 760 650 L 1260 650 C 1340 660 1420 700 1560 780"
      fill="none"
      :stroke="c('glow-2')"
      stroke-width="4"
      opacity="0.5"
    />

    <!-- Pandaemonium, rising out of the hill -->
    <g :clip-path="`url(#${riseId})`">
      <KitPlace part="palace" :x="1010" :y="650">
        <rect x="-300" y="-30" width="600" height="30" :fill="c('gold-2')" />
        <rect x="-280" y="-52" width="560" height="24" :fill="c('gold')" />
        <rect x="-262" y="-300" width="524" height="250" :fill="c('wood-2')" />
        <rect
          data-part="door"
          x="-46"
          y="-180"
          width="92"
          height="128"
          rx="46"
          :fill="c('glow')"
        />
        <g
          v-for="i in 7"
          :key="i"
          :transform="`translate(${-240 + (i - 1) * 80} 0)`"
        >
          <rect x="-18" y="-296" width="36" height="244" :fill="c('gold')" />
          <path
            d="M -8 -290 L -8 -58 M 8 -290 L 8 -58"
            :stroke="c('gold-2')"
            stroke-width="4"
          />
          <rect x="-26" y="-306" width="52" height="14" :fill="c('gold-2')" />
        </g>
        <rect x="-290" y="-334" width="580" height="30" :fill="c('gold-2')" />
        <rect x="-290" y="-366" width="580" height="34" :fill="c('gold')" />
        <rect
          v-for="i in 9"
          :key="`t${i}`"
          :x="-276 + (i - 1) * 66"
          y="-362"
          width="16"
          height="26"
          :fill="c('wood-3')"
        />
        <path d="M -312 -366 L 0 -470 L 312 -366 Z" :fill="c('gold')" />
        <path d="M -250 -376 L 0 -452 L 250 -376 Z" :fill="c('gold-2')" />
      </KitPlace>
    </g>

    <!-- "starry lamps and blazing cressets" -->
    <g
      v-for="(l, i) in lamps"
      :key="`l${i}`"
      data-part="lamp"
      :transform="`translate(${l[0]} ${l[1]})`"
    >
      <circle r="28" :fill="c('glow')" opacity="0.3" />
      <circle r="11" :fill="c('glow')" />
    </g>

    <!-- the burning lake -->
    <g data-part="lake">
      <rect x="0" y="760" width="1600" height="140" :fill="c('cloth-a')" />
      <path
        d="M 0 770 C 150 744 250 796 400 770 C 550 744 650 796 800 770 C 950 744 1050 796 1200 770 C 1350 744 1450 796 1600 770 L 1600 820 L 0 820 Z"
        :fill="c('glow-2')"
      />
      <path
        d="M 0 830 C 200 810 300 850 500 830 C 700 810 800 850 1000 830 C 1200 810 1300 850 1600 830 L 1600 900 L 0 900 Z"
        :fill="c('red')"
        opacity="0.8"
      />
    </g>
    <path
      v-for="(f, i) in flames"
      :key="`f${i}`"
      data-part="lick"
      :d="`M ${f} 790 C ${f - 26} 740 ${f + 8} 714 ${f} 672 C ${f + 44} 724 ${f + 36} 760 ${f + 26} 790 Z`"
      :fill="c(i % 2 ? 'glow' : 'glow-2')"
      opacity="0.9"
    />

    <!-- the fallen host, who fly in from either side -->
    <g v-for="side in ['l', 'r']" :key="side" :data-part="`host-${side}`">
      <Figure
        v-for="(a, i) in host.filter((h) => h[0] < 1010 === (side === 'l'))"
        :key="`a${i}`"
        part="angel"
        :x="a[0]"
        :y="a[1]"
        :scale="0.42"
        :flip="side === 'r'"
        silhouette
        wings
        :arm-r="-30"
      />
    </g>

    <g :clip-path="`url(#${surfaceId})`">
      <Figure
        part="satan"
        :x="300"
        :y="760"
        :scale="1.15"
        body="robe"
        skin="skin-2"
        robe="ink"
        trim="cloth-a"
        hair="long"
        hair-color="ink"
        wings
        wing-color="glow-2"
        mood="stern"
        :look="1"
        :arm-l="20"
      />
      <Burst part="splash" :x="300" :y="770" :scale="1.1" color="glow" />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Burst, Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()
const glowId = `cp-hell-glow-${useId()}`
const riseId = `cp-hell-rise-${useId()}`
const surfaceId = `cp-hell-surface-${useId()}`
const flames = [60, 420, 1500]
/** drifting smoke under the vault */
const smoke = [
  'M -60 220 C 80 150 260 170 360 230 C 470 190 640 210 700 280 C 520 320 160 310 -60 290 Z',
  'M 760 180 C 860 90 1080 100 1180 160 C 1300 130 1500 150 1660 210 C 1420 260 1000 250 760 180 Z',
  'M 300 470 C 400 400 640 400 740 450 C 860 420 1040 430 1120 480 C 880 520 500 510 300 470 Z',
]
/** cressets along the pediment and before the steps */
const lamps: [number, number][] = [
  [700, 284],
  [855, 230],
  [1010, 180],
  [1165, 230],
  [1320, 284],
  [690, 600],
  [1330, 600],
]
/** fallen angels on the slopes, either side of the door */
const host: [number, number][] = [
  [600, 744],
  [690, 712],
  [1330, 712],
  [1420, 744],
]

function build({ tl, p, establish, flicker, shake, pop, turn }: SceneApi) {
  tl.set(p('palace'), { y: 1130 }, 0)
  tl.set(p('lamp'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('palace', 'door'), { opacity: 0.35 }, 0)
  tl.set(p('splash'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('satan'), { x: 120, y: -300 }, 0)
  tl.set(p('satan', 'pose'), { rotation: 150 }, 0)
  establish()
  flicker(p('lick'), 0)
  flicker(p('satan', 'wing-l'), 0.1)
  flicker(p('satan', 'wing-r'), 0.15)

  // he falls headlong from heaven into the lake
  tl.to(p('satan'), { x: 300, y: 790, duration: 0.65, ease: 'power2.in' }, 0.2)
  tl.to(
    p('satan', 'pose'),
    { rotation: 190, duration: 0.65, ease: 'sine.in' },
    0.2
  )
  tl.to(p('heaven'), { opacity: 0.4, duration: 0.65 }, 0.2)
  // short pop, so it is done before the fade-out begins
  pop(p('splash'), 0.78, 0.15)
  shake(0.85, 18)
  tl.to(p('satan'), { y: 1000, duration: 0.12, ease: 'power2.in' }, 0.85)
  tl.to(p('splash'), { opacity: 0, scale: 1.5, duration: 0.2 }, 0.95)

  // he rises from the lake on burning wings as the host flies in
  tl.set(p('satan', 'pose'), { rotation: 0 }, 1.0)
  tl.set(p('satan'), { y: 1300 }, 1.0)
  tl.to(p('satan'), { y: 760, duration: 0.5, ease: 'back.out(1.3)' }, 1.05)
  tl.from(
    p('host-l'),
    { x: '-=800', y: '-=220', duration: 0.6, ease: 'power2.out' },
    1.05
  )
  tl.from(
    p('host-r'),
    { x: '+=800', y: '-=220', duration: 0.6, ease: 'power2.out' },
    1.1
  )

  // Satan commands
  turn(p('satan', 'arm-r'), 1.6, -150, 0.4, 'back.out(1.6)')
  turn(p('angel', 'arm-r'), 1.7, -150, 0.3, 'back.out(1.6)')

  // the fabric rises like an exhalation
  tl.to(p('palace'), { y: 650, duration: 1.1, ease: 'power2.out' }, 1.85)
  shake(1.9, 8)
  shake(2.35, 5)

  // the cressets kindle and the door glows
  tl.to(
    p('lamp'),
    {
      scale: 1,
      opacity: 1,
      duration: 0.3,
      stagger: 0.06,
      ease: 'back.out(2.2)',
    },
    2.9
  )
  tl.to(p('palace', 'door'), { opacity: 1, duration: 0.3 }, 3.0)

  // the host shrinks to the smallest forms and streams in at the door
  tl.to(
    p('angel'),
    {
      x: 1010,
      y: 600,
      scale: 0.12,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.in',
    },
    3.2
  )
}
</script>
