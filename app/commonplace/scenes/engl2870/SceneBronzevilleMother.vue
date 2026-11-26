<!--
  A Bronzeville Mother Loiters in Mississippi. Meanwhile, a Mississippi Mother Burns Bacon (Brooks)
  — objects only, by design: no real people. Close on a 1955 Mississippi kitchen in the morning:
  the bacon burning in the skillet on the iron wood stove, and beside it, on the kitchen table, the
  ballad book she has lived by. Out of its pages the ballad rises in a pale storybook light — the
  fine prince galloping up to the milk-white maid and swinging her up behind him, hand in hand —
  until the bacon smoke drifts across the kitchen and over it: the vision chars from the smoke's
  side, ember to black, and crumbles into ash that settles on the open pages.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <radialGradient :id="haloId">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.5" />
        <stop offset="0.5" :stop-color="c('glow')" stop-opacity="0.22" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="shaftId" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.55" />
        <stop offset="0.55" :stop-color="c('glow')" stop-opacity="0.18" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </linearGradient>
    </defs>

    <Backdrop variant="parlor" time="day" wall="cloth-c" parlor-window="none" />

    <!-- a shelf of Mason jars (preserves, pickles, molasses) over the stove -->
    <g>
      <path
        d="M 110 224 L 110 262 L 140 224 Z M 430 224 L 430 262 L 400 224 Z"
        :fill="c('wood-2')"
      />
      <rect x="80" y="210" width="380" height="14" :fill="c('wood-3')" />
      <g v-for="(j, i) in jars" :key="i">
        <rect
          :x="j[0]"
          :y="210 - j[1]"
          width="46"
          :height="j[1]"
          rx="8"
          :fill="c(j[2])"
          opacity="0.88"
        />
        <rect
          :x="j[0] + 8"
          :y="216 - j[1]"
          width="8"
          :height="j[1] - 16"
          rx="4"
          :fill="c('highlight')"
          opacity="0.35"
        />
        <rect
          :x="j[0] + 3"
          :y="202 - j[1]"
          width="40"
          height="10"
          rx="3"
          :fill="c('metal')"
        />
      </g>
    </g>

    <!-- the stovepipe, up through the ceiling, with its damper collar -->
    <rect x="610" y="0" width="56" height="470" :fill="c('ink')" />
    <rect x="600" y="296" width="76" height="16" rx="4" :fill="c('metal-2')" />
    <rect x="600" y="110" width="76" height="12" rx="4" :fill="c('metal-2')" />

    <!-- the iron wood cookstove -->
    <rect x="110" y="470" width="660" height="300" rx="14" :fill="c('ink')" />
    <rect x="96" y="452" width="688" height="30" rx="8" :fill="c('metal-2')" />
    <rect
      x="110"
      y="752"
      width="660"
      height="14"
      :fill="c('metal')"
      opacity="0.45"
    />
    <!-- oven door, its handle and the gauge -->
    <rect
      x="160"
      y="526"
      width="250"
      height="190"
      rx="10"
      :fill="c('metal-2')"
      opacity="0.55"
    />
    <rect
      x="180"
      y="546"
      width="210"
      height="150"
      rx="8"
      fill="none"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.35"
    />
    <rect x="196" y="560" width="178" height="14" rx="7" :fill="c('metal')" />
    <circle cx="285" cy="650" r="16" :fill="c('stone-3')" />
    <path
      d="M 285 650 L 294 640"
      :stroke="c('ink')"
      stroke-width="3"
      stroke-linecap="round"
    />
    <!-- a gingham dish towel over the oven handle -->
    <g>
      <path
        d="M 236 556 L 286 556 L 290 650 L 232 650 Z"
        :fill="c('highlight')"
      />
      <path
        d="M 247 556 L 245 650 M 263 556 L 263 650 M 279 556 L 281 650 M 234 590 L 288 590 M 233 620 L 289 620"
        :stroke="c('cloth-a')"
        stroke-width="7"
        opacity="0.75"
      />
    </g>
    <!-- the firebox, coals glowing through its grate, and the ash drawer below -->
    <rect
      x="470"
      y="530"
      width="250"
      height="120"
      rx="10"
      :fill="c('metal-2')"
      opacity="0.4"
    />
    <path
      data-part="coals"
      d="M 490 640 C 520 600 540 640 570 596 C 600 640 630 600 660 640 C 680 610 690 630 700 640 Z"
      :fill="c('autumn-2')"
    />
    <path
      d="M 500 545 L 500 650 M 550 545 L 550 650 M 600 545 L 600 650 M 650 545 L 650 650"
      :stroke="c('ink')"
      stroke-width="8"
    />
    <rect
      x="490"
      y="672"
      width="210"
      height="44"
      rx="6"
      :fill="c('metal-2')"
      opacity="0.4"
    />
    <rect x="570" y="688" width="50" height="10" rx="5" :fill="c('metal')" />
    <!-- cabriole feet -->
    <path
      d="M 128 766 L 168 766 C 160 800 168 826 178 846 L 138 846 C 136 820 126 796 128 766 Z M 752 766 L 712 766 C 720 800 712 826 702 846 L 742 846 C 744 820 754 796 752 766 Z"
      :fill="c('ink')"
    />

    <!-- an enamel coffee pot at the back of the stove -->
    <g>
      <path
        d="M 752 404 C 776 404 780 436 760 440"
        fill="none"
        :stroke="c('cloth-b')"
        stroke-width="9"
      />
      <path
        d="M 698 410 L 676 384 L 684 380 L 708 404 Z"
        :fill="c('cloth-b')"
      />
      <path
        d="M 702 452 L 708 398 L 752 398 L 758 452 Z"
        :fill="c('cloth-b')"
      />
      <rect
        x="704"
        y="390"
        width="52"
        height="12"
        rx="5"
        :fill="c('cloth-b')"
      />
      <rect x="722" y="378" width="16" height="14" rx="5" :fill="c('metal')" />
      <path
        d="M 714 410 L 712 444"
        :stroke="c('highlight')"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.5"
      />
    </g>

    <!-- the skillet on the cooktop, the bacon burning in it -->
    <Tools part="skillet" kind="skillet" :x="470" :y="456" :scale="2.1" />
    <g data-part="bacon" fill="none" stroke-linecap="round">
      <path
        v-for="(b, i) in bacon"
        :key="i"
        :d="b"
        data-strip
        :stroke="c('brick')"
        stroke-width="13"
      />
      <path
        v-for="(b, i) in bacon"
        :key="`f${i}`"
        :d="b"
        data-fat
        :stroke="c('paper')"
        stroke-width="3.5"
        opacity="0.75"
      />
    </g>
    <g data-part="spatter" :fill="c('paper')">
      <circle
        v-for="(s, i) in spatter"
        :key="i"
        :cx="s[0]"
        :cy="s[1]"
        r="4"
        opacity="0"
      />
    </g>

    <!-- the kitchen table and the ballad book, open on it -->
    <path
      d="M 990 640 L 990 770 M 1410 640 L 1410 770"
      :stroke="c('wood')"
      stroke-width="16"
    />
    <rect x="920" y="618" width="560" height="30" :fill="c('wood-2')" />
    <rect x="900" y="600" width="600" height="22" rx="4" :fill="c('wood-3')" />
    <path
      d="M 940 640 L 943 800 M 1460 640 L 1457 800"
      :stroke="c('wood-2')"
      stroke-width="20"
      stroke-linecap="round"
    />
    <Book part="book" :x="1200" :y="602" :scale="2" open cover="cloth-a" />

    <!-- the storybook light: a halo, and a shaft rising off the pages -->
    <g data-part="book-light" opacity="0">
      <ellipse cx="1200" cy="280" rx="330" ry="230" :fill="`url(#${haloId})`" />
      <path
        d="M 1000 560 L 1400 560 L 1470 150 L 930 150 Z"
        :fill="`url(#${shaftId})`"
      />
      <ellipse
        :cx="1190"
        :cy="VY"
        rx="210"
        ry="22"
        :fill="c('glow')"
        opacity="0.4"
      />
    </g>

    <!-- the ballad, rising pale out of the pages: the fine prince rides to the milk-white maid -->
    <g data-part="ballad" opacity="0">
      <g :transform="`translate(${VX} ${VY}) scale(${VS})`">
        <Figure
          part="maid"
          :x="276"
          :y="0"
          robe="highlight"
          trim="gold"
          hair="long"
          hair-color="gold"
          skin="paper"
          skin2="paper-2"
          :arm-l="30"
          :arm-r="-18"
          :look="-0.7"
          mood="alarmed"
          mood-to="happy"
        />
        <KitPlace part="prince" :x="-300" :y="0">
          <Horse coat="highlight" mane="paper-2" saddle="brick" braid="gold" />
          <Figure
            part="rider"
            :x="0"
            :y="-120"
            body="tunic"
            robe="cloth-b"
            legs="paper-2"
            trim="gold"
            hat="crown"
            hair="short"
            hair-color="gold"
            skin="paper"
            skin2="paper-2"
            :arm-r="-38"
            :arm-l="18"
            :look="0.7"
            mood="happy"
          />
        </KitPlace>
      </g>
    </g>
    <!-- storybook glints around the vision -->
    <g data-part="glints" :fill="c('highlight')">
      <path
        v-for="(g, i) in glints"
        :key="i"
        :transform="`translate(${g[0]} ${g[1]}) scale(${g[2]})`"
        d="M 0 -14 L 3 -3 L 14 0 L 3 3 L 0 14 L -3 3 L -14 0 L -3 -3 Z"
        opacity="0"
      />
    </g>

    <!-- the smoke: a column off the pan, and a stream that drifts across and over the ballad -->
    <g :fill="c('stone-2')">
      <circle
        v-for="(m, i) in column"
        :key="`c${i}`"
        data-part="fumes"
        :cx="m[0]"
        :cy="m[1]"
        :r="m[2]"
        :opacity="m[3]"
      />
      <circle
        v-for="(m, i) in bank"
        :key="`b${i}`"
        data-part="smoke-trail"
        :cx="PAN[0]"
        :cy="PAN[1]"
        :r="m[2]"
        opacity="0"
      />
    </g>

    <!-- ash: the charred ballad, coming apart and settling on the book -->
    <g data-part="ash">
      <g
        v-for="(a, i) in flakes"
        :key="i"
        :transform="`translate(${a.x} ${a.y})`"
        opacity="0"
      >
        <polygon :points="a.shape" :fill="c(a.color)" />
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
// prettier-ignore
import {
  Backdrop,  Book,  Figure,  Horse,  KitPlace,  SceneStage,  Tools,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const haloId = `cp-bronzeville-halo-${useId()}`
const shaftId = `cp-bronzeville-shaft-${useId()}`

/** the vision's anchor (ground line of the riders) and scale, just above the open pages */
const VX = 1180
const VY = 384
const VS = 0.48
/** the maid's seat behind the prince (local to the vision), and where she starts */
const SEAT = { x: -75, y: -150 }
const MAID0 = 276

const jars: [number, number, string][] = [
  [100, 70, 'gold-2'],
  [160, 56, 'red'],
  [220, 80, 'green-2'],
  [290, 60, 'brick'],
  [350, 74, 'gold'],
]
/** three rashers lying in the pan (rim ellipse ≈ cx 470, cy 380, rx 147, ry 21) */
const bacon = [
  'M 368 380 C 386 370 402 388 420 378 C 438 368 452 386 470 376',
  'M 440 388 C 458 378 474 396 492 386 C 510 376 524 392 542 384',
  'M 486 372 C 502 364 516 378 532 370 C 548 362 560 374 572 368',
]
const spatter: [number, number][] = [
  [400, 360],
  [455, 352],
  [520, 356],
  [560, 362],
]
const PAN: [number, number] = [470, 362]
/** [cx, cy, r, opacity]: the column over the pan */
const column: [number, number, number, number][] = [
  [474, 320, 40, 0.5],
  [452, 250, 54, 0.42],
  [494, 178, 66, 0.32],
]
/** [cx, cy, r, trail?]: where each puff ends up — a trail across the kitchen, then the bank round the ballad */
const bank: [number, number, number, boolean?][] = [
  [640, 196, 36, true],
  [770, 164, 44, true],
  [890, 196, 50, true],
  [1000, 300, 70],
  [1080, 200, 80],
  [1200, 170, 86],
  [1320, 200, 80],
  [1400, 300, 66],
  [1130, 330, 70],
  [1270, 330, 70],
]
const glints: [number, number, number][] = [
  [1010, 210, 0.9],
  [1365, 175, 1.1],
  [1430, 300, 0.7],
  [1065, 140, 0.7],
  [1250, 120, 0.8],
]

/** seeded flakes over the final vision: the horse, the prince and the maid behind him */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}
interface Flake {
  x: number
  y: number
  shape: string
  color: string
  land: number
  drift: number
  spin: number
}
const flakes: Flake[] = (() => {
  const r = rng(7)
  // regions in vision-local units: [x0, x1, y0, y1, count]
  const regions: [number, number, number, number, number][] = [
    [-200, 200, -320, -180, 20], // horse body
    [120, 230, -400, -280, 6], // neck and head
    [-180, 180, -180, -20, 8], // legs
    [-50, 60, -440, -150, 8], // prince
    [-140, -20, -500, -230, 8], // maid
  ]
  const out: Flake[] = []
  for (const [x0, x1, y0, y1, n] of regions) {
    for (let k = 0; k < n; k++) {
      const x = VX + VS * (x0 + r() * (x1 - x0))
      const y = VY + VS * (y0 + r() * (y1 - y0))
      const s = 5 + r() * 7
      const shape = [
        [-s, -s * 0.5],
        [s * 0.4, -s * 0.8],
        [s, s * 0.2],
        [-s * 0.2, s * 0.7],
      ]
        .map((q) => q.map((v) => v.toFixed(1)).join(','))
        .join(' ')
      const roll = r()
      const color = roll < 0.6 ? 'ink' : roll < 0.88 ? 'stone-2' : 'autumn-2'
      // settle on the open pages (x 975–1425, y 440–575)
      const drift = (r() - 0.5) * 200
      const land = 450 + r() * 120
      out.push({ x, y, shape, color, land, drift, spin: (r() - 0.5) * 300 })
    }
  }
  return out
})()

function build({ tl, p, root, establish, flicker, bob }: SceneApi) {
  const css = getComputedStyle(root)
  const tone = (role: string) => css.getPropertyValue(`--scene-${role}`).trim()
  const ink = tone('ink')
  const ember = tone('glow-2')

  establish()
  flicker(p('coals'), 0)
  tl.set(p('skillet', 'smoke'), { opacity: 0 }, 0)

  // the bacon spits and burns: grease pops, the rashers darken, the column climbs off the pan
  tl.to(p('bacon'), { y: -2, duration: 0.08, yoyo: true, repeat: 11 }, 0.1)
  tl.to(
    `${p('bacon')} [data-strip]`,
    { stroke: tone('brick-2'), duration: 0.9 },
    0.3
  )
  tl.to(`${p('bacon')} [data-strip]`, { stroke: ink, duration: 0.9 }, 1.3)
  tl.to(`${p('bacon')} [data-fat]`, { opacity: 0.2, duration: 1.4 }, 0.6)
  root.querySelectorAll(`${p('spatter')} circle`).forEach((dot, i) => {
    const at = 0.15 + i * 0.27
    tl.fromTo(
      dot,
      { opacity: 0.9, y: 0 },
      { opacity: 0, y: -28, duration: 0.3, ease: 'power2.out' },
      at
    )
  })
  tl.from(
    p('fumes'),
    {
      scale: 0.3,
      opacity: 0,
      transformOrigin: '50% 100%',
      duration: 0.5,
      stagger: 0.12,
    },
    0
  )
  bob(p('fumes'), 0, undefined, 10, 1.4)

  // the book lights, and the ballad unfurls up out of its pages
  tl.to(p('book-light'), { opacity: 1, duration: 0.4 }, 0.2)
  tl.fromTo(
    p('ballad'),
    { opacity: 0, scaleY: 0.2, y: 60, svgOrigin: `${VX} ${VY + 120}` },
    {
      opacity: 0.68,
      scaleY: 1,
      y: 0,
      duration: 0.5,
      ease: 'back.out(1.4)',
    },
    0.3
  )
  const glintEls = root.querySelectorAll(`${p('glints')} path`)
  glintEls.forEach((g, i) => {
    tl.fromTo(
      g,
      { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' },
      {
        opacity: 0.9,
        scale: 1,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      },
      0.5 + i * 0.22
    )
  })

  // the fine prince gallops up to the milk-white maid
  tl.to(p('prince'), { x: 0, duration: 0.76, ease: 'power1.out' }, 0.45)
  const legs = ['leg-fl', 'leg-br', 'leg-fr', 'leg-bl']
  legs.forEach((l, i) =>
    tl.fromTo(
      p('prince', l),
      { rotation: i % 2 ? -26 : 26 },
      {
        rotation: i % 2 ? 26 : -26,
        duration: 0.11,
        yoyo: true,
        repeat: 6,
        ease: 'sine.inOut',
      },
      0.45 + (i > 1 ? 0.05 : 0)
    )
  )
  bob(p('prince', 'body'), 0.45, 0.77, 7, 0.22)
  tl.to(p('prince', 'head'), { rotation: 8, duration: 0.15 }, 1.17)
  tl.to(p('prince', 'head'), { rotation: 0, duration: 0.2 }, 1.35)
  tl.to(
    legs.map((l) => p('prince', l)).join(','),
    { rotation: 0, duration: 0.14, ease: 'power2.out' },
    1.22
  )

  // hand to hand: he reaches down, she reaches up, and he swings her up behind him
  tl.to(p('rider', 'arm-r'), { rotation: -60, duration: 0.2 }, 1.06)
  tl.to(p('maid', 'arm-l'), { rotation: 130, duration: 0.2 }, 1.08)
  tl.to(p('maid', 'face'), { opacity: 0, duration: 0.12 }, 1.22)
  tl.to(p('maid', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.22)
  const lift = 1.24
  tl.to(p('maid'), { x: SEAT.x, duration: 0.46, ease: 'power1.inOut' }, lift)
  tl.to(p('maid'), { y: -250, duration: 0.25, ease: 'power2.out' }, lift)
  tl.to(
    p('maid'),
    { y: SEAT.y, duration: 0.21, ease: 'power2.in' },
    lift + 0.25
  )
  tl.to(p('maid', 'arm-l'), { rotation: 165, duration: 0.25 }, lift)
  tl.to(p('rider', 'arm-r'), { rotation: -12, duration: 0.3 }, lift + 0.05)
  // seated: her arms round his waist, he takes the reins again
  tl.to(p('maid', 'arm-l'), { rotation: 18, duration: 0.18 }, lift + 0.44)
  tl.to(p('maid', 'arm-r'), { rotation: -58, duration: 0.18 }, lift + 0.44)
  tl.to(p('rider', 'arm-r'), { rotation: -38, duration: 0.18 }, lift + 0.42)
  tl.to(
    p('prince', 'body'),
    { y: 6, duration: 0.08, yoyo: true, repeat: 1 },
    lift + 0.46
  )

  // meanwhile the bacon smoke drifts off the pan, up and across the kitchen to the ballad
  root.querySelectorAll('[data-part="smoke-trail"]').forEach((puff, i) => {
    const [tx, ty, , trail] = bank[i]!
    const at = 0.8 + i * 0.06
    const dur = trail ? 0.5 : 0.8
    tl.fromTo(
      puff,
      { opacity: 0, scale: 0.25, transformOrigin: '50% 50%' },
      {
        opacity: trail ? 0.4 : 0.36,
        scale: 1,
        duration: dur,
        ease: 'power1.out',
      },
      at
    )
    tl.to(puff, { x: tx - PAN[0], duration: dur, ease: 'power1.in' }, at)
    tl.to(puff, { y: ty - PAN[1], duration: dur, ease: 'power2.out' }, at)
    if (trail) {
      // the trail drifts on a little and thins as the rest rolls past
      tl.to(puff, { x: '+=60', y: '-=30', opacity: 0, duration: 0.6 }, at + dur)
      return
    }
    // then it thins and lifts away, leaving the ash
    tl.to(
      puff,
      { opacity: 0.14, y: `-=${40 + i * 5}`, duration: 0.5 },
      2.05 + i * 0.02
    )
  })

  // the smoke takes it: the vision chars from the smoke's side, ember to black, and crumbles
  tl.to(p('book-light'), { opacity: 0, duration: 0.4 }, 1.76)
  const inner = root.querySelector(`${p('ballad')} > g`) as SVGGraphicsElement
  const toInner = inner.getCTM()!.inverse()
  const maidEl = root.querySelector(p('maid'))!
  const princeEl = root.querySelector(p('prince'))!
  const parts = Array.from(root.querySelectorAll(`${p('ballad')} *`)).filter(
    (el): el is SVGGeometryElement => el instanceof SVGGeometryElement
  )
  const withX = parts.map((el) => {
    const b = el.getBBox()
    const pt = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2)
      .matrixTransform(el.getCTM()!)
      .matrixTransform(toInner)
    // where it will be once the prince has arrived and the maid is seated
    let x = pt.x
    if (princeEl.contains(el)) x += 300
    if (maidEl.contains(el)) x += SEAT.x - MAID0
    return { el, x }
  })
  const xs = withX.map((w) => w.x)
  const x0 = Math.min(...xs)
  const span = Math.max(...xs) - x0 || 1
  const char = 1.78
  withX.forEach(({ el, x }) => {
    const d = ((x - x0) / span) * 0.3
    const st = getComputedStyle(el)
    const props: Record<string, string> = {}
    const props2: Record<string, string> = {}
    if (st.fill !== 'none') {
      props.fill = ember
      props2.fill = ink
    }
    if (st.stroke !== 'none') {
      props.stroke = ember
      props2.stroke = ink
    }
    tl.to(el, { ...props, duration: 0.07 }, char + d)
    tl.to(el, { ...props2, duration: 0.12 }, char + d + 0.07)
    tl.to(el, { opacity: 0, duration: 0.12 }, char + 0.24 + d)
  })
  tl.to(
    p('ballad'),
    { y: 4, duration: 0.05, yoyo: true, repeat: 3 },
    char + 0.2
  )

  // the ash breaks away in the same sweep and settles on the open pages
  root.querySelectorAll(`${p('ash')} > g`).forEach((el, i) => {
    const f = flakes[i]!
    const d = ((f.x - (VX + VS * x0)) / (VS * span)) * 0.3
    const at = char + 0.22 + Math.max(0, d)
    const landX = Math.min(1420, Math.max(980, f.x + f.drift))
    tl.set(el, { opacity: f.color === 'autumn-2' ? 1 : 0.9 }, at)
    tl.to(el, { x: landX, duration: 0.42, ease: 'sine.inOut' }, at)
    tl.to(
      el,
      { y: f.land, rotation: f.spin, duration: 0.42, ease: 'power2.in' },
      at
    )
    if (f.color === 'autumn-2') {
      tl.to(el, { opacity: 0, duration: 0.25 }, at + 0.2)
    }
  })
}
</script>
