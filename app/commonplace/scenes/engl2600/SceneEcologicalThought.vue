<!--
  Morton, The Ecological Thought — a visitor stands in a dim gallery before a gilt-framed sublime
  waterfall, a Hudson River School gorge in the manner of Cole's Falls of the Kaaterskill. The
  frame dissolves in a drift of gilt flecks and a glowing mesh draws itself out of the picture: it
  ties the visitor to the painted trees and the falls, to the city in the window, to a sparrow on
  the sill and to the very air between. Nature is no longer a place apart behind a frame.
-->
<template>
  <SceneStage :build="build">
    <!-- the gallery -->
    <rect width="1600" height="900" :fill="c('cloth-d')" />
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.42" />
    <rect y="738" width="1600" height="162" :fill="c('wood-3')" />
    <rect y="724" width="1600" height="16" :fill="c('wood-2')" />
    <path d="M 0 800 L 1600 800 M 0 860 L 1600 860" :stroke="c('ink')" stroke-width="3" opacity="0.2" />

    <!-- a window onto the city -->
    <clipPath id="eco-pane"><rect x="1166" y="126" width="328" height="388" /></clipPath>
    <g clip-path="url(#eco-pane)">
      <rect x="1160" y="120" width="340" height="400" :fill="c('sky')" />
      <ellipse cx="1260" cy="190" rx="54" ry="14" :fill="c('highlight')" opacity="0.7" />
      <g :fill="c('far')">
        <rect x="1176" y="330" width="46" height="190" />
        <rect x="1262" y="290" width="40" height="230" />
        <rect x="1360" y="340" width="56" height="180" />
        <rect x="1440" y="300" width="44" height="220" />
      </g>
      <g :fill="c('stone-2')">
        <rect x="1214" y="380" width="60" height="140" />
        <rect x="1300" y="360" width="64" height="160" />
        <rect x="1408" y="400" width="40" height="120" />
      </g>
      <g :fill="c('highlight')" opacity="0.4">
        <rect v-for="k in 6" :key="k" :x="1272" :y="304 + k * 28" width="10" height="10" />
        <rect v-for="k in 5" :key="`b${k}`" :x="1448" :y="318 + k * 30" width="10" height="10" />
      </g>
    </g>
    <rect x="1150" y="110" width="360" height="420" fill="none" :stroke="c('wood-2')" stroke-width="20" />
    <path d="M 1330 120 L 1330 520" :stroke="c('wood-2')" stroke-width="10" />
    <rect x="1136" y="522" width="388" height="22" :fill="c('stone-2')" />
    <Bird part="sparrow" kind="songbird" :x="1262" :y="522" :scale="0.95" color="wood-2" breast="cloth-c" />

    <!-- the painting and its frame -->
    <g data-part="painting">
      <clipPath id="eco-canvas"><rect x="414" y="104" width="572" height="362" /></clipPath>
      <g clip-path="url(#eco-canvas)">
        <rect x="400" y="90" width="600" height="390" :fill="c('sky')" />
        <rect x="400" y="90" width="600" height="390" :fill="c('glow')" opacity="0.28" />
        <!-- far ridge -->
        <path d="M 400 270 C 480 230 560 250 640 236 C 720 226 800 248 880 232 C 940 224 980 240 1000 244 L 1000 480 L 400 480 Z" :fill="c('far')" />
        <!-- the gorge walls -->
        <path d="M 400 120 C 470 130 520 150 560 200 C 590 250 600 300 640 340 L 660 480 L 400 480 Z" :fill="c('stone-3')" />
        <path d="M 400 120 C 470 130 520 150 560 200 C 590 250 600 300 640 340 L 660 480 L 400 480 Z" :fill="c('ink')" opacity="0.2" />
        <path d="M 1000 110 C 940 126 890 150 850 196 C 820 246 806 296 770 340 L 746 480 L 1000 480 Z" :fill="c('stone-2')" />
        <path d="M 1000 110 C 940 126 890 150 850 196 C 820 246 806 296 770 340 L 746 480 L 1000 480 Z" :fill="c('ink')" opacity="0.3" />
        <!-- the falls: a thread of white from the lip, two leaps, into the pool -->
        <path d="M 692 196 L 722 196 C 726 240 718 262 724 290 L 736 290 C 738 330 726 360 730 396 L 690 396 C 696 360 686 330 694 300 L 684 290 C 692 262 686 232 692 196 Z" :fill="c('foam')" />
        <path d="M 700 200 C 702 250 698 280 704 320 M 716 210 C 718 250 714 290 720 330" fill="none" :stroke="c('water-2')" stroke-width="3" opacity="0.5" />
        <ellipse cx="710" cy="402" rx="62" ry="14" :fill="c('foam')" opacity="0.8" />
        <path d="M 600 410 C 650 396 770 396 830 410 L 840 480 L 590 480 Z" :fill="c('water')" />
        <path d="M 620 430 L 700 424 M 740 438 L 820 430" :stroke="c('foam')" stroke-width="4" stroke-linecap="round" opacity="0.6" />
        <!-- the pines on the rim and a dead snag, a small sublime foreground -->
        <Tree kind="pine" :x="478" :y="330" :scale="0.46" leaves="green-4" />
        <Tree kind="pine" :x="540" :y="360" :scale="0.36" leaves="green-4" />
        <Tree kind="bare" :x="930" :y="320" :scale="0.4" />
        <Tree kind="pine" :x="862" :y="350" :scale="0.4" leaves="green-4" />
        <!-- drifting mist at the foot -->
        <ellipse cx="710" cy="426" rx="150" ry="22" :fill="c('highlight')" opacity="0.28" />
      </g>
    </g>
    <g data-part="gilt" data-pivot transform="translate(700 285)">
      <path d="M -330 -215 L 330 -215 L 330 215 L -330 215 Z M -296 -181 L -296 181 L 296 181 L 296 -181 Z" fill-rule="evenodd" :fill="c('gold-2')" />
      <path d="M -314 -199 L 314 -199 L 314 199 L -314 199 Z M -290 -175 L -290 175 L 290 175 L 290 -175 Z" fill-rule="evenodd" :fill="c('gold')" />
      <path d="M -296 -181 L 296 -181 L 296 181 L -296 181 Z M -288 -173 L -288 173 L 288 173 L 288 -173 Z" fill-rule="evenodd" :fill="c('wood-3')" />
      <g :fill="c('gold-2')">
        <circle v-for="p in corners" :key="p.join()" :cx="p[0]" :cy="p[1]" r="16" />
      </g>
    </g>
    <!-- gilt flecks as the frame dissolves -->
    <g
      v-for="(f, i) in flecks"
      :key="`fl${i}`"
      data-part="fleck"
      data-pivot
      :transform="`translate(${f.x} ${f.y}) rotate(${f.r})`"
      opacity="0"
    >
      <rect :x="-f.s / 2" :y="-f.s / 2" :width="f.s" :height="f.s" :rx="f.s / 4" :fill="c(i % 2 ? 'gold' : 'gold-2')" />
    </g>
    <!-- a picture light over the frame -->
    <g data-part="piclight">
      <path d="M 700 56 L 700 74" :stroke="c('metal')" stroke-width="5" />
      <rect x="640" y="46" width="120" height="14" rx="7" :fill="c('metal-2')" />
    </g>

    <!-- the visitor -->
    <Figure
      part="visitor"
      :x="300"
      :y="800"
      :scale="1"
      body="dress"
      robe="cloth-c"
      skirt="cloth-b"
      skin="skin-3"
      skin2="skin-3-shade"
      hair="long"
      hair-color="ink"
      :look="1"
      :tilt="-4"
      :arm-r="-10"
      mood="happy"
    />

    <!-- the mesh: everything joined to everything near it -->
    <Threads part="mesh" :points="nodes" mode="mesh" :reach="3" :width="5" nodes />
    <!-- the air between the painting and the window -->
    <g data-part="air" fill="none" :stroke="c('glow')" stroke-width="5" stroke-linecap="round" opacity="0">
      <path d="M 1070 300 C 1090 280 1110 290 1130 276 M 1060 340 C 1086 322 1112 332 1136 318 M 1072 380 C 1092 366 1112 372 1128 360" />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Bird, Figure, SceneStage, Threads, Tree, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const corners = [
  [-322, -207],
  [322, -207],
  [-322, 207],
  [322, 207],
]
/** the points the mesh knits: visitor, painted pines, falls, pool, painted snag, air, bird, city */
const nodes: [number, number][] = [
  [292, 548],
  [478, 250],
  [706, 256],
  [706, 420],
  [930, 250],
  [1100, 330],
  [1262, 478],
  [1330, 330],
]

const flecks = Array.from({ length: 30 }, (_, i) => {
  const t = i / 30
  const side = Math.floor(t * 4)
  const u = (t * 4) % 1
  const x = side === 0 ? 380 + u * 640 : side === 2 ? 1020 - u * 640 : side === 1 ? 1020 : 380
  const y = side === 1 ? 70 + u * 430 : side === 3 ? 500 - u * 430 : side === 0 ? 70 : 500
  return { x, y, s: 10 + (i % 4) * 4, r: (i * 37) % 90 }
})

function build({ tl, p, root, establish, draw }: SceneApi) {
  const motes = Array.from(root.querySelectorAll(p('fleck')))
  const threads = Array.from(root.querySelectorAll(`${p('mesh')} [data-part^="thread-"]`))
  const dots = Array.from(root.querySelectorAll(`${p('mesh')} [data-part^="node-"]`))
  tl.set(dots, { scale: 0 }, 0)
  establish()

  // the visitor takes in the painting, then the gilt frame dissolves
  tl.to(p('visitor', 'head'), { rotation: -8, duration: 0.5, ease: 'sine.inOut' }, 0.3)
  tl.to(p('gilt'), { opacity: 0, scale: 1.1, duration: 0.7, ease: 'power2.in' }, 0.7)
  tl.to(p('piclight'), { opacity: 0, duration: 0.5 }, 0.8)
  motes.forEach((m, i) => {
    const el = m as SVGElement
    const dx = (i % 2 ? 1 : -1) * (30 + (i % 5) * 18)
    const dy = ((i * 7) % 5) * 14 - 28
    tl.fromTo(el, { opacity: 1, immediateRender: false }, { x: `+=${dx}`, y: `+=${dy}`, rotation: `+=${(i % 3) * 80 - 80}`, opacity: 0, duration: 0.8, ease: 'power1.out', immediateRender: false }, 0.7 + (i % 6) * 0.04)
  })
  // the painting loses its hard edge and joins the room
  tl.to(p('painting'), { opacity: 0.6, duration: 0.9, ease: 'sine.inOut' }, 1.0)

  // the mesh spreads: threads draw on, knots pop alight
  threads.forEach((t, i) => {
    draw(t, 1.15 + (i / threads.length) * 1.0, 0.45)
  })
  dots.forEach((d, i) => {
    tl.to(d, { scale: 1, duration: 0.3, ease: 'back.out(3)' }, 1.1 + i * 0.12)
  })
  tl.to(p('air'), { opacity: 0.9, duration: 0.5 }, 1.7)
}
</script>
