<!--
  Butler, Gender Trouble — a 1920s dance studio. Two pupils follow painted footprints, each a
  different pattern, round and round to the gramophone; with every repetition the prints wear
  deeper, until they look as if they had always been there. Then one dancer misses a step,
  improvises, and a new path of prints appears under her feet, while the old paint wears away to
  bare floorboards. Gender as repeated, stylised acts, with no original underneath.
-->
<template>
  <SceneStage :build="build">
    <!-- the studio: pale wall, tall windows, a barre; a deep floor of boards -->
    <rect x="0" y="0" width="1600" height="440" :fill="c('cloth-c')" />
    <path :d="wallStripes" :stroke="c('ink')" stroke-width="8" opacity="0.05" />
    <g v-for="wx in [330, 1270]" :key="wx" :transform="`translate(${wx} 0)`">
      <rect x="-110" y="50" width="220" height="330" :fill="c('wood-3')" />
      <rect class="cp-day" x="-96" y="64" width="192" height="302" :fill="c('sky')" />
      <rect class="cp-night" x="-96" y="64" width="192" height="302" :fill="c('night')" />
      <path
        d="M -96 300 C -40 280 30 290 96 270 L 96 366 L -96 366 Z"
        :fill="c('far')"
      />
      <path
        d="M 0 64 L 0 366 M -96 165 L 96 165 M -96 266 L 96 266"
        :stroke="c('wood-3')"
        stroke-width="8"
      />
      <rect x="-122" y="376" width="244" height="14" :fill="c('wood-2')" />
    </g>
    <!-- the barre, on brackets -->
    <rect x="40" y="294" width="1520" height="10" rx="5" :fill="c('wood')" />
    <rect
      v-for="bx in [80, 560, 800, 1040, 1520]"
      :key="bx"
      :x="bx - 4"
      y="300"
      width="8"
      height="26"
      :fill="c('metal-2')"
    />
    <rect x="0" y="424" width="1600" height="18" :fill="c('wood-3')" />
    <!-- floor -->
    <rect x="0" y="440" width="1600" height="460" :fill="c('wood-2')" />
    <path :d="boards" :stroke="c('ink')" stroke-width="3" opacity="0.16" fill="none" />

    <!-- gramophone on a side table -->
    <KitPlace :x="190" :y="500" :scale="0.6">
      <rect x="-70" y="-150" width="140" height="14" :fill="c('wood')" />
      <rect x="-60" y="-136" width="10" height="136" :fill="c('wood')" />
      <rect x="50" y="-136" width="10" height="136" :fill="c('wood')" />
      <rect x="-50" y="-210" width="100" height="60" rx="4" :fill="c('wood-3')" />
      <ellipse cx="0" cy="-212" rx="44" ry="8" :fill="c('ink')" />
      <path d="M 20 -214 L 30 -280" :stroke="c('metal')" stroke-width="7" />
      <path d="M 30 -280 C 40 -320 60 -360 110 -380 L 140 -300 C 90 -300 60 -290 34 -276 Z" :fill="c('gold')" />
      <ellipse cx="125" cy="-340" rx="18" ry="42" transform="rotate(-25 125 -340)" :fill="c('gold-2')" />
      <SoundRings part="music" :x="150" :y="-350" :direction="70" :spread="80" :rings="3" :radius="40" :width="8" color="gold" />
    </KitPlace>

    <!-- bentwood chairs by the wall for waiting pupils -->
    <g v-for="cx in [1130, 1420]" :key="cx" :transform="`translate(${cx} 470) scale(0.55)`">
      <path d="M -30 0 L -26 -100 M 30 0 L 26 -100 M -26 -100 L 26 -100" :stroke="c('wood-3')" stroke-width="8" fill="none" />
      <path d="M -24 -100 L -22 -190 Q 0 -214 22 -190 L 24 -100" :stroke="c('wood-3')" stroke-width="8" fill="none" />
      <ellipse cx="0" cy="-100" rx="36" ry="10" :fill="c('wood-3')" />
    </g>

    <!-- the painted footprints: two patterns, then the new path -->
    <g v-for="(pt, i) in pathA" :key="`a${i}`" :data-part="`pa-${i}`">
      <Prints :x="pt[0]" :y="pt[1]" :angle="dir(pathA, i, true)" color="cloth-a" />
    </g>
    <g v-for="(pt, i) in pathB" :key="`b${i}`" :data-part="`pb-${i}`">
      <Prints :x="pt[0]" :y="pt[1]" :angle="dir(pathB, i, true)" color="cloth-b" />
    </g>
    <g v-for="(pt, i) in pathN" :key="`n${i}`" :data-part="`pn-${i}`">
      <Prints :x="pt[0]" :y="pt[1]" :angle="dir(pathN, i)" color="gold" glow />
    </g>

    <!-- the pupils -->
    <Figure
      part="man"
      :x="pathB[0]![0]"
      :y="pathB[0]![1]"
      :scale="persp(pathB[0]![1])"
      body="suit"
      robe="cloth-b"
      trim="ink"
      legs="cloth-b"
      hair="short"
      hair-color="wood-3"
      :arm-l="30"
      :arm-r="-30"
      :look="-0.3"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="woman"
      :x="pathA[0]![0]"
      :y="pathA[0]![1]"
      :scale="persp(pathA[0]![1])"
      body="dress"
      robe="cloth-a"
      hair="short"
      hair-color="hair"
      :arm-l="30"
      :arm-r="-30"
      :look="0.3"
      mood="neutral"
      :mood-to="['alarmed', 'happy']"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'
// prettier-ignore
import {
  Figure,  KitPlace,  SceneStage,  SoundRings,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** perspective: a figure's scale at floor depth y (vanishing line y 100; 1 at y 800) */
const persp = (y: number) => Math.round(((y - 100) / 700) * 1000) / 1000

/** box step (her), zigzag (his), and the path she improvises */
const pathA: [number, number][] = [
  [470, 560],
  [580, 540],
  [600, 610],
  [490, 625],
]
const pathB: [number, number][] = [
  [1010, 545],
  [1120, 570],
  [1020, 600],
  [1130, 630],
]
const pathN: [number, number][] = [
  [650, 585],
  [740, 545],
  [830, 565],
]

const wallStripes = Array.from(
  { length: 40 },
  (_, i) => `M ${i * 40 + 20} 0 L ${i * 40 + 20} 424`
).join(' ')
/** floorboards converging toward (800, 100), plus a few butt joints */
const boards = [
  ...Array.from({ length: 23 }, (_, i) => {
    const xb = -1400 + i * 200
    const xt = Math.round(800 + (xb - 800) * 0.425)
    return `M ${xt} 440 L ${xb} 900`
  }),
  'M 0 520 L 1600 520 M 0 640 L 1600 640 M 0 790 L 1600 790',
].join(' ')

/** a pair of painted shoe prints at floor point (x, y), sized by depth */
/** heading of print i along a path (toward the next print; the last keeps the previous heading),
 *  in floor-plane degrees: 0 = straight away from the viewer, 90 = to the right */
const FLOOR_SQUASH = 0.6
const dir = (path: [number, number][], i: number, loop = false) => {
  const last = i === path.length - 1
  const a = path[last && !loop ? i - 1 : i]!
  const b = path[last ? (loop ? 0 : i) : i + 1]!
  const deg = (Math.atan2(b[0] - a[0], -(b[1] - a[1]) / FLOOR_SQUASH) * 180) / Math.PI
  return Math.round(deg)
}

/**
 * A pair of painted shoe prints, like a dance-step diagram: each print is a sole (rounded toe,
 * narrowing at the instep) and a separate heel behind it, left and right side by side, turned
 * to `angle` and laid flat on the floor (squashed for perspective), sized by depth.
 */
const Prints = defineComponent({
  props: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    angle: { type: Number, default: 0 },
    color: { type: String, required: true },
    glow: { type: Boolean, default: false },
  },
  setup(props) {
    /** one shoe, toe toward -y; side -1 = left foot, 1 = right (the inner edge is straighter) */
    const shoe = (side: number) => {
      const o = side * 15
      const inner = -side
      const sole =
        `M ${o} -34 ` +
        `C ${o + 9} -34 ${o + 12} -24 ${o + 11} -14 ` +
        `C ${o + 10} -6 ${o + 6 * (side > 0 ? 0.6 : 1)} -1 ${o + 5} 2 ` +
        `L ${o - 5} 2 ` +
        `C ${o - 6 * (side > 0 ? 1 : 0.6)} -1 ${o - 10} -6 ${o - 11} -14 ` +
        `C ${o - 12} -24 ${o - 9} -34 ${o} -34 Z`
      const heel = `M ${o - 6 + inner} 8 L ${o + 6 + inner} 8 Q ${o + 7 + inner} 20 ${o + inner} 20 Q ${o - 7 + inner} 20 ${o - 6 + inner} 8 Z`
      return `${sole} ${heel}`
    }
    const d = `${shoe(-1)} ${shoe(1)}`
    return () => {
      const s = Math.round(persp(props.y) * 1.6 * 1000) / 1000
      return h(
        'g',
        {
          transform: `translate(${props.x} ${props.y - 6 * s}) scale(${s} ${s * FLOOR_SQUASH}) rotate(${props.angle})`,
        },
        [
          // fresh paint: a thin bright edge instead of a halo, so the prints keep their shape
          props.glow
            ? h('path', { d, fill: 'none', stroke: c('highlight'), 'stroke-width': 5, opacity: 0.7 })
            : null,
          h('path', { class: 'paint', d, fill: c(props.color), opacity: props.glow ? 1 : 0.5 }),
          h('path', { class: 'worn', d, fill: c('ink'), opacity: 0 }),
        ]
      )
    }
  },
})

function build({ tl, p, establish, blink, turn, ripple }: SceneApi) {
  establish()
  ripple(p('music'), 0.1, { stagger: 0.25, dur: 0.9, grow: 2.2 })

  /** one dance step: a little hop to a print, scaled for depth */
  const step = (
    who: string,
    from: [number, number],
    to: [number, number],
    base: number,
    at: number,
    dur = 0.16
  ) => {
    tl.to(
      p(who),
      { x: to[0], y: to[1], scale: persp(to[1]) / base, duration: dur, ease: 'sine.inOut' },
      at
    )
    tl.to(p(who, 'pose'), { y: -14, duration: dur / 2, yoyo: true, repeat: 1, ease: 'sine.out' }, at)
    void from
  }
  /** each landing wears that print a little deeper */
  const wear = (part: string, at: number, k: number) => {
    tl.to(`${p(part)} .paint`, { opacity: Math.min(1, 0.45 + k * 0.2), duration: 0.1 }, at)
    tl.to(`${p(part)} .worn`, { opacity: Math.min(0.35, k * 0.1), duration: 0.1 }, at)
  }

  const baseA = persp(pathA[0]![1])
  const baseB = persp(pathB[0]![1])
  const T = 0.17
  // round and round: two full circuits each, the prints deepening every time
  for (let n = 1; n <= 8; n++) {
    const at = 0.25 + (n - 1) * T
    const lap = Math.ceil(n / 4)
    const iA = n % 4
    const iB = n % 4
    step('man', pathB[(n - 1) % 4]!, pathB[iB]!, baseB, at)
    wear(`pb-${iB}`, at + T - 0.02, lap + (iB === 0 ? 0.5 : 0))
    if (n <= 6) {
      step('woman', pathA[(n - 1) % 4]!, pathA[iA]!, baseA, at)
      wear(`pa-${iA}`, at + T - 0.02, lap + (iA === 0 ? 0.5 : 0))
    }
    // arms swing with the step
    turn(p('man', 'arm-l'), at, n % 2 ? 50 : 25, T)
    turn(p('man', 'arm-r'), at, n % 2 ? -25 : -50, T)
    if (n <= 6) {
      turn(p('woman', 'arm-l'), at, n % 2 ? 50 : 25, T)
      turn(p('woman', 'arm-r'), at, n % 2 ? -25 : -50, T)
    }
  }
  // a third lap of wear: the prints now look as if they had always been there
  wear('pb-0', 1.62, 3)
  wear('pb-1', 1.62, 3)
  wear('pa-0', 1.3, 3)
  wear('pa-1', 1.3, 3)

  // on her next step she misses the print…
  const miss: [number, number] = [655, 575]
  const tAt = 0.25 + 6 * T
  tl.to(p('woman'), { x: miss[0], y: miss[1], scale: persp(miss[1]) / baseA, duration: 0.2, ease: 'power1.out' }, tAt)
  tl.to(p('woman', 'pose'), { rotation: 12, duration: 0.12, ease: 'power2.out' }, tAt + 0.1)
  tl.to(p('woman', 'pose'), { rotation: -4, duration: 0.14 }, tAt + 0.22)
  tl.to(p('woman', 'face'), { opacity: 0, duration: 0.08 }, tAt + 0.1)
  tl.to(p('woman', 'face-alt'), { opacity: 1, duration: 0.08 }, tAt + 0.1)
  turn(p('woman', 'arm-l'), tAt + 0.1, 110, 0.12)
  turn(p('woman', 'arm-r'), tAt + 0.1, -110, 0.12)
  tl.fromTo(p('pn-0'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, tAt + 0.18)

  // …and improvises: a turn and two new steps, each leaving a fresh print
  const iAt = tAt + 0.4
  tl.to(p('woman', 'pose'), { rotation: 0, duration: 0.1 }, iAt)
  tl.to(p('woman', 'face-alt'), { opacity: 0, duration: 0.1 }, iAt)
  tl.to(p('woman', 'face-alt-2'), { opacity: 1, duration: 0.1 }, iAt)
  tl.to(p('woman', 'pose'), { scaleX: -1, duration: 0.12, yoyo: true, repeat: 1, ease: 'sine.inOut' }, iAt)
  step('woman', miss, pathN[1]!, baseA, iAt + 0.24, 0.2)
  tl.fromTo(p('pn-1'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, iAt + 0.42)
  step('woman', pathN[1]!, pathN[2]!, baseA, iAt + 0.46, 0.2)
  tl.fromTo(p('pn-2'), { opacity: 0 }, { opacity: 1, duration: 0.2 }, iAt + 0.64)
  turn(p('woman', 'arm-l'), iAt + 0.46, 150, 0.25, 'back.out(1.6)')
  turn(p('woman', 'arm-r'), iAt + 0.46, -150, 0.25, 'back.out(1.6)')

  // her old prints wear away: under the paint, only bare boards
  pathA.forEach((_, i) =>
    tl.to(`${p(`pa-${i}`)} path`, { opacity: 0, duration: 0.45, ease: 'power1.in' }, iAt + 0.3 + i * 0.05)
  )

  // her partner stops and turns to watch
  const sAt = 0.25 + 8 * T
  turn(p('man', 'arm-l'), sAt, 20, 0.2)
  turn(p('man', 'arm-r'), sAt, -20, 0.2)
  tl.to(p('man', 'eyes'), { x: -14, duration: 0.2 }, sAt)
  tl.to(p('man', 'face'), { opacity: 0, duration: 0.12 }, sAt + 0.25)
  tl.to(p('man', 'face-alt'), { opacity: 1, duration: 0.12 }, sAt + 0.25)
  blink('man', sAt + 0.45)
}
</script>
