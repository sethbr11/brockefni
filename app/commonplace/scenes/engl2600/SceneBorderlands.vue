<!--
  Anzaldúa, Borderlands/La Frontera — "the sea cannot be fenced". The border fence as it ends at
  the beach: tall, closely set rust-brown steel bollards running down the sand in perspective,
  from the dunes (near, lower left) out to the surf (far, right), the posts shrinking as they
  recede, the last of them standing in the waves. Surf washes up and through the gaps, a gull
  flies over, and wildflowers come up on the sand on both sides of the line. No people.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="auto" :celestial="[1330, 170]" />

    <!-- the far dunes -->
    <path
      d="M -10 566 C 120 520 260 532 380 548 C 520 520 660 530 780 550 C 860 536 940 540 1000 550 L 1000 640 L -10 640 Z"
      :fill="c('far')"
    />
    <!-- the beach: everything but the wedge of sea where the fence ends -->
    <path :d="sand" :fill="c('ground')" />
    <path :d="sand" :fill="c('near')" opacity="0.18" />
    <path :d="wet" :fill="c('water')" opacity="0.25" />
    <!-- ruts and ripples in the sand -->
    <path d="M 60 880 C 200 868 330 880 470 870 M 560 836 C 640 826 740 838 820 828 M 120 780 C 200 772 300 780 380 774" fill="none" :stroke="c('ground')" stroke-width="6" stroke-linecap="round" opacity="0.55" />

    <!-- wildflowers on the far side of the fence -->
    <g v-for="(f, i) in far" :key="`b${i}`" :transform="`translate(${f.x} ${f.y}) scale(${f.s})`">
      <g data-part="flower" data-pivot>
        <path :d="`M 0 0 C ${f.lean} -20 ${f.lean} -40 ${f.lean * 1.4} -${f.h}`" fill="none" :stroke="c('green-2')" stroke-width="4" stroke-linecap="round" />
        <g :transform="`translate(${f.lean * 1.4} -${f.h})`">
          <circle v-for="k in 6" :key="k" :cx="Math.cos((k * Math.PI) / 3) * 8" :cy="Math.sin((k * Math.PI) / 3) * 8" r="6.5" :fill="c(f.color)" />
          <circle r="4.5" :fill="c('gold')" />
        </g>
      </g>
    </g>

    <!-- the fence: rust-brown bollards in perspective, rails, heavier posts -->
    <g data-part="fence">
      <g v-for="b in bars" :key="b.i">
        <rect :x="b.x - b.w / 2" :y="b.top" :width="b.w" :height="b.base - b.top" :fill="c(b.post ? 'brick-2' : 'brick')" />
        <rect :x="b.x + b.w * 0.1" :y="b.top" :width="b.w * 0.4" :height="b.base - b.top" :fill="c('ink')" opacity="0.28" />
      </g>
      <path :d="rail(0.93)" fill="none" :stroke="c('brick-2')" :stroke-width="9" />
      <path :d="rail(0.55)" fill="none" :stroke="c('brick-2')" :stroke-width="7" />
      <path :d="rail(0.16)" fill="none" :stroke="c('brick-2')" :stroke-width="7" />
      <path :d="rail(1.0)" fill="none" :stroke="c('metal')" :stroke-width="4" opacity="0.8" />
    </g>

    <!-- surf rolling up the sand and washing through the gaps -->
    <g data-part="surf-a">
      <path :d="surfA" :fill="c('foam')" opacity="0.88" />
    </g>
    <g data-part="surf-b">
      <path :d="surfB" :fill="c('foam')" opacity="0.85" />
    </g>
    <g data-part="surf-c">
      <path :d="surfC" :fill="c('foam')" opacity="0.8" />
    </g>
    <!-- foam swirling round the posts out in the water -->
    <g data-part="swash" :fill="c('foam')">
      <ellipse v-for="(s, i) in swash" :key="i" :cx="s.x" :cy="s.y" :rx="s.rx" :ry="s.rx * 0.22" opacity="0.85" />
    </g>

    <!-- wildflowers on the near side -->
    <g v-for="(f, i) in near" :key="`n${i}`" :transform="`translate(${f.x} ${f.y}) scale(${f.s})`">
      <g data-part="flower" data-pivot>
        <path :d="`M 0 0 C ${f.lean} -20 ${f.lean} -40 ${f.lean * 1.4} -${f.h}`" fill="none" :stroke="c('green-2')" stroke-width="4" stroke-linecap="round" />
        <path :d="`M 0 -${f.h * 0.35} C 10 -${f.h * 0.5} 18 -${f.h * 0.45} 22 -${f.h * 0.6}`" fill="none" :stroke="c('green-2')" stroke-width="3" stroke-linecap="round" />
        <g :transform="`translate(${f.lean * 1.4} -${f.h})`">
          <circle v-for="k in 6" :key="k" :cx="Math.cos((k * Math.PI) / 3) * 8" :cy="Math.sin((k * Math.PI) / 3) * 8" r="6.5" :fill="c(f.color)" />
          <circle r="4.5" :fill="c('gold')" />
        </g>
      </g>
    </g>

    <Bird part="gull" kind="gull" :x="-120" :y="250" :scale="1" flying />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Bird, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const HORIZON = 540
const NEAR_Y = 900
const X0 = -60
const VPX = 1600
const H = 470 // bollard height at the nearest point

/** screen x of the fence line at a given base y (a ground line receding to the vanishing point) */
const lineX = (y: number) => X0 + (VPX - X0) * ((NEAR_Y - y) / (NEAR_Y - HORIZON))
const lineY = (x: number) => NEAR_Y - (NEAR_Y - HORIZON) * ((x - X0) / (VPX - X0))
const sc = (y: number) => (y - HORIZON) / (NEAR_Y - HORIZON)

// bollards at even steps in depth: dense, crowding together toward the sea
const allBars = Array.from({ length: 420 }, (_, i) => {
  const y = HORIZON + (NEAR_Y - HORIZON) / (1 + 0.03 * i)
  const s = sc(y)
  return {
    i,
    x: lineX(y),
    base: y,
    top: y - H * s,
    w: Math.max(1.6, 15 * s),
    post: i % 26 === 0,
  }
})
const bars = allBars.filter((b) => b.x > -90)
/** a rail joining the bollards at a fraction of their height */
function rail(k: number) {
  const pts = bars.filter((b) => b.x < 1700 && b.x > -80).map((b) => `${b.x.toFixed(1)} ${(b.base - (b.base - b.top) * k).toFixed(1)}`)
  return `M ${pts.join(' L ')}`
}

const sand =
  'M -10 566 C 120 520 260 532 380 548 C 520 520 660 530 780 550 C 860 536 940 540 1000 550 C 1100 562 1200 590 1277 612 C 1360 640 1450 690 1520 740 C 1560 768 1590 790 1610 806 L 1610 910 L -10 910 Z'
const wet =
  'M 1000 550 C 1100 562 1200 590 1277 612 C 1360 640 1450 690 1520 740 C 1560 768 1590 790 1610 806 L 1610 850 C 1580 810 1540 780 1500 752 C 1430 704 1350 668 1270 640 C 1190 614 1090 584 1000 560 Z'

/** a scalloped band of surf from x0 to x1 about the line y, tapering to soft ends */
function surf(x0: number, x1: number, y: number, th: number, ph: number) {
  const n = 48
  const top: string[] = []
  const bot: string[] = []
  for (let i = 0; i <= n; i++) {
    const u = i / n
    const x = x0 + (x1 - x0) * u
    const k = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.1)), 0.6)
    const w = (th / 2) * k * (1 + 0.25 * Math.sin(u * 40 + ph))
    top.push(`${x.toFixed(1)} ${(y - w + 3 * Math.sin(u * 17 + ph)).toFixed(1)}`)
    bot.push(`${x.toFixed(1)} ${(y + w * 0.8 + 3 * Math.sin(u * 23 + ph)).toFixed(1)}`)
  }
  return `M ${top.join(' L ')} L ${bot.reverse().join(' L ')} Z`
}
const surfA = surf(1130, 1780, 612, 30, 0)
const surfB = surf(1200, 1800, 654, 26, 2)
const surfC = surf(1020, 1500, 580, 14, 4)
const swash = bars
  .filter((b) => b.base < 608 && b.base > 552 && b.i % 14 === 0)
  .map((b) => ({ x: b.x, y: b.base + 2, rx: Math.max(10, 70 * sc(b.base)) }))

const PETALS = ['pink', 'highlight', 'cloth-d', 'gold', 'cloth-a']
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}
/** flowers scattered along the fence line, offset to one side of it, scaled by depth */
function side(n: number, seed: number, dyMin: number, dyMax: number, xMax: number) {
  const r = rng(seed)
  return Array.from({ length: n }, () => {
    const x = 10 + r() * (xMax - 10)
    const y = lineY(x) + dyMin + r() * (dyMax - dyMin)
    return {
      x,
      y,
      s: 0.35 + sc(y) * 1.5,
      h: 38 + Math.round(r() * 26),
      lean: Math.round(r() * 14 - 7),
      color: PETALS[Math.floor(r() * PETALS.length)]!,
    }
  }).sort((a, b) => a.y - b.y)
}
const far = side(34, 7, -150, -24, 1080)
const near = side(26, 11, 22, 150, 1240).concat(side(10, 3, 30, 90, 1600).filter((f) => f.x > 1330 && f.y > 700))

function build({ tl, p, root, establish }: SceneApi) {
  const flowers = Array.from(root.querySelectorAll(p('flower')))
  tl.set(flowers, { scale: 0 }, 0)
  establish()

  // the gull crosses, never pausing at the line
  tl.to(p('gull'), { x: 1740, y: 190, duration: 2.7, ease: 'none' }, 0)
  const wl = p('gull', 'wing-l')
  const wr = p('gull', 'wing-r')
  for (let i = 0; i < 6; i++) {
    tl.to(wl, { rotation: i % 2 ? 0 : 24, duration: 0.22, ease: 'sine.inOut' }, i * 0.22)
    tl.to(wr, { rotation: i % 2 ? 0 : -24, duration: 0.22, ease: 'sine.inOut' }, i * 0.22)
  }

  // flowers come up on both sides
  flowers.forEach((el, i) => {
    tl.to(el, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0.4 + (i / flowers.length) * 1.3)
  })

  // surf washes up the sand, through the gaps between the posts, and drains back
  tl.fromTo(p('surf-a'), { x: 140, opacity: 0 }, { x: -90, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.3)
  tl.to(p('surf-a'), { x: 50, duration: 0.8, ease: 'power1.inOut' }, 1.0)
  tl.to(p('surf-a'), { x: -110, duration: 0.7, ease: 'power2.out' }, 1.8)
  tl.fromTo(p('surf-b'), { x: 180, opacity: 0 }, { x: -80, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.6)
  tl.to(p('surf-b'), { x: 70, duration: 0.8, ease: 'power1.inOut' }, 1.4)
  tl.fromTo(p('surf-c'), { x: 80, opacity: 0 }, { x: -50, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.5)
  tl.to(p('surf-c'), { x: 40, duration: 0.8, ease: 'power1.inOut' }, 1.2)
  tl.to(p('swash'), { x: -30, duration: 0.8, ease: 'sine.inOut' }, 0.3)
  tl.to(p('swash'), { x: 20, duration: 0.8, ease: 'sine.inOut' }, 1.1)
  tl.to(p('swash'), { x: -20, duration: 0.7, ease: 'sine.inOut' }, 1.9)
}
</script>
