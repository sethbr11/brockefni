<!--
  Moi, "I Am Not a Woman Writer" (2008). A writer at her desk, writing happily, entirely herself.
  Two critics come in, each holding up an empty picture frame over her, as if she must fit one:
    · the oval cameo ("woman"): inside it she turns into a decorative lady — her pen vanishes in a
      puff, her hands fold, a bow, pearls and roses appear;
    · the heavy gilt great-author frame ("the writer" = the universal, modelled on men): inside it a
      man's oversized suit drops onto her and a bigger, bearded head outline settles over hers.
  She looks from one frame to the other, shakes her head, and pushes both away. The empty frames
  are set down against the wall; the critics look at each other. She sits back and writes on,
  fast — a finished page flutters onto the pile. A woman, and a writer: no either/or.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <clipPath :id="clipA">
        <ellipse :cx="WX" :cy="A_Y" rx="125" ry="150" />
      </clipPath>
      <clipPath :id="clipB">
        <rect :x="WX - 112" :y="B_Y - 177" width="224" height="354" />
      </clipPath>
    </defs>

    <!-- ===== the study ===== -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.05" />
    <rect y="770" width="1600" height="130" :fill="c('wood')" />
    <rect y="762" width="1600" height="12" :fill="c('paper-2')" />
    <rect y="774" width="1600" height="126" :fill="c('wood-2')" opacity="0.35" />

    <!-- window, left of centre -->
    <rect x="430" y="140" width="220" height="250" :fill="c('wood-3')" />
    <rect x="442" y="152" width="196" height="226" :fill="c('sky')" />
    <path d="M 442 300 C 500 280 560 300 638 286 L 638 378 L 442 378 Z" :fill="c('far')" />
    <path d="M 540 152 L 540 378 M 442 264 L 638 264" :stroke="c('wood-3')" stroke-width="7" />
    <rect x="420" y="386" width="240" height="12" :fill="c('wood-2')" />

    <!-- bookcases at either side -->
    <g v-for="sx in [50, 1260]" :key="sx">
      <rect :x="sx" y="130" width="290" height="640" :fill="c('wood-2')" />
      <rect :x="sx + 12" y="142" width="266" height="616" :fill="c('wood-3')" />
      <g v-for="r in 4" :key="r">
        <rect :x="sx + 12" :y="142 + r * 154 - 12" width="266" height="12" :fill="c('wood-2')" />
        <rect
          v-for="(b, i) in books(sx + r)"
          :key="i"
          :x="b.x + sx + 18"
          :y="142 + r * 154 - 12 - b.h"
          :width="b.w"
          :height="b.h"
          :fill="c(b.col)"
        />
      </g>
    </g>

    <!-- office chair back, behind her -->
    <rect :x="WX - 92" y="420" width="184" height="170" rx="30" :fill="c('metal-2')" />

    <!-- ===== the writer: body (arms drawn separately so the desk sits between) ===== -->
    <Figure
      part="writer"
      :x="WX"
      :y="WY"
      :scale="WS"
      body="dress"
      robe="cloth-b"
      skirt="cloth-c"
      hair="long"
      hair-color="hair"
      :arms="false"
      mood="happy"
      :mood-to="['alarmed', 'cool']"
    />
    <!-- her left arm rests in her lap, behind the desk -->
    <KitPlace part="writer-arm-l" :x="WX" :y="WY" :scale="WS">
      <FigureArm side="l" :angle="-8" sleeve="cloth-b" skin="skin" />
    </KitPlace>

    <!-- ===== the desk ===== -->
    <path :d="`M ${WX - 172} 542 L ${WX + 182} 542 L ${WX + 206} 592 L ${WX - 196} 592 Z`" :fill="c('wood-3')" />
    <rect :x="WX - 196" y="592" width="402" height="14" :fill="c('wood')" />
    <rect :x="WX - 186" y="606" width="382" height="164" :fill="c('wood-2')" />
    <rect :x="WX - 170" y="620" width="160" height="40" rx="4" :fill="c('wood')" />
    <rect :x="WX - 98" y="636" width="16" height="6" rx="3" :fill="c('gold')" />
    <!-- lamp, mug -->
    <Lamp kind="table" :x="WX + 156" :y="556" :scale="1.15" :on="false" />
    <rect :x="WX - 150" y="548" width="24" height="26" rx="4" :fill="c('cloth-a')" />
    <path :d="`M ${WX - 126} 554 q 12 2 0 14`" fill="none" :stroke="c('cloth-a')" stroke-width="4" />

    <!-- the pile of finished pages, right of her -->
    <g>
      <path
        v-for="k in 3"
        :key="k"
        :d="sheet(PILE_X, 584 - k * 4)"
        :fill="c('highlight')"
        :stroke="c('paper-2')"
        stroke-width="2"
      />
    </g>

    <!-- the page she writes on -->
    <path :d="sheet(PAGE_X, 584)" :fill="c('highlight')" :stroke="c('paper-2')" stroke-width="2" />
    <g data-part="lines-1" fill="none" :stroke="c('paper-ink')" stroke-width="2.4" stroke-linecap="round">
      <path v-for="(d, i) in lines" :key="i" :data-part="`l1-${i}`" :d="d" pathLength="1" />
    </g>
    <g fill="none" :stroke="c('paper-ink')" stroke-width="2.4" stroke-linecap="round">
      <path v-for="(d, i) in lines.slice(0, 2)" :key="i" :data-part="`l2-${i}`" :d="d" pathLength="1" />
    </g>

    <!-- a finished page that flies to the pile -->
    <KitPlace part="flyer" :x="PAGE_X" :y="584" style="opacity: 0">
      <path :d="sheet(0, 0)" :fill="c('highlight')" :stroke="c('paper-2')" stroke-width="2" />
      <g fill="none" :stroke="c('paper-ink')" stroke-width="2.4" stroke-linecap="round" :transform="`translate(${-PAGE_X} -584)`">
        <path v-for="(d, i) in lines" :key="i" :d="d" />
      </g>
    </KitPlace>

    <!-- her writing arm, in front of the desk, pen in hand -->
    <KitPlace part="writer-arm-r" :x="WX" :y="WY" :scale="WS">
      <FigureArm side="r" :angle="50" sleeve="cloth-b" skin="skin">
        <template #hand>
          <g data-part="pen" transform="translate(0 10) rotate(-70)">
            <path d="M 0 0 L -4 -12 L 4 -12 Z" :fill="c('ink')" />
            <rect x="-5" y="-80" width="10" height="70" rx="3" :fill="c('cloth-a')" />
            <rect x="-5" y="-80" width="10" height="16" rx="3" :fill="c('ink')" />
            <rect x="3" y="-78" width="3" height="22" :fill="c('gold')" />
          </g>
        </template>
      </FigureArm>
    </KitPlace>

    <!-- ===== what frame A makes of her: a decorative lady, hands folded, pen gone ===== -->
    <g data-part="view-a" :clip-path="`url(#${clipA})`" style="opacity: 0">
      <rect :x="WX - 130" :y="A_Y - 155" width="260" height="310" :fill="c('highlight')" />
      <rect :x="WX - 130" :y="A_Y - 155" width="260" height="310" :fill="c('pink')" opacity="0.45" />
      <Figure
        part="lady"
        :x="WX"
        :y="WY"
        :scale="WS"
        body="dress"
        robe="cloth-b"
        skirt="cloth-c"
        hair="long"
        hair-color="hair"
        :arm-l="-8"
        :arm-r="50"
        mood="alarmed"
        mood-to="happy"
      >
        <template #hand-r>
          <g data-part="lady-pen" transform="translate(0 10) rotate(-70)">
            <path d="M 0 0 L -4 -12 L 4 -12 Z" :fill="c('ink')" />
            <rect x="-5" y="-80" width="10" height="70" rx="3" :fill="c('cloth-a')" />
            <rect x="-5" y="-80" width="10" height="16" rx="3" :fill="c('ink')" />
          </g>
        </template>
      </Figure>
      <Burst part="poof" :x="WX - 34" :y="538" :scale="0.5" color="pink" style="opacity: 0" />
      <!-- the prettifying: bow, rosy cheeks, pearls, roses round the oval -->
      <g data-part="lady-trim" style="opacity: 0">
        <g :transform="`translate(${WX - 44} 356) rotate(-18)`">
          <path d="M 0 0 L -30 -18 L -30 18 Z M 0 0 L 30 -18 L 30 18 Z" :fill="c('pink')" />
          <circle r="9" :fill="c('cloth-a')" />
        </g>
        <circle :cx="WX - 36" cy="440" r="10" :fill="c('pink')" />
        <circle :cx="WX + 36" cy="440" r="10" :fill="c('pink')" />
        <circle
          v-for="(pt, i) in pearls"
          :key="`p${i}`"
          :cx="pt[0]"
          :cy="pt[1]"
          r="5"
          :fill="c('highlight')"
          :stroke="c('stone-2')"
          stroke-width="1.5"
        />
        <g v-for="(pt, i) in roses" :key="`r${i}`" :transform="`translate(${pt[0]} ${pt[1]})`">
          <ellipse cx="-12" cy="6" rx="12" ry="6" :fill="c('green')" />
          <circle r="11" :fill="c(i % 2 ? 'pink' : 'cloth-a')" />
          <circle r="5" :fill="c('highlight')" opacity="0.6" />
        </g>
      </g>
    </g>

    <!-- ===== what frame B makes of her: a man's shape, much too big ===== -->
    <g data-part="view-b" :clip-path="`url(#${clipB})`" style="opacity: 0">
      <rect :x="WX - 115" :y="B_Y - 180" width="230" height="360" :fill="c('wood-2')" />
      <ellipse :cx="WX" :cy="B_Y - 40" rx="110" ry="150" :fill="c('wood')" opacity="0.5" />
      <Figure
        part="copy-b"
        :x="WX"
        :y="WY"
        :scale="WS"
        body="dress"
        robe="cloth-b"
        skirt="cloth-c"
        hair="long"
        hair-color="hair"
        :arm-l="-8"
        :arm-r="50"
        mood="alarmed"
      />
      <!-- the great author's suit: square shoulders far wider than hers -->
      <KitPlace part="suit" :x="WX" :y="0">
        <path
          d="M -36 474 L -114 458 Q -128 460 -128 476 L -128 640 L 128 640 L 128 476 Q 128 460 114 458 L 36 474 Z"
          :fill="c('ink')"
        />
        <path d="M -34 474 L 0 566 L 34 474 Z" :fill="c('highlight')" />
        <path d="M -8 478 L 8 478 L 6 540 L 0 552 L -6 540 Z" :fill="c('cloth-a')" />
        <path d="M -36 474 L 0 566 L -20 518 Z M 36 474 L 0 566 L 20 518 Z" :fill="c('metal-2')" opacity="0.5" />
        <path d="M -84 486 L -84 640 M 84 486 L 84 640" :stroke="c('metal-2')" stroke-width="4" opacity="0.6" />
        <circle cx="0" cy="590" r="5" :fill="c('metal-2')" />
        <circle cx="0" cy="612" r="5" :fill="c('metal-2')" />
      </KitPlace>
      <!-- and a bigger, bearded head settles round hers -->
      <KitPlace part="man-head" :x="WX" :y="392">
        <path
          d="M -96 -20 C -100 -96 -52 -114 0 -114 C 52 -114 100 -96 96 -20 L 99 30 C 99 86 52 110 0 110 C -52 110 -99 86 -99 30 Z"
          :fill="c('ink')"
          fill-opacity="0.28"
          :stroke="c('gold')"
          stroke-width="5"
          stroke-dasharray="14 9"
        />
        <path
          d="M -92 -38 C -50 -70 50 -70 92 -38 M -97 14 C -60 56 -22 44 0 34 C 22 44 60 56 97 14"
          fill="none"
          :stroke="c('gold')"
          stroke-width="4"
          stroke-dasharray="10 9"
        />
      </KitPlace>
    </g>

    <!-- ===== frame A: the oval cameo ===== -->
    <KitPlace part="frame-a" :x="-40" :y="A_Y">
      <path :d="ovalRing(148, 172, 125, 150)" :fill="c('gold')" fill-rule="evenodd" />
      <ellipse rx="129" ry="154" fill="none" :stroke="c('gold-2')" stroke-width="6" />
      <ellipse rx="146" ry="170" fill="none" :stroke="c('gold-2')" stroke-width="3" />
      <circle
        v-for="(pt, i) in beads"
        :key="i"
        :cx="pt[0]"
        :cy="pt[1]"
        r="4.5"
        :fill="c('gold-2')"
      />
      <!-- the crest: a rosette and ribbon tails -->
      <path d="M -6 -176 L -26 -140 L -14 -142 L -8 -128 L 2 -168 Z M 6 -176 L 26 -140 L 14 -142 L 8 -128 L -2 -168 Z" :fill="c('pink')" />
      <circle cy="-178" r="20" :fill="c('gold')" />
      <circle cy="-178" r="12" :fill="c('pink')" />
      <circle cy="-178" r="5" :fill="c('gold-2')" />
    </KitPlace>

    <!-- ===== frame B: the heavy gilt great-author frame ===== -->
    <KitPlace part="frame-b" :x="1820" :y="B_Y">
      <path :d="rectRing(140, 205, 112, 177)" :fill="c('gold-2')" fill-rule="evenodd" />
      <path :d="rectRing(130, 195, 120, 185)" :fill="c('wood-2')" fill-rule="evenodd" />
      <path :d="rectRing(118, 183, 112, 177)" :fill="c('gold')" fill-rule="evenodd" />
      <circle v-for="(pt, i) in corners" :key="i" :cx="pt[0]" :cy="pt[1]" r="11" :fill="c('gold')" />
      <rect x="-34" y="186" width="68" height="16" rx="3" :fill="c('gold')" />
      <rect x="-24" y="192" width="48" height="4" :fill="c('gold-2')" />
    </KitPlace>

    <!-- ===== the two critics ===== -->
    <Figure
      part="critic-m"
      :x="-320"
      :y="770"
      :scale="1.15"
      body="suit"
      robe="metal-2"
      legs="metal-2"
      trim="cloth-a"
      hair="short"
      hair-color="ink"
      :arm-r="-125"
      mood="neutral"
      mood-to="alarmed"
    />
    <Figure
      part="critic-w"
      :x="2110"
      :y="770"
      :scale="1.15"
      body="suit"
      robe="cloth-d"
      legs="ink"
      trim="highlight"
      skin="skin-3"
      skin2="skin-3-shade"
      hair="long"
      hair-color="ink"
      :arm-l="130"
      mood="neutral"
      mood-to="alarmed"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Burst, Figure, KitPlace, Lamp, SceneStage, c, type SceneApi } from '../kit'
import FigureArm from '../kit/figure/FigureArm.vue'

defineProps<{ period: string; title: string; initial?: string }>()

/* the writer's placement (copies inside the frames use the same) */
const WX = 860
const WY = 704
const WS = 1.1
/* where each frame is held over her (centre) */
const A_Y = 470
const B_Y = 440
/* the page she writes on and the pile of finished pages (left edge of a sheet's front) */
const PAGE_X = 772
const PILE_X = 924

const uid = useId()
const clipA = `cp-naww-a-${uid}`
const clipB = `cp-naww-b-${uid}`

/** a sheet of paper lying on the desk, foreshortened: front edge at y, 112 wide */
function sheet(x: number, y: number) {
  return `M ${x + 8} ${y - 30} L ${x + 104} ${y - 30} L ${x + 112} ${y} L ${x} ${y} Z`
}
/** a line of handwriting (scribble), no letters */
function scribble(x0: number, x1: number, y: number, seed: number) {
  let d = `M ${x0} ${y}`
  let x = x0
  let k = seed
  while (x < x1 - 6) {
    k = (k * 37 + 11) % 23
    const w = 5 + (k % 4)
    const h = 1.2 + (k % 3) * 0.6
    d += ` q ${w / 2} ${-h * 2} ${w} 0`
    x += w
    if (k % 7 === 0) {
      d += ` m 5 0`
      x += 5
    }
  }
  return d
}
const lines = [0, 1, 2, 3].map((i) =>
  scribble(PAGE_X + 14 - i, PAGE_X + 100 - (i === 3 ? 30 : 0) + i, 562 + i * 6.5, i + 3)
)

function ovalRing(rx: number, ry: number, ix: number, iy: number) {
  const e = (a: number, b: number) =>
    `M ${-a} 0 A ${a} ${b} 0 1 0 ${a} 0 A ${a} ${b} 0 1 0 ${-a} 0 Z`
  return `${e(rx, ry)} ${e(ix, iy)}`
}
function rectRing(w: number, h: number, iw: number, ih: number) {
  return `M ${-w} ${-h} H ${w} V ${h} H ${-w} Z M ${-iw} ${-ih} H ${iw} V ${ih} H ${-iw} Z`
}
const beads = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2
  return [+(Math.cos(a) * 137).toFixed(1), +(Math.sin(a) * 161).toFixed(1)]
})
const corners = [
  [-126, -191],
  [126, -191],
  [-126, 191],
  [126, 191],
]
/** pearls along her neckline; roses round the inside of the oval */
const pearls = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8
  return [WX - 26 + t * 52, 484 + Math.sin(t * Math.PI) * 16]
})
const roses = [
  [WX - 104, A_Y + 70],
  [WX - 86, A_Y + 108],
  [WX - 52, A_Y + 134],
  [WX + 52, A_Y + 134],
  [WX + 86, A_Y + 108],
  [WX + 104, A_Y + 70],
  [WX - 108, A_Y - 60],
  [WX + 108, A_Y - 60],
]

const cols = ['cloth-a', 'cloth-b', 'green-3', 'gold', 'cloth-d', 'cloth-c', 'brick']
function books(seed: number) {
  const out: { x: number; w: number; h: number; col: string }[] = []
  let x = 0
  let n = seed * 7
  while (x < 236) {
    n = (n * 31 + 17) % 97
    const w = 16 + (n % 3) * 6
    out.push({ x, w, h: 84 + (n % 5) * 8, col: cols[n % cols.length]! })
    x += w + 2
  }
  return out
}

function build({ tl, p, establish, turn, blink, draw, pop, exit, zoom }: SceneApi) {
  establish()
  const writer = [p('writer'), p('writer-arm-l'), p('writer-arm-r')].join(', ')
  const armR = p('writer-arm-r', 'arm-r')
  const armL = p('writer-arm-l', 'arm-l')
  const face = (fig: string, from: string, to: string, at: number) => {
    tl.to(p(fig, from), { opacity: 0, duration: 0.12 }, at)
    tl.to(p(fig, to), { opacity: 1, duration: 0.12 }, at)
  }
  /** the writing hand jiggles along as a line of scribble appears */
  const write = (line: string, at: number, dur: number) => {
    draw(line, at, dur)
    tl.to(armR, { rotation: 46, x: 6, duration: dur / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at)
  }
  /** a few steps' bob while walking */
  const walk = (fig: string, at: number, dur: number) =>
    tl.to(p(fig, 'pose'), { y: -10, duration: dur / 6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, at)

  /* ---- 0 – 0.6: she writes, happily ---- */
  write(p('l1-0'), 0.1, 0.22)
  write(p('l1-1'), 0.34, 0.22)
  blink('writer', 0.45)

  /* ---- 0.3 – 1.4: frame A, the cameo ("woman") ---- */
  tl.to(p('critic-m'), { x: 580, duration: 0.45, ease: 'power2.out' }, 0.25)
  tl.to(p('frame-a'), { x: WX, duration: 0.45, ease: 'power2.out' }, 0.25)
  walk('critic-m', 0.25, 0.45)
  turn(p('writer', 'head'), 0.62, -6, 0.15)
  face('writer', 'face', 'face-alt', 0.66)
  tl.to(p('view-a'), { opacity: 1, duration: 0.1 }, 0.78)
  // inside the oval her pen goes — poof — her hands fold, and she is prettified
  tl.to(p('lady-pen'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.14, ease: 'power2.in' }, 0.92)
  tl.to(p('poof'), { opacity: 1, duration: 0.01 }, 0.96)
  pop(p('poof'), 0.96, 0.2)
  exit(p('poof'), 1.12, 0.12)
  turn(p('lady', 'arm-r'), 1.02, 30, 0.22, 'back.out(1.6)')
  turn(p('lady', 'arm-l'), 1.02, -30, 0.22, 'back.out(1.6)')
  face('lady', 'face', 'face-alt', 1.08)
  tl.to(p('lady-trim'), { opacity: 1, duration: 0.01 }, 1.06)
  tl.from(p('lady-trim') + ' > *', { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.18, stagger: 0.005, ease: 'back.out(2)' }, 1.06)

  /* ---- 1.3 – 2.4: frame B, the great author ("the writer") ---- */
  tl.to(p('view-a'), { opacity: 0, duration: 0.1 }, 1.42)
  tl.to(p('frame-a'), { x: 610, duration: 0.22, ease: 'power2.inOut' }, 1.46)
  tl.to(p('critic-m'), { x: 330, duration: 0.22, ease: 'power2.inOut' }, 1.46)
  tl.to(p('critic-w'), { x: WX + 290, duration: 0.45, ease: 'power2.out' }, 1.28)
  tl.to(p('frame-b'), { x: WX, duration: 0.45, ease: 'power2.out' }, 1.28)
  walk('critic-w', 1.28, 0.45)
  turn(p('writer', 'head'), 1.5, 6, 0.15)
  tl.to(p('view-b'), { opacity: 1, duration: 0.1 }, 1.76)
  tl.from(p('suit'), { y: -360, duration: 0.24, ease: 'bounce.out' }, 1.84)
  tl.from(p('man-head'), { scale: 1.7, opacity: 0, duration: 0.22, ease: 'power2.out' }, 2.02)

  /* ---- 2.35 – 3.4: neither — she looks at each, shakes her head, pushes both away ---- */
  tl.to(p('view-b'), { opacity: 0, duration: 0.1 }, 2.34)
  tl.to(p('frame-b'), { x: 1110, duration: 0.22, ease: 'power2.inOut' }, 2.38)
  tl.to(p('critic-w'), { x: 1400, duration: 0.22, ease: 'power2.inOut' }, 2.38)
  // looks left at the cameo, then right at the great author
  turn(p('writer', 'head'), 2.5, -9, 0.14)
  tl.to(p('writer', 'eyes'), { x: -9, duration: 0.12 }, 2.5)
  turn(p('writer', 'head'), 2.7, 9, 0.14)
  tl.to(p('writer', 'eyes'), { x: 9, duration: 0.12 }, 2.7)
  // shakes her head: no
  tl.to(p('writer', 'eyes'), { x: 0, duration: 0.1 }, 2.88)
  face('writer', 'face-alt', 'face-alt-2', 2.88)
  tl.to(p('writer', 'head'), {
    keyframes: [
      { rotation: -9, duration: 0.07 },
      { rotation: 9, duration: 0.07 },
      { rotation: -7, duration: 0.07 },
      { rotation: 0, duration: 0.07 },
    ],
    ease: 'sine.inOut',
  }, 2.88)
  // rises a little and pushes both frames away, pen still in hand
  tl.to(writer, { y: WY - 34, duration: 0.2, ease: 'power2.out' }, 3.12)
  turn(armL, 3.12, 82, 0.22, 'power2.out')
  turn(armR, 3.12, -82, 0.22, 'power2.out')
  tl.to(armR, { x: 0, duration: 0.1 }, 3.12)
  tl.to(p('frame-a'), { x: 520, rotation: -8, duration: 0.24, ease: 'power2.out' }, 3.2)
  tl.to(p('critic-m'), { x: 250, duration: 0.24, ease: 'power2.out' }, 3.2)
  tl.to(p('critic-m', 'pose'), { rotation: -6, duration: 0.12, yoyo: true, repeat: 1 }, 3.2)
  tl.to(p('frame-b'), { x: 1200, rotation: 8, duration: 0.24, ease: 'power2.out' }, 3.2)
  tl.to(p('critic-w'), { x: 1490, duration: 0.24, ease: 'power2.out' }, 3.2)
  tl.to(p('critic-w', 'pose'), { rotation: 6, duration: 0.12, yoyo: true, repeat: 1 }, 3.2)

  /* ---- 3.4 – 4.2: the frames set down, empty; she writes on ---- */
  tl.to(p('frame-a'), { x: 505, y: 770 - 172, rotation: -4, duration: 0.32, ease: 'power2.inOut' }, 3.44)
  tl.to(p('critic-m'), { x: 280, duration: 0.32, ease: 'power2.inOut' }, 3.44)
  turn(p('critic-m', 'arm-r'), 3.44, -40, 0.32)
  tl.to(p('frame-b'), { x: 1225, y: 770 - 205, rotation: 4, duration: 0.32, ease: 'power2.inOut' }, 3.44)
  tl.to(p('critic-w'), { x: 1470, duration: 0.32, ease: 'power2.inOut' }, 3.44)
  turn(p('critic-w', 'arm-l'), 3.44, 40, 0.32)
  // the critics look at each other, nonplussed
  face('critic-m', 'face', 'face-alt', 3.7)
  face('critic-w', 'face', 'face-alt', 3.7)
  turn(p('critic-m', 'head'), 3.7, 8, 0.16)
  tl.to(p('critic-m', 'eyes'), { x: 9, duration: 0.14 }, 3.7)
  turn(p('critic-w', 'head'), 3.7, -8, 0.16)
  tl.to(p('critic-w', 'eyes'), { x: -9, duration: 0.14 }, 3.7)
  turn(p('critic-m', 'arm-r'), 3.8, -22, 0.16)
  turn(p('critic-m', 'arm-l'), 3.8, 22, 0.16)
  turn(p('critic-w', 'arm-l'), 3.8, 22, 0.16)
  turn(p('critic-w', 'arm-r'), 3.8, -22, 0.16)

  // she sits back down and writes, fast
  tl.to(writer, { y: WY, duration: 0.2, ease: 'power2.inOut' }, 3.42)
  turn(armL, 3.42, -8, 0.2)
  turn(armR, 3.42, 50, 0.2)
  face('writer', 'face-alt-2', 'face', 3.5)
  zoom(3.5, 1.1, 0.7, { x: WX, y: 470 })
  write(p('l1-2'), 3.62, 0.12)
  write(p('l1-3'), 3.76, 0.1)
  // the finished page flutters onto the pile; a fresh one under her pen
  tl.set(p('flyer'), { opacity: 1 }, 3.88)
  tl.set(p('lines-1'), { opacity: 0 }, 3.88)
  tl.to(p('flyer'), {
    keyframes: [
      { x: PAGE_X + 70, y: 520, rotation: -14, duration: 0.14, ease: 'power2.out' },
      { x: PILE_X, y: 584 - 16, rotation: 0, duration: 0.16, ease: 'power2.in' },
    ],
  }, 3.88)
  write(p('l2-0'), 3.96, 0.11)
  write(p('l2-1'), 4.08, 0.1)
  blink('writer', 4.0)
}
</script>
