<!--
  The Dream of the Rood — "at midnight, when speech-bearers lay at rest" a sleeper lies abed; the walls of his
  room fall away to the night sky, and a wondrous tree is lifted into the air, wound in light (on lyft lædan,
  leohte bewunden). It flickers between treasure and blood ("hwilum mid wætan bestemed, hwilum mid since
  gegyrwed") and settles gold and jeweled, but bleeding from the side and the nail-wounds.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <radialGradient :id="haloId">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.42" />
        <stop offset="0.45" :stop-color="c('glow')" stop-opacity="0.2" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </radialGradient>
    </defs>

    <Backdrop variant="night-sky" time="night" />

    <!-- one soft light the cross hangs in (centred on the crossing) -->
    <g data-part="halo" data-pivot :transform="`translate(800 ${CROSSING})`">
      <circle r="360" :fill="`url(#${haloId})`" />
    </g>

    <!-- the Rood: gold-and-gems, with a blood-soaked twin it flickers into; it floats, not planted -->
    <Rood part="rood" :x="800" :y="FOOT" color="gold" glow />
    <Rood part="rood-red" :x="800" :y="FOOT" color="red" />
    <!-- blood from the right side (the cross's right, the viewer's left) and the nail-wounds of the hands -->
    <g
      data-part="blood"
      :transform="`translate(800 ${FOOT})`"
      :stroke="c('red')"
      stroke-width="13"
      stroke-linecap="round"
      fill="none"
    >
      <path
        v-for="(s, i) in streaks"
        :key="i"
        data-part="streak"
        :d="`M ${s[0]} ${s[1]} L ${s[0]} ${s[2]}`"
        pathLength="1"
      />
    </g>
    <g :transform="`translate(800 ${FOOT})`" :fill="c('red')">
      <circle
        v-for="(s, i) in streaks"
        :key="i"
        data-part="drip"
        data-pivot
        :cx="s[0]"
        :cy="s[2] + 12"
        r="11"
      />
    </g>

    <!-- the floor he sleeps on (drawn over the cross's foot while it rises out of the earth) -->
    <g>
      <rect x="-20" :y="GROUND" width="1640" height="140" :fill="c('night')" />
      <rect
        x="-20"
        :y="GROUND"
        width="1640"
        height="140"
        :fill="c('ink')"
        opacity="0.74"
      />
      <rect
        x="-20"
        :y="GROUND"
        width="1640"
        height="3"
        :fill="c('night-2')"
        opacity="0.55"
      />
    </g>

    <!-- his room: a timber wall whose window lets the real sky through; it fades as the dream opens -->
    <g data-part="room">
      <path
        :d="`M -20 -20 H 1620 V ${GROUND} H -20 Z ${WINDOW}`"
        fill-rule="evenodd"
        :fill="c('wood-2')"
      />
      <path
        v-for="x in 16"
        :key="x"
        :d="`M ${x * 100 - 40} 0 V ${GROUND}`"
        :stroke="c('wood-3')"
        stroke-width="6"
        opacity="0.45"
      />
      <path
        :d="`M -20 -20 H 1620 V ${GROUND} H -20 Z ${WINDOW}`"
        fill-rule="evenodd"
        :fill="c('ink')"
        opacity="0.55"
      />
      <rect x="-20" y="70" width="1640" height="34" :fill="c('wood-3')" />
      <!-- window frame + a crossed mullion -->
      <path
        :d="WINDOW"
        fill="none"
        :stroke="c('wood-3')"
        stroke-width="14"
        stroke-linejoin="round"
      />
      <path
        d="M 1250 80 V 340 M 1140 220 H 1360"
        :stroke="c('wood-3')"
        stroke-width="8"
      />
      <!-- moonlight falling in -->
      <path
        d="M 1140 340 L 1360 340 L 1140 784 L 780 784 Z"
        :fill="c('moon')"
        opacity="0.07"
      />
    </g>

    <!-- the bed: a low frame, straw tick, pillow -->
    <rect x="34" :y="GROUND - 44" width="350" height="26" rx="4" :fill="c('wood-3')" />
    <rect x="44" :y="GROUND - 20" width="16" height="20" :fill="c('wood-3')" />
    <rect x="358" :y="GROUND - 20" width="16" height="20" :fill="c('wood-3')" />
    <rect x="40" :y="BED - 6" width="338" height="34" rx="14" :fill="c('gold-2')" />
    <ellipse cx="96" :cy="BED - 4" rx="56" ry="20" :fill="c('cloth-c')" />

    <!-- the dreamer on his back -->
    <Figure
      part="dreamer"
      :x="370"
      :y="BED + 4"
      :scale="0.85"
      body="tunic"
      robe="cloth-b"
      legs="wood-3"
      hair="short"
      hair-color="hair"
      eyes="closed"
      :arm-l="0"
      :arm-r="0"
    />
    <!-- blanket over him from the chest down -->
    <path
      :d="`M 168 ${BED + 2} C 164 ${BED - 80} 200 ${BED - 94} 250 ${BED - 92} L 350 ${BED - 96} C 396 ${BED - 98} 402 ${BED - 40} 398 ${BED + 2} Z`"
      :fill="c('cloth-a')"
    />
    <path
      :d="`M 168 ${BED + 2} C 164 ${BED - 80} 200 ${BED - 94} 250 ${BED - 92}`"
      fill="none"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.25"
    />

    <g
      :fill="c('highlight')"
      class="cp-serif"
      font-size="40"
      font-style="italic"
    >
      <text data-part="zzz" x="130" y="600">z</text>
      <text data-part="zzz" x="162" y="564" font-size="30">z</text>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, Rood, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the floor line */
const GROUND = 784
/** top of the straw tick he lies on */
const BED = 740
/** the cross hangs in the air: its foot clears the title card (y ≈ 630) */
const FOOT = 610
/** where the beams cross (the Rood's crossbeam is 300 above its foot) */
const CROSSING = FOOT - 300
/** arched window, cut out of the wall around the backdrop's moon so the real sky shows through */
const WINDOW =
  'M 1140 340 V 180 Q 1140 92 1250 80 Q 1360 92 1360 180 V 340 Z'
/** blood streaks in Rood-local coords: [x, from y, to y] */
const streaks = [
  [-11, -262, -150], // the side
  [-132, -280, -236], // the right hand
  [132, -280, -248], // the left hand
]

const haloId = `cp-rood-halo-${useId()}`

function build({ tl, p, establish, exit, shake, draw }: SceneApi) {
  // flat on his back: rotated about the feet, then lifted so his side rests on the bed
  tl.set(p('dreamer', 'pose'), { rotation: -90, y: -78 }, 0)
  tl.set(p('rood'), { y: 1100, opacity: 0 }, 0)
  tl.set(p('rood-red'), { y: FOOT, opacity: 0 }, 0)
  tl.set(p('halo'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('drip'), { scale: 0 }, 0)

  establish()
  tl.from(
    p('zzz'),
    { y: '+=40', opacity: 0, duration: 0.5, stagger: 0.14, ease: 'power2.out' },
    0.05
  )

  // the walls fall away: the dream opens onto the night sky
  exit(p('zzz'), 0.55, 0.2)
  tl.to(p('room'), { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 0.55)
  tl.to(p('stars'), { opacity: 0.4, duration: 0.25, yoyo: true, repeat: 3 }, 0.8)

  // a tree lifted into the air, wound in light
  tl.to(p('rood'), { y: FOOT, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0.7)
  tl.to(p('halo'), { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.85)
  tl.to(p('rood', 'rays'), { rotation: 60, duration: 3, ease: 'none' }, 0.85)

  // hwilum … hwilum: at times soaked with blood, at times adorned with treasure
  const flash = (at: number, on: boolean) =>
    tl.to(p('rood-red'), { opacity: on ? 0.95 : 0, duration: 0.07, ease: 'none' }, at)
  flash(1.62, true)
  shake(1.62, 5, 0.25)
  flash(1.8, false)
  flash(1.94, true)
  flash(2.08, false)

  // it settles gold, and bleeds
  draw(p('streak'), 2.1, 0.32)
  tl.to(
    p('drip'),
    { scale: 1, duration: 0.2, stagger: 0.06, ease: 'back.out(2)' },
    2.36
  )
}
</script>
