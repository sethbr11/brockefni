<!--
  Horse, side view facing right. Anchor = ground under the middle of the body. ~400 tall
  (to ear tip), ~470 long at scale 1. Saddle top ≈ y -262 (seat a Figure at y ≈ -150 so
  its robe drapes over the back).
  braid: color role → gold-thread bands along the mane and a tie on the tail.
  Parts: body (bob it), head (neck pivot at body (130, -240)), tail, leg-fl / leg-fr / leg-bl /
  leg-br (hip pivot). Gallop: rotate legs ±25° yoyo with offsets, bob the body.
  The mouth corner sits at head (150, -62) in neck coordinates, for reins.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g data-part="body" data-pivot>
      <!-- far legs, a shade darker -->
      <g
        v-for="l in farLegs"
        :key="l.part"
        :transform="`translate(${l.x} -180)`"
      >
        <g :data-part="l.part" data-pivot>
          <path :d="legPath(l.part)" :fill="c(coat)" />
          <path :d="legPath(l.part)" :fill="c('ink')" opacity="0.28" />
          <path :d="HOOF" :fill="c('ink')" />
        </g>
      </g>
      <!-- tail: set high on the croup, arching out and falling in two soft locks -->
      <g transform="translate(-150 -240)">
        <g data-part="tail" data-pivot>
          <path
            d="M 6 -4 C -24 -14 -54 2 -66 40 C -78 80 -78 124 -66 166 C -60 148 -54 136 -44 124 C -44 142 -38 158 -26 170 C -30 128 -26 86 -12 52 C -6 36 2 22 14 12 Z"
            :fill="c(mane)"
          />
          <path
            d="M -30 30 C -46 60 -52 100 -50 132 M -16 40 C -28 72 -32 110 -30 146"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.14"
          />
          <rect
            v-if="braid"
            x="-24"
            y="12"
            width="24"
            height="8"
            rx="3"
            :fill="c(braid)"
            transform="rotate(-28 -12 16)"
          />
        </g>
      </g>
      <!-- barrel: withers, a gentle dip at the back, rounded croup and rump, deep girth, full breast -->
      <path
        d="M 96 -276 C 60 -268 20 -262 -30 -264 C -70 -266 -110 -282 -142 -272 C -170 -264 -186 -236 -182 -206 C -178 -180 -164 -160 -146 -150 C -100 -136 -20 -128 60 -136 C 88 -140 106 -148 118 -156 C 148 -160 178 -178 186 -206 C 190 -230 176 -256 150 -268 C 130 -278 110 -280 96 -276 Z"
        :fill="c(coat)"
      />
      <!-- belly shadow, the stifle and hindquarter, the shoulder and elbow -->
      <path
        d="M -140 -156 C -80 -134 20 -128 120 -158 C 96 -142 40 -130 -20 -130 C -80 -130 -118 -142 -140 -156 Z"
        :fill="c('ink')"
        opacity="0.14"
      />
      <path
        d="M -104 -270 C -84 -236 -90 -196 -118 -158 M 112 -262 C 128 -228 142 -196 150 -170 C 140 -162 128 -158 116 -158"
        fill="none"
        :stroke="c('ink')"
        stroke-width="5"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.11"
      />
      <!-- neck + head -->
      <g transform="translate(130 -240)">
        <g data-part="head" data-pivot>
          <!-- far ear, a shade darker -->
          <path :d="EAR_FAR" :fill="c(coat)" />
          <path :d="EAR_FAR" :fill="c('ink')" opacity="0.3" />
          <!-- neck: an arched crest from the withers to the poll; the throat flows down into the breast.
               Its base runs well inside the barrel so it never parts from the body as the head turns. -->
          <path
            d="M -64 -18 C -40 -80 -4 -142 54 -162 L 92 -102 C 80 -64 66 -26 56 14 C 52 36 40 56 20 60 L -40 44 Z"
            :fill="c(coat)"
          />
          <!-- the line of the jugular groove -->
          <path
            d="M 76 -84 C 60 -50 44 -18 34 18"
            fill="none"
            :stroke="c('ink')"
            stroke-width="4"
            stroke-linecap="round"
            opacity="0.08"
          />
          <!-- head: broad brow and a straight face to a soft muzzle, the jaw rounding back into a full jowl -->
          <path
            d="M 40 -150 C 50 -174 84 -178 106 -158 L 170 -98 C 184 -84 184 -62 168 -56 C 160 -52 152 -54 146 -58 C 132 -60 120 -62 110 -66 C 92 -68 74 -78 72 -98 C 70 -114 58 -132 40 -150 Z"
            :fill="c(coat)"
          />
          <!-- cheek: the round of the jawbone -->
          <path
            d="M 112 -68 C 92 -72 80 -88 86 -104 C 92 -116 108 -116 118 -104"
            fill="none"
            :stroke="c('ink')"
            stroke-width="4"
            stroke-linecap="round"
            opacity="0.13"
          />
          <!-- muzzle, darker, with nostril and mouth -->
          <path
            d="M 150 -116 C 160 -102 176 -94 182 -80 C 184 -66 178 -58 168 -56 C 160 -52 152 -54 146 -58 C 148 -74 148 -96 150 -116 Z"
            :fill="c('ink')"
            opacity="0.22"
          />
          <path
            d="M 172 -86 C 166 -88 162 -82 166 -78"
            fill="none"
            :stroke="c('ink')"
            stroke-width="4"
            stroke-linecap="round"
            opacity="0.7"
          />
          <path
            d="M 166 -62 Q 158 -62 152 -64"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.5"
          />
          <!-- eye: almond, set high and well back -->
          <path
            d="M 90 -134 C 94 -142 104 -144 110 -136 C 104 -130 96 -128 90 -134 Z"
            :fill="c('ink')"
          />
          <path
            d="M 88 -140 C 96 -148 106 -148 112 -140"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.25"
          />
          <!-- near ear -->
          <path :d="EAR_NEAR" :fill="c(coat)" />
          <path
            d="M 52 -166 C 52 -178 54 -190 58 -198 C 60 -188 62 -176 62 -166 Z"
            :fill="c('ink')"
            opacity="0.25"
          />
          <!-- mane: rises a little above the crest and falls over the near side of the neck in soft locks
               that hang down and sweep back, all the way from the poll to the withers -->
          <path :d="MANE" :fill="c(mane)" />
          <path
            :d="MANE_STRANDS"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.14"
          />
          <!-- forelock: out between the ears and down over the brow -->
          <path
            d="M 58 -170 C 64 -174 72 -170 74 -164 C 82 -158 88 -150 90 -140 C 84 -144 80 -146 76 -148 C 76 -142 74 -138 72 -134 C 70 -144 66 -152 60 -158 C 56 -162 55 -167 58 -170 Z"
            :fill="c(mane)"
          />
          <!-- mane braided with thread of gold -->
          <g v-if="braid" :fill="c(braid)">
            <rect
              v-for="(b, i) in BRAIDS"
              :key="i"
              x="-9"
              y="-3.5"
              width="18"
              height="7"
              rx="3"
              :transform="`translate(${b[0]} ${b[1]}) rotate(${b[2]})`"
            />
          </g>
          <!-- bridle: the cheekpiece from behind the ear down past the eye to the noseband, a light
               throatlatch back under the jowl, and the bit ring at the mouth -->
          <g
            v-if="saddle"
            fill="none"
            :stroke="c(saddle === true ? 'cloth-a' : saddle)"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M 54 -158 C 70 -134 96 -112 126 -94 M 140 -114 C 134 -98 126 -84 118 -68 M 126 -94 C 136 -84 144 -74 148 -64"
              stroke-width="6"
            />
            <path d="M 58 -150 C 60 -128 68 -110 80 -98" stroke-width="4" />
            <circle cx="148" cy="-64" r="5" stroke-width="4" />
          </g>
        </g>
      </g>
      <!-- saddle cloth -->
      <g v-if="saddle">
        <path
          d="M -78 -268 C -20 -280 40 -280 74 -268 L 84 -150 L -88 -150 Z"
          :fill="c(saddle === true ? 'cloth-a' : saddle)"
        />
        <path
          d="M -88 -164 L 84 -164 L 84 -150 L -88 -150 Z"
          :fill="c('gold')"
        />
      </g>
      <!-- near legs -->
      <g
        v-for="l in nearLegs"
        :key="l.part"
        :transform="`translate(${l.x} -180)`"
      >
        <g :data-part="l.part" data-pivot>
          <path :d="legPath(l.part, 1)" :fill="c(coat)" />
          <path :d="HOOF" :fill="c('ink')" />
        </g>
      </g>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      coat?: string
      mane?: string
      saddle?: boolean | string
      braid?: string
    }
  >(),
  {
    coat: 'wood',
    mane: 'ink',
    saddle: true,
    braid: undefined,
  }
)

const EAR_NEAR =
  'M 48 -164 C 46 -180 50 -196 58 -206 C 66 -194 70 -178 66 -164 Z'
const EAR_FAR =
  'M 64 -166 C 64 -182 70 -196 80 -204 C 86 -190 86 -176 80 -162 Z'
/** A hoof: flat sole on the ground (y 170), front wall slanting forward, heel upright. */
const HOOF =
  'M -13 146 L 12 146 C 15 154 19 162 22 170 L -15 170 C -15 162 -14 154 -13 146 Z'

/**
 * A leg from the hip pivot (y 0) to the hoof (y 146–170). Forelegs: forearm muscle tapering to a flat
 * knee, a slim cannon, the fetlock knob and a pastern sloping forward. Hind legs: a heavy gaskin, the
 * hock jutting back, then the same cannon and pastern.
 */
function legPath(part: string, near = 0) {
  const n = near * 2
  if (part.startsWith('leg-b')) {
    const t = 24 + n
    return `M ${-t} -12 C ${-t - 6} 24 -24 54 -20 76 C -18 84 -14 90 -11 98 L -11 128 C -14 134 -14 140 -12 146 L 12 146 C 10 140 10 134 10 128 L 10 100 C 10 80 ${t - 8} 44 ${t} -12 Z`
  }
  const t = 19 + n
  return `M ${-t} -12 C ${-t - 2} 30 -14 62 -11 84 C -12 90 -11 96 -10 102 L -10 128 C -14 134 -14 140 -12 146 L 12 146 C 10 140 10 134 10 128 L 10 102 C 12 96 13 90 12 84 C 14 62 ${t - 2} 28 ${t} -12 Z`
}
const farLegs = [
  { part: 'leg-bl', x: -96 },
  { part: 'leg-fl', x: 98 },
]
const nearLegs = [
  { part: 'leg-br', x: -124 },
  { part: 'leg-fr', x: 124 },
]

// ---- mane, laid along the neck's crest (the same curve as the neck path's top edge) ----
type Pt = [number, number]
const CREST: [Pt, Pt, Pt, Pt] = [
  [-64, -18],
  [-40, -80],
  [-4, -142],
  [54, -162],
]
function crest(t: number): Pt {
  const u = 1 - t
  const [a, b, d, e] = CREST
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
  return [
    k[0]! * a[0] + k[1]! * b[0] + k[2]! * d[0] + k[3]! * e[0],
    k[0]! * a[1] + k[1]! * b[1] + k[2]! * d[1] + k[3]! * e[1],
  ]
}
/** Unit tangent (pointing toward the poll) and the inward normal (toward the throat). */
function frame(t: number) {
  const h = 0.001
  const p = crest(Math.max(0, t - h))
  const q = crest(Math.min(1, t + h))
  const dx = q[0] - p[0]
  const dy = q[1] - p[1]
  const l = Math.hypot(dx, dy)
  const tan: Pt = [dx / l, dy / l]
  return { tan, inw: [-tan[1], tan[0]] as Pt }
}
const add = (p: Pt, v: Pt, s: number): Pt => [p[0] + v[0] * s, p[1] + v[1] * s]
const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`

// locks from the poll (t 0.97) back to the withers (t 0.12); each hangs from a stretch of crest
const T0 = 0.97
const T1 = 0.12
const LOCKS = 7
const lockLen = (i: number) => [26, 36, 42, 44, 42, 38, 30][i]!
const span = (T0 - T1) / LOCKS

function buildMane() {
  // top edge, withers → poll, standing a little proud of the crest (most at mid-neck)
  const top: string[] = []
  const N = 16
  for (let j = 0; j <= N; j++) {
    const t = 0.04 + (T0 + 0.02 - 0.04) * (j / N)
    const lift = 9 * Math.sin(Math.PI * (j / N)) + 1
    const { inw } = frame(t)
    top.push(f(add(crest(t), inw, -lift)))
  }
  let d = `M ${top[0]} L ${top.slice(1).join(' L ')}`
  // lower edge, poll → withers: a solid band ~12 deep, locks hanging below it
  for (let i = 0; i < LOCKS; i++) {
    const ta = T0 - span * i
    const tb = ta - span
    const tm = (ta + tb) / 2
    const L = lockLen(i)
    const fa = frame(ta)
    const fm = frame(tm)
    const fb = frame(tb)
    const A = add(crest(ta), fa.inw, i === 0 ? 4 : 12)
    const B = add(crest(tb), fb.inw, 12)
    // hang mostly downward, sweeping back toward the withers
    const g: Pt = [fm.inw[0] * 0.45 - 0.35, fm.inw[1] * 0.45 + 0.85]
    const gl = Math.hypot(g[0], g[1])
    const dir: Pt = [g[0] / gl, g[1] / gl]
    const tip = add(add(crest(tm), dir, L), fm.tan, -4)
    // the poll-side flank is full and convex; the withers-side flank curls back up into the notch
    const c1 = add(add(A, dir, L * 0.5), fm.tan, 4)
    const c2 = add(tip, dir, -L * 0.22)
    const c3 = add(add(tip, dir, -L * 0.4), fm.tan, -9)
    const c4 = add(B, dir, L * 0.3)
    d += ` L ${f(A)} C ${f(c1)} ${f(c2)} ${f(tip)} C ${f(c3)} ${f(c4)} ${f(B)}`
  }
  const end = add(crest(0.04), frame(0.04).inw, 6)
  return `${d} L ${f(end)} Z`
}
function buildStrands() {
  const out: string[] = []
  for (let i = 0; i < LOCKS; i++) {
    const tm = T0 - span * (i + 0.5)
    const fm = frame(tm)
    const g: Pt = [fm.inw[0] * 0.45 - 0.35, fm.inw[1] * 0.45 + 0.85]
    const gl = Math.hypot(g[0], g[1])
    const dir: Pt = [g[0] / gl, g[1] / gl]
    const a = add(crest(tm + span * 0.15), fm.inw, 6)
    const b = add(a, dir, lockLen(i) * 0.7)
    const m = add(add(a, dir, lockLen(i) * 0.4), fm.tan, 3)
    out.push(`M ${f(a)} Q ${f(m)} ${f(b)}`)
  }
  return out.join(' ')
}
const MANE = buildMane()
const MANE_STRANDS = buildStrands()
const BRAIDS = Array.from({ length: 6 }, (_, i) => {
  const t = 0.9 - i * 0.13
  const { tan, inw } = frame(t)
  const p = add(crest(t), inw, 8)
  return [p[0], p[1], (Math.atan2(tan[1], tan[0]) * 180) / Math.PI + 90]
})
</script>
