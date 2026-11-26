<!--
  Achebe, An Image of Africa — a toy theatre. An 1890s river steamer chugs up the painted river
  past flats of dark, menacing jungle: Conrad's Africa as a backdrop. The flats fly up out of
  sight and behind them is a sunlit river town going about its day: a market, fishermen casting
  from a dugout, children playing at the water's edge. The passengers on deck keep staring
  straight ahead and never see any of it. The flats are shadowy foliage only: no faces, no people.
-->
<template>
  <SceneStage :build="build">
    <!-- the room the toy theatre stands in -->
    <rect width="1600" height="900" :fill="c('wood-2')" />
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.35" />
    <rect y="680" width="1600" height="220" :fill="c('wood')" />
    <rect y="672" width="1600" height="14" :fill="c('wood-3')" />

    <clipPath id="achebe-opening">
      <rect x="220" y="120" width="1160" height="480" />
    </clipPath>
    <g clip-path="url(#achebe-opening)">
      <!-- the sunlit far bank -->
      <rect x="220" y="100" width="1160" height="500" :fill="c('sky')" />
      <Celestial :x="1240" :y="200" :scale="0.8" />
      <path
        d="M 200 380 C 360 330 520 360 700 340 C 900 318 1100 350 1400 330 L 1400 500 L 200 500 Z"
        :fill="c('far')"
      />
      <path
        d="M 200 440 C 400 420 600 432 800 424 C 1000 416 1200 430 1400 420 L 1400 500 L 200 500 Z"
        :fill="c('mid')"
      />
      <Tree kind="round" :x="690" :y="486" :scale="0.46" />
      <!-- houses: mud walls under thatch -->
      <g v-for="h in houses" :key="h.x" :transform="`translate(${h.x} 486)`">
        <rect x="-62" y="-80" width="124" height="80" :fill="c('wood-3')" />
        <rect x="-62" y="-80" width="124" height="80" :fill="c('ink')" opacity="0.06" />
        <rect x="-14" y="-52" width="28" height="52" :fill="c('wood-2')" />
        <path d="M -84 -74 L 0 -140 L 84 -74 Z" :fill="c('gold-2')" />
        <path
          d="M -60 -80 L -12 -126 M -30 -78 L 6 -116 M 0 -78 L 26 -106 M 32 -80 L 50 -96"
          :stroke="c('ink')"
          stroke-width="3"
          opacity="0.2"
        />
      </g>
      <!-- market stalls -->
      <g v-for="m in stalls" :key="m.x" :transform="`translate(${m.x} 486)`">
        <path d="M -60 0 L -60 -96 M 60 0 L 60 -96" :stroke="c('wood-2')" stroke-width="6" />
        <path d="M -76 -96 L 76 -96 L 64 -122 L -64 -122 Z" :fill="c(m.cloth)" />
        <rect x="-56" y="-34" width="112" height="10" :fill="c('wood')" />
        <circle v-for="(g, i) in m.goods" :key="i" :cx="-40 + i * 20" cy="-42" r="9" :fill="c(g)" />
      </g>
      <!-- the bank -->
      <path
        d="M 200 478 C 400 470 600 482 800 474 C 1000 468 1200 480 1400 472 L 1400 510 L 200 510 Z"
        :fill="c('ground')"
      />
      <!-- baskets of produce on mats -->
      <g v-for="b in baskets" :key="b.x" :transform="`translate(${b.x} 494)`">
        <path d="M -20 0 L 20 0 L 16 -16 L -16 -16 Z" :fill="c('wood-3')" />
        <circle cx="-7" cy="-20" r="7" :fill="c(b.a)" />
        <circle cx="7" cy="-20" r="7" :fill="c(b.b)" />
      </g>
      <!-- townspeople -->
      <Figure
        v-for="f in people"
        :key="f.part"
        :part="f.part"
        :x="f.x"
        :y="f.y ?? 492"
        :scale="f.s ?? 0.3"
        :body="f.body ?? 'robe'"
        :age="f.age"
        :robe="f.robe"
        :legs="f.robe"
        :trim="f.trim"
        :skin="f.skin"
        :skin2="`${f.skin}-shade`"
        hair="short"
        hair-color="ink"
        :look="f.look"
        :arm-r="f.armR"
        :arm-l="f.armL"
        mood="happy"
      />

      <!-- the river: painted water rows -->
      <rect x="200" y="500" width="1200" height="110" :fill="c('water')" />
      <!-- fishermen in a dugout -->
      <g transform="translate(560 532)">
        <Figure
          :x="-60"
          :y="-6"
          :scale="0.32"
          body="tunic"
          robe="cloth-c"
          legs="cloth-c"
          skin="skin-4"
          skin2="skin-4-shade"
          hair="short"
          hair-color="ink"
          :arm-l="30"
          mood="neutral"
        >
          <template #hand-l>
            <path d="M 0 -30 L 0 60" :stroke="c('wood-2')" stroke-width="5" stroke-linecap="round" />
          </template>
        </Figure>
        <Figure
          part="fisher"
          :x="50"
          :y="-6"
          :scale="0.32"
          body="tunic"
          robe="cloth-b"
          legs="cloth-b"
          skin="skin-3"
          skin2="skin-3-shade"
          hair="short"
          hair-color="ink"
          :arm-r="-20"
          mood="happy"
        />
        <!-- the cast net spreading on the water -->
        <g data-part="net" transform="translate(110 -4)">
          <path
            d="M 0 -30 L 70 6 M 0 -30 L 50 8 M 0 -30 L 28 9 M 0 -30 L 90 2 M 30 -14 C 50 -14 70 -10 86 -4 M 18 -4 C 44 0 66 2 90 2"
            fill="none"
            :stroke="c('cloth-c')"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </g>
        <path
          d="M -130 -14 L 130 -14 C 124 0 100 10 70 10 L -80 10 C -110 10 -126 2 -130 -14 Z"
          :fill="c('wood-2')"
        />
      </g>
      <!-- Conrad's backdrop: painted flats of dark jungle, hung from the flies -->
      <g data-part="flat-back">
        <rect x="200" y="90" width="1200" height="400" :fill="c('green-4')" />
        <rect x="200" y="90" width="1200" height="400" :fill="c('ink')" opacity="0.45" />
        <circle v-for="(b, i) in backBumps" :key="i" :cx="b[0]" :cy="b[1]" :r="b[2]" :fill="c('green-4')" />
        <circle v-for="(b, i) in backBumps" :key="`s${i}`" :cx="b[0]" :cy="b[1]" :r="b[2]" :fill="c('ink')" opacity="0.45" />
        <path
          v-for="(t, i) in backTrunks"
          :key="`t${i}`"
          :d="`M ${t - 14} 500 C ${t - 8} 400 ${t - 18} 300 ${t - 6} 90 L ${t + 6} 90 C ${t + 16} 300 ${t + 10} 400 ${t + 16} 500 Z`"
          :fill="c('ink')"
          opacity="0.55"
        />
      </g>
      <g data-part="flat-front">
        <!-- overhead border of drooping leaves and hanging vines -->
        <path :d="canopy" :fill="c('ink')" opacity="0.92" />
        <path
          d="M 330 150 C 336 220 322 280 334 340 M 520 160 C 512 230 526 270 516 320 M 760 150 C 768 200 756 250 764 290 M 1010 160 C 1002 220 1016 260 1006 310 M 1240 150 C 1248 230 1236 300 1246 360"
          fill="none"
          :stroke="c('ink')"
          stroke-width="6"
          opacity="0.9"
        />
        <!-- wings: twisted trunks and undergrowth -->
        <path
          d="M 200 90 L 330 90 C 300 200 340 300 300 420 C 330 450 380 470 400 520 L 200 520 Z"
          :fill="c('ink')"
          opacity="0.95"
        />
        <path
          d="M 1400 90 L 1270 90 C 1300 200 1260 300 1300 420 C 1270 450 1220 470 1200 520 L 1400 520 Z"
          :fill="c('ink')"
          opacity="0.95"
        />
        <path
          d="M 300 220 C 360 200 420 220 450 260 C 400 250 350 250 300 270 Z M 1300 220 C 1240 200 1180 220 1150 260 C 1200 250 1250 250 1300 270 Z M 300 330 C 350 320 400 340 420 380 C 380 366 340 366 300 380 Z M 1300 330 C 1250 320 1200 340 1180 380 C 1220 366 1260 366 1300 380 Z"
          :fill="c('ink')"
          opacity="0.95"
        />
      </g>

      <path :d="waveRow(534, 14)" :fill="c('water')" />
      <path :d="waveRow(534, 14)" :fill="c('ink')" opacity="0.08" />

      <!-- the steamer, a cut-out sliding in its groove -->
      <g data-part="steamer" transform="translate(150 584)">
        <g data-part="steamer-hull" data-pivot>
          <!-- stern wheel -->
          <g transform="translate(-214 -30)">
            <g data-part="paddle" data-pivot>
              <circle r="44" fill="none" :stroke="c('cloth-a')" stroke-width="6" />
              <path
                v-for="a in 8"
                :key="a"
                d="M 0 0 L 0 -46"
                :stroke="c('cloth-a')"
                stroke-width="7"
                :transform="`rotate(${a * 45})`"
              />
            </g>
          </g>
          <!-- funnel, roof, pilot house -->
          <g data-part="smoke" data-pivot transform="translate(32 -296)">
            <circle cx="0" cy="0" r="18" :fill="c('stone-2')" opacity="0.8" />
            <circle cx="-30" cy="-22" r="24" :fill="c('stone-2')" opacity="0.6" />
            <circle cx="-72" cy="-34" r="30" :fill="c('stone-2')" opacity="0.4" />
          </g>
          <rect x="20" y="-290" width="26" height="140" :fill="c('ink')" />
          <rect x="16" y="-296" width="34" height="10" :fill="c('ink')" />
          <rect x="96" y="-206" width="64" height="52" :fill="c('stone-3')" />
          <rect x="110" y="-196" width="36" height="20" :fill="c('water-2')" />
          <rect x="-186" y="-162" width="372" height="12" rx="3" :fill="c('stone-3')" />
          <path
            d="M -176 -150 L -176 -40 M -110 -150 L -110 -40 M -44 -150 L -44 -40 M 22 -150 L 22 -40 M 88 -150 L 88 -40 M 154 -150 L 154 -40"
            :stroke="c('stone-2')"
            stroke-width="5"
          />
          <!-- the passengers, all looking straight ahead -->
          <Figure
            v-for="(px, i) in [-140, -76, -12]"
            :key="px"
            :part="`passenger-${i}`"
            :x="px"
            :y="-40"
            :scale="0.32"
            body="coat"
            robe="highlight"
            legs="highlight"
            trim="ink"
            hat="brim"
            hat-color="cloth-c"
            :beard="i === 1"
            beard-color="hair"
            hair="short"
            hair-color="hair"
            :look="1"
            mood="neutral"
          />
          <path d="M -186 -76 L 186 -76" :stroke="c('stone-2')" stroke-width="4" />
          <path
            d="M -196 -44 L 206 -44 C 226 -44 238 -56 246 -66 L 240 -22 C 232 -8 214 0 194 0 L -196 0 Z"
            :fill="c('highlight')"
          />
          <path d="M -196 -28 L 238 -28" :stroke="c('cloth-a')" stroke-width="6" />
        </g>
      </g>
      <path :d="waveRow(576, 18)" :fill="c('water-2')" />

    </g>

    <!-- the toy theatre's proscenium -->
    <path
      d="M 130 40 L 1470 40 L 1470 700 L 1380 700 L 1380 120 L 220 120 L 220 700 L 130 700 Z"
      :fill="c('cloth-a')"
    />
    <path
      d="M 130 40 L 1470 40 L 1470 700 L 1380 700 L 1380 120 L 220 120 L 220 700 L 130 700 Z"
      :fill="c('ink')"
      opacity="0.15"
    />
    <rect x="130" y="40" width="1340" height="14" :fill="c('gold')" />
    <rect x="210" y="110" width="1180" height="10" :fill="c('gold')" />
    <rect x="210" y="110" width="10" height="500" :fill="c('gold')" />
    <rect x="1380" y="110" width="10" height="500" :fill="c('gold')" />
    <!-- swagged valance and side drapes -->
    <path :d="valance" :fill="c('cloth-a')" />
    <path :d="valance" :fill="c('ink')" opacity="0.12" transform="translate(0 6)" />
    <path d="M 220 120 L 290 120 C 270 260 296 420 262 600 L 220 600 Z" :fill="c('cloth-a')" />
    <path d="M 1380 120 L 1310 120 C 1330 260 1304 420 1338 600 L 1380 600 Z" :fill="c('cloth-a')" />
    <!-- stage floor and apron -->
    <rect x="160" y="600" width="1280" height="24" :fill="c('wood-3')" />
    <rect x="130" y="624" width="1340" height="76" :fill="c('wood')" />
    <circle v-for="x in [300, 560, 800, 1040, 1300]" :key="x" :cx="x" cy="662" r="12" :fill="c('gold')" />
  </SceneStage>
</template>

<script setup lang="ts">
import { Celestial, Figure, SceneStage, Tree, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const houses = [{ x: 590 }, { x: 900 }, { x: 1080 }, { x: 1310 }]
const stalls = [
  { x: 350, cloth: 'cloth-c', goods: ['gold', 'red', 'green', 'gold', 'autumn'] },
  { x: 476, cloth: 'cloth-b', goods: ['green-3', 'gold', 'green-3', 'red', 'gold'] },
]
const baskets = [
  { x: 400, a: 'red', b: 'gold' },
  { x: 650, a: 'green-3', b: 'autumn' },
  { x: 1230, a: 'gold', b: 'red' },
]
type P = {
  part: string
  x: number
  y?: number
  s?: number
  body?: 'robe' | 'tunic'
  age?: 'child'
  robe: string
  trim?: string
  skin: string
  look?: number
  armR?: number
  armL?: number
}
const people: P[] = [
  { part: 'vendor', x: 342, robe: 'cloth-a', trim: 'gold', skin: 'skin-4', look: 0.5, y: 494 },
  { part: 'buyer', x: 410, robe: 'gold', trim: 'cloth-b', skin: 'skin-3', look: -0.5, y: 498 },
  { part: 'vendor-2', x: 480, robe: 'green', trim: 'gold', skin: 'skin-3', look: 0.3, y: 494 },
  { part: 'child-0', x: 720, robe: 'cloth-d', body: 'tunic', age: 'child', skin: 'skin-4', s: 0.34, look: 0.6, armR: -60, y: 496 },
  { part: 'child-1', x: 776, robe: 'gold', body: 'tunic', age: 'child', skin: 'skin-3', s: 0.34, look: -0.6, armL: 60, y: 496 },
  { part: 'elder', x: 1250, robe: 'cloth-c', body: 'tunic', skin: 'skin-4', look: -0.4, y: 494 },
  { part: 'child-2', x: 1296, robe: 'cloth-a', body: 'tunic', age: 'child', skin: 'skin-3', s: 0.34, look: 0.4, y: 496 },
]

/** a toy-theatre water row: a strip with a scalloped top edge */
function waveRow(top: number, amp: number) {
  let d = `M 200 ${top + amp}`
  for (let x = 200; x < 1400; x += 60) d += ` Q ${x + 30} ${top - amp} ${x + 60} ${top + amp}`
  return `${d} L 1400 620 L 200 620 Z`
}

/** bumpy undergrowth along the bottom of the back drop */
const backBumps: [number, number, number][] = Array.from({ length: 22 }, (_, i) => [
  200 + i * 58,
  486 + (i % 3) * 6,
  34 + (i % 4) * 7,
])
const backTrunks = [420, 610, 880, 1120]

/** the overhead border: a strip with a lobed, drooping lower edge */
const canopy = (() => {
  let d = 'M 200 90 L 1400 90 L 1400 170'
  for (let x = 1400; x > 200; x -= 80)
    d += ` C ${x - 10} ${210 + ((x / 80) % 2) * 30} ${x - 70} ${210 + ((x / 80) % 2) * 30} ${x - 80} 170`
  return `${d} Z`
})()

/** the swagged red valance across the top of the opening */
const valance = (() => {
  let d = 'M 210 110 L 1390 110 L 1390 140'
  for (let x = 1390; x > 210; x -= 118) d += ` Q ${x - 59} 190 ${x - 118} 140`
  return `${d} Z`
})()

function build({ tl, p, establish, turn, bob }: SceneApi) {
  establish()
  bob(p('steamer-hull'), 0, undefined, 3, 0.5)
  tl.set(p('net'), { scaleX: 0, scaleY: 0.4, opacity: 0, transformOrigin: '0% 100%' }, 0)

  // the steamer chugs up the painted river, wheel turning, smoke puffing
  tl.to(p('steamer'), { x: 980, duration: 2.5, ease: 'power1.inOut' }, 0)
  tl.to(p('paddle'), { rotation: 720, duration: 2.5, ease: 'power1.inOut' }, 0)
  tl.fromTo(
    p('smoke'),
    { scale: 0.7, opacity: 0.6 },
    { scale: 1.15, opacity: 1, duration: 0.4, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    0
  )

  // the jungle flats fly up out of sight
  tl.to(p('flat-front'), { y: -560, duration: 0.55, ease: 'power2.in' }, 0.7)
  tl.to(p('flat-back'), { y: -560, duration: 0.6, ease: 'power2.in' }, 0.9)

  // behind them, an ordinary sunlit day: the market, the fishermen, children at play
  turn(p('fisher', 'arm-r'), 1.35, -150, 0.2, 'power2.out')
  turn(p('fisher', 'arm-r'), 1.55, -70, 0.2, 'power2.in')
  tl.to(p('net'), { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }, 1.65)
  turn(p('vendor', 'arm-r'), 1.45, -70, 0.3, 'back.out(2)')
  turn(p('buyer', 'arm-l'), 1.6, 60, 0.3, 'back.out(2)')
  for (const [i, at] of [
    [0, 1.4],
    [1, 1.52],
    [2, 1.7],
  ] as const)
    tl.to(p(`child-${i}`, 'pose'), { y: -26, duration: 0.16, yoyo: true, repeat: 3, ease: 'power1.out' }, at)
  turn(p('elder', 'arm-l'), 1.8, 50, 0.3, 'power2.out')
}
</script>
