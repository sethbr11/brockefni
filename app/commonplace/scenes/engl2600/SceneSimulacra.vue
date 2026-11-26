<!--
  Baudrillard, "The Precession of Simulacra": Borges's fable of the map, inverted. One raised
  three-quarter view of a countryside (fields, a winding river, a road and bridge, a village with a
  church, trees). Two small surveyors in wide hats walk a great roll of paper from the far edge of
  the land toward us; behind the roll lies a map of exactly this land at 1:1, every field edge,
  the river, the road, each house and tree drawn in ink exactly where the real one was. The paper
  runs out exactly at the border, so the map covers the territory edge to edge. Then everything
  outside the map dies back to desert (hills, trees, sky, the river beyond the border) while the
  map stays bright. A gust lifts the map's near corner: underneath there is only cracked sand.
  Every shape comes from one projection helper so the land, the map, the roll and the people share
  the same perspective.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <linearGradient
        id="sim-ground"
        x1="0"
        y1="200"
        x2="0"
        y2="640"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" :stop-color="c('mid')" />
        <stop offset="1" :stop-color="c('near')" />
      </linearGradient>
      <clipPath id="sim-plan"><path :d="plan" /></clipPath>
      <clipPath id="sim-keep"><path :d="keep" /></clipPath>
      <clipPath id="sim-corner"><path :d="corner" /></clipPath>
      <clipPath id="sim-reveal">
        <rect data-part="reveal" x="0" y="0" width="1600" :height="EDGE0" />
      </clipPath>

      <!-- the map: the same shapes as the land, redrawn in ink and pale tints -->
      <g id="sim-art" clip-path="url(#sim-plan)">
        <path :d="plan" :fill="c('paper')" />
        <path
          v-for="(f, i) in fields"
          :key="`mt${i}`"
          :d="f.d"
          :fill="c(f.map)"
          opacity="0.5"
        />
        <path
          :d="grid"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="1"
          opacity="0.13"
        />
        <path
          v-for="(f, i) in fields"
          :key="`mo${i}`"
          :d="f.d"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="1.6"
          stroke-linejoin="round"
          opacity="0.6"
        />
        <path
          :d="roadBand"
          :fill="c('paper')"
          :stroke="c('paper-ink')"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
        <path
          :d="riverBand"
          :fill="c('water-2')"
          :stroke="c('paper-ink')"
          stroke-width="1.8"
          stroke-linejoin="round"
        />
        <path
          :d="riverMid"
          fill="none"
          :stroke="c('water')"
          stroke-width="1.4"
          opacity="0.7"
        />
        <path
          :d="bridge"
          :fill="c('paper')"
          :stroke="c('paper-ink')"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
        <path
          v-for="(b, i) in blocks"
          :key="`mb${i}`"
          :d="b.d"
          :fill="c(b.ink ? 'paper-ink' : 'brick')"
          :fill-opacity="b.ink ? 0.85 : 0.55"
          :stroke="c('paper-ink')"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
        <ellipse
          v-for="(t, i) in mapTrees"
          :key="`mc${i}`"
          :cx="t.x"
          :cy="t.y"
          :rx="t.rx"
          :ry="t.ry"
          :fill="c('green')"
          fill-opacity="0.45"
          :stroke="c('paper-ink')"
          stroke-width="1.1"
        />
        <path
          :d="compass.ring"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="1.2"
          opacity="0.8"
        />
        <path
          v-for="(k, i) in compass.points"
          :key="`cp${i}`"
          :d="k.d"
          :fill="c(k.dark ? 'paper-ink' : 'paper')"
          :stroke="c('paper-ink')"
          stroke-width="1"
          stroke-linejoin="round"
        />
        <path
          v-for="(k, i) in scaleBar"
          :key="`sb${i}`"
          :d="k.d"
          :fill="c(k.dark ? 'paper-ink' : 'paper')"
          :stroke="c('paper-ink')"
          stroke-width="1.1"
        />
        <path
          :d="inset"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
        <path
          :d="plan"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="5"
          stroke-linejoin="round"
        />
      </g>
    </defs>

    <!-- sky; it dulls to haze once the land outside the map is dead -->
    <rect width="1600" height="240" :fill="c('sky')" />
    <ellipse cx="800" cy="200" rx="1100" ry="90" :fill="c('sky-2')" opacity="0.7" />
    <Celestial :x="1330" :y="54" :scale="0.34" />
    <path
      d="M 180 66 Q 180 44 210 47 Q 232 26 262 44 Q 296 36 298 66 Z"
      :fill="c('highlight')"
      opacity="0.9"
    />
    <path
      d="M 860 50 Q 860 32 886 35 Q 906 18 930 34 Q 958 28 958 50 Z"
      :fill="c('highlight')"
      opacity="0.9"
    />
    <rect
      data-part="haze"
      width="1600"
      height="240"
      :fill="c('stone-3')"
      opacity="0"
    />

    <!-- the living land: meadow, the river and the road, the fields of the territory -->
    <rect y="196" width="1600" height="704" fill="url(#sim-ground)" />
    <path :d="riverBand" :fill="c('water')" />
    <path :d="riverInner" :fill="c('water-2')" opacity="0.55" />
    <path :d="roadBand" :fill="c('stone-3')" />
    <g clip-path="url(#sim-plan)">
      <path
        v-for="(f, i) in fields"
        :key="`f${i}`"
        :d="f.d"
        :fill="c(f.land)"
        :stroke="c('green-2')"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <path :d="riverBand" :fill="c('water')" />
      <path :d="riverInner" :fill="c('water-2')" opacity="0.55" />
      <path :d="roadBand" :fill="c('stone-3')" />
      <path :d="bridge" :fill="c('stone')" />
      <path
        :d="bridgeRails"
        fill="none"
        :stroke="c('stone-2')"
        stroke-width="2.5"
      />
    </g>

    <!-- the desert of the real: sand, a dry riverbed and cracks (under the map too) -->
    <g data-part="desert" opacity="0">
      <rect y="196" width="1600" height="704" :fill="c('wood-3')" />
      <rect
        y="196"
        width="1600"
        height="704"
        :fill="c('stone-3')"
        opacity="0.4"
      />
      <!-- the territory itself, under the map: bleached, dried and cracked like old mud -->
      <path :d="plan" :fill="c('stone-3')" opacity="0.6" />
      <path
        :d="mud"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="2"
        stroke-linejoin="round"
        opacity="0.45"
      />
      <path :d="riverBand" :fill="c('wood')" opacity="0.45" />
      <path :d="riverInner" :fill="c('wood-2')" opacity="0.25" />
      <path
        v-for="(k, i) in cracks"
        :key="`k${i}`"
        :data-part="`crack-${i}`"
        :d="k"
        pathLength="1"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.55"
      />
    </g>

    <!-- the hills on the horizon, green and then bare sand -->
    <path :d="ridgeFar" :fill="c('far')" />
    <path :d="ridgeNear" :fill="c('mid')" />
    <g data-part="dead-hills" opacity="0">
      <path :d="ridgeFar" :fill="c('stone-3')" />
      <path :d="ridgeFar" :fill="c('wood-3')" opacity="0.35" />
      <path :d="ridgeNear" :fill="c('wood-3')" />
      <path :d="ridgeNear" :fill="c('stone-3')" opacity="0.25" />
    </g>

    <!-- trees outside the territory: they lose their leaves -->
    <KitPlace
      v-for="(t, i) in wild"
      :key="`w${i}`"
      :part="`wild-${i}`"
      :x="t.x"
      :y="t.y"
      :scale="t.k"
    >
      <ellipse cx="2" cy="0" rx="10" ry="3" :fill="c('ink')" opacity="0.18" />
      <rect x="-1.6" y="-13" width="3.2" height="13" :fill="c('wood-2')" />
      <path
        data-part="twigs"
        d="M 0 -11 L 0 -30 M 0 -17 L -9 -27 M 0 -21 L 8 -31 M 0 -26 L -4 -35 M -5 -22 L -11 -24 M 4 -27 L 9 -36"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="1.8"
        stroke-linecap="round"
        opacity="0"
      />
      <g data-part="leaves">
        <circle cx="0" cy="-23" r="11" :fill="c(t.leaf)" />
        <circle cx="-4" cy="-26" r="6" :fill="c('green-3')" opacity="0.35" />
      </g>
    </KitPlace>

    <!-- the map, laid flat behind the roll (the corner is a separate flap) -->
    <g clip-path="url(#sim-reveal)">
      <path
        :d="keep"
        :fill="c('ink')"
        opacity="0.2"
        transform="translate(3 5)"
      />
      <g clip-path="url(#sim-keep)"><use href="#sim-art" /></g>
      <path
        data-part="flap-shadow"
        :d="corner"
        :fill="c('ink')"
        opacity="0.2"
      />
      <g data-part="flap-top">
        <g clip-path="url(#sim-corner)"><use href="#sim-art" /></g>
      </g>
      <g data-part="flap-under" opacity="0">
        <g v-for="i in BANDS" :key="`fb${i}`">
          <path data-part="flap-band" d="M 0 0" :fill="c('paper-2')" />
          <path
            data-part="flap-shade"
            d="M 0 0"
            :fill="c('ink')"
            opacity="0"
          />
        </g>
        <path
          data-part="flap-edge"
          d="M 0 0"
          fill="none"
          :stroke="c('paper-ink')"
          stroke-width="1.6"
          stroke-linejoin="round"
          opacity="0.7"
        />
      </g>
    </g>

    <!-- the roll and the surveyors: drawn at the near edge, scaled toward the vanishing point -->
    <KitPlace part="rig" :x="VX" :y="YH">
      <g :transform="`translate(0 ${SN})`">
        <g data-part="roll-body" data-pivot>
          <path
            :d="`M ${-RL} 1 L ${RL} 1 L ${RL + 10} 7 L ${-RL - 10} 7 Z`"
            :fill="c('ink')"
            opacity="0.22"
          />
          <rect
            v-for="sx in [-1, 1]"
            :key="`st${sx}`"
            :x="sx < 0 ? -RL - RR * 0.5 - 26 : RL + RR * 0.5"
            :y="-RR - 3"
            width="26"
            height="6"
            rx="3"
            :fill="c('wood-2')"
          />
          <path :d="rollBody" :fill="c('paper')" />
          <path
            :d="`M ${-RL} ${-RR * 0.8} L ${RL} ${-RR * 0.8} A ${RR * 0.5} ${RR} 0 0 1 ${RL} 0 L ${-RL} 0 Z`"
            :fill="c('ink')"
            opacity="0.14"
          />
          <rect
            :x="-RL"
            :y="-RR * 1.72"
            :width="RL * 2"
            :height="RR * 0.28"
            :fill="c('highlight')"
            opacity="0.7"
          />
          <path
            :d="`M ${-RL} ${-RR * 1.2} L ${RL} ${-RR * 1.2}`"
            :stroke="c('paper-2')"
            stroke-width="2"
          />
          <path
            :d="rollBody"
            fill="none"
            :stroke="c('paper-ink')"
            stroke-width="2.4"
            opacity="0.7"
          />
        </g>
      </g>
      <Figure
        part="surveyor-l"
        :x="-SX"
        :y="SN"
        :scale="FIG"
        body="coat"
        robe="wood-2"
        trim="cloth-c"
        shirt="cloth-c"
        legs="wood-3"
        hat="brim"
        hat-color="wood"
        hair="short"
        hair-color="hair"
        :arm-r="-82"
        :arm-l="-8"
        mood="neutral"
      />
      <Figure
        part="surveyor-r"
        :x="SX"
        :y="SN"
        :scale="FIG"
        body="coat"
        robe="green-4"
        trim="cloth-c"
        shirt="cloth-c"
        legs="wood-2"
        hat="brim"
        hat-color="wood-2"
        hair="short"
        hair-color="gold-2"
        beard
        beard-color="gold-2"
        :arm-l="82"
        :arm-r="8"
        mood="neutral"
      />
    </KitPlace>

    <!-- what stands on the territory: houses, the church, trees (pressed flat by the roll) -->
    <KitPlace
      v-for="(o, i) in objects"
      :key="`o${i}`"
      :part="`obj-${i}`"
      :x="o.bx"
      :y="o.by"
      :scale="o.k"
    >
      <template v-if="o.faces">
        <g :transform="`translate(${-o.bx} ${-o.by})`">
          <template v-for="(fc, j) in o.faces" :key="`fc${j}`">
            <path
              :d="fc.d"
              :fill="c(fc.role)"
              :stroke="c('ink')"
              stroke-width="1"
              stroke-opacity="0.45"
              stroke-linejoin="round"
            />
            <path
              v-if="fc.shade"
              :d="fc.d"
              :fill="c('ink')"
              :opacity="fc.shade"
            />
          </template>
        </g>
      </template>
      <template v-else>
        <ellipse cx="2" cy="0" rx="9" ry="3" :fill="c('ink')" opacity="0.2" />
        <rect x="-1.5" y="-12" width="3" height="12" :fill="c('wood-2')" />
        <circle cx="0" cy="-22" r="10" :fill="c(o.leaf ?? 'green')" />
        <circle cx="-3.5" cy="-25" r="5" :fill="c('green-3')" opacity="0.35" />
      </template>
    </KitPlace>

    <!-- foreground trees, outside the territory -->
    <KitPlace
      v-for="(t, i) in front"
      :key="`fr${i}`"
      :part="`front-${i}`"
      :x="t.x"
      :y="t.y"
      :scale="t.k"
    >
      <ellipse cx="3" cy="0" rx="14" ry="3.5" :fill="c('ink')" opacity="0.2" />
      <path d="M -2.4 0 L -1.4 -16 L 1.4 -16 L 2.4 0 Z" :fill="c('wood-2')" />
      <path
        data-part="twigs"
        d="M 0 -14 L 0 -34 M 0 -19 L -12 -30 M -6 -25 L -9 -36 M 0 -23 L 11 -33 M 6 -28 L 12 -38 M 0 -29 L -3 -40"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="1.8"
        stroke-linecap="round"
        opacity="0"
      />
      <g data-part="leaves">
        <circle cx="-7" cy="-26" r="10" :fill="c('green-2')" />
        <circle cx="7" cy="-27" r="10" :fill="c('green-2')" />
        <circle cx="0" cy="-34" r="11" :fill="c('green')" />
        <circle cx="-3" cy="-37" r="5" :fill="c('green-3')" opacity="0.4" />
      </g>
    </KitPlace>

    <!-- the gust: sand blowing in, and up out of the hole -->
    <KitPlace
      v-for="(d, i) in dust"
      :key="`d${i}`"
      :part="`dust-${i}`"
      :x="d.x"
      :y="d.y"
    >
      <ellipse rx="6" ry="2.4" :fill="c('wood-3')" />
      <ellipse cx="9" rx="4" ry="1.4" :fill="c('wood-3')" opacity="0.5" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Celestial,  Figure,  KitPlace,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/* ------------------------------------------------------------------------------------------
 * Camera: a level pinhole camera, raised above the ground, with its lens shifted down so the
 * horizon sits near the top (verticals stay vertical). The ground point at depth D projects to
 * y = YH + FOC / D; every point at one depth is the same picture scaled about (VX, YH), so the
 * roll and the surveyors move in depth by scaling one group about the vanishing point.
 *
 * The territory (= the map) is a square in plan coordinates: px 0…1000 left → right,
 * pz 0…1000 far → near. Its near edge is at y 580, its far edge at y 290.
 * ---------------------------------------------------------------------------------------- */
const VX = 800
const YH = 100
const FOC = 1000
/** pixels per world unit at the map's near / far edge */
const SN = 480
const SF = 190
const DN = FOC / SN
const DF = FOC / SF
/** half the map's width, world units */
const W = 680 / SN
const EDGE0 = YH + SF
const EDGE1 = YH + SN

type V3 = [number, number, number] // world X, height Y, depth D
type PL = [number, number] // plan px, pz
const wx = (px: number) => (px / 500 - 1) * W
const wd = (pz: number) => DF + (DN - DF) * (pz / 1000)
const toW = (px: number, pz: number, y = 0): V3 => [wx(px), y, wd(pz)]
function proj([X, Y, D]: V3): [number, number] {
  const s = FOC / D
  return [VX + X * s, YH + (1 - Y) * s]
}
const f1 = (n: number) => Math.round(n * 10) / 10
const pt = (v: V3) => {
  const [x, y] = proj(v)
  return `${f1(x)} ${f1(y)}`
}
const P = (px: number, pz: number, y = 0) => pt(toW(px, pz, y))
const poly = (pts: PL[]) => `M ${pts.map(([a, b]) => P(a, b)).join(' L ')} Z`
const line = (pts: PL[]) => `M ${pts.map(([a, b]) => P(a, b)).join(' L ')}`
const poly3 = (pts: V3[]) => `M ${pts.map(pt).join(' L ')} Z`

/** Catmull-Rom through plan points, sampled into a dense polyline */
function spline(pts: PL[], per = 8): PL[] {
  const out: PL[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[Math.min(pts.length - 1, i + 2)]!
    for (let k = 0; k < per; k++) {
      const t = k / per
      const t2 = t * t
      const t3 = t2 * t
      const at = (j: 0 | 1) =>
        0.5 *
        (2 * p1[j] +
          (-p0[j] + p2[j]) * t +
          (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
          (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)
      out.push([at(0), at(1)])
    }
  }
  out.push(pts[pts.length - 1]!)
  return out
}
/** a band of half-width hw around a plan polyline, as a closed outline */
function band(pts: PL[], hw: number): PL[] {
  const L: PL[] = []
  const R: PL[] = []
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)]!
    const b = pts[Math.min(pts.length - 1, i + 1)]!
    let dx = b[0] - a[0]
    let dz = b[1] - a[1]
    const l = Math.hypot(dx, dz) || 1
    dx /= l
    dz /= l
    L.push([p[0] - dz * hw, p[1] + dx * hw])
    R.push([p[0] + dz * hw, p[1] - dx * hw])
  })
  return [...L, ...R.reverse()]
}

/* ---- the territory's outline, and the corner that will lift ---- */
const plan = poly([
  [0, 0],
  [1000, 0],
  [1000, 1000],
  [0, 1000],
])
const inset = poly([
  [16, 14],
  [984, 14],
  [984, 986],
  [16, 986],
])
const CA: PL = [1000, 680] // fold line from the right edge…
const CB: PL = [680, 1000] // …to the near edge
const CC: PL = [1000, 1000] // the near-right corner
const keep = poly([[0, 0], [1000, 0], CA, CB, [0, 1000]])
const corner = poly([CA, CC, CB])

/* ---- fields: a jittered patchwork that tiles the square exactly ---- */
const XS = [0, 240, 480, 730, 1000]
const ZS = [0, 250, 500, 760, 1000]
const JIT: Record<string, PL> = {
  '0,1': [25, 0],
  '0,2': [-30, 0],
  '0,3': [20, 0],
  '1,0': [0, 20],
  '1,1': [20, -15],
  '1,2': [-25, 25],
  '1,3': [15, 10],
  '1,4': [0, -20],
  '2,0': [0, -25],
  '2,1': [-15, 25],
  '2,2': [25, -10],
  '2,3': [-20, 15],
  '2,4': [0, 20],
  '3,0': [0, 15],
  '3,1': [25, -10],
  '3,2': [-10, 20],
  '3,3': [20, -20],
  '3,4': [0, 10],
  '4,1': [-20, 0],
  '4,2': [25, 0],
  '4,3': [-15, 0],
}
const V = (r: number, k: number): PL => {
  const j = JIT[`${r},${k}`] ?? [0, 0]
  return [XS[k]! + j[0], ZS[r]! + j[1]]
}
// land colour → the pale map tint of the same hue
const CROPS: Record<string, { land: string; map: string }> = {
  M: { land: 'green', map: 'green' },
  A: { land: 'autumn', map: 'autumn' },
  O: { land: 'green-5', map: 'green-5' },
  G: { land: 'green-3', map: 'green-3' },
  P: { land: 'ground', map: 'wood-3' },
}
const LAYOUT = ['MAOG', 'APMG', 'OGAM', 'GMPA']
const fields = LAYOUT.flatMap((row, r) =>
  [...row].map((ch, k) => ({
    d: poly([V(r, k), V(r, k + 1), V(r + 1, k + 1), V(r + 1, k)]),
    ...CROPS[ch]!,
  }))
)
const grid = [125, 250, 375, 500, 625, 750, 875]
  .flatMap((g) => [
    line([
      [g, 0],
      [g, 1000],
    ]),
    line([
      [0, g],
      [1000, g],
    ]),
  ])
  .join(' ')

/* ---- the river and the road run on beyond the territory ---- */
const riverLine = spline([
  [300, -1500],
  [360, -700],
  [400, -200],
  [380, 60],
  [300, 220],
  [320, 380],
  [470, 470],
  [620, 560],
  [650, 700],
  [580, 840],
  [540, 940],
  [580, 1080],
  [680, 1400],
])
const riverBand = poly(band(riverLine, 21))
const riverInner = poly(band(riverLine, 7))
const riverMid = line(riverLine)
const roadLine = spline(
  [
    [-900, 560],
    [-400, 640],
    [0, 680],
    [300, 660],
    [540, 640],
    [700, 600],
    [790, 470],
    [830, 330],
    [900, 180],
    [1000, 110],
    [1400, -60],
    [2000, -250],
  ],
  6
)
const roadBand = poly(band(roadLine, 7))
const BR: PL = [637, 612] // where the road crosses the river
const BRD: PL = [0.97, -0.243]
const bq = (a: number, b: number): PL => [
  BR[0] + BRD[0] * a - BRD[1] * b,
  BR[1] + BRD[1] * a + BRD[0] * b,
]
const bridge = poly([bq(-40, -11), bq(40, -11), bq(40, 11), bq(-40, 11)])
const bridgeRails = `${line([bq(-40, -10), bq(40, -10)])} ${line([bq(-40, 10), bq(40, 10)])}`

/* ---- buildings: little boxes with gable roofs (ridge along X) ---- */
interface Face {
  d: string
  role: string
  shade?: number
}
function house(
  px: number,
  pz: number,
  hx: number,
  hz: number,
  hy: number,
  ry: number,
  wall = 'cloth-c',
  roof = 'brick'
): Face[] {
  const x0 = px - hx
  const x1 = px + hx
  const z0 = pz - hz
  const z1 = pz + hz
  const side = wx(px) > 0 ? x0 : x1
  return [
    {
      d: poly3([
        toW(side, z0),
        toW(side, z1),
        toW(side, z1, hy),
        toW(side, pz, hy + ry),
        toW(side, z0, hy),
      ]),
      role: wall,
      shade: 0.2,
    },
    {
      d: poly3([toW(x0, z1), toW(x1, z1), toW(x1, z1, hy), toW(x0, z1, hy)]),
      role: wall,
    },
    {
      d: poly3([
        toW(px - 3, z1),
        toW(px + 3, z1),
        toW(px + 3, z1, hy * 0.6),
        toW(px - 3, z1, hy * 0.6),
      ]),
      role: 'wood-2',
    },
    {
      d: poly3([
        toW(x0, z1, hy),
        toW(x1, z1, hy),
        toW(x1, pz, hy + ry),
        toW(x0, pz, hy + ry),
      ]),
      role: roof,
    },
  ]
}
function tower(px: number, pz: number, h: number, hs: number): Face[] {
  const x0 = px - h
  const x1 = px + h
  const z0 = pz - h
  const z1 = pz + h
  const side = wx(px) > 0 ? x0 : x1
  const apex = toW(px, pz, hs + 0.1)
  return [
    {
      d: poly3([toW(side, z0), toW(side, z1), toW(side, z1, hs), toW(side, z0, hs)]),
      role: 'stone',
      shade: 0.22,
    },
    {
      d: poly3([toW(x0, z1), toW(x1, z1), toW(x1, z1, hs), toW(x0, z1, hs)]),
      role: 'stone',
    },
    {
      d: poly3([toW(side, z0, hs), toW(side, z1, hs), apex]),
      role: 'metal-2',
      shade: 0.2,
    },
    { d: poly3([toW(x0, z1, hs), toW(x1, z1, hs), apex]), role: 'metal-2' },
  ]
}
const HOUSES: [number, number][] = [
  [735, 490],
  [758, 412],
  [862, 505],
  [886, 425],
  [905, 340],
]
const CHURCH = { px: 775, pz: 300, hx: 27, hz: 13 }
const TOWER = { px: 744, pz: 300, h: 9 }

/* ---- trees on the territory, and outside it ---- */
const TREES: PL[] = [
  [60, 60],
  [112, 36],
  [165, 82],
  [92, 135],
  [205, 50],
  [145, 180],
  [232, 125],
  [470, 150],
  [700, 175],
  [250, 260],
  [235, 420],
  [500, 770],
  [455, 880],
  [870, 640],
  [925, 640],
  [975, 640],
  [870, 700],
  [925, 700],
  [300, 800],
  [330, 905],
]
const TREE_LEAF = ['green', 'green-2', 'green-5']

interface Obj {
  bx: number
  by: number
  pz: number
  k: number
  faces?: Face[]
  leaf?: string
}
const objects: Obj[] = (() => {
  const out: Obj[] = []
  for (const [px, pz] of HOUSES) {
    const [bx, by] = proj(toW(px, pz + 11))
    out.push({
      bx,
      by,
      pz,
      k: 1,
      faces: house(px, pz, 16, 11, 0.05, 0.042),
    })
  }
  {
    const { px, pz, hx, hz } = CHURCH
    const [bx, by] = proj(toW(px - 10, pz + hz))
    out.push({
      bx,
      by,
      pz,
      k: 1,
      faces: [
        ...house(px, pz, hx, hz, 0.065, 0.05, 'stone', 'metal-2'),
        ...tower(TOWER.px, TOWER.pz, TOWER.h, 0.17),
      ],
    })
  }
  TREES.forEach(([px, pz], i) => {
    const [bx, by] = proj(toW(px, pz))
    out.push({
      bx,
      by,
      pz,
      k: (by - YH) / 300,
      leaf: TREE_LEAF[i % TREE_LEAF.length],
    })
  })
  return out.sort((a, b) => a.pz - b.pz)
})()

// map symbols: footprints and tree dots exactly under the real things
const blocks = [
  ...HOUSES.map(([px, pz]) => ({
    d: poly([
      [px - 16, pz - 11],
      [px + 16, pz - 11],
      [px + 16, pz + 11],
      [px - 16, pz + 11],
    ]),
    ink: false,
  })),
  {
    d: poly([
      [CHURCH.px - CHURCH.hx, CHURCH.pz - CHURCH.hz],
      [CHURCH.px + CHURCH.hx, CHURCH.pz - CHURCH.hz],
      [CHURCH.px + CHURCH.hx, CHURCH.pz + CHURCH.hz],
      [CHURCH.px - CHURCH.hx, CHURCH.pz + CHURCH.hz],
    ]),
    ink: false,
  },
  {
    d: poly([
      [TOWER.px - TOWER.h, TOWER.pz - TOWER.h],
      [TOWER.px + TOWER.h, TOWER.pz - TOWER.h],
      [TOWER.px + TOWER.h, TOWER.pz + TOWER.h],
      [TOWER.px - TOWER.h, TOWER.pz + TOWER.h],
    ]),
    ink: true,
  },
]
const mapTrees = TREES.map(([px, pz]) => {
  const [x, y] = proj(toW(px, pz))
  const s = y - YH
  const rx = 0.03 * s
  return { x: f1(x), y: f1(y), rx: f1(rx), ry: f1(rx * Math.max(0.45, s / FOC)) }
})

/* ---- a compass rose and a scale bar, lying flat on the map ---- */
const compass = (() => {
  const [cX, , cD] = toW(110, 868)
  const R = 0.12
  const at = (ang: number, r: number): V3 => [
    cX + Math.sin(ang) * r,
    0,
    cD + Math.cos(ang) * r,
  ]
  const points: { d: string; dark: boolean }[] = []
  for (const main of [false, true]) {
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + (main ? 0 : Math.PI / 4)
      const tip = at(a, main ? R : R * 0.55)
      const c0: V3 = [cX, 0, cD]
      const l = at(a - Math.PI / 4, R * 0.17)
      const r = at(a + Math.PI / 4, R * 0.17)
      points.push({ d: poly3([c0, tip, l]), dark: true })
      points.push({ d: poly3([c0, tip, r]), dark: false })
    }
  }
  const ring = poly3(
    Array.from({ length: 36 }, (_, i) => at((i / 36) * Math.PI * 2, R * 0.62))
  )
  return { points, ring }
})()
const scaleBar = [0, 1, 2, 3].map((i) => ({
  d: poly([
    [230 + i * 50, 938],
    [280 + i * 50, 938],
    [280 + i * 50, 954],
    [230 + i * 50, 954],
  ]),
  dark: i % 2 === 0,
}))

/* ---- the horizon, the trees beyond the territory, the cracks of the desert ---- */
const ridgeFar =
  'M 0 216 L 0 118 Q 120 70 262 98 Q 400 58 560 94 Q 700 48 862 88 Q 1020 54 1180 84 Q 1330 62 1460 92 Q 1540 78 1600 98 L 1600 216 Z'
const ridgeNear =
  'M 0 216 L 0 152 Q 160 112 342 146 Q 520 120 702 150 Q 900 124 1100 148 Q 1300 118 1480 150 Q 1550 140 1600 146 L 1600 216 Z'
const wild = [
  // a broken line of trees along the foot of the hills
  [30, 236],
  [72, 242],
  [120, 250],
  [215, 232],
  [262, 238],
  [330, 262],
  [450, 240],
  [492, 246],
  [590, 252],
  [700, 230],
  [905, 236],
  [1010, 250],
  [1056, 244],
  [1150, 232],
  [1260, 262],
  [1306, 256],
  [1390, 244],
  [1500, 236],
  [1545, 242],
  [1575, 258],
  // copses in the meadows either side of the territory
  [110, 330],
  [150, 322],
  [260, 300],
  [300, 306],
  [55, 430],
  [100, 452],
  [1345, 300],
  [1390, 310],
  [1485, 330],
  [1522, 340],
  [1555, 440],
  [1505, 460],
].map(([x, y], i) => ({
  x: x!,
  y: y!,
  k: (y! - YH) / 300,
  leaf: i % 3 === 1 ? 'green-2' : 'green',
}))
const front = [
  { x: 120, y: 900, k: 2.9 },
  { x: 330, y: 760, k: 2.2 },
  { x: 1290, y: 770, k: 2.2 },
  { x: 1470, y: 905, k: 2.9 },
  { x: 560, y: 700, k: 2 },
  { x: 1090, y: 690, k: 2 },
]

let seed = 11
const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
function crack(px: number, pz: number, ang: number, len: number): string {
  const pts: PL[] = [[px, pz]]
  let a = ang
  const step = len / 5
  for (let i = 0; i < 5; i++) {
    a += (rnd() - 0.5) * 1.1
    const [x, z] = pts[pts.length - 1]!
    pts.push([x + Math.cos(a) * step, z + Math.sin(a) * step])
  }
  const mid = pts[2]!
  const b = ang + (rnd() < 0.5 ? 1 : -1) * (0.9 + rnd() * 0.5)
  const br: PL[] = [
    mid,
    [mid[0] + Math.cos(b) * step * 1.2, mid[1] + Math.sin(b) * step * 1.2],
    [mid[0] + Math.cos(b + 0.3) * step * 2, mid[1] + Math.sin(b + 0.3) * step * 2],
  ]
  return `${line(pts)} ${line(br)}`
}
const CRACKS: [number, number, number, number][] = [
  // in the hole under the map's corner
  [995, 800, 2.6, 190],
  [905, 995, -2.2, 170],
  [990, 930, 3.6, 150],
  // the bare land around the map
  [-420, 180, 0.4, 330],
  [-260, 600, -0.6, 300],
  [-60, 880, 3.6, 260],
  [1420, 160, 2.6, 330],
  [1260, 600, 3.6, 300],
  [1060, 880, 0.2, 240],
  [-220, -420, 0.1, 420],
  [520, -520, 0.2, 420],
  [1240, -420, 3.0, 420],
  [150, 1110, 0.1, 260],
  [430, 1200, -0.2, 240],
  [860, 1150, 3.4, 240],
]
// a net of mud cracks over the territory's near-right corner (seen when the map lifts)
const mud = (() => {
  const STEP = 56
  const n = Math.ceil(460 / STEP)
  const at = (i: number, j: number): PL => {
    const edge = i === n || j === n
    return [
      1000 - i * STEP + (edge ? 0 : (rnd() - 0.5) * 30),
      1000 - j * STEP + (edge ? 0 : (rnd() - 0.5) * 30),
    ]
  }
  const pts = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => at(i, j))
  )
  const segs: string[] = []
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= n; j++) {
      const a = pts[i]![j]!
      for (const b of [pts[i + 1]?.[j], pts[i]?.[j + 1]]) {
        if (!b || a[0] + b[0] + a[1] + b[1] < 2 * 1290) continue
        segs.push(line([a, b]))
      }
    }
  }
  return segs.join(' ')
})()
const cracks = CRACKS.map(([x, z, a, l]) => crack(x, z, a, l))

const dust = [
  [1610, 420],
  [1640, 470],
  [1625, 520],
  [1660, 560],
  [1615, 600],
  [1650, 380],
  [1300, 548],
  [1340, 530],
  [1380, 552],
  [1250, 560],
].map(([x, y]) => ({ x: x!, y: y! }))

/* ---- the roll (drawn at the near edge, rig scale 1) ---- */
const RL = 680 // half-length = half the map's width at the near edge
const RR = 34 // radius at the near edge's scale
const rollBody = `M ${-RL} ${-RR * 2} L ${RL} ${-RR * 2} A ${RR * 0.5} ${RR} 0 0 1 ${RL} 0 L ${-RL} 0 A ${RR * 0.5} ${RR} 0 0 1 ${-RL} ${-RR * 2} Z`
const SX = 738 // surveyors stand just beyond the ends of the roll
const FIG = 0.16
const BANDS = 10

/* ---- the lifting corner: fold axis CA–CB, the corner curls up about it ---- */
const fA = toW(...CA)
const fB = toW(...CB)
const fC = toW(...CC)
const axis = (() => {
  const dx = fB[0] - fA[0]
  const dd = fB[2] - fA[2]
  const l = Math.hypot(dx, dd)
  return [dx / l, dd / l] as const
})()
// unit vector on the ground, perpendicular to the fold, toward the corner
const nrm = (() => {
  const cx = fC[0] - fA[0]
  const cd = fC[2] - fA[2]
  const along = cx * axis[0] + cd * axis[1]
  const px = cx - along * axis[0]
  const pd = cd - along * axis[1]
  const l = Math.hypot(px, pd)
  return [px / l, pd / l] as const
})()
const SMAX = (fC[0] - fA[0]) * nrm[0] + (fC[2] - fA[2]) * nrm[1]
const LIGHT = (() => {
  const v = [-0.4, 0.75, -0.5]
  const l = Math.hypot(...v)
  return v.map((n) => n / l)
})()

/** a point of the flat corner, lifted by hinge angle `h` and curled by curvature `kap` */
function lift(q: V3, h: number, kap: number): V3 {
  const s = (q[0] - fA[0]) * nrm[0] + (q[2] - fA[2]) * nrm[1]
  const mx = q[0] - nrm[0] * s
  const md = q[2] - nrm[1] * s
  let u: number
  let v: number
  if (kap < 1e-4) {
    u = s * Math.cos(h)
    v = s * Math.sin(h)
  } else {
    u = (Math.sin(h + kap * s) - Math.sin(h)) / kap
    v = (Math.cos(h) - Math.cos(h + kap * s)) / kap
  }
  return [mx + nrm[0] * u, v, md + nrm[1] * u]
}
const mix = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t,
  0,
  a[2] + (b[2] - a[2]) * t,
]

const sA = proj(fA)
const sB = proj(fB)
const sC = proj(fC)
const cross = (o: number[], a: number[], b: number[]) =>
  (a[0]! - o[0]!) * (b[1]! - o[1]!) - (a[1]! - o[1]!) * (b[0]! - o[0]!)
const FLAT_SIGN = Math.sign(cross(sA, sB, sC))
const n4 = (n: number) => n.toFixed(4)
type TweenVars = Parameters<SceneApi['tl']['set']>[1]

/** the corner at lift amount q (0 flat … 1 fully lifted and curled) */
function flapAt(q: number) {
  const h = ((80 * Math.PI) / 180) * Math.min(1, q / 0.65)
  const curl =
    ((120 * Math.PI) / 180) * Math.min(1, Math.max(0, (q - 0.5) / 0.5))
  const kap = curl / SMAX
  const L = (t: number, from: V3) => lift(mix(from, fC, t), h, kap)
  // top face: the map art itself, carried by the (still flat) corner: the affine map that
  // keeps the fold A–B and sends the corner C to where it has lifted to
  const c2 = proj(lift(fC, h, kap))
  const u = [sB[0] - sA[0], sB[1] - sA[1]] as const
  const v = [sC[0] - sA[0], sC[1] - sA[1]] as const
  const V2 = [c2[0] - sA[0], c2[1] - sA[1]] as const
  const det = u[0] * v[1] - v[0] * u[1]
  const a = (u[0] * v[1] - V2[0] * u[1]) / det
  const cc = (-u[0] * v[0] + V2[0] * u[0]) / det
  const b = (u[1] * v[1] - V2[1] * u[1]) / det
  const d = (-u[1] * v[0] + V2[1] * u[0]) / det
  const e = sA[0] - a * sA[0] - cc * sA[1]
  const f = sA[1] - b * sA[0] - d * sA[1]
  const top = `matrix(${[a, b, cc, d, e, f].map(n4).join(' ')})`
  const topShows = Math.sign(cross(sA, sB, c2)) === FLAT_SIGN && q < 0.6
  // underside: strips parallel to the fold, shaded by how they face the light
  const bands: string[] = []
  const shades: number[] = []
  for (let i = 0; i < BANDS; i++) {
    const t0 = i / BANDS
    const t1 = (i + 1) / BANDS
    bands.push(poly3([L(t0, fA), L(t1, fA), L(t1, fB), L(t0, fB)]))
    const th = h + kap * SMAX * ((t0 + t1) / 2)
    const n = [Math.sin(th) * nrm[0], -Math.cos(th), Math.sin(th) * nrm[1]]
    const lit = Math.max(
      0,
      n[0]! * LIGHT[0]! + n[1]! * LIGHT[1]! + n[2]! * LIGHT[2]!
    )
    shades.push(+(0.34 - 0.3 * lit).toFixed(3))
  }
  const N = 16
  const rim: V3[] = []
  for (let i = 0; i <= N; i++) rim.push(L(i / N, fA))
  for (let i = N; i >= 0; i--) rim.push(L(i / N, fB))
  const edge = `M ${rim.map(pt).join(' L ')}`
  // its shadow falls toward us and to the left
  const shadow = `M ${rim.map(([X, Y, Dd]) => pt([X - 0.35 * Y, 0, Dd - 0.45 * Y])).join(' L ')} Z`
  return { top, topShows, bands, shades, edge, shadow }
}

function build({ tl, p, establish, draw, bob, turn, root }: SceneApi) {
  establish()

  /* ---- 0.3 – 1.4 s: the roll crosses the land, the map lies flat behind it ---- */
  const T0 = 0.3
  const T1 = 1.4
  const D = T1 - T0
  const EASE = 'sine.inOut'
  tl.fromTo(
    p('rig'),
    { scale: SF / SN },
    { scale: 1, duration: D, ease: EASE },
    T0
  )
  tl.to(p('reveal'), { attr: { height: EDGE1 }, duration: D, ease: EASE }, T0)
  tl.set(p('reveal'), { attr: { height: 900 } }, T1 + 0.02)
  // the paper runs out exactly at the border
  tl.to(p('roll-body'), { scaleY: 0, duration: D, ease: 'power2.in' }, T0)
  tl.to(p('roll-body'), { opacity: 0, duration: 0.08 }, T1 - 0.06)
  tl.to(p('surveyor-l', 'arm-r'), { rotation: -40, duration: D, ease: 'power2.in' }, T0)
  tl.to(p('surveyor-r', 'arm-l'), { rotation: 40, duration: D, ease: 'power2.in' }, T0)
  tl.to(p('surveyor-l', 'arm-r'), { rotation: -8, duration: 0.2 }, T1)
  tl.to(p('surveyor-r', 'arm-l'), { rotation: 8, duration: 0.2 }, T1)
  bob(p('surveyor-l', 'pose'), T0, D, 26, 0.24)
  bob(p('surveyor-r', 'pose'), T0 + 0.06, D, 26, 0.24)

  // everything standing on the territory is pressed flat as the roll reaches it
  objects.forEach((o, i) => {
    const prog = Math.min(1, Math.max(0, (o.by - EDGE0) / (EDGE1 - EDGE0)))
    const at = T0 + (D * Math.acos(1 - 2 * prog)) / Math.PI
    tl.to(
      p(`obj-${i}`),
      { scaleY: 0, opacity: 0, duration: 0.1, ease: 'power2.in' },
      Math.max(T0, at - 0.07)
    )
  })

  /* ---- 1.4 – 2.0 s: everything outside the map dies back to desert ---- */
  const T2 = 1.4
  tl.to(p('desert'), { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, T2)
  tl.to(p('dead-hills'), { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, T2 + 0.05)
  tl.to(p('haze'), { opacity: 0.75, duration: 0.6, ease: 'power1.inOut' }, T2 + 0.05)
  const dying = [
    ...wild.map((_, i) => `wild-${i}`),
    ...front.map((_, i) => `front-${i}`),
  ]
  dying.forEach((name, i) => {
    const at = T2 + 0.05 + (i % 7) * 0.04
    tl.to(p(name, 'leaves'), { opacity: 0, duration: 0.35, ease: 'power1.in' }, at)
    tl.to(p(name, 'twigs'), { opacity: 1, duration: 0.3 }, at + 0.1)
  })
  cracks.forEach((_, i) => draw(p(`crack-${i}`), T2 + 0.2 + (i % 5) * 0.05, 0.4))

  /* ---- 2.0 – 2.6 s: a gust lifts the corner; underneath, only sand ---- */
  const T3 = 2.0
  dust.forEach((_, i) => {
    const sel = p(`dust-${i}`)
    tl.set(sel, { opacity: 0 }, 0)
    if (i < 6) {
      const at = T3 - 0.05 + i * 0.04
      tl.to(sel, { opacity: 0.9, duration: 0.08 }, at)
      tl.to(sel, { x: `-=${330 + i * 30}`, y: `-=${20 + i * 6}`, duration: 0.5, ease: 'power1.out' }, at)
      tl.to(sel, { opacity: 0, duration: 0.15 }, at + 0.38)
    } else {
      const at = T3 + 0.18 + (i - 6) * 0.05
      tl.to(sel, { opacity: 0.85, duration: 0.06 }, at)
      tl.to(sel, { x: `-=${50 + (i - 6) * 25}`, y: `-=${70 + (i - 6) * 15}`, duration: 0.4, ease: 'power1.out' }, at)
      tl.to(sel, { opacity: 0, duration: 0.15 }, at + 0.27)
    }
  })

  // The corner's lift is baked into keyframes (GSAP interpolates the numbers inside path and
  // matrix strings), so seeking and the final frame show it without any update callbacks.
  const sel1 = (n: string) => root.querySelectorAll(`[data-part="${n}"]`)
  const top = sel1('flap-top')
  const under = sel1('flap-under')
  const shadow = sel1('flap-shadow')
  const edge = sel1('flap-edge')
  const bands = sel1('flap-band')
  const shades = sel1('flap-shade')
  const KEYS = [
    ...Array.from({ length: 13 }, (_, i) => ({
      at: T3 + 0.05 + (0.45 * i) / 12,
      q: 1 - (1 - i / 12) ** 2,
    })),
    { at: T3 + 0.58, q: 0.93 },
  ]
  let prevTop = true
  KEYS.forEach(({ at, q }, i) => {
    const g = flapAt(q)
    const prev = KEYS[i - 1]
    const dur = prev ? at - prev.at : 0
    const put = (els: NodeListOf<Element> | Element | undefined, vars: TweenVars) => {
      if (!els) return
      if (i === 0) tl.set(els, vars, 0)
      else tl.to(els, { ...vars, duration: dur, ease: 'none' }, prev!.at)
    }
    put(top, { attr: { transform: g.top } })
    put(edge, { attr: { d: g.edge } })
    put(shadow, { attr: { d: g.shadow } })
    g.bands.forEach((d, j) => {
      put(bands[j], { attr: { d } })
      put(shades[j], { attr: { d, opacity: g.shades[j]! } })
    })
    if (g.topShows !== prevTop) {
      const when = prev ? (prev.at + at) / 2 : 0
      tl.set(top, { opacity: g.topShows ? 1 : 0 }, when)
      tl.set(under, { opacity: g.topShows ? 0 : 1 }, when)
      prevTop = g.topShows
    }
  })

  // the surveyors: one grabs his hat in the gust, both look at the corner
  turn(p('surveyor-r', 'arm-r'), T3, -165, 0.2, 'back.out(1.6)')
  turn(p('surveyor-r', 'head'), T3 + 0.08, -10, 0.2)
  turn(p('surveyor-l', 'head'), T3 + 0.12, 8, 0.2)
  tl.to(p('surveyor-r', 'eyes'), { x: -8, duration: 0.15 }, T3 + 0.1)
  tl.to(p('surveyor-l', 'eyes'), { x: 8, duration: 0.15 }, T3 + 0.12)
}
</script>
