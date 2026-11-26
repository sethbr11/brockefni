<!--
  Barthes, "The Death of the Author" — a reader in a lamplit room holds a novel open towards
  herself (we see its boards and spine). Threads spin out of the books all along the shelves and
  run in behind her one book, into the pages we can't see (the text as a tissue of quotations
  drawn from a thousand sources), and the pages glow up at her. Meanwhile the author's framed
  portrait over the mantel fades until the frame is empty. The reader is born as the author dies.
  Layering: reader → page glow → threads → forearms → book boards → fingers, so the threads'
  ends are hidden under the boards.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <radialGradient :id="glowId">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.85" />
        <stop offset="0.45" :stop-color="c('glow')" stop-opacity="0.35" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- deep teal paper: the warm wood, gold frame and glowing threads all read against it -->
    <Backdrop variant="parlor" time="night" wall="green-4" curtain="cloth-d" parlor-window="none" />

    <!-- fireplace (pale stone, wooden mantel shelf) with the author's portrait above it -->
    <rect x="110" y="540" width="300" height="220" :fill="c('stone-3')" />
    <rect x="110" y="540" width="300" height="220" :fill="c('ink')" opacity="0.05" />
    <path d="M 170 760 L 170 630 Q 260 590 350 630 L 350 760 Z" :fill="c('ink')" />
    <Fire part="hearth" :x="260" :y="756" :scale="0.45" />
    <rect x="90" y="522" width="340" height="22" rx="3" :fill="c('wood')" />
    <rect x="90" y="538" width="340" height="6" :fill="c('ink')" opacity="0.25" />
    <Candle :x="140" :y="522" :h="56" :scale="0.8" />
    <Candle :x="380" :y="522" :h="56" :scale="0.8" />

    <KitPlace part="portrait" :x="260" :y="300">
      <path d="M -50 20 L 0 -6 L 50 20" fill="none" :stroke="c('gold-2')" stroke-width="3" opacity="0.8" />
      <circle cy="-6" r="5" :fill="c('gold-2')" />
      <rect x="-86" y="14" width="172" height="212" rx="6" :fill="c('gold-2')" />
      <rect x="-76" y="24" width="152" height="192" :fill="c('gold')" />
      <clipPath id="dota-canvas"><rect x="-66" y="34" width="132" height="172" /></clipPath>
      <g clip-path="url(#dota-canvas)">
        <rect x="-66" y="34" width="132" height="172" :fill="c('paper-2')" />
        <g data-part="author-picture">
          <rect x="-66" y="34" width="132" height="172" :fill="c('wood-3')" />
          <Figure
            :x="0"
            :y="190"
            :scale="0.46"
            body="coat"
            robe="ink"
            trim="highlight"
            legs="ink"
            hair="short"
            hair-color="hair"
            beard
            beard-color="hair"
            :arms="false"
            mood="stern"
          />
        </g>
      </g>
    </KitPlace>

    <!-- two bookcases, left and right: pale frames, dark backs, deep-coloured spines -->
    <g v-for="(cs, k) in cases" :key="k">
      <rect :x="cs.x - 12" :y="cs.y - 12" :width="cs.w + 24" :height="760 - cs.y + 12" :fill="c('wood-3')" />
      <rect :x="cs.x" :y="cs.y" :width="cs.w" :height="760 - cs.y" :fill="c('wood-2')" />
      <rect :x="cs.x" :y="cs.y" :width="cs.w" :height="760 - cs.y" :fill="c('ink')" opacity="0.45" />
      <g v-for="(row, r) in cs.rows" :key="r">
        <rect v-for="(b, i) in row.books" :key="i" :x="b.x" :y="row.y - b.h" :width="b.w" :height="b.h" :fill="c(b.col)" />
        <rect v-for="(b, i) in row.books" :key="`s${i}`" :x="b.x + 2" :y="row.y - b.h * 0.7" :width="Math.max(2, b.w - 4)" height="3" :fill="c('gold-2')" opacity="0.7" />
        <rect :x="cs.x - 6" :y="row.y" :width="cs.w + 12" height="10" :fill="c('wood-3')" />
      </g>
    </g>

    <!-- a dark side table (pale top edge) and a reading lamp with a linen shade -->
    <rect x="990" y="650" width="110" height="12" :fill="c('wood-2')" />
    <rect x="990" y="650" width="110" height="4" :fill="c('wood-3')" />
    <rect x="1000" y="662" width="9" height="98" :fill="c('wood-2')" />
    <rect x="1080" y="662" width="9" height="98" :fill="c('wood-2')" />
    <Lamp kind="table" :x="1045" :y="650" :scale="1.3" shade="cloth-c" />

    <!-- the reader: pink blouse, blue skirt, auburn hair; arms drawn by hand below -->
    <Figure
      part="reader"
      :x="R.x"
      :y="R.y"
      :scale="R.s"
      body="dress"
      robe="pink"
      skirt="cloth-b"
      trim="highlight"
      hair="long"
      hair-color="autumn-2"
      :arms="false"
      :look="0"
      mood="neutral"
      mood-to="happy"
    />

    <!-- light from the hidden pages, glowing up from behind the book -->
    <circle data-part="hub-glow" :cx="hub[0]" :cy="hub[1]" r="170" :fill="`url(#${glowId})`" opacity="0" />
    <KitPlace :x="R.x" :y="R.y" :scale="R.s">
      <ellipse data-part="page-light" cx="0" cy="-200" rx="105" ry="70" :fill="`url(#${glowId})`" opacity="0" />
    </KitPlace>

    <!-- threads out of the shelves, running in behind her book (their ends sit under the boards) -->
    <Threads part="weave-a" :points="[hub, ...ptsA]" mode="star" reverse color="glow" :width="6" :bend="0.14" />
    <Threads part="weave-b" :points="[hub, ...ptsB]" mode="star" reverse color="highlight" :width="5" :bend="0.14" />

    <!-- arms: elbow-length sleeves; bare forearms come forward over them and end behind the boards -->
    <KitPlace part="arms" :x="R.x" :y="R.y" :scale="R.s">
      <g v-for="sd in [-1, 1]" :key="sd" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path :d="`M ${sd * 57} -190 L ${sd * 86} -136`" :stroke="c('pink')" stroke-width="31" />
        <path :d="`M ${sd * 57} -190 L ${sd * 86} -136`" :stroke="c('ink')" stroke-width="31" :opacity="sd < 0 ? 0.12 : 0.2" />
        <path :d="`M ${sd * 79} -119 L ${sd * 104} -133`" :stroke="c('highlight')" stroke-width="5" />
        <path :d="`M ${sd * 90} -128 L ${sd * 62} -153`" :stroke="c('skin-2')" stroke-width="25" />
        <path :d="`M ${sd * 90} -128 L ${sd * 62} -153`" :stroke="c('skin')" stroke-width="20" />
        <circle :cx="sd * 62" cy="-153" r="14" :fill="c('skin')" />
      </g>
    </KitPlace>

    <!-- her novel, held open towards her: we see the boards, the spine and the page tops -->
    <KitPlace part="novel" :x="R.x" :y="R.y" :scale="R.s">
      <g data-part="page-edges">
        <path d="M -56 -196 Q -30 -215 -5 -206 L 5 -206 Q 30 -215 56 -196 L 56 -186 L -56 -186 Z" :fill="c('paper')" />
        <path d="M -48 -201 Q -28 -212 -6 -205 M 6 -205 Q 28 -212 48 -201" fill="none" :stroke="c('paper-2')" stroke-width="2" />
      </g>
      <path d="M -5 -205 L -60 -199 L -62 -140 L -5 -134 Z" :fill="c('cloth-a')" />
      <path d="M 5 -205 L 60 -199 L 62 -140 L 5 -134 Z" :fill="c('cloth-a')" />
      <path d="M -5 -205 L -60 -199 L -62 -140 L -5 -134 Z" :fill="c('ink')" opacity="0.2" />
      <path d="M 5 -205 L 60 -199 L 62 -140 L 5 -134 Z" :fill="c('highlight')" opacity="0.08" />
      <path d="M -58 -196 L -60 -143 M 58 -196 L 60 -143" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.25" />
      <rect x="-9" y="-208" width="18" height="77" rx="7" :fill="c('cloth-a')" />
      <rect x="-9" y="-208" width="18" height="77" rx="7" :fill="c('ink')" opacity="0.35" />
      <rect v-for="y in [-197, -173, -149]" :key="y" x="-9" :y="y" width="18" height="4" :fill="c('gold')" />
    </KitPlace>

    <!-- fingers curled round onto the boards: both hands grip the book's outer edges -->
    <KitPlace part="fingers" :x="R.x" :y="R.y" :scale="R.s">
      <g v-for="sd in [-1, 1]" :key="sd" fill="none" :stroke="c('skin')" stroke-width="7.5" stroke-linecap="round">
        <path v-for="y in [-163, -154, -145]" :key="y" :d="`M ${sd * 63} ${y} L ${sd * 49} ${y + 1}`" />
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
// prettier-ignore
import {
  Backdrop,  Candle,  Figure,  Fire,  KitPlace,  Lamp,  SceneStage,  Threads,
  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const glowId = `cp-dota-glow-${useId()}`

/** the reader's placement: her arms, book and fingers are drawn in her own coordinates */
const R = { x: 810, y: 772, s: 1.2 }
/** where the threads meet: the middle of the book, hidden under its boards */
const hub: [number, number] = [R.x, R.y - 170 * R.s]

// deep, saturated bindings: no pale spines for the glowing threads to blend into
const colours = ['cloth-a', 'cloth-b', 'green-2', 'cloth-d', 'brick', 'green-5', 'metal-2', 'autumn-2', 'red']
/** a tidy pseudo-random shelf of books */
function shelf(x0: number, w: number, y: number, seed: number) {
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const books: { x: number; w: number; h: number; col: string }[] = []
  let x = x0 + 6
  while (x < x0 + w - 16) {
    const bw = 14 + Math.floor(rnd() * 14)
    books.push({ x, w: bw, h: 62 + Math.floor(rnd() * 42), col: colours[Math.floor(rnd() * colours.length)]! })
    x += bw + 1
  }
  return { y, books }
}
const caseR = { x: 1190, y: 160, w: 360 }
const caseL = { x: 470, y: 220, w: 230 }
const cases = [caseR, caseL].map((cs, k) => ({
  ...cs,
  rows: [310, 420, 530, 640, 750]
    .filter((y) => y > cs.y + 90)
    .map((y, i) => shelf(cs.x, cs.w, y, 11 + k * 40 + i * 7)),
}))

// spines the threads leave from (stage coordinates, on the shelves)
const ptsA: [number, number][] = [
  [1230, 290],
  [1360, 400],
  [1480, 300],
  [1290, 510],
  [1430, 520],
  [1250, 620],
  [1500, 620],
]
const ptsB: [number, number][] = [
  [510, 410],
  [600, 510],
  [660, 400],
  [520, 620],
  [650, 620],
  [585, 320],
]

function build({ tl, p, establish, draw, blink, flicker }: SceneApi) {
  establish()
  flicker(p('hearth', 'flame'), 0)

  // she lowers her eyes to the novel; the page tops fan open and the pages catch the light
  tl.to(p('reader', 'head'), { rotation: 6, duration: 0.3 }, 0.1)
  tl.to(p('reader', 'eyes'), { y: 8, duration: 0.25 }, 0.1)
  blink('reader', 0.4)
  tl.from(p('page-edges'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.3, ease: 'back.out(2)' }, 0.5)
  tl.to(p('page-light'), { opacity: 0.5, duration: 0.3 }, 0.55)

  // threads spin out of the shelves and run in behind her book
  const all = [
    ...ptsA.map((_, i) => ['weave-a', i] as const),
    ...ptsB.map((_, i) => ['weave-b', i] as const),
  ]
  all.forEach(([part, i], k) => {
    draw(p(part, `thread-${i}`), 0.75 + ((k * 7) % all.length) * 0.07, 0.5)
  })
  tl.to(p('hub-glow'), { opacity: 0.65, duration: 0.8, ease: 'power1.in' }, 1.0)
  tl.to(p('page-light'), { opacity: 0.75, duration: 0.8, ease: 'power1.in' }, 1.0)

  // the portrait fades until the frame is empty
  tl.to(p('author-picture'), { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 1.35)
  tl.to(p('reader', 'face'), { opacity: 0, duration: 0.15 }, 1.9)
  tl.to(p('reader', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.9)
  tl.to(p('reader', 'head'), { rotation: 0, duration: 0.3 }, 1.9)
  tl.to(p('reader', 'eyes'), { y: 0, duration: 0.2 }, 2.1)
}
</script>
