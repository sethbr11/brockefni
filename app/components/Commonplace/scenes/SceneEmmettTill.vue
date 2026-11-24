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
    />
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.18" />

    <!-- the view: a red prairie under gray, and the wind blowing across it -->
    <clipPath id="till-window"
      ><rect x="260" y="170" width="260" height="300"
    /></clipPath>
    <g clip-path="url(#till-window)">
      <rect x="260" y="170" width="260" height="300" :fill="c('stone-2')" />
      <path
        d="M 260 360 C 330 344 420 356 520 346 L 520 470 L 260 470 Z"
        :fill="c('brick')"
      />
      <path
        d="M 260 400 C 340 390 430 404 520 392 L 520 470 L 260 470 Z"
        :fill="c('red')"
        opacity="0.6"
      />
      <g
        data-part="wind"
        fill="none"
        :stroke="c('stone-3')"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.8"
      >
        <path
          v-for="(w, i) in wind"
          :key="i"
          :d="`M ${w[0]} ${w[1]} q 30 -10 60 0 q 30 10 60 0`"
        />
      </g>
      <path
        d="M 390 170 L 390 470 M 260 320 L 520 320"
        :stroke="c('wood-3')"
        stroke-width="10"
      />
    </g>
    <!-- a sheer curtain, stirring -->
    <g data-part="sheer" transform="translate(440 160)">
      <path
        d="M 0 0 L 90 0 C 80 100 100 200 76 320 L 0 320 Z"
        :fill="c('highlight')"
        opacity="0.35"
      />
    </g>

    <!-- the table, the empty chair drawn up to it, the cup of black coffee -->
    <g transform="translate(1040 800)">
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
      :x="820"
      :y="800"
      :width="260"
      :cloth="false"
      :items="false"
      top="wood-2"
    />
    <Tools
      part="cup"
      kind="cup"
      :x="820"
      :y="672"
      :scale="1.2"
      color="highlight"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, SceneStage, Table, Tools, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a plain kitchen chair, side on, feet on y = 0 */
const CHAIR =
  'M -36 0 L -32 -68 M 36 0 L 32 -68 M 36 -70 L 40 -180 M 40 -176 L 30 -180 M 38 -130 L 36 -134'
/** gusts of gray wind across the prairie */
const wind: [number, number][] = [
  [180, 220],
  [120, 280],
  [200, 330],
  [140, 390],
  [100, 250],
]

function build({ tl, p, establish, draw, sway }: SceneApi) {
  establish()

  // the steam rising off the black coffee, over and over
  for (const at of [0.1, 0.9, 1.7]) {
    tl.set(p('cup', 'steam'), { opacity: 0.7, y: 0 }, at)
    draw(`${p('cup', 'steam')} path`, at, 0.6)
    tl.to(
      p('cup', 'steam'),
      { y: -24, opacity: 0, duration: 0.7, ease: 'power1.out' },
      at + 0.4
    )
  }

  // the wind blowing gray across the red prairie
  tl.fromTo(p('wind'), { x: 0 }, { x: 360, duration: 2.4, ease: 'none' }, 0)

  // and the curtain stirring in the draught
  sway(p('sheer'), 0, 2.4, 6, 1.2)
}
</script>
