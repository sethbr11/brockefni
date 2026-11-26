<!--
  Derrida, "Structure, Sign, and Play in the Discourse of the Human Sciences" — a 1960s gallery
  with a Calder-style mobile hung from a single central hook. A hand lifts the hook away. The
  mobile dips, but it does not fall: it floats free, its arms still turning and balancing one
  another, and the hook itself drifts in to hang from an empty arm, one more piece in the play.
  Structure without a centre, and the play that goes on.

  The mobile is drawn in 3D: every arm turns about its own vertical thread, so in this side view
  its reach foreshortens with cos(angle), the sheet-metal shapes go edge-on and come back, and
  the pieces swap in front / behind one another. One clock drives all of it (see render()).
-->
<template>
  <SceneStage :build="build" :caption-at="CAPTION_AT">
    <defs>
      <radialGradient id="ssp-pool" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" :stop-color="c('highlight')" stop-opacity="0.75" />
        <stop offset="1" :stop-color="c('highlight')" stop-opacity="0" />
      </radialGradient>
      <filter id="ssp-soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>
    </defs>

    <!-- the gallery: a pale wall under a spotlit pool, the ceiling and a parquet floor -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <ellipse cx="800" cy="380" rx="540" ry="330" fill="url(#ssp-pool)" />
    <rect width="1600" height="30" :fill="c('stone-3')" />
    <rect y="30" width="1600" height="7" :fill="c('ink')" opacity="0.08" />
    <rect y="738" width="1600" height="16" :fill="c('stone-2')" />
    <rect y="754" width="1600" height="146" :fill="c('wood-2')" />
    <path d="M 0 806 L 1600 806 M 0 858 L 1600 858" :stroke="c('ink')" stroke-width="4" opacity="0.18" />

    <!-- two track spotlights on the ceiling, turned toward the mobile -->
    <g v-for="(s, i) in spots" :key="`spot${i}`" :transform="`translate(${s.x} 30)`">
      <rect x="-5" y="0" width="10" height="12" :fill="c('metal-2')" />
      <g :transform="`translate(0 14) rotate(${s.r})`">
        <rect x="-11" y="-4" width="22" height="34" rx="4" :fill="c('ink')" />
        <rect x="-12" y="26" width="24" height="6" rx="2" :fill="c('metal-2')" />
      </g>
    </g>

    <!-- abstract canvases at either side: blocks of colour, nothing written -->
    <g v-for="(f, i) in frames" :key="i" :transform="`translate(${f.x} ${f.y})`">
      <rect x="-6" y="-6" :width="f.w + 12" :height="f.h + 12" :fill="c('ink')" />
      <rect :width="f.w" :height="f.h" :fill="c(f.bg)" />
      <circle :cx="f.w * 0.35" :cy="f.h * 0.4" :r="f.w * 0.2" :fill="c(f.a)" />
      <rect :x="f.w * 0.5" :y="f.h * 0.5" :width="f.w * 0.38" :height="f.h * 0.32" :fill="c(f.b)" />
      <path :d="`M 0 ${f.h * 0.88} L ${f.w} ${f.h * 0.7} L ${f.w} ${f.h} L 0 ${f.h} Z`" :fill="c(f.c)" />
    </g>

    <!-- a low gallery bench -->
    <rect x="430" y="704" width="190" height="14" rx="3" :fill="c('wood')" />
    <rect x="446" y="718" width="10" height="36" :fill="c('ink')" />
    <rect x="594" y="718" width="10" height="36" :fill="c('ink')" />

    <!-- the soft pool of shadow on the floor under the mobile (follows it as it drifts) -->
    <ellipse data-part="floor-shadow" cx="820" cy="786" rx="300" ry="20" :fill="c('ink')" opacity="0.09" />

    <!-- the mobile's shadow, thrown on the wall by the spotlights -->
    <g data-part="mobile-shadow" transform="translate(46 66)" filter="url(#ssp-soft)" opacity="0.1">
      <path v-for="k in lineKeys" :key="`sh${k}`" :data-part="`sh-${k}`" fill="none" :stroke="c('ink')" stroke-width="3" />
      <path v-for="s in SHAPES" :key="`sh${s.key}`" :data-part="`sh-s-${s.key}`" :fill="c('ink')" />
      <path data-part="sh-hook" fill="none" :stroke="c('ink')" stroke-width="4.5" />
    </g>

    <!-- the ceiling mount: a plate, a short rod and the eye the S-hook hangs in -->
    <rect x="744" y="30" width="32" height="7" rx="2" :fill="c('metal-2')" />
    <path d="M 760 37 L 760 117" :stroke="c('metal-2')" stroke-width="4" />
    <circle cx="760" cy="123" r="6" fill="none" :stroke="c('metal-2')" stroke-width="3.5" />

    <!-- the mobile itself: every piece is redrawn each frame and re-stacked by depth -->
    <g data-part="mobile">
      <path
        v-for="k in wireKeys"
        :key="k"
        :data-part="k"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path v-for="k in threadKeys" :key="k" :data-part="k" fill="none" :stroke="c('ink')" stroke-width="1.6" />
      <g v-for="s in SHAPES" :key="s.key" :data-part="`s-${s.key}`">
        <path data-face :fill="c(s.col)" :stroke="c(s.col)" stroke-width="1.8" stroke-linejoin="round" />
        <path data-haze :fill="c('paper')" :stroke="c('paper')" stroke-width="1.8" stroke-linejoin="round" opacity="0" />
      </g>
      <path
        data-part="hook"
        fill="none"
        :stroke="c('gold')"
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>

    <!-- visitors looking up at it -->
    <Figure
      part="visitor-a"
      :x="200"
      :y="800"
      body="suit"
      robe="cloth-b"
      trim="highlight"
      legs="ink"
      hair="short"
      hair-color="hair"
      :look="0.7"
      :tilt="-6"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="visitor-b"
      :x="1430"
      :y="800"
      body="dress"
      robe="cloth-a"
      skirt="cloth-a"
      trim="ink"
      hair="long"
      hair-color="hair"
      :look="-0.7"
      :tilt="6"
      mood="neutral"
      mood-to="happy"
    />

    <!-- the hand from above: a dark suit sleeve, a white shirt cuff; thumb and finger pinch at (0, 0) -->
    <KitPlace part="hand" :x="760" :y="-460" :scale="1.25">
      <rect x="-25" y="-420" width="50" height="332" rx="6" :fill="c('ink')" />
      <rect x="-23" y="-96" width="46" height="22" rx="4" :fill="c('highlight')" />
      <circle cx="13" cy="-85" r="3" :fill="c('gold')" />
      <path d="M -19 -78 L 19 -78 Q 23 -50 17 -24 Q 4 -14 -13 -22 Q -23 -46 -19 -78 Z" :fill="c('skin')" />
      <path d="M 15 -40 Q 24 -26 15 -16" fill="none" :stroke="c('skin-2')" stroke-width="9" stroke-linecap="round" />
      <path d="M 8 -28 Q 11 -10 3 -2" fill="none" :stroke="c('skin')" stroke-width="10" stroke-linecap="round" />
      <path d="M -15 -40 Q -16 -14 -4 -3" fill="none" :stroke="c('skin')" stroke-width="10" stroke-linecap="round" />
      <rect x="-19" y="-78" width="38" height="14" rx="6" :fill="c('skin-2')" opacity="0.35" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/* ------------------------------------------------------------------------------------------
 * Timing
 * ---------------------------------------------------------------------------------------- */

/** the title card comes in here; the mobile keeps turning under it until END */
const CAPTION_AT = 2.65
const END = CAPTION_AT + 0.95
/** the moment the hook leaves the thread loop */
const RELEASE = 1.0

/* ------------------------------------------------------------------------------------------
 * The mobile: a cascade of curved wire arms, each hung off-centre (short heavy side, long light
 * side) from a thread on the arm above. Units: u = along the arm, v = down; the pivot is (0, 0).
 * ---------------------------------------------------------------------------------------- */

/** we look up at it from below, so a point further back (z > 0) sits a little lower on screen */
const K = 0.14
const ROOT = { x: 760, y: 247 }
/** where the hook's top bend rests in the ceiling eye */
const HOOK0 = { x: 760, y: 128 }
const HOOK_SCALE = 1.4
/** overall size of the mobile (arm, thread and shape units are multiplied by this) */
const S = 1.2

interface Arm {
  id: string
  /** parent arm and which of its ends this arm hangs from */
  parent?: string
  end?: 's' | 'l'
  /** thread length from the parent's end down to this pivot */
  thr: number
  /** short (u < 0) and long (u > 0) reach, and how far each end droops */
  s: number
  l: number
  vs: number
  vl: number
  /** turning: start angle, steady drift (°/s), to-and-fro swing (° and s), kick at the release */
  th0: number
  w: number
  amp: number
  per: number
  ph: number
  kick: number
}

const ARMS: Arm[] = [
  { id: 'A', thr: 0, s: 105, l: 195, vs: 10, vl: 16, th0: -25, w: 14, amp: 10, per: 4.6, ph: 0, kick: 30 },
  { id: 'E', parent: 'A', end: 's', thr: 62, s: 48, l: 110, vs: 8, vl: 10, th0: 160, w: -22, amp: 18, per: 3.8, ph: 1.2, kick: -40 },
  { id: 'F', parent: 'E', end: 'l', thr: 54, s: 40, l: 78, vs: 6, vl: 8, th0: -40, w: 38, amp: 22, per: 3.1, ph: 2, kick: 60 },
  { id: 'B', parent: 'A', end: 'l', thr: 56, s: 84, l: 160, vs: 8, vl: 12, th0: -20, w: -18, amp: 20, per: 4.2, ph: 0.6, kick: -50 },
  { id: 'C', parent: 'B', end: 'l', thr: 56, s: 60, l: 124, vs: 6, vl: 10, th0: 45, w: 30, amp: 25, per: 3.4, ph: 2.6, kick: 70 },
  { id: 'D', parent: 'C', end: 'l', thr: 50, s: 44, l: 92, vs: 6, vl: 10, th0: 200, w: -42, amp: 20, per: 2.9, ph: 4, kick: -80 },
]
/** the empty eye the hook comes to hang from */
const HOOK_ARM = 'D'

/** a closed or open chain of cubic Béziers: [start], then [c1x, c1y, c2x, c2y, x, y]… */
type Chain = number[][]
const disc = (r: number, cx: number, cy: number): Chain => {
  const k = 0.5523 * r
  return [
    [cx, cy - r],
    [cx + k, cy - r, cx + r, cy - k, cx + r, cy],
    [cx + r, cy + k, cx + k, cy + r, cx, cy + r],
    [cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    [cx - r, cy - k, cx - k, cy - r, cx, cy - r],
  ]
}

interface Shape {
  key: string
  arm: string
  end: 's' | 'l'
  col: string
  /** outline with +u pointing outward from the arm's tip (mirrored on the short side) */
  path: Chain
  /** rough centre, for depth */
  cu: number
  cv: number
}

/* flat cut sheet metal: the biggest pieces hang highest; mostly black, with red and yellow */
const SHAPES: Shape[] = [
  { key: 'big-disc', arm: 'E', end: 's', col: 'ink', path: disc(44, 14, 38), cu: 14, cv: 38 },
  {
    key: 'petal',
    arm: 'B',
    end: 's',
    col: 'red',
    path: [
      [-4, -2],
      [24, -18, 80, -6, 100, 40],
      [66, 52, 18, 38, -4, -2],
    ],
    cu: 44,
    cv: 20,
  },
  {
    key: 'paddle',
    arm: 'C',
    end: 's',
    col: 'ink',
    path: [
      [-2, 0],
      [22, -12, 58, -2, 62, 26],
      [64, 52, 30, 60, 14, 42],
      [4, 30, -4, 14, -2, 0],
    ],
    cu: 30,
    cv: 26,
  },
  { key: 'red-disc', arm: 'F', end: 's', col: 'red', path: disc(20, 8, 18), cu: 8, cv: 18 },
  {
    key: 'leaf',
    arm: 'F',
    end: 'l',
    col: 'ink',
    path: [
      [-2, 0],
      [18, -10, 48, -6, 60, 18],
      [48, 38, 16, 36, -2, 0],
    ],
    cu: 28,
    cv: 14,
  },
  { key: 'yellow-disc', arm: 'D', end: 's', col: 'gold', path: disc(22, 8, 20), cu: 8, cv: 20 },
]

/** the S-hook, origin at the inside of its top bend (where it hangs); unscaled */
const HOOK: Chain = [
  [-8, 13],
  [-8, 11, -8, 9, -8, 7],
  [-8, 2.6, -4.4, -1, 0, -1],
  [4.4, -1, 8, 2.6, 8, 7],
  [8, 20, -8, 22, -8, 35],
  [-8, 39.4, -4.4, 43, 0, 43],
  [4.4, 43, 8, 39.4, 8, 35],
  [8, 33, 8, 31, 8, 29],
]
/** inside of the hook's lower bend, where the mobile's thread loop sits (scaled) */
const HOOK_LOW = 58

/** an arm end that carries a thread (a sub-arm, or the hook's empty eye) gets a wire loop */
const loopEnds = new Set<string>([
  ...ARMS.filter((a) => a.parent).map((a) => `${a.parent}-${a.end}`),
  `${HOOK_ARM}-l`,
])

const wireKeys = ARMS.flatMap((a) => [`w-${a.id}-s`, `w-${a.id}-l`])
const threadKeys = ARMS.map((a) => `t-${a.id}`)
const lineKeys = [...wireKeys, ...threadKeys]

const spots = [
  { x: 560, r: -38 },
  { x: 1060, r: 34 },
]
const frames = [
  { x: 90, y: 170, w: 240, h: 200, bg: 'sky-2', a: 'cloth-a', b: 'ink', c: 'gold' },
  { x: 1280, y: 170, w: 230, h: 200, bg: 'gold', a: 'ink', b: 'cloth-b', c: 'cloth-a' },
]

/* ------------------------------------------------------------------------------------------
 * Geometry helpers
 * ---------------------------------------------------------------------------------------- */

type Mat = [number, number, number, number, number, number]
type V3 = [number, number, number]
const rad = (d: number) => (d * Math.PI) / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const mul = (m: Mat, n: Mat): Mat => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
]
const ap = (m: Mat, u: number, v: number) =>
  `${(m[0] * u + m[2] * v + m[4]).toFixed(1)} ${(m[1] * u + m[3] * v + m[5]).toFixed(1)}`
/** a Bézier chain through an affine map (affine maps keep Béziers Béziers) */
const chainD = (m: Mat, ch: Chain, close: boolean) => {
  const [s, ...rest] = ch
  let d = `M ${ap(m, s![0]!, s![1]!)}`
  for (const q of rest) d += ` C ${ap(m, q[0]!, q[1]!)} ${ap(m, q[2]!, q[3]!)} ${ap(m, q[4]!, q[5]!)}`
  return close ? `${d} Z` : d
}
/** a small wire loop in the arm's plane (so it foreshortens too) */
const loopD = (m: Mat, cu: number, cv: number, r: number) => {
  let d = ''
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI * 2
    d += `${i ? ' L' : ' M'} ${ap(m, cu + r * Math.cos(a), cv + r * Math.sin(a))}`
  }
  return d
}

/** the arm's drooping parabola v = αu² + βu through (-s, vs), (0, 0), (l, vl) */
function wireHalf(a: Arm, side: 's' | 'l') {
  const al = (a.vs / a.s + a.vl / a.l) / (a.s + a.l)
  const be = a.vl / a.l - al * a.l
  const u1 = side === 's' ? -a.s : a.l
  const v1 = side === 's' ? a.vs : a.vl
  const uc = u1 / 2
  const vc = be * uc // v(0) + v'(0)·(uc − 0)
  return { uc, vc, u1, v1 }
}

/** each arm's angle (°): a slow drift, an out-of-phase swing, and a kick that dies away */
function angle(a: Arm, t: number) {
  const k = t < RELEASE ? 0 : 1 - Math.exp(-(t - RELEASE) / 0.8)
  return a.th0 + a.w * t + a.amp * Math.sin((2 * Math.PI * t) / a.per + a.ph) + a.kick * k
}

/* ------------------------------------------------------------------------------------------
 * Timeline
 * ---------------------------------------------------------------------------------------- */

function build({ tl, p, root, establish }: SceneApi) {
  const q = (k: string) => root.querySelector<SVGElement>(p(k))
  const container = q('mobile')
  const floorShadow = q('floor-shadow')
  const wires = new Map(wireKeys.map((k) => [k, q(k)]))
  const threads = new Map(threadKeys.map((k) => [k, q(k)]))
  const shadows = new Map([...lineKeys, 'hook', ...SHAPES.map((s) => `s-${s.key}`)].map((k) => [k, q(`sh-${k}`)]))
  const shapeEls = new Map(
    SHAPES.map((s) => {
      const g = q(`s-${s.key}`)
      return [s.key, { g, face: g?.querySelector('[data-face]'), haze: g?.querySelector('[data-haze]') }]
    })
  )
  const hookEl = q('hook')

  /** everything the mobile's pose depends on; GSAP tweens these */
  const st = {
    t: 0,
    /** drift of the whole mobile once it floats free */
    rx: 0,
    ry: 0,
    /** the hook while it hangs or is carried: position and tilt */
    hx: HOOK0.x,
    hy: HOOK0.y,
    hr: 0,
    /** 0 → 1: the hook drifts in and takes its place on the empty arm */
    hk: 0,
    /** the empty arm hangs tilted (its long side is light) until the hook evens it out */
    tilt: -11,
  }

  const far = (z: number) => clamp01(z / 460)
  let order: Element[] = []

  function render() {
    if (!container) return
    const items: { el: Element; z: number }[] = []
    const pose: Record<string, { m: Mat; c: number; s: number; ends: Record<'s' | 'l', V3>; z: (u: number, v: number) => number }> = {}

    for (const a of ARMS) {
      let X: number, Y: number, Z: number
      if (!a.parent) {
        X = ROOT.x + st.rx
        Y = ROOT.y + st.ry
        Z = 0
      } else {
        const e = pose[a.parent]!.ends[a.end!]
        X = e[0]
        Y = e[1] + a.thr * S
        Z = e[2]
      }
      const th = rad(angle(a, st.t))
      const cs = Math.cos(th)
      const sn = Math.sin(th)
      const phi = a.id === HOOK_ARM ? rad(st.tilt) : 0
      const cp = Math.cos(phi)
      const sp = Math.sin(phi)
      // local (u, v) → tilt in the arm's own plane → turn about the vertical → screen
      const m: Mat = [S * cs * cp, S * (K * sn * cp + sp), -S * cs * sp, S * (-K * sn * sp + cp), X, Y + K * Z]
      const w3 = (u: number, v: number): V3 => {
        const uu = S * (u * cp - v * sp)
        return [X + uu * cs, Y + S * (u * sp + v * cp), Z + uu * sn]
      }
      const z = (u: number, v: number) => Z + S * (u * cp - v * sp) * sn
      pose[a.id] = { m, c: cs, s: sn, ends: { s: w3(-a.s, a.vs), l: w3(a.l, a.vl) }, z }

      // the two halves of the wire, with the pivot loop and any end loops
      for (const side of ['s', 'l'] as const) {
        const h = wireHalf(a, side)
        let d = `M ${ap(m, 0, 0)} Q ${ap(m, h.uc, h.vc)} ${ap(m, h.u1, h.v1)}`
        if (side === 'l') d += loopD(m, 0, -4, 3.5)
        if (loopEnds.has(`${a.id}-${side}`)) d += loopD(m, h.u1, h.v1, 3)
        const el = wires.get(`w-${a.id}-${side}`)
        if (el) {
          const zz = z(h.u1 / 2, 0)
          el.setAttribute('d', d)
          el.setAttribute('stroke-opacity', (1 - 0.45 * far(zz)).toFixed(2))
          shadows.get(`w-${a.id}-${side}`)?.setAttribute('d', d)
          items.push({ el, z: zz })
        }
      }

      // the thread it hangs from
      const tEl = threads.get(`t-${a.id}`)
      if (tEl) {
        const top = Y + K * Z - 7.5
        let d: string
        if (!a.parent) {
          // the mobile's own top thread, ending in the loop that sat on the hook
          const loopY = HOOK0.y + HOOK_LOW + st.ry
          d = `M ${X.toFixed(1)} ${(loopY + 8).toFixed(1)} L ${X.toFixed(1)} ${top.toFixed(1)}`
          d += ` M ${(X - 4).toFixed(1)} ${(loopY + 4).toFixed(1)} a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0`
        } else {
          const e = pose[a.parent]!.ends[a.end!]
          d = `M ${X.toFixed(1)} ${(e[1] + K * e[2] + 3).toFixed(1)} L ${X.toFixed(1)} ${top.toFixed(1)}`
        }
        tEl.setAttribute('d', d)
        tEl.setAttribute('stroke-opacity', (0.9 - 0.4 * far(Z)).toFixed(2))
        shadows.get(`t-${a.id}`)?.setAttribute('d', d)
        items.push({ el: tEl, z: Z + 0.5 })
      }
    }

    // the sheet-metal shapes, fixed to the wire tips: they turn with the arm and go edge-on
    for (const s of SHAPES) {
      const a = ARMS.find((x) => x.id === s.arm)!
      const P = pose[s.arm]!
      const flip = s.end === 's' ? -1 : 1
      const ue = s.end === 's' ? -a.s : a.l
      const ve = s.end === 's' ? a.vs : a.vl
      const m = mul(P.m, [flip, 0, 0, 1, ue, ve])
      const d = chainD(m, s.path, true)
      const z = P.z(ue + flip * s.cu, ve + s.cv)
      const els = shapeEls.get(s.key)
      els?.face?.setAttribute('d', d)
      els?.haze?.setAttribute('d', d)
      els?.haze?.setAttribute('opacity', (0.38 * far(z)).toFixed(2))
      shadows.get(`s-${s.key}`)?.setAttribute('d', d)
      if (els?.g) items.push({ el: els.g, z })
    }

    // the hook: carried in the picture plane, then blended into the empty arm's plane
    if (hookEl) {
      const D = pose[HOOK_ARM]!
      const eye = D.ends.l
      const sc = HOOK_SCALE
      const cr = Math.cos(rad(st.hr))
      const sr = Math.sin(rad(st.hr))
      const carried: Mat = [sc * cr, sc * sr, -sc * sr, sc * cr, st.hx, st.hy]
      const docked: Mat = [sc * D.c, sc * K * D.s, 0, sc, eye[0], eye[1] + K * eye[2] + 3]
      const h = st.hk
      const m = carried.map((v, i) => v + (docked[i]! - v) * h) as Mat
      m[5] -= 46 * Math.sin(Math.PI * h) // it floats up a little on its way in
      const d = chainD(m, HOOK, false)
      hookEl.setAttribute('d', d)
      shadows.get('hook')?.setAttribute('d', d)
      items.push({ el: hookEl, z: -400 + (eye[2] + 400) * h })
    }

    floorShadow?.setAttribute('cx', (820 + st.rx).toFixed(1))

    // re-stack far → near, only when the order actually changes
    items.sort((x, y) => y.z - x.z)
    const next = items.map((i) => i.el)
    if (next.some((el, i) => el !== order[i])) {
      next.forEach((el) => container.appendChild(el))
      order = next
    }
  }

  // GSAP writes through this proxy; one redraw per frame, after every tween has written
  // (seeks suppress onUpdate callbacks, so a setter is the reliable hook when the preview scrubs)
  let queued = false
  const drv = new Proxy(st, {
    set(target, key, value) {
      ;(target as unknown as Record<string | symbol, unknown>)[key] = value
      if (!queued) {
        queued = true
        queueMicrotask(() => {
          queued = false
          render()
        })
      }
      return true
    },
  })
  render()

  establish()

  // the clock that turns every arm, start to finish
  tl.fromTo(drv, { t: 0 }, { t: END, duration: END, ease: 'none' }, 0)

  // the visitors look up at it
  tl.to(p('visitor-a', 'head'), { rotation: -12, duration: 0.5, ease: 'sine.inOut' }, 0.2)
  tl.to(p('visitor-b', 'head'), { rotation: 12, duration: 0.5, ease: 'sine.inOut' }, 0.2)

  // the hand comes down and pinches the hook at its top bend
  tl.to(p('hand'), { y: HOOK0.y - 6, duration: 0.55, ease: 'power2.out' }, 0.3)

  // it lifts the hook out of the eye, tipping it so the thread loop slips off the lower bend
  tl.to(drv, { hy: 97, hr: -22, duration: 0.35, ease: 'power1.inOut' }, 0.95)
  tl.to(p('hand'), { y: 91, duration: 0.35, ease: 'power1.inOut' }, 0.95)

  // ... and the mobile does not fall: a soft dip, then it floats, drifting free
  tl.to(drv, { ry: 14, duration: 0.4, ease: 'sine.inOut' }, RELEASE)
  tl.to(drv, { ry: 2, duration: 0.8, ease: 'sine.inOut' }, RELEASE + 0.4)
  tl.to(drv, { ry: -4, duration: END - RELEASE - 1.2, ease: 'sine.inOut' }, RELEASE + 1.2)
  tl.to(drv, { rx: 22, duration: END - 1.2, ease: 'sine.inOut' }, 1.2)
  tl.to(p('visitor-a', 'eyes'), { y: -8, duration: 0.2 }, 1.05)
  tl.to(p('visitor-b', 'eyes'), { y: -8, duration: 0.2 }, 1.05)

  // the hand carries the hook aside, lets go, and is gone
  tl.to(drv, { hx: 610, hy: 104, hr: -30, duration: 0.4, ease: 'sine.inOut' }, 1.3)
  tl.to(p('hand'), { x: 610, y: 98, duration: 0.4, ease: 'sine.inOut' }, 1.3)
  tl.to(p('hand'), { x: 570, y: -460, duration: 0.4, ease: 'power2.in' }, 1.74)

  // the hook drifts in and hangs from the empty arm, which swings level under its weight
  tl.to(drv, { hk: 1, duration: 0.85, ease: 'sine.inOut' }, 1.7)
  tl.to(drv, { tilt: 0, duration: 0.6, ease: 'back.out(2.2)' }, 2.5)

  // and the visitors smile
  tl.to(p('visitor-a', 'face'), { opacity: 0, duration: 0.15 }, 2.15)
  tl.to(p('visitor-a', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.15)
  tl.to(p('visitor-b', 'face'), { opacity: 0, duration: 0.15 }, 2.25)
  tl.to(p('visitor-b', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.25)
}
</script>
