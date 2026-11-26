<!--
  The Last Quatrain of the Ballad of Emmett Till (Brooks) — objects only, by design. "She sits in a
  red room, / drinking black coffee." A red room, a cup of black coffee steaming on a small table,
  the chair pulled up to it; through the window, "Chaos in windy grays / through a red prairie."
  Nothing moves but the steam, the curtain, and the wind outside.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="day"
      wall="red"
      curtain="cloth-d"
      parlor-window="left"
    >
      <!-- the view: chaos in windy grays through a prairie of dry, rust-gold grass -->
      <template #view>
        <rect x="260" y="170" width="260" height="300" :fill="c('stone-2')" />
        <path
          d="M 260 250 C 320 230 380 260 440 238 C 480 226 500 236 520 230 L 520 170 L 260 170 Z"
          :fill="c('stone')"
          opacity="0.7"
        />
        <path
          d="M 260 370 C 330 356 420 366 520 356 L 520 470 L 260 470 Z"
          :fill="c('autumn')"
        />
        <path
          d="M 260 410 C 340 400 430 414 520 402 L 520 470 L 260 470 Z"
          :fill="c('autumn-2')"
        />
        <g
          data-part="grass"
          :stroke="c('autumn-2')"
          stroke-width="4"
          stroke-linecap="round"
        >
          <path v-for="x in grass" :key="x" :d="`M ${x} 372 l 8 -18`" />
        </g>
        <g
          data-part="wind"
          fill="none"
          :stroke="c('stone-3')"
          stroke-width="5"
          stroke-linecap="round"
          opacity="0.85"
        >
          <path
            v-for="(w, i) in wind"
            :key="i"
            :d="`M ${w[0]} ${w[1]} q 30 -10 60 0 q 30 10 60 0`"
          />
        </g>
      </template>
    </Backdrop>
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.18" />

    <!-- a lace sheer drawn across half the window, lifting in the draught -->
    <g data-part="sheer" transform="translate(298 146)">
      <path
        d="M 0 0 L 92 0 C 96 110 88 220 98 330 L 0 330 Z"
        :fill="c('paper')"
        opacity="0.55"
      />
      <path
        d="M 22 4 C 26 110 20 220 26 328 M 46 4 C 50 110 44 220 52 328 M 70 4 C 74 110 68 220 78 328"
        fill="none"
        :stroke="c('stone')"
        stroke-width="3"
        opacity="0.6"
      />
      <path
        d="M 0 316 L 98 316"
        :stroke="c('paper')"
        stroke-width="8"
        stroke-dasharray="6 6"
        opacity="0.8"
      />
    </g>

    <!-- the table, the empty chair drawn up to it, the cup of black coffee -->
    <g transform="translate(1290 800) scale(1.45)">
      <path
        :d="CHAIR"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="9"
        stroke-linecap="round"
      />
      <rect x="-40" y="-74" width="84" height="12" rx="4" :fill="c('wood-2')" />
    </g>
    <Table
      :x="970"
      :y="800"
      :scale="1.45"
      :width="260"
      :cloth="false"
      :items="false"
      top="wood-2"
    />
    <Tools
      part="cup"
      kind="cup"
      :x="970"
      :y="612"
      :scale="0.95"
      color="highlight"
    />
    <!-- the steam off the coffee: three endless wavy wisps scrolling upward under a fixed fade
         (the kit cup's own steam is hidden in build), so it rises without ever resetting -->
    <defs>
      <linearGradient
        :id="steamFadeId"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="0"
        x2="0"
        y2="-112"
      >
        <stop offset="0" :stop-color="c('ink')" stop-opacity="0" />
        <stop offset="0.14" :stop-color="c('ink')" stop-opacity="1" />
        <stop offset="0.5" :stop-color="c('ink')" stop-opacity="0.75" />
        <stop offset="1" :stop-color="c('ink')" stop-opacity="0" />
      </linearGradient>
      <mask :id="steamMaskId" style="mask-type: alpha">
        <rect
          x="-50"
          y="-112"
          width="100"
          height="114"
          :fill="`url(#${steamFadeId})`"
        />
      </mask>
    </defs>
    <g transform="translate(970 548)" :mask="`url(#${steamMaskId})`">
      <g
        v-for="(w, i) in WISPS"
        :key="i"
        :data-part="`steam-${i}`"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4.5"
        stroke-linecap="round"
        opacity="0.6"
      >
        <path data-part="drift" :d="wisp(w)" />
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Backdrop, SceneStage, Table, Tools, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a plain kitchen chair, side on, feet on y = 0 */
const CHAIR =
  'M -36 0 L -32 -68 M 36 0 L 32 -68 M 36 -70 L 40 -180 M 40 -176 L 30 -180 M 38 -130 L 36 -134'
const steamFadeId = `cp-till-steam-fade-${useId()}`
const steamMaskId = `cp-till-steam-mask-${useId()}`
/** each wisp: x offset over the cup, sway amplitude, wavelength, seconds to rise one wavelength */
const WISPS = [
  { x: -16, a: 7, len: 80, period: 2.2 },
  { x: 0, a: -8, len: 92, period: 2.5 },
  { x: 16, a: 6, len: 74, period: 2.0 },
]
/**
 * A wavy vertical line, periodic in y with period `len`, long enough that scrolling it up by
 * one wavelength always fills the masked window (y 2 … -112): seamless when the loop restarts.
 */
function wisp({ x, a, len }: (typeof WISPS)[number]) {
  const h = len / 2
  let y = len + 4
  let d = `M ${x} ${y}`
  for (let k = 0; y > -116; k++) {
    const s = k % 2 ? -a : a
    d += ` C ${x + s} ${y - h * 0.36} ${x + s} ${y - h * 0.64} ${x} ${y - h}`
    y -= h
  }
  return d
}
/** gusts of gray wind across the prairie */
const grass = [270, 300, 330, 362, 396, 428, 460, 494]
const wind: [number, number][] = [
  [180, 220],
  [120, 280],
  [200, 330],
  [140, 390],
  [100, 250],
]

function build({ tl, p, establish, fall }: SceneApi) {
  establish()

  // the steam rising off the black coffee, on and on (ambient: runs to the end of the scene)
  tl.set(p('cup', 'steam'), { opacity: 0 }, 0)
  WISPS.forEach((w, i) => fall(p(`steam-${i}`), 0, undefined, w.period, -w.len))

  // the wind blowing gray across the red prairie
  tl.fromTo(p('wind'), { x: 0 }, { x: 360, duration: 2.4, ease: 'none' }, 0)

  // and the curtain stirring in the draught
  tl.to(
    p('sheer'),
    {
      skewX: -7,
      duration: 0.6,
      yoyo: true,
      repeat: 3,
      ease: 'sine.inOut',
      transformOrigin: '50% 0%',
    },
    0
  )
  tl.to(
    p('grass'),
    {
      skewX: 14,
      duration: 0.3,
      yoyo: true,
      repeat: 7,
      ease: 'sine.inOut',
      transformOrigin: '50% 100%',
    },
    0
  )
}
</script>
