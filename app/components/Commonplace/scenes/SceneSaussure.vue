<!--
  Saussure, Course in General Linguistics: his own chess analogy. Two men play chess in a Geneva
  parlour, c. 1910, seen from a raised three-quarter view so every square and man on the board reads.
  The left-hand player reaches for his knight on the corner square nearest him, fumbles it, and
  knocks it off the board; it tumbles off the table and rolls away out of sight. A loose coat button
  has been lying by his hand all along: he sets it on the knight's square, his opponent nods, and he
  plays the knight's move with the button. The game goes on exactly as before: a piece is worth
  what it is in relation to the others, not what it is made of.
-->
<template>
  <SceneStage :build="build">
    <!-- the parlour, shifted up: the camera looks down, so only the foot of the wall shows -->
    <g transform="translate(0 -400)">
      <Backdrop variant="parlor" time="day" wall="cloth-c" curtain="cloth-d" />
    </g>

    <!-- a framed landscape, cropped by the top of the frame -->
    <rect x="290" y="-40" width="240" height="150" rx="4" :fill="c('gold-2')" />
    <rect x="302" y="-28" width="216" height="126" :fill="c('sky-2')" />
    <path d="M 302 98 L 302 60 Q 370 20 430 52 Q 480 28 518 56 L 518 98 Z" :fill="c('green-3')" />
    <path d="M 302 98 L 302 80 Q 410 64 518 84 L 518 98 Z" :fill="c('green-4')" />

    <!-- floor: boards running away from us, a rug, and the furniture against the back wall -->
    <rect x="0" y="364" width="1600" height="536" :fill="c('wood-2')" />
    <path :d="floorboards" :stroke="c('ink')" stroke-width="2.5" opacity="0.13" fill="none" />
    <path :d="room.rug" :fill="c('gold-2')" />
    <path :d="room.rugField" :fill="c('brick-2')" />
    <path :d="room.rugInner" fill="none" :stroke="c('gold-2')" stroke-width="3" opacity="0.6" />

    <!-- side table with a lamp, back left -->
    <ellipse cx="190" cy="378" rx="80" ry="12" :fill="c('ink')" opacity="0.16" />
    <rect x="128" y="300" width="124" height="10" :fill="c('wood')" />
    <rect x="136" y="310" width="7" height="66" :fill="c('wood')" />
    <rect x="237" y="310" width="7" height="66" :fill="c('wood')" />
    <Lamp kind="table" :x="190" :y="300" :scale="0.8" />

    <!-- armchair, back right -->
    <ellipse cx="1470" cy="382" rx="100" ry="13" :fill="c('ink')" opacity="0.16" />
    <path d="M 1400 330 Q 1400 268 1440 268 L 1500 268 Q 1540 268 1540 330 L 1540 372 L 1400 372 Z" :fill="c('cloth-a')" />
    <rect x="1385" y="318" width="170" height="54" rx="20" :fill="c('cloth-a')" />
    <rect x="1385" y="318" width="170" height="54" rx="20" :fill="c('ink')" opacity="0.14" />
    <rect x="1398" y="372" width="9" height="12" :fill="c('wood-2')" />
    <rect x="1533" y="372" width="9" height="12" :fill="c('wood-2')" />

    <!-- the chess table -->
    <path :d="room.tableShadow" :fill="c('ink')" opacity="0.22" />
    <g v-for="(lg, i) in room.legs" :key="`leg-${i}`">
      <path :d="lg.d" :fill="c('wood-2')" />
      <path :d="lg.shade" :fill="c('ink')" opacity="0.3" />
    </g>
    <path :d="room.apron" :fill="c('wood-2')" />
    <path :d="room.apron" :fill="c('ink')" opacity="0.35" />
    <path :d="room.tableFront" :fill="c('wood-2')" />
    <path :d="room.tableFront" :fill="c('ink')" opacity="0.22" />
    <path :d="room.tableTop" :fill="c('wood-2')" />
    <path :d="room.tableTopEdge" fill="none" :stroke="c('highlight')" stroke-width="2" opacity="0.18" />

    <!-- the board -->
    <path :d="room.boardFront" :fill="c('wood-3')" />
    <path :d="room.boardFront" :fill="c('ink')" opacity="0.3" />
    <path :d="room.boardTop" :fill="c('wood-3')" />
    <path
      v-for="(s, i) in squares"
      :key="i"
      :d="s.d"
      :fill="c(s.dark ? 'wood' : 'cloth-c')"
    />

    <!-- a loose coat button on the table, by the left-hand player's hand from the first frame -->
    <KitPlace part="loose-button" :x="BTN[0]" :y="BTN[1]">
      <CoatButton />
    </KitPlace>

    <!-- the chessmen, back row to front (the white knight is drawn last, on its own) -->
    <Piece
      v-for="pc in pieces"
      :key="pc.part"
      :part="pc.part"
      :kind="pc.kind"
      :dark="pc.dark"
      :x="pc.x"
      :y="pc.y"
      :scale="pc.s"
    />

    <!-- the button once it stands in for the knight -->
    <KitPlace part="board-button" :x="SQ_KNIGHT[0]" :y="SQ_KNIGHT[1]">
      <g data-part="board-button-face" opacity="0">
        <CoatButton :rx="14.5" />
      </g>
    </KitPlace>

    <!-- the players: bentwood chairs, legs, then the figure (its own legs clipped away) -->
    <clipPath :id="clipId">
      <path d="M -2000 -2000 L 2000 -2000 L 2000 2000 L 82 2000 L 82 -73 L -82 -73 L -82 2000 L -2000 2000 Z" />
    </clipPath>
    <g
      v-for="pl in players"
      :key="pl.part"
      :transform="`translate(${pl.fig.x} ${pl.fig.y})`"
    >
      <ellipse cx="0" cy="74" rx="100" ry="20" :fill="c('ink')" opacity="0.2" />
      <!-- chair: back hoop (offset to the outer side, as he sits turned toward the board), seat, legs -->
      <path
        :d="`M ${-60 + pl.hoop} -86 C ${-72 + pl.hoop} -170 ${-70 + pl.hoop} -260 ${pl.hoop} -296 C ${70 + pl.hoop} -260 ${72 + pl.hoop} -170 ${60 + pl.hoop} -86`"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="11"
        stroke-linecap="round"
      />
      <path d="M -44 -84 L -50 40 M 44 -84 L 50 40" :stroke="c('wood-2')" stroke-width="8" stroke-linecap="round" />
      <ellipse cx="0" cy="-70" rx="76" ry="27" :fill="c('wood-2')" />
      <ellipse cx="0" cy="-73" rx="68" ry="22" :fill="c('wood')" />
      <ellipse cx="0" cy="10" rx="56" ry="16" fill="none" :stroke="c('wood-2')" stroke-width="5" />
      <path d="M -60 -54 L -66 70 M 60 -54 L 66 70" :stroke="c('wood-2')" stroke-width="9" stroke-linecap="round" />
      <!-- trouser legs and boots, knees turned toward the table -->
      <g v-for="lx in [-22, 22]" :key="lx" :transform="`translate(${lx} -84) rotate(${pl.knees})`">
        <rect x="-17" y="0" width="34" height="150" rx="14" :fill="c('ink')" />
        <rect v-if="lx < 0" x="-17" y="0" width="34" height="150" rx="14" :fill="c('highlight')" opacity="0.06" />
        <path d="M -12 74 Q 0 80 12 74" fill="none" :stroke="c('highlight')" stroke-width="2" opacity="0.12" />
        <ellipse :cx="pl.knees > 0 ? -4 : 4" cy="152" rx="19" ry="10" :fill="c('ink')" />
        <ellipse :cx="pl.knees > 0 ? -6 : 2" cy="149" rx="8" ry="3" :fill="c('highlight')" opacity="0.15" />
      </g>
      <g :clip-path="`url(#${clipId})`">
        <Figure
          v-if="pl.part === 'player-a'"
          part="player-a"
          :scale="FA.s"
          body="coat"
          robe="cloth-b"
          shirt="highlight"
          trim="ink"
          legs="ink"
          hair="short"
          hair-color="hair"
          beard
          beard-color="hair"
          :arm-r="REST_A.arm"
          :arm-l="6"
          :look="0.5"
          :tilt="5"
          mood="neutral"
          :mood-to="['alarmed', 'happy']"
        >
          <template #hand-r>
            <!-- the button pinched in his fingers: counter-rotated so it lies flat as it travels -->
            <KitPlace part="grip">
              <g :transform="`translate(0 ${22 / FA.s}) scale(${1 / FA.s})`">
                <g data-part="held-button" opacity="0">
                  <CoatButton :rx="14.5" />
                </g>
              </g>
            </KitPlace>
          </template>
        </Figure>
        <Figure
          v-else
          part="player-b"
          :scale="FB.s"
          body="coat"
          robe="wood-3"
          shirt="highlight"
          trim="cloth-d"
          legs="ink"
          hair="short"
          hair-color="gold-2"
          :arm-l="REST_B.arm"
          :arm-r="-6"
          :look="-0.5"
          :tilt="-5"
          mood="neutral"
          :mood-to="['alarmed', 'happy']"
        />
      </g>
    </g>

    <!-- the white knight, on the corner square nearest the left-hand player: drawn last so its fall
         passes in front of the table, his legs and the floor -->
    <Piece
      part="knight"
      kind="knight"
      :x="SQ_KNIGHT[0]"
      :y="SQ_KNIGHT[1]"
      :scale="SQ_KNIGHT[2]"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { defineComponent, h, useId } from 'vue'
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

const clipId = `cp-saussure-legs-${useId()}`

/* ------------------------------------------------------------------------------------------
 * Camera: a raised three-quarter view looking down at 42°. World units: one board square = 1,
 * X to the right, Y up, Z toward the viewer; the table top is Y = 0, the floor Y = -11.
 * ---------------------------------------------------------------------------------------- */
const PITCH = (42 * Math.PI) / 180
const CAM = { dist: 24, focal: 1130, cx: 800, cy: 400 }
const SIN = Math.sin(PITCH)
const COS = Math.cos(PITCH)
/** project a world point to [stage x, stage y, pixels per world unit there] */
function P(X: number, Y: number, Z: number): [number, number, number] {
  const vy = Y - CAM.dist * SIN
  const vz = Z - CAM.dist * COS
  const yc = vy * COS - vz * SIN
  const zc = -(vy * SIN + vz * COS)
  const k = CAM.focal / zc
  return [CAM.cx + X * k, CAM.cy - yc * k, k]
}
const f1 = (n: number) => +n.toFixed(1)
const xy = (X: number, Y: number, Z: number) => {
  const [x, y] = P(X, Y, Z)
  return `${f1(x)} ${f1(y)}`
}
const quad = (pts: [number, number, number][]) =>
  `M ${pts.map((q) => xy(...q)).join(' L ')} Z`

const FLOOR = -11
const BOARD_TOP = 0.22
/** a horizontal rectangle X0…X1 × Z0…Z1 at height Y */
const flat = (x0: number, x1: number, z0: number, z1: number, y: number) =>
  quad([
    [x0, y, z0],
    [x1, y, z0],
    [x1, y, z1],
    [x0, y, z1],
  ])
/** a vertical face toward the viewer at depth Z, X0…X1, from Y0 down to Y1 */
const face = (x0: number, x1: number, z: number, y0: number, y1: number) =>
  quad([
    [x0, y0, z],
    [x1, y0, z],
    [x1, y1, z],
    [x0, y1, z],
  ])

/** a table leg: tapered, from under the apron to the floor */
const leg = (X: number, Z: number) => {
  const top = -0.45
  const pts: [number, number, number][] = [
    [X - 0.3, top, Z],
    [X + 0.3, top, Z],
    [X + 0.2, FLOOR, Z],
    [X - 0.2, FLOOR, Z],
  ]
  const shade: [number, number, number][] = [
    [X + 0.05, top, Z],
    [X + 0.3, top, Z],
    [X + 0.2, FLOOR, Z],
    [X + 0.03, FLOOR, Z],
  ]
  return { d: quad(pts), shade: quad(shade) }
}

const room = {
  rug: flat(-11.5, 11.5, -9.5, 10, FLOOR),
  rugField: flat(-10.7, 10.7, -8.7, 10, FLOOR),
  rugInner: flat(-9.6, 9.6, -7.6, 10, FLOOR),
  tableShadow: flat(-5.8, 5.8, -4.6, 5.6, FLOOR),
  legs: [leg(-4.95, 4.55), leg(4.95, 4.55)],
  apron: face(-5.15, 5.15, 4.6, -0.45, -1.45),
  tableFront: face(-5.6, 5.6, 5, 0, -0.45),
  tableTop: flat(-5.6, 5.6, -5, 5, 0),
  tableTopEdge: `M ${xy(-5.6, 0, 5)} L ${xy(5.6, 0, 5)}`,
  boardFront: face(-4.35, 4.35, 4.35, BOARD_TOP, 0),
  boardTop: flat(-4.35, 4.35, -4.35, 4.35, BOARD_TOP),
}
const floorboards = Array.from({ length: 41 }, (_, i) => {
  const X = (i - 20) * 1.6
  return `M ${xy(X, FLOOR, -14)} L ${xy(X, FLOOR, 9)}`
}).join(' ')

/* ---- the board: col 0…7 left → right (white's back rank is col 0), row 0…7 back → front ---- */
const squares = Array.from({ length: 64 }, (_, i) => {
  const col = i % 8
  const row = Math.floor(i / 8)
  return {
    // white sits at the left facing right, so his right-hand corner (col 0, row 7) is light
    dark: (col + row) % 2 === 0,
    d: flat(col - 4, col - 3, row - 4, row - 3, BOARD_TOP),
  }
})
/** centre of a square: [x, y, piece scale] (sprites are drawn for 48 px per square) */
const sq = (col: number, row: number): [number, number, number] => {
  const [x, y, k] = P(col - 3.5, BOARD_TOP, row - 3.5)
  return [x, y, k / 48]
}

/** a quiet middle game: white (left player) and black (right player), nine men each */
const layout: [string, number, number, boolean][] = [
  ['pawn', 1, 0, false],
  ['bishop', 3, 1, false],
  ['king', 0, 2, false],
  ['pawn', 2, 2, false],
  ['queen', 2, 3, false],
  ['rook', 0, 4, false],
  ['pawn', 3, 5, false],
  ['pawn', 2, 6, false],
  ['pawn', 6, 0, true],
  ['rook', 7, 1, true],
  ['queen', 5, 2, true],
  ['pawn', 4, 3, true],
  ['knight', 5, 4, true],
  ['pawn', 6, 4, true],
  ['king', 7, 5, true],
  ['bishop', 5, 6, true],
  ['pawn', 6, 6, true],
]
const pieces = layout
  .map(([kind, col, row, dark], i) => {
    const [x, y, s] = sq(col, row)
    return { kind, dark, x, y, s, row, part: `pc-${i}` }
  })
  .sort((a, b) => a.row - b.row)

/** the white knight's corner square, and its knight's-move destination (two up, one across) */
const SQ_KNIGHT = sq(0, 7)
const SQ_HOP = sq(1, 5)
/** the loose button, on the table margin just in front of the left player's hand */
const BTN = [548, 556] as const

/* ------------------------------------------------------------------------------------------
 * The players. Figure anchors sit below the chair seat (the coat hem rests on the seat), so the
 * hand can be placed by leaning the pose and swinging the arm (a two-joint reach).
 * ---------------------------------------------------------------------------------------- */
interface Fig {
  x: number
  y: number
  s: number
  /** +1: the arm on the figure's screen-right side (arm-r); -1: arm-l */
  side: 1 | -1
}
const FA: Fig = { x: 436, y: 643, s: 1.2, side: 1 }
const FB: Fig = { x: 1164, y: 643, s: 1.2, side: -1 }
const players = [
  { part: 'player-a', fig: FA, hoop: -30, knees: -7 },
  { part: 'player-b', fig: FB, hoop: 30, knees: 7 },
]

interface Reach {
  lean: number
  arm: number
  stretch: number
}
/**
 * Lean (pose rotation, pivot at the anchor) + arm angle + a little arm stretch/foreshortening so
 * the centre of the hand lands on stage point (tx, ty). Prefers small leans.
 */
function reach(fig: Fig, tx: number, ty: number): Reach {
  const px = (tx - fig.x) / fig.s
  const py = (ty - fig.y) / fig.s
  const sx = fig.side * 56
  const sy = -190
  let best = { cost: Infinity, lean: 0, dx: 0, dy: 100 }
  for (let l = -14; l <= 14; l += 0.25) {
    const r = (l * Math.PI) / 180
    const qx = px * Math.cos(r) + py * Math.sin(r)
    const qy = -px * Math.sin(r) + py * Math.cos(r)
    const dx = qx - sx
    const dy = qy - sy
    const cost = Math.abs(Math.hypot(dx, dy) - 100) + Math.abs(l) * 1.6
    if (cost < best.cost) best = { cost, lean: l, dx, dy }
  }
  return {
    lean: best.lean,
    arm: f1((Math.atan2(-best.dx, best.dy) * 180) / Math.PI),
    stretch: +(Math.hypot(best.dx, best.dy) / 100).toFixed(3),
  }
}
/** where the hand rests: just behind the loose button */
const REST_A = reach(FA, 548, 524)
const REST_B = reach(FB, 1052, 522)

/* ------------------------------------------------------------------------------------------
 * Small drawn parts
 * ---------------------------------------------------------------------------------------- */

/** a four-hole coat button lying flat, seen from above at the camera's angle */
const CoatButton = defineComponent({
  props: { rx: { type: Number, default: 14 } },
  setup(props) {
    return () => {
      const rx = props.rx
      const ry = rx * 0.68
      return h('g', [
        h('ellipse', { cx: 1, cy: 2.5, rx: rx + 1.5, ry: ry + 1.2, fill: c('ink'), opacity: 0.32 }),
        h('ellipse', { rx, ry, fill: c('red') }),
        h('ellipse', {
          rx: rx * 0.74,
          ry: ry * 0.74,
          fill: 'none',
          stroke: c('ink'),
          'stroke-width': 1.6,
          opacity: 0.32,
        }),
        ...[
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ].map(([a, b]) =>
          h('ellipse', {
            cx: a! * rx * 0.24,
            cy: b! * ry * 0.26,
            rx: rx * 0.12,
            ry: ry * 0.12,
            fill: c('ink'),
          })
        ),
        h('path', {
          d: `M ${-rx * 0.8} ${-ry * 0.15} A ${rx * 0.85} ${ry * 0.85} 0 0 1 ${-rx * 0.15} ${-ry * 0.8}`,
          fill: 'none',
          stroke: c('highlight'),
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
          opacity: 0.6,
        }),
      ])
    }
  },
})

/**
 * A chessman standing on its square, seen from above at the camera's angle; anchor = the centre of
 * its base. Drawn for 48 px per square (pawn ~36 tall, king ~61); black knights face left.
 */
const Piece = defineComponent({
  props: {
    kind: { type: String, required: true },
    dark: Boolean,
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
    scale: { type: Number, default: 1 },
    part: { type: String, default: undefined },
  },
  setup(props) {
    return () => {
      const col = c(props.dark ? 'ink' : 'highlight')
      const ink = c('ink')
      const line = props.dark
        ? { stroke: c('highlight'), 'stroke-opacity': 0.22, 'stroke-width': 1.1 }
        : { stroke: ink, 'stroke-opacity': 0.55, 'stroke-width': 1.3 }
      const solid = (d: string) => h('path', { d, fill: col, ...line })
      const oval = (cy: number, rx: number, ry: number) =>
        h('ellipse', { cy, rx, ry, fill: col, ...line })
      const dot = (cy: number, r: number) => h('circle', { cy, r, fill: col, ...line })
      const base = [
        h('ellipse', { cx: 1.5, cy: 1.5, rx: 17, ry: 11, fill: ink, opacity: 0.22 }),
        solid('M -15 -4 L -15 0 A 15 10 0 0 0 15 0 L 15 -4 Z'),
        h('path', { d: 'M -15 -4 L -15 0 A 15 10 0 0 0 15 0 L 15 -4 Z', fill: ink, opacity: 0.2 }),
        oval(-4, 15, 10),
      ]
      const shape: Record<string, ReturnType<typeof h>[]> = {
        pawn: [
          solid('M -9 -5 Q -9 -10 -5 -13 Q -3 -18 -3 -22 L 3 -22 Q 3 -18 5 -13 Q 9 -10 9 -5 Z'),
          oval(-22, 7, 3),
          dot(-29, 7.5),
        ],
        rook: [
          solid('M -10 -5 L -8 -27 L 8 -27 L 10 -5 Z'),
          solid('M -11 -27 L -11 -36 L 11 -36 L 11 -27 Z'),
          oval(-36, 11, 5),
          h('ellipse', { cy: -36, rx: 7.5, ry: 3, fill: ink, opacity: 0.45 }),
          h('path', { d: 'M -7 -36 h 3 v 4 h -3 Z M 4 -36 h 3 v 4 h -3 Z', fill: ink, opacity: 0.45 }),
        ],
        knight: [
          solid('M -9 -5 Q -9 -10 -6 -12 L 7 -12 Q 9 -10 9 -5 Z'),
          solid('M -7 -12 Q -9 -24 -5 -33 Q -2 -40 3 -44 L 4 -48 L 7 -43 Q 13 -39 15 -31 Q 16 -27 13 -26 L 7 -28 Q 3 -26 5 -20 Q 8 -15 8 -12 Z'),
          h('path', { d: 'M -5 -20 Q -6 -33 1 -41', fill: 'none', stroke: props.dark ? c('highlight') : ink, 'stroke-width': 1.4, opacity: 0.4 }),
          h('circle', { cx: 6, cy: -36, r: 1.6, fill: props.dark ? c('highlight') : ink }),
        ],
        bishop: [
          solid('M -9 -5 Q -9 -10 -5 -13 Q -3 -19 -3 -24 L 3 -24 Q 3 -19 5 -13 Q 9 -10 9 -5 Z'),
          oval(-24, 6.5, 2.8),
          solid('M -5 -25 Q -9 -33 -4 -40 Q -1 -44 0 -46 Q 1 -44 4 -40 Q 9 -33 5 -25 Z'),
          h('path', { d: 'M 1 -40 L 4 -33', stroke: props.dark ? c('highlight') : ink, 'stroke-width': 1.4, opacity: 0.5 }),
          dot(-48.5, 2.6),
        ],
        queen: [
          solid('M -10 -5 Q -10 -11 -6 -15 Q -3 -26 -3.5 -36 L 3.5 -36 Q 3 -26 6 -15 Q 10 -11 10 -5 Z'),
          oval(-36, 7, 3),
          solid('M -6 -37 L -8.5 -47 L -4 -43 L 0 -49 L 4 -43 L 8.5 -47 L 6 -37 Z'),
          dot(-51, 2.8),
        ],
        king: [
          solid('M -10 -5 Q -10 -11 -6 -15 Q -3 -28 -3.5 -38 L 3.5 -38 Q 3 -28 6 -15 Q 10 -11 10 -5 Z'),
          oval(-38, 7, 3),
          solid('M -6 -39 Q -8 -45 -5.5 -49 L 5.5 -49 Q 8 -45 6 -39 Z'),
          solid('M -1.6 -61 h 3.2 v 4 h 3.5 v 3.2 h -3.5 v 4.8 h -3.2 v -4.8 h -3.5 v -3.2 h 3.5 Z'),
        ],
      }
      const body = shape[props.kind] ?? []
      return h(KitPlace, { part: props.part, x: props.x, y: props.y, scale: props.scale }, () => [
        ...base,
        props.dark && props.kind === 'knight' ? h('g', { transform: 'scale(-1 1)' }, body) : h('g', body),
      ])
    }
  },
})

/* ------------------------------------------------------------------------------------------
 * Timeline
 * ---------------------------------------------------------------------------------------- */
function build({ tl, p, establish, blink, zoom }: SceneApi) {
  establish()

  /** move player A's hand (and anything pinched in it) to a stage point */
  const handA = (at: number, dur: number, tx: number, ty: number, ease = 'power2.inOut') => {
    const r = reach(FA, tx, ty)
    tl.to(p('player-a', 'pose'), { rotation: r.lean, duration: dur, ease }, at)
    tl.to(p('player-a', 'arm-r'), { rotation: r.arm, scaleY: r.stretch, duration: dur, ease }, at)
    tl.to(p('player-a', 'grip'), { rotation: -(r.lean + r.arm), duration: dur, ease }, at)
  }
  const face = (who: string, from: string, to: string, at: number) => {
    tl.to(p(who, from), { opacity: 0, duration: 0.1 }, at)
    tl.to(p(who, to), { opacity: 1, duration: 0.1 }, at)
  }
  /** the button pinched in A's fingers sits 22 px below the centre of his hand */
  const PINCH = 22

  // rest: both men bent over the board, A's hand resting on the table by the loose button
  tl.set(p('player-a', 'pose'), { rotation: REST_A.lean }, 0)
  tl.set(p('player-a', 'arm-r'), { rotation: REST_A.arm, scaleY: REST_A.stretch }, 0)
  tl.set(p('player-b', 'pose'), { rotation: REST_B.lean }, 0)
  tl.set(p('player-b', 'arm-l'), { rotation: REST_B.arm, scaleY: REST_B.stretch }, 0)
  tl.to(p('player-a', 'eyes'), { x: 3, y: 5, duration: 0.25 }, 0.05)
  tl.to(p('player-b', 'eyes'), { x: -2, y: 5, duration: 0.25 }, 0.05)
  blink('player-b', 0.22)

  // A reaches for his knight: up and over, then down a touch too fast and too far
  handA(0.28, 0.14, 588, 446, 'power2.out')
  handA(0.42, 0.13, 604, 494, 'power2.in')
  handA(0.55, 0.06, 597, 514, 'power1.out')
  // his fingers clip the knight's head: it rocks, topples over the front edge of the board,
  // skids off the table, drops to the floor, bounces and rolls away out of the picture
  const K = p('knight')
  tl.to(K, { rotation: -16, x: '-=2', duration: 0.07, ease: 'power1.out' }, 0.53)
  tl.to(K, { rotation: -96, x: 604, y: 556, scale: 1.05, duration: 0.13, ease: 'power2.in' }, 0.6)
  tl.to(K, { rotation: -150, x: 598, y: 590, duration: 0.11, ease: 'none' }, 0.73)
  tl.to(K, { y: 872, duration: 0.28, ease: 'power2.in' }, 0.84)
  tl.to(K, { x: 586, rotation: -330, scale: 1.18, duration: 0.28, ease: 'none' }, 0.84)
  tl.to(K, { y: 846, duration: 0.1, ease: 'power2.out' }, 1.12)
  tl.to(K, { x: 566, rotation: -390, duration: 0.1, ease: 'none' }, 1.12)
  tl.to(K, { y: 990, x: 500, rotation: -600, duration: 0.3, ease: 'power1.in' }, 1.22)

  // A snatches his hand back, startled, and follows it down with his eyes
  handA(0.62, 0.14, 552, 448, 'power2.out')
  face('player-a', 'face', 'face-alt', 0.6)
  tl.to(p('player-a', 'eyes'), { x: 5, y: 10, duration: 0.12 }, 0.62)
  tl.to(p('player-a', 'head'), { rotation: 12, duration: 0.3, ease: 'power2.out' }, 0.74)
  // B sits back in surprise and looks down too
  face('player-b', 'face', 'face-alt', 0.64)
  tl.to(p('player-b', 'pose'), { rotation: REST_B.lean + 3, duration: 0.14, ease: 'power2.out' }, 0.62)
  tl.to(p('player-b', 'eyes'), { x: -7, y: 9, duration: 0.14 }, 0.66)
  tl.to(p('player-b', 'head'), { rotation: -10, duration: 0.3, ease: 'power2.out' }, 0.76)

  // A looks up again, spots the button by his hand: an idea
  tl.to(p('player-a', 'head'), { rotation: 3, duration: 0.18 }, 1.1)
  tl.to(p('player-a', 'eyes'), { x: 3, y: 8, duration: 0.12 }, 1.12)
  face('player-a', 'face-alt', 'face-alt-2', 1.22)
  // he picks it up…
  handA(1.18, 0.2, BTN[0], BTN[1] - PINCH)
  tl.set(p('loose-button'), { opacity: 0 }, 1.38)
  tl.set(p('held-button'), { opacity: 1 }, 1.38)
  // …and sets it down on the knight's empty square
  handA(1.38, 0.1, 586, 500, 'power2.out')
  handA(1.48, 0.12, SQ_KNIGHT[0], SQ_KNIGHT[1] - PINCH, 'power2.in')
  tl.set(p('held-button'), { opacity: 0 }, 1.6)
  tl.set(p('board-button-face'), { opacity: 1 }, 1.6)
  tl.fromTo(p('board-button'), { scale: 1.15 }, { scale: 1, duration: 0.12, ease: 'power2.out' }, 1.6)
  handA(1.6, 0.14, SQ_KNIGHT[0] - 6, SQ_KNIGHT[1] - 60, 'power2.out')
  tl.to(p('player-a', 'eyes'), { x: 6, y: 3, duration: 0.12 }, 1.62)

  // B straightens up, looks at it, and nods: that will do
  tl.to(p('player-b', 'pose'), { rotation: REST_B.lean, duration: 0.2 }, 1.5)
  tl.to(p('player-b', 'head'), { rotation: -3, duration: 0.18 }, 1.5)
  tl.to(p('player-b', 'eyes'), { x: -5, y: 6, duration: 0.12 }, 1.55)
  face('player-b', 'face-alt', 'face-alt-2', 1.66)
  tl.to(p('player-b', 'head'), { y: 9, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 1.68)

  // and the game goes on: A plays the knight's move with the button, two squares up and one across
  handA(1.84, 0.1, SQ_KNIGHT[0], SQ_KNIGHT[1] - PINCH, 'power2.in')
  tl.set(p('board-button-face'), { opacity: 0 }, 1.94)
  tl.set(p('held-button'), { opacity: 1 }, 1.94)
  const [hx, hy] = SQ_HOP
  const [ox, oy] = sq(0, 5)
  handA(1.94, 0.16, ox, oy - PINCH - 14, 'power2.inOut')
  handA(2.1, 0.12, hx, hy - PINCH - 14, 'power2.inOut')
  handA(2.22, 0.08, hx, hy - PINCH, 'power2.in')
  tl.set(p('board-button'), { x: hx, y: hy }, 2.3)
  tl.set(p('held-button'), { opacity: 0 }, 2.3)
  tl.set(p('board-button-face'), { opacity: 1 }, 2.3)
  tl.fromTo(p('board-button'), { scale: 1.12 }, { scale: 1, duration: 0.1, ease: 'power2.out' }, 2.3)
  tl.to(p('player-b', 'eyes'), { x: -6, y: 4, duration: 0.14 }, 2.0)
  // he sits back, satisfied
  handA(2.32, 0.26, 548, 524, 'power2.inOut')
  tl.to(p('player-a', 'head'), { rotation: 6, duration: 0.26 }, 2.32)

  // the camera leans in on the board as the button takes the knight's place
  zoom(1.5, 1.12, 0.8, { x: 760, y: 440 })
}
</script>
