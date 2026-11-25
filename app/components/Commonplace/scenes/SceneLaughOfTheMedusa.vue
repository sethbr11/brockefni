<!--
  Cixous, "The Laugh of the Medusa" (1975). The myth's version first: in a Greek portico a young
  hero backs toward Medusa, eyes averted, seeing her only in his polished bronze shield, where she
  is a snarling monster with fangs and hissing snakes (a stone hero behind him froze mid-flinch).
  Then he lowers the shield and looks at her straight on (the camera pulls back to show her): he
  braces, checks his hand (still flesh), and finds a calm, beautiful woman whose snakes curl like
  ringlets. "You only have to look at the Medusa straight on to see her. And she's not deadly.
  She's beautiful and she's laughing." She throws her head back and laughs; her snakes turn white
  and pour out as looping ribbons of white ink (écriture féminine) that write across the sky. The
  monster in the shield cracks and fades, the stone hero comes back to colour, and the young man
  grins, sheepish, with the shield down.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[800, -300]" />

    <!-- the portico floor -->
    <rect x="0" y="740" width="1600" height="160" :fill="c('stone-2')" />
    <rect x="0" y="740" width="1600" height="14" :fill="c('stone')" />
    <path
      d="M 0 800 L 1600 800 M 0 862 L 1600 862 M 300 754 L 240 900 M 800 754 L 800 900 M 1300 754 L 1360 900"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.1"
    />

    <!-- columns -->
    <g v-for="x in columns" :key="x" :transform="`translate(${x} 0)`">
      <rect x="-58" y="722" width="116" height="20" :fill="c('stone')" />
      <rect x="-50" y="708" width="100" height="16" :fill="c('stone-3')" />
      <rect x="-44" y="150" width="88" height="560" :fill="c('stone-3')" />
      <path
        d="M -22 150 L -22 708 M 0 150 L 0 708 M 22 150 L 22 708"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.1"
      />
      <rect x="-44" y="150" width="24" height="560" :fill="c('ink')" opacity="0.06" />
      <rect x="-54" y="138" width="108" height="16" :fill="c('stone')" />
      <rect x="-62" y="120" width="124" height="20" :fill="c('stone-3')" />
    </g>
    <!-- architrave and frieze -->
    <rect x="0" y="62" width="1600" height="60" :fill="c('stone-3')" />
    <rect x="0" y="108" width="1600" height="14" :fill="c('stone')" />
    <rect x="0" y="0" width="1600" height="64" :fill="c('stone')" />
    <g :fill="c('ink')" opacity="0.1">
      <rect v-for="k in 20" :key="k" :x="k * 80 - 60" y="10" width="12" height="44" />
    </g>

    <!-- an earlier hero on a plinth, turned to stone mid-flinch -->
    <rect x="74" y="724" width="152" height="66" :fill="c('stone-3')" />
    <rect x="74" y="724" width="152" height="66" :fill="c('ink')" opacity="0.08" />
    <rect x="64" y="712" width="172" height="16" :fill="c('stone')" />
    <KitPlace part="hero-live">
      <Figure
        part="hero"
        :x="150"
        :y="712"
        :scale="0.9"
        body="tunic"
        robe="green-2"
        trim="gold"
        legs="skin"
        beard
        :arm-l="40"
        :arm-r="-158"
        :lean="-8"
        :look="0.6"
        mood="alarmed"
        mood-to="happy"
      />
    </KitPlace>
    <KitPlace part="hero-stone">
      <Figure
        part="hero"
        :x="150"
        :y="712"
        :scale="0.9"
        body="tunic"
        skin="stone-3"
        skin2="stone"
        robe="stone-3"
        trim="stone"
        legs="stone-3"
        hair-color="stone"
        beard
        :arm-l="40"
        :arm-r="-158"
        :lean="-8"
        :look="0.6"
        mood="alarmed"
      />
      <path
        d="M 134 600 L 142 624 L 134 640 M 170 524 L 162 548"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.25"
      />
    </KitPlace>

    <!-- the white ink: her snakes poured out as looping ribbons, written across the sky -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g v-for="(r, i) in ribbons" :key="i" :data-part="`ribbon-${i}`">
        <path :d="r.d" pathLength="1" :stroke="c('ink')" :stroke-width="r.w + 7" opacity="0.28" />
        <path :d="r.d" pathLength="1" :stroke="c('highlight')" :stroke-width="r.w" />
      </g>
    </g>

    <!-- the dais -->
    <rect x="1080" y="768" width="390" height="16" :fill="c('stone-3')" />
    <rect x="1086" y="784" width="378" height="40" :fill="c('stone')" />
    <rect x="1086" y="784" width="378" height="40" :fill="c('ink')" opacity="0.08" />

    <!-- Medusa: a living woman in a chiton, snakes for hair (local: feet at 0, neck at 0,-200) -->
    <KitPlace part="medusa" :x="1270" :y="778" :scale="1.5">
      <g data-part="m-pose" data-pivot>
        <!-- sandalled toes under the hem -->
        <ellipse cx="-26" cy="-2" rx="15" ry="6" :fill="c('ink')" />
        <ellipse cx="26" cy="-2" rx="15" ry="6" :fill="c('ink')" />
        <!-- chiton -->
        <path
          d="M -46 -205 C -62 -205 -68 -192 -68 -178 L -88 -10 Q -90 0 -80 0 L 80 0 Q 90 0 88 -10 L 68 -178 C 68 -192 62 -205 46 -205 Z"
          :fill="c('cloth-d')"
        />
        <path
          d="M 22 -205 L 46 -205 C 62 -205 68 -192 68 -178 L 88 -10 Q 90 0 80 0 L 34 0 Z"
          :fill="c('ink')"
          opacity="0.14"
        />
        <path
          d="M -30 -136 L -48 -6 M -10 -136 L -14 -6 M 12 -136 L 18 -6 M 32 -136 L 52 -6 M -30 -196 L -40 -150 M 26 -196 L 38 -150"
          fill="none"
          :stroke="c('ink')"
          stroke-width="3"
          opacity="0.15"
          stroke-linecap="round"
        />
        <path
          d="M -88 -15 L 88 -15 L 88 -10 Q 90 0 80 0 L -80 0 Q -90 0 -88 -10 Z"
          :fill="c('gold')"
        />
        <rect x="-64" y="-148" width="128" height="10" rx="3" :fill="c('gold')" />
        <path d="M -24 -205 Q 0 -178 24 -205 Z" :fill="c('skin')" />
        <path
          d="M -26 -205 Q 0 -176 26 -205"
          fill="none"
          :stroke="c('gold')"
          stroke-width="4"
        />
        <circle cx="-36" cy="-200" r="5" :fill="c('gold')" />
        <circle cx="36" cy="-200" r="5" :fill="c('gold')" />

        <!-- head (pivot at the neck) -->
        <g transform="translate(0 -200)">
          <g data-part="m-head" data-pivot>
            <!-- hair mass behind: green snake-hair, later white -->
            <path data-part="m-green" :d="HAIR_BACK" :fill="c('green-2')" />
            <path data-part="m-white" :d="HAIR_BACK" :fill="c('highlight')" style="opacity: 0" />
            <rect x="-13" y="-16" width="26" height="30" rx="5" :fill="c('skin-2')" />
            <circle cx="0" cy="-62" r="60" :fill="c('skin')" />
            <path
              d="M 30 -114 A 60 60 0 0 1 30 -10 A 70 70 0 0 0 30 -114 Z"
              :fill="c('ink')"
              opacity="0.07"
            />

            <!-- calm face: soft eyes with lashes, a small smile, looking at him -->
            <g data-part="m-calm">
              <g transform="translate(-4 -62)">
                <g data-part="m-eyes" data-pivot>
                  <ellipse cx="-20" cy="0" rx="7" ry="8.5" :fill="c('ink')" />
                  <ellipse cx="20" cy="0" rx="7" ry="8.5" :fill="c('ink')" />
                  <circle cx="-22" cy="-3" r="2.2" :fill="c('highlight')" />
                  <circle cx="18" cy="-3" r="2.2" :fill="c('highlight')" />
                </g>
              </g>
              <g fill="none" :stroke="c('ink')" stroke-linecap="round">
                <path
                  d="M -35 -72 Q -24 -78 -13 -73 M 27 -73 Q 16 -78 5 -73 M -36 -72 L -41 -76 M 28 -72 L 33 -76"
                  stroke-width="3.5"
                />
                <path d="M -38 -88 Q -26 -95 -14 -90 M 32 -88 Q 20 -95 8 -90" stroke-width="4" />
                <path d="M -15 -34 Q -4 -26 9 -34" stroke-width="4.5" />
              </g>
              <circle cx="-34" cy="-44" r="9" :fill="c('pink')" opacity="0.5" />
              <circle cx="30" cy="-44" r="9" :fill="c('pink')" opacity="0.5" />
            </g>

            <!-- laughing face: head thrown back, eyes crinkled shut, mouth wide open -->
            <g data-part="m-laugh" style="opacity: 0">
              <g fill="none" :stroke="c('ink')" stroke-linecap="round">
                <path d="M -32 -74 Q -21 -88 -9 -74 M 9 -74 Q 21 -88 32 -74" stroke-width="5" />
                <path d="M -38 -96 Q -24 -106 -11 -99 M 38 -96 Q 24 -106 11 -99" stroke-width="4" />
              </g>
              <path
                d="M -24 -48 Q 0 -52 24 -48 Q 20 -14 0 -12 Q -20 -14 -24 -48 Z"
                :fill="c('ink')"
              />
              <path
                d="M -21 -47 Q 0 -50 21 -47 L 19 -41 Q 0 -44 -19 -41 Z"
                :fill="c('highlight')"
              />
              <ellipse cx="0" cy="-20" rx="11" ry="6" :fill="c('red')" />
              <circle cx="-38" cy="-52" r="11" :fill="c('pink')" opacity="0.55" />
              <circle cx="38" cy="-52" r="11" :fill="c('pink')" opacity="0.55" />
            </g>

            <!-- the snakes: gentle ringlets round her face -->
            <g data-part="m-green">
              <path :d="HAIR_CAP" :fill="c('green-2')" />
              <g
                v-for="(s, i) in snakes"
                :key="i"
                :transform="s.t"
              >
                <g :data-part="`snake-${i}`" data-pivot>
                  <path :d="SNAKE" fill="none" :stroke="c('green-2')" stroke-width="15" stroke-linecap="round" />
                  <path :d="SNAKE" fill="none" :stroke="c('green-3')" stroke-width="10" stroke-linecap="round" />
                  <ellipse cx="3" cy="-49" rx="8" ry="10" :fill="c('green-3')" :stroke="c('green-2')" stroke-width="2.5" />
                  <circle cx="0" cy="-52" r="1.8" :fill="c('ink')" />
                  <circle cx="6" cy="-52" r="1.8" :fill="c('ink')" />
                </g>
              </g>
            </g>
            <!-- the same locks, gone white: where the ribbons of ink start -->
            <g data-part="m-white" style="opacity: 0">
              <path :d="HAIR_CAP" :fill="c('highlight')" />
              <g v-for="(s, i) in snakes" :key="i" :transform="s.t">
                <path :d="SNAKE_W" fill="none" :stroke="c('ink')" stroke-width="15" stroke-linecap="round" opacity="0.25" />
                <path :d="SNAKE_W" fill="none" :stroke="c('highlight')" stroke-width="10" stroke-linecap="round" />
              </g>
            </g>

            <!-- her laugh -->
            <SoundRings
              part="laugh"
              :x="-6"
              :y="-30"
              :direction="-62"
              :spread="80"
              :rings="3"
              :radius="34"
              :width="5"
              color="gold"
            />
            <SoundRings
              part="laugh-2"
              :x="6"
              :y="-30"
              :direction="62"
              :spread="80"
              :rings="3"
              :radius="34"
              :width="5"
              color="gold"
            />
            <SoundRings
              part="laugh-3"
              :x="-6"
              :y="-30"
              :direction="-62"
              :spread="80"
              :rings="3"
              :radius="34"
              :width="5"
              color="gold"
            />
          </g>
        </g>

        <!-- arms (pivot at the shoulders; l is the side toward him) -->
        <g v-for="side in (['l', 'r'] as const)" :key="side" :transform="`translate(${side === 'l' ? -56 : 56} -190)`">
          <g :data-part="`m-arm-${side}`" data-pivot :transform="`rotate(${side === 'l' ? 8 : -8})`">
            <rect x="-14" y="-10" width="28" height="104" rx="14" :fill="c('skin')" />
            <rect x="-14" y="-10" width="28" height="104" rx="14" :fill="c('ink')" :opacity="side === 'l' ? 0.06 : 0.12" />
            <rect x="-18" y="-16" width="36" height="46" rx="16" :fill="c('cloth-d')" />
            <rect x="-18" y="22" width="36" height="6" :fill="c('gold')" />
            <circle cx="0" cy="100" r="15" :fill="c('skin')" />
          </g>
        </g>
      </g>
    </KitPlace>

    <!-- the young hero, backing in, watching her only in his shield -->
    <KitPlace part="perseus" :x="600" :y="815" :scale="1.4">
      <Figure
        part="man"
        body="tunic"
        robe="cloth-a"
        trim="gold"
        legs="skin"
        belt="wood-2"
        cape="cloth-b"
        hair="short"
        hair-color="hair"
        :arm-l="105"
        :arm-r="-70"
        :look="-1"
        :tilt="-10"
        mood="alarmed"
        :mood-to="['stern', 'neutral', 'happy']"
      >
        <template #held-l>
          <g transform="translate(0 25) rotate(-105)">
            <g data-part="shield" data-pivot>
              <Mirror kind="shield" :scale="1.1">
                <!-- the myth's Medusa: what he sees in the bronze -->
                <g data-part="monster">
                  <circle cx="0" cy="4" r="50" :fill="c('ink')" opacity="0.55" />
                  <g v-for="(h, i) in hissers" :key="i" :transform="h.t">
                    <g :data-part="`hiss-${i}`" data-pivot>
                      <path
                        d="M 0 0 C 10 -12 -10 -22 0 -34 C 6 -41 3 -46 0 -50"
                        fill="none"
                        :stroke="c('green-2')"
                        stroke-width="9"
                        stroke-linecap="round"
                      />
                      <path d="M -8 -48 L 0 -64 L 8 -48 Q 0 -44 -8 -48 Z" :fill="c('green-2')" />
                      <path d="M -3 -56 L 0 -50 L 3 -56" fill="none" :stroke="c('highlight')" stroke-width="1.6" />
                      <circle cx="-3" cy="-56" r="1.8" :fill="c('red')" />
                      <circle cx="3" cy="-56" r="1.8" :fill="c('red')" />
                      <path
                        d="M 0 -64 L 0 -71 L -3 -75 M 0 -71 L 3 -75"
                        fill="none"
                        :stroke="c('red')"
                        stroke-width="1.8"
                        stroke-linecap="round"
                      />
                    </g>
                  </g>
                  <circle cx="0" cy="8" r="36" :fill="c('green-5')" />
                  <path d="M -36 8 A 36 36 0 0 0 36 8 L 30 8 A 30 30 0 0 1 -30 8 Z" :fill="c('ink')" opacity="0.18" />
                  <!-- glaring eyes under a scowl -->
                  <path d="M -27 -10 L -6 0 M 27 -10 L 6 0" fill="none" :stroke="c('ink')" stroke-width="6" stroke-linecap="round" />
                  <ellipse cx="-14" cy="7" rx="8" ry="6" :fill="c('highlight')" />
                  <ellipse cx="14" cy="7" rx="8" ry="6" :fill="c('highlight')" />
                  <circle cx="-13" cy="7" r="3.5" :fill="c('red')" />
                  <circle cx="13" cy="7" r="3.5" :fill="c('red')" />
                  <path d="M -6 16 L -3 21 M 6 16 L 3 21" fill="none" :stroke="c('ink')" stroke-width="2.5" stroke-linecap="round" />
                  <!-- snarling mouth with fangs -->
                  <path d="M -20 26 Q 0 20 20 26 Q 16 42 0 43 Q -16 42 -20 26 Z" :fill="c('ink')" />
                  <path d="M -14 24 L -10 35 L -6 23 Z M 14 24 L 10 35 L 6 23 Z" :fill="c('highlight')" />
                  <path d="M -9 42 L -6 35 L -3 42 Z M 9 42 L 6 35 L 3 42 Z" :fill="c('highlight')" />
                  <!-- the bronze tints what it shows -->
                  <circle cx="0" cy="0" r="84" :fill="c('gold-2')" opacity="0.14" />
                </g>
                <g
                  data-part="cracks"
                  fill="none"
                  :stroke="c('ink')"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    v-for="(d, i) in cracks"
                    :key="i"
                    :d="d"
                    pathLength="1"
                  />
                </g>
              </Mirror>
            </g>
          </g>
        </template>
      </Figure>
      <!-- sandal straps -->
      <path
        d="M -36 -52 L -8 -36 M -8 -52 L -36 -36 M -36 -26 L -8 -26 M 8 -52 L 36 -36 M 36 -52 L 8 -36 M 8 -26 L 36 -26"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="4"
        stroke-linecap="round"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  KitPlace,
  Mirror,
  SceneStage,
  SoundRings,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const columns = [40, 410, 880, 1560]

/** Medusa's hair: the long mass behind her head, and the cap over her brow (head centre 0,-62) */
const HAIR_BACK =
  'M -66 -60 C -72 -122 -36 -134 0 -134 C 36 -134 72 -122 66 -60 L 72 8 Q 72 16 64 16 L -64 16 Q -72 16 -72 8 Z'
const HAIR_CAP =
  'M -62 -58 C -66 -112 -34 -128 0 -128 C 34 -128 66 -112 62 -58 C 52 -84 30 -96 2 -96 C -20 -96 -44 -88 -62 -58 Z'
/** one snake in its own frame: root at 0,0, growing toward -y; a ringlet loop, then the head */
const SNAKE =
  'M 0 0 C -16 -8 -18 -28 -4 -32 C 8 -35 14 -24 6 -19 C -2 -15 -6 -28 0 -40'
/** the same lock without a head (white) */
const SNAKE_W = 'M 0 0 C -12 -12 10 -24 0 -36 C -8 -46 2 -56 10 -60'

const r1 = (v: number) => Math.round(v * 10) / 10

/** ringlets round the crown, mirrored on her right so they curl symmetrically */
const snakes = [-125, -95, -64, -32, 0, 32, 64, 95, 125].map((a) => {
  const rad = (a * Math.PI) / 180
  const x = r1(Math.sin(rad) * 52)
  const y = r1(-62 - Math.cos(rad) * 52)
  return { t: `translate(${x} ${y}) rotate(${a})${a > 0 ? ' scale(-1 1)' : ''}` }
})

/** the monster's rearing snakes, radiating from behind its face (shield coordinates) */
const hissers = [-140, -100, -62, -24, 24, 62, 100, 140].map((a) => {
  const rad = (a * Math.PI) / 180
  const x = r1(Math.sin(rad) * 30)
  const y = r1(4 - Math.cos(rad) * 30)
  return { t: `translate(${x} ${y}) rotate(${a})${a > 0 ? ' scale(-1 1)' : ''}` }
})

/** cracks spreading across the bronze from one point */
const cracks = [
  'M 8 -6 L 22 -22 L 30 -30 L 46 -40 L 70 -48',
  'M 8 -6 L 2 -26 L 8 -44 L 0 -66 L 4 -84',
  'M 8 -6 L -14 -12 L -30 -28 L -52 -34 L -76 -40',
  'M 8 -6 L -6 12 L -22 22 L -40 46 L -54 64',
  'M 8 -6 L 20 14 L 18 34 L 34 54 L 44 74',
  'M 8 -6 L 30 2 L 52 -2 L 82 8',
]

/* ---------- the white-ink ribbons: cursive loop chains with a curl at the end ---------- */

type Pt = [number, number]
interface Stroke {
  /** start (behind her head) and end of the baseline */
  from: Pt
  to: Pt
  /** number of loops, their height and how far each loop doubles back */
  loops: number
  h: number
  back: number
  /** sideways arch of the whole stroke; side = which side of the baseline the loops rise on */
  bow: number
  side: 1 | -1
  /** closing curl: radius, turns, which side it turns to */
  curl: { r: number; turns: number; side: 1 | -1 }
  w: number
}

const smooth = (t: number) => t * t * (3 - 2 * t)

function strokePath(s: Stroke) {
  const [x0, y0] = s.from
  const dx = s.to[0] - x0
  const dy = s.to[1] - y0
  const L = Math.hypot(dx, dy)
  const u: Pt = [dx / L, dy / L]
  const up: Pt = [-u[1] * s.side, u[0] * s.side]
  const pts: Pt[] = []
  const N = s.loops * 22
  for (let k = 0; k <= N; k++) {
    const t = k / N
    const a = t * s.loops * Math.PI * 2
    const env = smooth(Math.min(1, t / 0.14)) * smooth(Math.min(1, (1 - t) / 0.1))
    const along = L * t - s.back * env * Math.sin(a)
    const across = (s.h * env * (1 - Math.cos(a))) / 2 + s.bow * Math.sin(Math.PI * t)
    pts.push([x0 + u[0] * along + up[0] * across, y0 + u[1] * along + up[1] * across])
  }
  // the end of the chain heads along u; turn it into a tightening curl
  const E = pts[pts.length - 1]!
  const q: Pt = [-u[1] * s.curl.side, u[0] * s.curl.side]
  const C: Pt = [E[0] + q[0] * s.curl.r, E[1] + q[1] * s.curl.r]
  const th0 = Math.atan2(-q[1], -q[0])
  const span = Math.PI * 2 * s.curl.turns
  const M = Math.round(s.curl.turns * 26)
  for (let k = 1; k <= M; k++) {
    const f = (k / M) * span
    const R = s.curl.r * (1 - (0.62 * f) / span)
    const th = th0 + s.curl.side * f
    pts.push([C[0] + R * Math.cos(th), C[1] + R * Math.sin(th)])
  }
  // Catmull-Rom through the samples, as cubic Béziers
  const P = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))]!
  let d = `M ${r1(pts[0]![0])} ${r1(pts[0]![1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1)
    const p1 = P(i)
    const p2 = P(i + 1)
    const p3 = P(i + 2)
    d += ` C ${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`
  }
  return d
}

const ribbons = (
  [
    // the main flourish: leftward over his head, ending in a curl above the stone hero
    {
      from: [1238, 336],
      to: [330, 262],
      loops: 6,
      h: 96,
      back: 46,
      bow: 46,
      side: 1,
      curl: { r: 36, turns: 1.15, side: -1 },
      w: 16,
    },
    // a higher, shorter stroke
    {
      from: [1250, 318],
      to: [960, 182],
      loops: 2,
      h: 66,
      back: 46,
      bow: 26,
      side: 1,
      curl: { r: 28, turns: 1.1, side: 1 },
      w: 11,
    },
    // up and to the right
    {
      from: [1286, 318],
      to: [1440, 205],
      loops: 1,
      h: 58,
      back: 52,
      bow: -18,
      side: -1,
      curl: { r: 30, turns: 1.5, side: -1 },
      w: 11,
    },
    // down and out to the right
    {
      from: [1300, 360],
      to: [1462, 512],
      loops: 2,
      h: 46,
      back: 40,
      bow: -20,
      side: -1,
      curl: { r: 24, turns: 1.1, side: 1 },
      w: 10,
    },
  ] as Stroke[]
).map((s) => ({ d: strokePath(s), w: s.w }))

function build({ tl, p, bob, sway, blink, ripple, draw, turn }: SceneApi) {
  const cam = p('camera')
  const man = (part: string) => p('man', part)

  // the myth's view: tight on him and his shield; she is off-frame to the right
  tl.set(cam, { scale: 1.45, x: 1194, y: 290 }, 0)
  tl.set(man('pose'), { rotation: -6 }, 0)

  // ---- 0–0.9: he backs in, eyes averted, seeing her only as the monster in the bronze ----
  tl.to(p('perseus'), { x: 760, duration: 0.85, ease: 'power1.inOut' }, 0.05)
  bob(p('perseus'), 0.05, 0.84, 7, 0.28)
  tl.to(
    man('arm-r'),
    { rotation: -88, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0.08
  )
  hissers.forEach((_, i) =>
    sway(p(`hiss-${i}`), 0, 1.9, 14, 0.26 + (i % 3) * 0.05)
  )
  snakes.forEach((_, i) =>
    sway(p(`snake-${i}`), 0, 1.6, 7, 1 + (i % 3) * 0.18)
  )

  // ---- 0.88–1.5: he braces, lowers the shield and looks at her straight on ----
  tl.to(man('eyes'), { scaleY: 0.12, duration: 0.08 }, 0.86)
  tl.to(man('face'), { opacity: 0, duration: 0.08 }, 0.86)
  tl.to(man('face-alt'), { opacity: 1, duration: 0.08 }, 0.86)
  turn(man('arm-l'), 0.92, 38, 0.32, 'power2.inOut')
  tl.to(p('shield'), { rotation: 67, duration: 0.32, ease: 'power2.inOut' }, 0.92)
  tl.to(man('pose'), { rotation: 0, duration: 0.3 }, 0.92)
  turn(man('head'), 0.95, 16, 0.25)
  tl.to(man('arm-r'), { rotation: -40, duration: 0.25 }, 0.95)
  // the camera pulls back: there she is
  tl.to(cam, { scale: 1, x: 800, y: 450, duration: 0.6, ease: 'power2.inOut' }, 0.95)

  // eyes open on her
  tl.to(man('eyes'), { scaleY: 1, x: 20, duration: 0.1 }, 1.12)
  tl.to(man('face-alt'), { opacity: 0, duration: 0.1 }, 1.12)
  tl.to(man('face-alt-2'), { opacity: 1, duration: 0.1 }, 1.12)
  // ...a glance at his own hand: still flesh, not stone
  turn(man('arm-r'), 1.18, -128, 0.16, 'power2.out')
  turn(man('head'), 1.18, 24, 0.16)
  tl.to(man('eyes'), { y: 6, duration: 0.1 }, 1.2)
  turn(man('arm-r'), 1.42, -40, 0.22)
  turn(man('head'), 1.42, 12, 0.18)
  tl.to(man('eyes'), { y: 0, duration: 0.1 }, 1.42)
  blink('man', 1.34)
  tl.to(p('m-eyes'), { scaleY: 0.1, duration: 0.06, yoyo: true, repeat: 1 }, 1.3)

  // ---- 1.55: she throws her head back and laughs ----
  tl.to(p('m-calm'), { opacity: 0, duration: 0.1 }, 1.55)
  tl.to(p('m-laugh'), { opacity: 1, duration: 0.1 }, 1.55)
  tl.to(p('m-head'), { rotation: -11, y: -5, duration: 0.2, ease: 'back.out(2)' }, 1.55)
  tl.to(
    p('m-head'),
    { rotation: -6, duration: 0.1, yoyo: true, repeat: 7, ease: 'sine.inOut' },
    1.78
  )
  tl.to(
    p('m-pose'),
    { y: -5, duration: 0.1, yoyo: true, repeat: 7, ease: 'sine.inOut' },
    1.78
  )
  turn(p('m-arm-l'), 1.55, 62, 0.25, 'back.out(1.6)')
  turn(p('m-arm-r'), 1.55, 34, 0.25)
  ripple(p('laugh'), 1.6, { stagger: 0.1, dur: 0.5, grow: 3 })
  ripple(p('laugh-2'), 1.72, { stagger: 0.1, dur: 0.5, grow: 3 })
  ripple(p('laugh-3'), 2.02, { stagger: 0.1, dur: 0.5, grow: 3 })

  // her snakes go white and pour out as ribbons of ink, looping across the sky
  tl.to(p('m-green'), { opacity: 0, duration: 0.22 }, 1.62)
  tl.to(p('m-white'), { opacity: 1, duration: 0.22 }, 1.62)
  draw(`${p('ribbon-0')} path`, 1.66, 0.85)
  draw(`${p('ribbon-1')} path`, 1.7, 0.55)
  draw(`${p('ribbon-2')} path`, 1.74, 0.5)
  draw(`${p('ribbon-3')} path`, 1.78, 0.5)

  // he grins back
  tl.to(man('face-alt-2'), { opacity: 0, duration: 0.12 }, 1.76)
  tl.to(man('face-alt-3'), { opacity: 1, duration: 0.12 }, 1.76)

  // the monster in the shield cracks and fades
  draw(`${p('cracks')} path`, 1.98, 0.16)
  tl.to(p('monster'), { opacity: 0, duration: 0.3 }, 2.1)

  // sheepish: hand to the back of his head
  turn(man('arm-r'), 2.02, -186, 0.3, 'back.out(1.4)')
  turn(man('head'), 2.02, 4, 0.3)

  // as the ink reaches him, the stone hero comes back to life
  tl.to(p('hero-stone'), { opacity: 0, duration: 0.3 }, 2.22)
  turn(p('hero', 'arm-r'), 2.3, -20, 0.3)
  tl.to(p('hero-live', 'face'), { opacity: 0, duration: 0.12 }, 2.32)
  tl.to(p('hero-live', 'face-alt'), { opacity: 1, duration: 0.12 }, 2.32)
}
</script>
