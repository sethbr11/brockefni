<!--
  Barthes, "The Death of the Author" — a reader in a lamplit room opens a novel. Threads spin out
  of the books all along the shelves and weave into her one book (the text as a tissue of
  quotations drawn from a thousand sources) while the author's framed portrait over the mantel
  fades until the frame is empty. The reader is born as the author dies.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="night" wall="brick-2" curtain="cloth-d" parlor-window="none" />

    <!-- fireplace with the author's portrait above the mantel -->
    <rect x="110" y="540" width="300" height="220" :fill="c('stone-3')" />
    <rect x="110" y="540" width="300" height="220" :fill="c('ink')" opacity="0.05" />
    <path d="M 170 760 L 170 630 Q 260 590 350 630 L 350 760 Z" :fill="c('ink')" />
    <Fire part="hearth" :x="260" :y="756" :scale="0.45" />
    <rect x="90" y="522" width="340" height="22" rx="3" :fill="c('stone')" />
    <Candle :x="140" :y="522" :h="56" :scale="0.8" />
    <Candle :x="380" :y="522" :h="56" :scale="0.8" />

    <KitPlace part="portrait" :x="260" :y="300">
      <path d="M -50 20 L 0 -6 L 50 20" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.45" />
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

    <!-- two bookcases, left and right, full of books -->
    <g v-for="(cs, k) in cases" :key="k">
      <rect :x="cs.x - 12" :y="cs.y - 12" :width="cs.w + 24" :height="760 - cs.y + 12" :fill="c('wood-3')" />
      <rect :x="cs.x" :y="cs.y" :width="cs.w" :height="760 - cs.y" :fill="c('wood-2')" />
      <rect :x="cs.x" :y="cs.y" :width="cs.w" :height="760 - cs.y" :fill="c('ink')" opacity="0.28" />
      <g v-for="(row, r) in cs.rows" :key="r">
        <rect v-for="(b, i) in row.books" :key="i" :x="b.x" :y="row.y - b.h" :width="b.w" :height="b.h" :fill="c(b.col)" />
        <rect v-for="(b, i) in row.books" :key="`s${i}`" :x="b.x + 2" :y="row.y - b.h * 0.7" :width="Math.max(2, b.w - 4)" height="3" :fill="c('gold')" opacity="0.8" />
        <rect :x="cs.x - 6" :y="row.y" :width="cs.w + 12" height="10" :fill="c('wood-3')" />
      </g>
    </g>

    <!-- a side table and reading lamp -->
    <rect x="990" y="650" width="110" height="12" :fill="c('wood')" />
    <rect x="1000" y="662" width="9" height="98" :fill="c('wood')" />
    <rect x="1080" y="662" width="9" height="98" :fill="c('wood')" />
    <Lamp kind="table" :x="1045" :y="650" :scale="1.3" />

    <!-- soft glow where the threads meet -->
    <circle data-part="hub-glow" :cx="hub[0]" :cy="hub[1]" r="120" :fill="c('glow')" opacity="0" />

    <!-- the reader -->
    <Figure
      part="reader"
      :x="810"
      :y="792"
      :scale="1.25"
      body="dress"
      robe="cloth-b"
      skirt="cloth-b"
      trim="highlight"
      hair="long"
      hair-color="hair"
      :arm-r="-26"
      :arm-l="26"
      :look="0"
      mood="neutral"
      mood-to="happy"
    />
    <Book part="book-closed" :x="hub[0]" :y="hub[1] + 56" :scale="0.62" cover="cloth-a" />
    <Book part="book-open" :x="hub[0]" :y="hub[1] + 56" :scale="0.62" open />

    <!-- threads out of the shelves into her book -->
    <Threads part="weave-a" :points="[hub, ...ptsA]" mode="star" reverse color="glow" :width="5" :bend="0.14" />
    <Threads part="weave-b" :points="[hub, ...ptsB]" mode="star" reverse color="gold" :width="5" :bend="0.14" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Book,
  Candle,
  Figure,
  Fire,
  KitPlace,
  Lamp,
  SceneStage,
  Threads,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const hub: [number, number] = [810, 566]

const colours = ['cloth-a', 'cloth-b', 'green-3', 'gold-2', 'cloth-d', 'stone', 'brick', 'wood', 'cloth-c', 'pink']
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
  tl.set(p('book-open'), { opacity: 0 }, 0)

  // she opens the novel and looks at it
  tl.to(p('reader', 'head'), { rotation: 8, duration: 0.3 }, 0.1)
  tl.to(p('reader', 'eyes'), { y: 8, duration: 0.25 }, 0.1)
  blink('reader', 0.4)
  tl.set(p('book-closed'), { opacity: 0 }, 0.55)
  tl.set(p('book-open'), { opacity: 1 }, 0.55)
  tl.from(p('book-open', 'pages'), { scaleX: 0.3, transformOrigin: '50% 100%', duration: 0.25, ease: 'back.out(2)' }, 0.55)

  // threads spin out of the shelves into her book
  const all = [
    ...ptsA.map((_, i) => ['weave-a', i] as const),
    ...ptsB.map((_, i) => ['weave-b', i] as const),
  ]
  all.forEach(([part, i], k) => {
    draw(p(part, `thread-${i}`), 0.75 + ((k * 7) % all.length) * 0.07, 0.5)
  })
  tl.to(p('hub-glow'), { opacity: 0.4, duration: 0.8, ease: 'power1.in' }, 1.0)

  // the portrait fades until the frame is empty
  tl.to(p('author-picture'), { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 1.35)
  tl.to(p('reader', 'face'), { opacity: 0, duration: 0.15 }, 1.9)
  tl.to(p('reader', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.9)
  tl.to(p('reader', 'head'), { rotation: 0, duration: 0.3 }, 1.9)
  tl.to(p('reader', 'eyes'), { y: 0, duration: 0.2 }, 2.1)
}
</script>
