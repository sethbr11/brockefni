<!--
  Saussure, Course in General Linguistics — his own chess analogy. Two men play chess in a Geneva
  parlor, c. 1910. A knight tips off the board and rolls away across the floor, lost. The man it
  belonged to takes a coat button and lays it on the knight's square; his opponent nods and plays
  on. The game goes on exactly as before: a piece is worth what it is in relation to the others,
  not what it is made of.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="cloth-c" curtain="cloth-d" />

    <!-- a framed landscape and a side table with a lamp, on the wall opposite the window -->
    <rect x="300" y="170" width="250" height="180" rx="4" :fill="c('gold-2')" />
    <rect x="312" y="182" width="226" height="156" :fill="c('sky-2')" />
    <path d="M 312 338 L 312 300 Q 380 250 440 290 Q 490 262 538 292 L 538 338 Z" :fill="c('green-3')" />
    <path d="M 312 338 L 312 318 Q 420 300 538 322 L 538 338 Z" :fill="c('green-4')" />
    <circle cx="500" cy="216" r="16" :fill="c('sun')" />
    <rect x="130" y="640" width="150" height="14" :fill="c('wood')" />
    <rect x="142" y="654" width="10" height="106" :fill="c('wood')" />
    <rect x="258" y="654" width="10" height="106" :fill="c('wood')" />
    <Lamp kind="table" :x="205" :y="640" :scale="1.3" />

    <!-- an armchair at the far right -->
    <path d="M 1380 560 Q 1380 520 1430 520 L 1520 520 Q 1570 520 1570 560 L 1570 740 L 1380 740 Z" :fill="c('cloth-a')" />
    <rect x="1360" y="650" width="230" height="100" rx="30" :fill="c('cloth-a')" />
    <rect x="1360" y="650" width="230" height="100" rx="30" :fill="c('ink')" opacity="0.14" />
    <rect x="1385" y="750" width="14" height="30" :fill="c('wood-3')" />
    <rect x="1555" y="750" width="14" height="30" :fill="c('wood-3')" />

    <!-- the players -->
    <Figure
      part="player-a"
      :x="440"
      :y="775"
      :scale="1.12"
      body="coat"
      robe="cloth-b"
      trim="highlight"
      legs="ink"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      :look="0.6"
      :tilt="4"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="player-b"
      :x="1160"
      :y="775"
      :scale="1.12"
      body="coat"
      robe="wood-3"
      trim="highlight"
      legs="ink"
      hair="short"
      hair-color="gold-2"
      :look="-0.6"
      :tilt="-4"
      mood="neutral"
      mood-to="alarmed"
    >
      <template #hand-l>
        <g data-part="button-hand" opacity="0" :transform="`translate(0 -6)`">
          <Button :r="16" />
        </g>
      </template>
    </Figure>

    <!-- the chess table: board in perspective, men standing on it -->
    <g>
      <!-- legs and apron -->
      <rect x="530" y="640" width="540" height="22" :fill="c('wood-2')" />
      <rect x="556" y="660" width="26" height="106" :fill="c('wood')" />
      <rect x="1018" y="660" width="26" height="106" :fill="c('wood')" />
      <rect x="556" y="660" width="26" height="106" :fill="c('ink')" opacity="0.14" />
      <path d="M 500 628 L 1100 628 L 1068 584 L 532 584 Z" :fill="c('wood-3')" />
      <path d="M 500 628 L 1100 628 L 1100 646 L 500 646 Z" :fill="c('wood')" />
      <!-- the board -->
      <path :d="`M ${B.bl[0] - 8} ${B.bl[1] + 2} L ${B.br[0] + 8} ${B.br[1] + 2} L ${B.tr[0] + 5} ${B.tr[1] - 2} L ${B.tl[0] - 5} ${B.tl[1] - 2} Z`" :fill="c('wood-3')" />
      <path
        v-for="(s, i) in squares"
        :key="i"
        :d="s.d"
        :fill="c(s.dark ? 'wood' : 'cloth-c')"
      />
    </g>

    <!-- the men, back rank to front; the knight is its own part -->
    <Piece
      v-for="(pc, i) in pieces"
      :key="i"
      :part="pc.part"
      :kind="pc.kind"
      :dark="pc.dark"
      :x="pc.x"
      :y="pc.y"
      :scale="pc.s"
    />

    <!-- the coat button that takes the knight's place -->
    <KitPlace part="button" :x="knightAt[0]" :y="knightAt[1] - 4">
      <g opacity="0" data-part="button-face">
        <Button :r="23" flat />
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'
import {
  Backdrop,
  Figure,
  KitPlace,
  Lamp,
  SceneStage,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a four-hole coat button; `flat` draws it lying on the board (squashed) */
const Button = defineComponent({
  props: { r: { type: Number, default: 16 }, flat: Boolean },
  setup(props) {
    return () => {
      const r = props.r
      const k = props.flat ? 0.42 : 1
      return h('g', { transform: `scale(1 ${k})` }, [
        h('circle', { r: r + 3, fill: c('ink'), opacity: 0.25, cy: props.flat ? 6 : 0 }),
        h('circle', { r, fill: c('gold-2') }),
        h('circle', { r: r * 0.72, fill: 'none', stroke: c('gold'), 'stroke-width': 3 }),
        ...[
          [-0.28, -0.28],
          [0.28, -0.28],
          [-0.28, 0.28],
          [0.28, 0.28],
        ].map(([a, b]) =>
          h('circle', { cx: a! * r, cy: b! * r, r: r * 0.11, fill: c('ink') })
        ),
      ])
    }
  },
})

/** a chessman; anchor = the centre of its base, ~56 tall at scale 1 */
const Piece = defineComponent({
  props: {
    kind: { type: String, required: true },
    dark: Boolean,
    x: Number,
    y: Number,
    scale: Number,
    part: String,
  },
  setup(props) {
    return () => {
      const col = c(props.dark ? 'ink' : 'highlight')
      const edge = c('ink')
      const base = [
        h('ellipse', { cx: 0, cy: -1, rx: 17, ry: 5, fill: edge, opacity: 0.25 }),
        h('path', { d: 'M -15 0 Q -15 -8 -10 -9 L 10 -9 Q 15 -8 15 0 Z', fill: col }),
      ]
      const shape: Record<string, ReturnType<typeof h>[]> = {
        pawn: [
          h('path', { d: 'M -9 -8 Q -7 -22 0 -24 Q 7 -22 9 -8 Z', fill: col }),
          h('circle', { cy: -30, r: 9, fill: col }),
        ],
        rook: [
          h('path', { d: 'M -10 -8 L -8 -34 L -13 -34 L -13 -46 L -7 -46 L -7 -40 L -2 -40 L -2 -46 L 2 -46 L 2 -40 L 7 -40 L 7 -46 L 13 -46 L 13 -34 L 8 -34 L 10 -8 Z', fill: col }),
        ],
        bishop: [
          h('path', { d: 'M -9 -8 Q -8 -26 -3 -32 Q -12 -42 0 -54 Q 12 -42 3 -32 Q 8 -26 9 -8 Z', fill: col }),
          h('circle', { cy: -58, r: 4, fill: col }),
        ],
        king: [
          h('path', { d: 'M -11 -8 Q -9 -30 -5 -38 Q -16 -44 -8 -50 L 8 -50 Q 16 -44 5 -38 Q 9 -30 11 -8 Z', fill: col }),
          h('rect', { x: -2.5, y: -64, width: 5, height: 16, fill: col }),
          h('rect', { x: -7, y: -59, width: 14, height: 5, fill: col }),
        ],
        queen: [
          h('path', { d: 'M -11 -8 Q -9 -30 -6 -40 L -12 -54 L -5 -48 L 0 -58 L 5 -48 L 12 -54 L 6 -40 Q 9 -30 11 -8 Z', fill: col }),
        ],
        knight: [
          h('path', { d: 'M -12 -8 Q -10 -22 -3 -36 L -8 -42 L -1 -43 L 3 -52 Q 10 -48 10 -40 Q 20 -34 17 -27 L 8 -28 L 2 -22 Q 10 -16 12 -8 Z', fill: col }),
          h('circle', { cx: 6, cy: -42, r: 1.8, fill: props.dark ? c('highlight') : edge }),
        ],
      }
      return h(
        KitPlace,
        { part: props.part, x: props.x, y: props.y, scale: props.scale },
        () => [...base, ...(shape[props.kind] ?? [])]
      )
    }
  },
})

/** bilinear board: back edge narrower than the front (rendered in perspective) */
const B = { tl: [598, 590], tr: [1002, 590], bl: [548, 626], br: [1052, 626] }
const at = (col: number, row: number): [number, number] => {
  // col, row in 0…8 (row 0 = back)
  const f = row / 8
  const lx = B.tl[0]! + (B.bl[0]! - B.tl[0]!) * f
  const rx = B.tr[0]! + (B.br[0]! - B.tr[0]!) * f
  return [lx + ((rx - lx) * col) / 8, B.tl[1]! + (B.bl[1]! - B.tl[1]!) * f]
}
const squares = Array.from({ length: 64 }, (_, i) => {
  const col = i % 8
  const row = Math.floor(i / 8)
  const [a, b, c2, d] = [at(col, row), at(col + 1, row), at(col + 1, row + 1), at(col, row + 1)]
  return {
    dark: (col + row) % 2 === 1,
    d: `M ${a} L ${b} L ${c2} L ${d} Z`,
  }
})
/** foot of a piece standing in a square */
const foot = (col: number, row: number): [number, number] => {
  const [x, y] = at(col + 0.5, row + 0.8)
  return [x, y]
}
const sc = (row: number) => 0.95 + row * 0.06

const layout: [string, number, number, boolean][] = [
  ['rook', 0, 0, false],
  ['king', 4, 0, false],
  ['bishop', 5, 0, false],
  ['pawn', 0, 2, false],
  ['pawn', 2, 2, false],
  ['pawn', 4, 3, false],
  ['queen', 3, 3, false],
  ['bishop', 1, 4, false],
  ['pawn', 7, 3, true],
  ['pawn', 4, 5, true],
  ['rook', 7, 5, true],
  ['knight', 6, 4, true],
  ['king', 6, 7, true],
  ['pawn', 2, 5, true],
  ['pawn', 1, 6, true],
  ['queen', 5, 7, true],
]
const pieces = layout
  .map(([kind, col, row, dark], i) => {
    const [x, y] = foot(col, row)
    return {
      kind,
      dark,
      x,
      y,
      s: sc(row),
      row,
      part: kind === 'knight' ? 'knight' : `pc-${i}`,
    }
  })
  .sort((a, b) => a.row - b.row)
const knightAt = foot(6, 4)

function build({ tl, p, establish, turn, bob, blink, zoom }: SceneApi) {
  establish()

  // the players study the board
  tl.to(p('player-a', 'head'), { rotation: 8, duration: 0.4, ease: 'sine.inOut' }, 0.1)
  turn(p('player-a', 'arm-r'), 0.2, -50, 0.3)
  blink('player-b', 0.4)

  // A reaches across for his move, his sleeve catches the black knight and it tips over
  turn(p('player-a', 'arm-r'), 0.5, -105, 0.35, 'power2.out')
  tl.to(p('player-a', 'pose'), { rotation: 8, duration: 0.35, ease: 'power2.out' }, 0.5)
  tl.to(p('knight'), { rotation: 70, duration: 0.2, ease: 'power2.in' }, 0.85)
  tl.to(p('knight'), { x: '+=40', y: '+=22', duration: 0.2, ease: 'power1.in' }, 0.85)
  // it rolls off the front of the table, drops to the floor, bounces and rolls out of reach
  tl.to(p('knight'), { rotation: 200, x: 1010, y: 650, duration: 0.2, ease: 'none' }, 1.05)
  tl.to(p('knight'), { y: 788, duration: 0.3, ease: 'power2.in' }, 1.1)
  tl.to(p('knight'), { rotation: 420, x: 1300, duration: 0.6, ease: 'power1.out' }, 1.1)
  tl.to(p('knight'), { y: 770, duration: 0.14, ease: 'power2.out' }, 1.4)
  tl.to(p('knight'), { y: 788, duration: 0.16, ease: 'power2.in' }, 1.54)
  turn(p('player-a', 'arm-r'), 0.95, -20, 0.3)
  tl.to(p('player-a', 'pose'), { rotation: 0, duration: 0.3 }, 0.95)

  // both look down at it, then at each other: nothing to be done
  tl.to(p('player-b', 'eyes'), { x: 0, y: 8, duration: 0.2 }, 1.05)
  tl.to(p('player-a', 'eyes'), { y: 8, duration: 0.2 }, 1.05)
  tl.to(p('player-b', 'face'), { opacity: 0, duration: 0.12 }, 1.1)
  tl.to(p('player-b', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.1)
  tl.to(p('player-b', 'head'), { rotation: 8, duration: 0.3 }, 1.1)

  // B pulls a button off his coat and holds it up
  turn(p('player-b', 'arm-l'), 1.6, 50, 0.3, 'power2.out')
  tl.set(p('button-hand'), { opacity: 1 }, 1.7)
  tl.to(p('player-b', 'head'), { rotation: 0, duration: 0.2 }, 1.65)
  tl.to(p('player-b', 'face'), { opacity: 1, duration: 0.12 }, 1.7)
  tl.to(p('player-b', 'face-alt'), { opacity: 0, duration: 0.12 }, 1.7)
  tl.to(p('player-b', 'eyes'), { y: 0, x: 0, duration: 0.2 }, 1.7)

  // lays it on the knight's square
  turn(p('player-b', 'arm-l'), 1.95, 100, 0.3, 'power2.inOut')
  tl.to(p('player-b', 'pose'), { rotation: -12, duration: 0.3, ease: 'power2.inOut' }, 1.95)
  tl.set(p('button-hand'), { opacity: 0 }, 2.25)
  tl.set(p('button-face'), { opacity: 1 }, 2.25)
  tl.fromTo(
    p('button'),
    { x: knightAt[0]! + 70, y: knightAt[1]! - 40 },
    { x: knightAt[0], y: knightAt[1]! - 4, duration: 0.2, ease: 'power2.in' },
    2.25
  )

  // the camera leans in on the board
  zoom(1.75, 1.4, 0.7, { x: 800, y: 640 })

  // A nods and plays on as if nothing had changed
  tl.to(p('player-a', 'head'), { rotation: 0, duration: 0.2 }, 2.3)
  tl.to(p('player-a', 'face'), { opacity: 0, duration: 0.15 }, 2.3)
  tl.to(p('player-a', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.3)
  turn(p('player-a', 'arm-r'), 2.4, -95, 0.3)
  tl.to(p('pc-4'), { x: '+=0', y: '+=26', duration: 0.25, ease: 'power2.inOut' }, 2.55)
  turn(p('player-b', 'arm-l'), 2.45, 20, 0.25)
  tl.to(p('player-b', 'pose'), { rotation: 0, duration: 0.25 }, 2.45)
  bob(p('player-a', 'pose'), 2.3, 0.3, 4, 0.15)
}
</script>
