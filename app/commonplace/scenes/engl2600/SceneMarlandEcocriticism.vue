<!--
  Marland, Ecocriticism — we begin close up on a reader lost in nature writing, seated in a sunny
  meadow with an open book. The view pulls back: the meadow is a framed print hanging on the wall
  of a city flat, and out of the window are traffic, a factory and a community garden. Then vines
  spread out of the reader's book, out of the frame, across the wall and through the window, over
  the road, the factory and the garden: nature writing reaching all of it.
-->
<template>
  <SceneStage :build="build">
    <g data-part="world" data-pivot>
      <!-- the flat: wall, floor, skirting -->
      <rect width="1600" height="900" :fill="c('cloth-c')" />
      
      <rect y="740" width="1600" height="160" :fill="c('wood-2')" />
      <rect y="728" width="1600" height="16" :fill="c('wood-3')" />
      <path d="M 0 800 L 1600 800 M 0 860 L 1600 860" :stroke="c('ink')" stroke-width="3" opacity="0.15" />

      <!-- the window: the city outside -->
      <clipPath id="marland-pane"><rect x="968" y="138" width="444" height="414" /></clipPath>
      <g clip-path="url(#marland-pane)">
        <rect x="960" y="130" width="460" height="430" :fill="c('sky')" />
        <ellipse cx="1090" cy="210" rx="60" ry="16" :fill="c('highlight')" opacity="0.7" />
        <ellipse cx="1130" cy="200" rx="38" ry="14" :fill="c('highlight')" opacity="0.7" />
        <!-- far skyline -->
        <g :fill="c('far')">
          <rect x="980" y="340" width="40" height="100" />
          <rect x="1030" y="310" width="34" height="130" />
          <rect x="1074" y="350" width="50" height="90" />
          <rect x="1130" y="330" width="36" height="110" />
        </g>
        <!-- the factory -->
        <g>
          <rect x="1190" y="350" width="220" height="100" :fill="c('stone-2')" />
          <path d="M 1190 350 L 1190 322 L 1230 350 L 1230 322 L 1270 350 L 1270 322 L 1310 350 L 1310 322 L 1350 350 L 1350 322 L 1390 350 L 1390 322 L 1410 336 L 1410 350 Z" :fill="c('stone-3')" />
          <rect x="1322" y="230" width="28" height="120" :fill="c('brick')" />
          <rect x="1318" y="226" width="36" height="10" :fill="c('brick-2')" />
          <rect x="1372" y="260" width="24" height="90" :fill="c('brick')" />
          <rect x="1368" y="256" width="32" height="10" :fill="c('brick-2')" />
          <g :fill="c('metal-2')">
            <rect v-for="x in [1210, 1252, 1294]" :key="x" :x="x" y="388" width="28" height="62" />
          </g>
          <g :fill="c('stone-2')" opacity="0.6">
            <circle data-part="plume" cx="1336" cy="214" r="14" />
            <circle data-part="plume" cx="1336" cy="214" r="12" />
            <circle data-part="plume" cx="1384" cy="244" r="12" />
          </g>
        </g>
        <!-- the road, with its lane line -->
        <rect x="960" y="440" width="460" height="64" :fill="c('stone-3')" />
        <path d="M 960 472 L 1420 472" :stroke="c('highlight')" stroke-width="3" stroke-dasharray="26 22" opacity="0.7" />
        <!-- traffic -->
        <g v-for="car in cars" :key="car.part" :data-part="car.part" data-pivot :transform="`translate(${car.x} ${car.y})`">
          <g :transform="`scale(${car.flip ? -1 : 1} 1)`">
            <template v-if="car.truck">
              <rect x="-50" y="-52" width="70" height="42" :fill="c(car.color)" />
              <rect x="22" y="-40" width="34" height="30" :fill="c('highlight')" />
              <rect x="30" y="-35" width="22" height="14" :fill="c('sky')" />
            </template>
            <template v-else>
              <path d="M -46 -10 L -46 -28 L -26 -32 L -14 -50 L 20 -50 L 32 -32 L 48 -28 L 48 -10 Z" :fill="c(car.color)" />
              <path d="M -10 -32 L -2 -46 L 14 -46 L 22 -32 Z" :fill="c('sky')" />
            </template>
            <circle cx="-26" cy="-8" r="10" :fill="c('ink')" />
            <circle cx="30" cy="-8" r="10" :fill="c('ink')" />
          </g>
        </g>
        <!-- the community garden: raised beds, bean poles, sunflowers -->
        <rect x="960" y="504" width="460" height="60" :fill="c('ground')" />
        <g v-for="b in beds" :key="b" :transform="`translate(${b} 520)`">
          <rect width="90" height="30" :fill="c('wood-3')" />
          <rect y="-2" width="90" height="14" :fill="c('ground')" />
          <path v-for="k in 5" :key="k" :d="`M ${k * 15 - 5} 12 L ${k * 15 - 5} -8 M ${k * 15 - 5} 2 L ${k * 15 - 13} -6 M ${k * 15 - 5} 2 L ${k * 15 + 3} -6`" fill="none" :stroke="c('green')" stroke-width="3" stroke-linecap="round" />
        </g>
        <g v-for="s in [990, 1180, 1390]" :key="s" :transform="`translate(${s} 540)`">
          <path d="M 0 0 L 0 -52" :stroke="c('green-2')" stroke-width="4" />
          <g transform="translate(0 -56)">
            <circle v-for="k in 8" :key="k" :cx="Math.cos((k * Math.PI) / 4) * 12" :cy="Math.sin((k * Math.PI) / 4) * 12" r="6" :fill="c('autumn')" />
            <circle r="8" :fill="c('wood-2')" />
          </g>
        </g>
      </g>
      <!-- the window frame -->
      <rect x="950" y="120" width="480" height="446" fill="none" :stroke="c('wood-3')" stroke-width="20" />
      <path d="M 1190 130 L 1190 556 M 960 346 L 1420 346" :stroke="c('wood-3')" stroke-width="12" />
      <rect x="936" y="560" width="508" height="22" :fill="c('wood-2')" />
      <!-- a radiator under it -->
      <g :fill="c('highlight')">
        <rect x="990" y="606" width="400" height="14" />
        <rect x="990" y="690" width="400" height="14" />
        <rect v-for="k in 12" :key="k" :x="996 + (k - 1) * 33" y="620" width="24" height="70" />
      </g>
      <rect x="990" y="606" width="400" height="98" :fill="c('ink')" opacity="0.1" />

    <!-- the sofa under the print -->
      <g>
        <rect x="310" y="580" width="540" height="150" rx="34" :fill="c('cloth-d')" />
        <rect x="290" y="640" width="60" height="100" rx="22" :fill="c('cloth-d')" />
        <rect x="810" y="640" width="60" height="100" rx="22" :fill="c('cloth-d')" />
        <rect x="340" y="660" width="480" height="70" rx="16" :fill="c('ink')" opacity="0.12" />
      </g>

      <!-- the framed print -->
      <rect x="326" y="146" width="508" height="328" :fill="c('ink')" opacity="0.14" transform="translate(8 10)" />
      <rect x="326" y="146" width="508" height="328" :fill="c('gold-2')" />
      <rect x="338" y="158" width="484" height="304" :fill="c('gold')" />
      <rect x="346" y="166" width="468" height="288" :fill="c('wood-3')" />
      <clipPath id="marland-print"><rect x="352" y="172" width="456" height="276" /></clipPath>
      <g clip-path="url(#marland-print)">
        <rect x="340" y="160" width="480" height="300" :fill="c('sky')" />
        <Celestial :x="700" :y="238" :scale="0.45" />
        <ellipse cx="480" cy="226" rx="46" ry="12" :fill="c('highlight')" opacity="0.8" />
        <ellipse cx="520" cy="218" rx="30" ry="11" :fill="c('highlight')" opacity="0.8" />
        <path d="M 340 340 C 420 290 500 310 570 330 C 650 290 740 300 820 330 L 820 460 L 340 460 Z" :fill="c('far')" />
        <path d="M 340 370 C 460 340 600 372 820 350 L 820 460 L 340 460 Z" :fill="c('mid')" />
        <Tree kind="round" :x="730" :y="404" :scale="0.42" />
        <Meadow :x="340" :y="396" :width="480" :depth="70" flowers :seed="9" />
        <!-- the reader, in the long grass -->
        <Figure
          :x="530"
          :y="436"
          :scale="0.56"
          seated
          body="suit"
          robe="cloth-b"
          legs="wood-2"
          trim="cloth-c"
          skin="skin-2"
          hair="short"
          hair-color="wood-3"
          tilt="8"
          :arm-r="-10"
          :arm-l="10"
          mood="happy"
        />
        <Book :x="552" :y="424" :scale="0.19" open />
        <Meadow :x="340" :y="446" :width="480" :depth="40" :seed="3" />
      </g>
    </g>

    <!-- the vines, growing out of the book -->
    <g v-for="(v, i) in vines" :key="`v${i}`">
      <path
        :data-part="`vine-${i}`"
        :d="v.d"
        pathLength="1"
        fill="none"
        :stroke="c('green-2')"
        stroke-width="7"
        stroke-linecap="round"
      />
      <g
        v-for="(l, j) in v.leaves"
        :key="j"
        :data-part="`leaf-${i}`"
        data-pivot
        :transform="`translate(${l.x} ${l.y}) rotate(${l.a})`"
      >
        <path d="M 0 0 C 8 -16 30 -16 38 0 C 30 14 8 14 0 0 Z" :fill="c(j % 3 ? 'green' : 'green-3')" />
        <path d="M 2 0 L 30 0" :stroke="c('green-2')" stroke-width="2" opacity="0.6" />
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Book,  Celestial,  Figure,  Meadow,  SceneStage,  Tree,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const beds = [976, 1086, 1196, 1306]
const cars = [
  { part: 'car-1', x: 940, y: 466, color: 'cloth-a', flip: false, truck: false },
  { part: 'car-2', x: 1500, y: 494, color: 'cloth-b', flip: true, truck: false },
  { part: 'car-3', x: 920, y: 494, color: 'cloth-c', flip: false, truck: true },
]

type Pt = [number, number]
/** Catmull-Rom through the points → cubic path + leaves along it */
function vine(pts: Pt[], skip = 0) {
  let d = `M ${pts[0]![0]} ${pts[0]![1]}`
  const leaves: { x: number; y: number; a: number }[] = []
  let n = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`
    for (const t of [0.3, 0.75]) {
      const u = 1 - t
      const x = u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0]
      const y = u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1]
      const dx = 3 * u * u * (c1[0] - p1[0]) + 6 * u * t * (c2[0] - c1[0]) + 3 * t * t * (p2[0] - c2[0])
      const dy = 3 * u * u * (c1[1] - p1[1]) + 6 * u * t * (c2[1] - c1[1]) + 3 * t * t * (p2[1] - c2[1])
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI
      if (n++ >= skip) leaves.push({ x: x, y: y, a: ang + (n % 2 ? -55 : 55) })
    }
  }
  return { d, leaves }
}
// the book lies open in the reader's lap at about (544, 414)
const vines = [
  // out over the frame's top, across the wall and over the top of the window to the factory
  vine([[544, 408], [610, 330], [700, 250], [800, 156], [900, 110], [1010, 96], [1130, 112], [1250, 150], [1340, 250], [1350, 330], [1330, 410]], 2),
  // out of the frame's bottom, along the wall to the sill and into the garden
  vine([[544, 408], [640, 470], [760, 500], [880, 540], [960, 570], [1040, 545], [1130, 528], [1240, 540], [1340, 526]], 2),
  // down the road side: across the lane and the traffic
  vine([[544, 408], [620, 372], [720, 392], [860, 380], [960, 410], [1060, 440], [1150, 470], [1260, 452], [1390, 466]], 2),
  // the other way: out of the frame's left side, down the wall
  vine([[544, 408], [470, 380], [390, 330], [320, 290], [250, 340], [226, 450], [250, 560], [290, 650]], 2),
]

function build({ tl, p, root, establish, draw }: SceneApi) {
  const leaves = vines.map((v, i) => Array.from(root.querySelectorAll(p(`leaf-${i}`))))
  tl.set(leaves.flat(), { scale: 0 }, 0)

  // start close in on the print, then pull back to the whole flat
  tl.fromTo(
    p('world'),
    { scale: 2.6, x: -708, y: -356 },
    { scale: 1, x: 0, y: 0, duration: 1.1, ease: 'power2.inOut' },
    0.45
  )
  establish()

  // the city goes about its business as the room comes into view
  tl.fromTo(p('car-1'), { x: 940 }, { x: 1500, duration: 2.4, ease: 'none' }, 0.2)
  tl.fromTo(p('car-2'), { x: 1500 }, { x: 900, duration: 2.2, ease: 'none' }, 0.4)
  tl.fromTo(p('car-3'), { x: 920 }, { x: 1480, duration: 2.6, ease: 'none' }, 0)
  root.querySelectorAll(p('plume')).forEach((el, i) => {
    tl.fromTo(el, { y: 0, x: 0, scale: 0.7, opacity: 0.6 }, { y: -50, x: 40, scale: 1.8, opacity: 0, duration: 1.2, ease: 'power1.out' }, 0.1 + i * 0.6)
  })

  // vines spread from the book into the frame's edge, the wall, the window, all of it
  vines.forEach((v, i) => {
    const at = 1.4 + i * 0.08
    const dur = 1.2
    draw(p(`vine-${i}`), at, dur)
    leaves[i]!.forEach((el, j) => {
      tl.to(el, { scale: 1, duration: 0.25, ease: 'back.out(2.5)' }, at + 0.1 + (j / leaves[i]!.length) * (dur - 0.1))
    })
  })
}
</script>
