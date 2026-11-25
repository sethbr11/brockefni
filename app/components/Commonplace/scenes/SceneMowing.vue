<!--
  Mowing — "There was never a sound beside the wood but one, / And that was my long scythe
  whispering to the ground." Frost swings his scythe through the tall grass; a swath falls,
  pale orchises with it, and a bright green snake slips away.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" />
    <!-- the farm across the valley, and an old wall along the hill -->
    <Farmhouse kind="house" :x="230" :y="640" :scale="0.38" />
    <Farmhouse kind="barn" :x="390" :y="645" :scale="0.36" />
    <Tree kind="round" :x="1450" :y="730" :scale="0.9" />
    <Tree kind="round" :x="80" :y="690" :scale="0.45" />

    <!-- the mown side: stubble and windrows of cut hay drying in the sun -->
    <Meadow :x="0" :y="770" :width="700" :depth="130" grass="short" :seed="7" />
    <path :d="windrow(790)" :fill="c('green-5')" />
    <path
      :d="windrow(790)"
      :fill="c('gold')"
      opacity="0.35"
      transform="translate(0 -5)"
    />
    <path :d="windrow(846)" :fill="c('green-5')" />
    <path
      :d="windrow(846)"
      :fill="c('gold')"
      opacity="0.35"
      transform="translate(0 -5)"
    />

    <!-- the standing meadow ahead of the scythe -->
    <Meadow :x="640" :y="770" :width="960" :depth="130" flowers :seed="9" />
    <path data-part="swath-mass" :d="uncut(650, 1000)" :fill="c('near')" />
    <path :d="uncut(990, 1620)" :fill="c('near')" />

    <!-- standing grass -->
    <g
      v-for="(b, i) in blades"
      :key="i"
      :data-part="b.cut ? 'cut' : 'stand'"
      data-pivot
      :transform="`translate(${b.x} ${b.y})`"
    >
      <path
        :d="`M -7 0 C -6 ${-b.h * 0.6} -2 ${-b.h * 0.9} ${b.lean} ${-b.h} C 2 ${-b.h * 0.9} 6 ${-b.h * 0.6} 7 0 Z`"
        :fill="c(b.col)"
      />
      <circle
        v-if="b.flower"
        :cx="b.lean"
        :cy="-b.h"
        r="9"
        :fill="c(b.flower)"
      />
    </g>

    <!-- Frost, drawn over the standing grass so his scythe stays in view as it cuts -->
    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="560"
      :y="800"
      :scale="0.9"
      :look="0.8"
      :arm-r="20"
      :arm-l="-10"
    >
      <template #hand-r>
        <!-- the scythe, side-on: a long snath with its two grips, running from his hand down to
             the ground ahead of him; the blade lies flat along the ground, reaching forward into
             the grass (build() keeps its tip on the ground and the blade level through the swing) -->
        <g data-part="scythe" data-pivot :transform="`rotate(${SNATH.rest})`">
          <path
            :d="`M 0 50 C 4 -60 -4 -140 0 ${-SNATH.len}`"
            fill="none"
            :stroke="c('wood')"
            stroke-width="10"
            stroke-linecap="round"
          />
          <path
            d="M 0 -96 L 26 -104"
            :stroke="c('wood')"
            stroke-width="9"
            stroke-linecap="round"
          />
          <g
            data-part="blade"
            data-pivot
            :transform="`translate(0 ${-SNATH.len}) rotate(${SNATH.blade})`"
          >
            <!-- mirrored so the blade reaches forward, edge leading into the grass -->
            <g transform="scale(-1 1)">
              <path
                d="M 6 -7 C -40 -20 -110 -20 -168 -6 C -110 -8 -40 -2 6 9 Z"
                :fill="c('metal')"
                :stroke="c('ink')"
                stroke-width="2"
                stroke-opacity="0.35"
                stroke-linejoin="round"
              />
              <path
                d="M 4 -5 C -40 -16 -110 -16 -160 -6 C -110 -11 -40 -9 4 0 Z"
                :fill="c('highlight')"
                opacity="0.6"
              />
              <rect
                x="-4"
                y="-10"
                width="14"
                height="20"
                rx="3"
                :fill="c('ink')"
              />
            </g>
          </g>
        </g>
      </template>
    </Figure>

    <!-- the scythe's whisper -->
    <path
      data-part="swish"
      pathLength="1"
      d="M 640 760 C 720 820 860 830 960 780"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="8"
      stroke-linecap="round"
      opacity="0.8"
    />
    <!-- the bright green snake, slithering flat along the ground -->
    <KitPlace part="snake" :x="760" :y="852">
      <g data-part="wave" data-pivot>
        <path
          :d="snakeBody"
          fill="none"
          :stroke="c('green-2')"
          stroke-width="22"
          stroke-linecap="round"
        />
        <path
          :d="snakeBody"
          fill="none"
          :stroke="c('green-3')"
          stroke-width="15"
          stroke-linecap="round"
        />
      </g>
      <ellipse
        cx="226"
        cy="0"
        rx="22"
        ry="14"
        :fill="c('green-3')"
        :stroke="c('green-2')"
        stroke-width="3"
      />
      <circle cx="236" cy="-5" r="3.5" :fill="c('ink')" />
      <path
        d="M 248 2 L 266 0 M 258 1 L 266 6"
        :stroke="c('red')"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Farmhouse,
  Figure,
  KitPlace,
  Meadow,
  SceneStage,
  Tree,
  c,
  cast,
  type SceneApi,
} from './kit'
import { rng } from './kit/util'

defineProps<{ period: string; title: string; initial?: string }>()

/** the scythe's snath: length from the hand to the blade, its angle in the hand at rest, and the
 * blade's counter-rotation at rest (= −(arm + snath + lean), so the blade lies level) */
const SNATH = { len: 240, rest: 92, blade: -112 }

/**
 * Snath and blade angles through each move, sampled so the snath's tip stays on the ground
 * (tip y = hand y − len·cos θ, θ = arm + snath + lean) and the blade stays level (blade = −θ).
 * Computed for the arm / lean tweens in build(); `dur` is each sample's share of the move.
 */
const STROKE = {
  windup: {
    dur: 0.08,
    scythe: [91.5, 90.1, 87.9, 86.5, 86],
    blade: [-112.3, -113, -114, -114.7, -115],
  },
  swing: {
    dur: 0.075,
    scythe: [113.6, 136.2, 151.5, 159.7, 162.8, 163.3],
    blade: [-110.5, -111.7, -114, -115.5, -116.2, -116.3],
  },
  back: {
    dur: 0.1,
    scythe: [154.5, 133, 109.6, 93.4, 87.9],
    blade: [-114.4, -110.9, -109.7, -111.6, -112.9],
  },
}
const frames = (k: keyof typeof STROKE, which: 'scythe' | 'blade') =>
  STROKE[k][which].map((rotation) => ({
    rotation,
    duration: STROKE[k].dur,
    ease: 'none',
  }))

/** a flat S-wave, tail at 0, ending at the head (x ≈ 210) */
const snakeBody =
  'M 0 0 C 18 -16 36 -16 54 0 S 90 16 108 0 S 144 -16 162 0 S 192 12 208 0'

/** a lumpy row of raked hay from the left edge to the mower */
function windrow(y: number) {
  let d = `M -20 ${y}`
  for (let x = -20; x < 600; x += 40)
    d += ` Q ${x + 20} ${y - 22 - ((x * 7) % 9)} ${x + 40} ${y}`
  return d + ` L 600 ${y + 10} L -20 ${y + 10} Z`
}
/** the dense standing grass behind the front blades: a spiky silhouette */
function uncut(x0: number, x1: number) {
  let d = `M ${x0} 810`
  for (let x = x0, i = Math.round(x0 / 18); x < x1; x += 18, i++) {
    const h = 120 + ((i * 53) % 50)
    d += ` L ${x + 9} ${800 - h} L ${x + 18} ${800 - h * 0.55}`
  }
  return d + ` L ${x1} 820 L ${x0} 820 Z`
}

const r = rng(14)
const blades = Array.from({ length: 70 }, (_, i) => {
  const x = 660 + i * 13 + r() * 8
  return {
    x,
    y: 800 + r() * 30,
    h: 130 + r() * 70,
    lean: (r() - 0.5) * 20,
    col: r() > 0.5 ? 'mid' : 'green-5',
    flower: r() > 0.88 ? (r() > 0.5 ? 'cloth-d' : 'highlight') : undefined,
    cut: x < 1000,
  }
})

function build({ tl, p, establish, sway, draw, turn }: SceneApi) {
  tl.set(p('swish'), { opacity: 0 }, 0)
  establish()
  sway(p('stand'), 0, undefined, 4, 1.4)

  // wind up…
  turn(p('frost', 'arm-r'), 0.3, 35, 0.4, 'power2.inOut')
  tl.to(
    p('frost', 'pose'),
    { rotation: -6, duration: 0.4, ease: 'power2.inOut' },
    0.3
  )
  tl.to(p('frost', 'scythe'), { keyframes: frames('windup', 'scythe') }, 0.3)
  tl.to(p('frost', 'blade'), { keyframes: frames('windup', 'blade') }, 0.3)

  // …and the long swing: the scythe whispers through the grass
  turn(p('frost', 'arm-r'), 0.75, -55, 0.45, 'power3.out')
  tl.to(
    p('frost', 'pose'),
    { rotation: 8, duration: 0.45, ease: 'power3.out' },
    0.75
  )
  tl.to(p('frost', 'scythe'), { keyframes: frames('swing', 'scythe') }, 0.75)
  tl.to(p('frost', 'blade'), { keyframes: frames('swing', 'blade') }, 0.75)
  tl.to(p('swish'), { opacity: 0.8, duration: 0.05 }, 0.75)
  draw(p('swish'), 0.75, 0.4)
  tl.to(p('swish'), { opacity: 0, duration: 0.3 }, 1.2)
  tl.to(
    p('cut'),
    { rotation: 82, duration: 0.3, stagger: 0.012, ease: 'power2.in' },
    0.85
  )
  tl.to(
    p('swath-mass'),
    {
      scaleY: 0.15,
      transformOrigin: '50% 100%',
      duration: 0.4,
      ease: 'power2.in',
    },
    0.88
  )

  // a bright green snake darts out of the cut grass and slithers off
  tl.from(p('snake'), { opacity: 0, x: '-=60', duration: 0.25 }, 1.15)
  tl.fromTo(
    p('snake', 'wave'),
    { scaleY: 1 },
    { scaleY: -1, duration: 0.14, yoyo: true, repeat: 8, ease: 'sine.inOut' },
    1.15
  )
  tl.to(p('snake'), { x: 1330, duration: 1.3, ease: 'power1.in' }, 1.2)

  // Frost steps forward into the new swath, ready for the next stroke
  turn(p('frost', 'arm-r'), 1.8, 25, 0.5, 'power1.inOut')
  tl.to(
    p('frost', 'pose'),
    { rotation: 0, duration: 0.5, ease: 'power1.inOut' },
    1.8
  )
  tl.to(p('frost', 'scythe'), { keyframes: frames('back', 'scythe') }, 1.8)
  tl.to(p('frost', 'blade'), { keyframes: frames('back', 'blade') }, 1.8)
  tl.to(p('frost'), { x: '+=120', duration: 0.6, ease: 'power1.inOut' }, 1.9)
}
</script>
