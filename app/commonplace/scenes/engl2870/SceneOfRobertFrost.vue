<!--
  Of Robert Frost (Gwendolyn Brooks): the poem is a portrait and nothing else, so the scene is
  one too. A watercolour of Frost paints itself onto the paper: coloured washes bloom, then the
  traced tonal layers (kit/portraits/frost.ts, from scripts/trace-portrait.py) spread in through
  growing paint-bloom masks, light to dark; the ink detail sweeps in, splatter flies, and last
  "a little lightning in his eyes" (light glancing across an eye) and "some glowing in the common blood" (a warm glaze).
  Deliberately unlike the flat kit scenes; no Backdrop, the paper is the ground.
-->
<template>
  <SceneStage :build="build" :caption-dim="0.12">
    <defs>
      <!-- paper tooth: specks and fibres, tiled -->
      <pattern
        :id="`${uid}-tooth`"
        patternUnits="userSpaceOnUse"
        width="240"
        height="240"
      >
        <circle
          v-for="(s, i) in tooth"
          :key="i"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          :fill="c(s.dark ? 'paper-ink' : 'highlight')"
          :opacity="s.dark ? 0.07 : 0.35"
        />
      </pattern>

      <!-- the portrait dissolves into the paper at its edges and along the bottom -->
      <radialGradient
        :id="`${uid}-fade-r-g`"
        gradientUnits="userSpaceOnUse"
        :cx="face[0]"
        :cy="face[1] + 40"
        r="780"
      >
        <stop offset="0.55" :stop-color="c('highlight')" stop-opacity="1" />
        <stop offset="0.98" :stop-color="c('highlight')" stop-opacity="0" />
      </radialGradient>
      <linearGradient
        :id="`${uid}-fade-y-g`"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="760"
        x2="0"
        y2="905"
      >
        <stop offset="0" :stop-color="c('highlight')" stop-opacity="1" />
        <stop offset="1" :stop-color="c('highlight')" stop-opacity="0" />
      </linearGradient>
      <mask
        :id="`${uid}-fade-r`"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
      >
        <rect width="1600" height="900" :fill="`url(#${uid}-fade-r-g)`" />
      </mask>
      <mask
        :id="`${uid}-fade-y`"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
      >
        <rect width="1600" height="900" :fill="`url(#${uid}-fade-y-g)`" />
      </mask>

      <!-- paint-bloom masks: blobs that grow (attr transform tween) to reveal each stage -->
      <mask
        v-for="st in stages"
        :id="`${uid}-bloom-${st.id}`"
        :key="st.id"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
      >
        <!-- switched on once the blooms have spread, so no corner is ever left unpainted -->
        <rect
          :data-cover="st.id"
          width="1600"
          height="900"
          :fill="c('highlight')"
        />
        <path
          v-for="(b, i) in st.blooms"
          :key="i"
          :data-bloom="st.id"
          :d="b.d"
          :fill="c('highlight')"
          :transform="`translate(${b.x} ${b.y}) scale(1)`"
        />
      </mask>

      <!-- the ink detail sweeps in behind a ragged brush edge -->
      <mask
        :id="`${uid}-sweep`"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
      >
        <path
          data-sweep
          :d="sweepPath"
          :fill="c('highlight')"
          :transform="`translate(${SWEEP_END} 0)`"
        />
      </mask>

      <!-- the washes stop at the figure, so the white hair stays bare paper -->
      <mask
        :id="`${uid}-knock`"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
      >
        <rect width="1600" height="900" :fill="c('highlight')" />
        <!-- faded like the portrait, so the washes close back in where the coat dissolves -->
        <g :mask="`url(#${uid}-fade-y)`">
          <g :mask="`url(#${uid}-fade-r)`">
            <path data-knock :d="silhouette" :fill="c('ink')" />
          </g>
        </g>
      </mask>

      <radialGradient :id="`${uid}-warm`">
        <stop offset="0" :stop-color="c('glow-2')" stop-opacity="0.32" />
        <stop offset="1" :stop-color="c('glow-2')" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-spark`">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.45" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g style="isolation: isolate">
      <!-- paper -->
      <rect width="1600" height="900" :fill="c('paper')" />
      <rect width="1600" height="900" :fill="`url(#${uid}-tooth)`" />

      <!-- coloured washes behind the head -->
      <g style="mix-blend-mode: multiply" :mask="`url(#${uid}-knock)`">
        <g
          v-for="(w, i) in washes"
          :key="`w${i}`"
          data-part="wash"
          data-pivot
          :transform="`translate(${w.x} ${w.y})`"
          style="mix-blend-mode: multiply"
        >
          <path
            v-for="(d, k) in w.rings"
            :key="k"
            :d="d"
            :fill="c(w.role)"
            :opacity="w.alpha"
            :stroke="k === 0 ? c(w.role) : 'none'"
            stroke-width="2.5"
            :stroke-opacity="0.45"
          />
        </g>
      </g>

      <!-- the portrait -->
      <g style="mix-blend-mode: multiply" :mask="`url(#${uid}-fade-y)`">
        <g :mask="`url(#${uid}-fade-r)`">
          <g
            v-for="st in stages"
            :key="st.id"
            style="mix-blend-mode: multiply"
            :mask="`url(#${uid}-${st.id === 'ink' ? 'sweep' : `bloom-${st.id}`})`"
          >
            <g
              :data-part="`settle-${st.id}`"
              data-pivot
              :transform="`translate(${face[0]} ${face[1]})`"
            >
              <g :transform="`translate(${-face[0]} ${-face[1]})`">
                <path
                  v-for="l in st.layers"
                  :key="l.id"
                  :d="l.d"
                  :fill="c(l.role)"
                  :opacity="l.opacity"
                  fill-rule="evenodd"
                  :stroke="EDGE[l.id] ? c(EDGE[l.id]) : 'none'"
                  stroke-width="1.6"
                  stroke-opacity="0.45"
                />
              </g>
            </g>
          </g>

          <!-- some glowing in the common blood -->
          <ellipse
            data-part="warm"
            :cx="face[0] - 10"
            :cy="face[1] - 20"
            rx="290"
            ry="330"
            :fill="`url(#${uid}-warm)`"
            style="mix-blend-mode: multiply"
          />
        </g>
      </g>

      <!-- splatter -->
      <g
        v-for="(s, i) in splat"
        :key="`s${i}`"
        :data-part="`splat-${s.burst}`"
        data-pivot
        :transform="`translate(${s.x} ${s.y})`"
        style="mix-blend-mode: multiply"
      >
        <circle :r="s.r" :fill="c(s.role)" :opacity="s.alpha" />
        <circle
          v-for="(t, k) in s.sat"
          :key="k"
          :cx="t[0]"
          :cy="t[1]"
          :r="t[2]"
          :fill="c(s.role)"
          :opacity="s.alpha"
        />
      </g>

      <!-- a little lightning in his eyes: light glances across his right eye (viewer's left) -->
      <g
        :transform="`translate(${eyes[0][0] + 2} ${eyes[0][1] + 1}) rotate(9)`"
      >
        <clipPath :id="`${uid}-eye`">
          <ellipse rx="21" ry="10" />
        </clipPath>
        <g :clip-path="`url(#${uid}-eye)`">
          <path
            data-part="glance"
            d="M0 -18 Q2 0 0 18 Q-2 0 0 -18Z"
            transform="rotate(28)"
            :fill="c('highlight')"
            opacity="0"
          />
        </g>
        <g data-part="catchlight" opacity="0">
          <circle r="7" :fill="`url(#${uid}-spark)`" />
          <circle cx="2" cy="-1.5" r="2.2" :fill="c('highlight')" />
        </g>
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import type { PeriodId } from '@/assets/data/commonplace'
import { SceneStage, c, type SceneApi } from '../kit'
import { hashString, rng, type ColorRole } from '../kit/util'
// prettier-ignore
import {
  bounds,  eyes,  face,  layers,  silhouette,  type PortraitLayer,
} from '../kit/portraits/frost'

defineProps<{
  period: PeriodId
  title: string
  initial?: string
}>()

const uid = `frost${(useId() ?? '').replace(/[^a-zA-Z0-9]/g, '')}`
const rand = rng(hashString('of-robert-frost'))
const TAU = Math.PI * 2
const f = (v: number) => Math.round(v * 10) / 10

/** a wobbly closed blob of radius ~r around (0,0), smoothed with midpoint quadratics */
function blob(r: number, wob = 0.18, k = 16) {
  const ph = [rand() * TAU, rand() * TAU, rand() * TAU, rand() * TAU]
  const pts = Array.from({ length: k }, (_, i) => {
    const a = (i / k) * TAU
    const n =
      0.45 * Math.sin(2 * a + ph[0]!) +
      0.3 * Math.sin(3 * a + ph[1]!) +
      0.2 * Math.sin(5 * a + ph[2]!) +
      0.15 * Math.sin(7 * a + ph[3]!)
    const rr = r * (1 + wob * n + (rand() - 0.5) * wob * 0.6)
    return [Math.cos(a) * rr, Math.sin(a) * rr] as const
  })
  const mid = (a: readonly number[], b: readonly number[]) =>
    [(a[0]! + b[0]!) / 2, (a[1]! + b[1]!) / 2] as const
  const m0 = mid(pts[k - 1]!, pts[0]!)
  let d = `M${f(m0[0])} ${f(m0[1])}`
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % k]!)
    d += `Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`
  })
  return d + 'Z'
}

/* ---- paper tooth ---- */
const tooth = Array.from({ length: 70 }, () => ({
  x: f(rand() * 240),
  y: f(rand() * 240),
  r: f(0.6 + rand() * 1.6),
  dark: rand() < 0.55,
}))

/* ---- coloured washes (behind the head, framing the white hair) ---- */
const washes = (
  [
    [540, 240, 260, 'pink'],
    [830, 40, 220, 'cloth-d'],
    [1140, 200, 230, 'cloth-b'],
    [1360, 500, 260, 'water-2'],
    [300, 540, 250, 'gold'],
    [1210, 760, 210, 'pink'],
    [210, 130, 170, 'cloth-b'],
    [1500, 120, 140, 'gold'],
    [130, 840, 190, 'water-2'],
    [780, 880, 250, 'cloth-d'],
  ] as [number, number, number, ColorRole][]
).map(([x, y, r, role]) => ({
  x,
  y,
  role,
  alpha:
    { 'cloth-b': 0.16, 'cloth-d': 0.16, pink: 0.3, gold: 0.24 }[
      role as string
    ] ?? 0.24,
  rings: [blob(r, 0.34), blob(r * 0.62, 0.4)],
}))

/* ---- tonal layers grouped into reveal stages ---- */
const byId = Object.fromEntries(layers.map((l) => [l.id, l])) as Record<
  string,
  PortraitLayer
>
/** a darker rim on each wash, like pigment drying at the edge of a puddle */
const EDGE: Record<string, ColorRole | undefined> = {
  wash: 'skin-2',
  cool: 'metal',
  mid: 'skin-3',
  'cool-mid': 'metal-2',
  dark: 'skin-4',
}
const [X0, Y0, X1, Y1] = bounds
function blooms() {
  const cols = 6
  const rows = 5
  const cw = (X1 - X0) / cols
  const ch = (Y1 - Y0) / rows
  const out: { x: number; y: number; d: string; dist: number }[] = []
  for (let r = 0; r < rows; r++)
    for (let q = 0; q < cols; q++) {
      const x = f(X0 + (q + 0.5) * cw + (rand() - 0.5) * 50)
      const y = f(Y0 + (r + 0.5) * ch + (rand() - 0.5) * 50)
      out.push({
        x,
        y,
        d: blob(225 + rand() * 60, 0.2),
        dist: Math.hypot(x - face[0], y - face[1]),
      })
    }
  return out.sort((a, b) => a.dist - b.dist)
}
const stages = [
  { id: 'light', layers: [byId.wash!, byId.cool!], blooms: blooms() },
  { id: 'mid', layers: [byId.mid!, byId['cool-mid']!], blooms: blooms() },
  { id: 'dark', layers: [byId.dark!], blooms: blooms() },
  { id: 'ink', layers: [byId.ink!], blooms: [] },
]

/* ---- ink sweep: a slanted, ragged brush edge travelling left to right ---- */
const SWEEP_START = X0 - 260
const SWEEP_END = 1640
const sweepPath = (() => {
  let d = 'M-1900 -20'
  for (let y = -20; y <= 920; y += 30)
    d += `L${f((rand() - 0.5) * 50 - (y - 450) * 0.22)} ${y}`
  return d + 'L-1900 920Z'
})()

/* ---- splatter, flung out around the portrait in three bursts ---- */
const SPLAT_ROLES: ColorRole[] = ['ink', 'pink', 'cloth-b', 'gold-2', 'ink']
const splat = Array.from({ length: 84 }, (_, i) => {
  const a = rand() * TAU
  const dist = 300 + Math.pow(rand(), 0.7) * 560
  const r = 1.4 + Math.pow(rand(), 4) * 10
  const role = SPLAT_ROLES[i % SPLAT_ROLES.length]!
  const sat =
    r > 7
      ? Array.from({ length: 2 + Math.floor(rand() * 3) }, () => {
          const sa = a + (rand() - 0.5) * 0.9
          const sd = r + 4 + rand() * r * 1.8
          return [
            f(Math.cos(sa) * sd),
            f(Math.sin(sa) * sd),
            f(1 + rand() * r * 0.3),
          ]
        })
      : []
  return {
    x: f(face[0] + Math.cos(a) * dist * 1.3),
    y: f(face[1] - 20 + Math.sin(a) * dist * 0.75),
    r: f(r),
    role,
    alpha: role === 'ink' ? 0.6 : 0.55,
    sat,
    burst: i < 34 ? 0 : i < 62 ? 1 : 2,
  }
})

function build({ tl, p, root, establish, zoom }: SceneApi) {
  establish(1.2)

  // washes bleed outward
  tl.from(
    p('wash'),
    {
      scale: 0.15,
      opacity: 0,
      duration: 0.8,
      ease: 'expo.out',
      stagger: { each: 0.06, from: 'random' },
    },
    0.05
  )
  tl.from(
    p('splat-0'),
    {
      scale: 0,
      opacity: 0,
      duration: 0.3,
      ease: 'back.out(2)',
      stagger: { each: 0.012, from: 'random' },
    },
    0.15
  )

  // the paint lifts off where the figure will be, leaving the white hair as bare paper
  const knock = root.querySelector('[data-knock]')
  if (knock)
    tl.fromTo(
      knock,
      { opacity: 0 },
      { opacity: 1, duration: 0.55, ease: 'power1.inOut' },
      0.3
    )

  // tonal layers bloom in from the face outward, light to dark, each settling as it lands
  const starts: Record<string, number> = { light: 0.15, mid: 0.42, dark: 0.7 }
  stages.forEach((st) => {
    const t0 = starts[st.id]
    if (t0 === undefined) return
    const els = root.querySelectorAll(`[data-bloom="${st.id}"]`)
    st.blooms.forEach((b, i) => {
      const el = els[i]
      if (!el) return
      const at = t0 + (b.dist / 700) * 0.26 + rand() * 0.06
      tl.fromTo(
        el,
        { attr: { transform: `translate(${b.x} ${b.y}) scale(0.001)` } },
        {
          attr: { transform: `translate(${b.x} ${b.y}) scale(1)` },
          duration: 0.4,
          ease: 'power2.out',
        },
        at
      )
    })
    const cover = root.querySelector(`[data-cover="${st.id}"]`)
    if (cover) {
      tl.set(cover, { opacity: 0 }, 0)
      tl.set(cover, { opacity: 1 }, t0 + 0.75)
    }
    tl.from(
      p(`settle-${st.id}`),
      { scale: 1.05, duration: 0.7, ease: 'power3.out' },
      t0
    )
  })

  // ink detail sweeps across, then a second burst of splatter
  const sweep = root.querySelector('[data-sweep]')
  if (sweep)
    tl.fromTo(
      sweep,
      { attr: { transform: `translate(${SWEEP_START} 0)` } },
      {
        attr: { transform: `translate(${SWEEP_END} 0)` },
        duration: 0.5,
        ease: 'power1.inOut',
      },
      1.0
    )
  tl.from(
    p('splat-1'),
    {
      scale: 0,
      opacity: 0,
      duration: 0.28,
      ease: 'back.out(2)',
      stagger: { each: 0.01, from: 'random' },
    },
    1.1
  )
  tl.from(
    p('splat-2'),
    {
      scale: 0,
      opacity: 0,
      duration: 0.25,
      ease: 'back.out(2)',
      stagger: { each: 0.012, from: 'random' },
    },
    1.45
  )

  // a warm glaze, then the lightning in his eyes
  tl.from(p('warm'), { opacity: 0, duration: 0.5, ease: 'power1.out' }, 1.35)
  zoom(1.25, 1.05, 1.0, {
    x: (eyes[0][0] + eyes[1][0]) / 2,
    y: (eyes[0][1] + eyes[1][1]) / 2,
  })
  // a little lightning in his eyes: a sliver of light glances across one eye and leaves a
  // catchlight for an instant, then both are gone
  const glance = root.querySelector(p('glance'))
  if (glance) {
    tl.set(glance, { x: -26, opacity: 0 }, 0)
    tl.to(glance, { x: 26, duration: 0.3, ease: 'power1.inOut' }, 1.95)
    tl.to(glance, { opacity: 0.75, duration: 0.1, ease: 'sine.out' }, 1.95)
    tl.to(glance, { opacity: 0, duration: 0.12, ease: 'sine.in' }, 2.13)
  }
  tl.to(p('catchlight'), { opacity: 0.8, duration: 0.06 }, 2.08)
  tl.to(p('catchlight'), { opacity: 0, duration: 0.22, ease: 'sine.in' }, 2.14)
}
</script>
