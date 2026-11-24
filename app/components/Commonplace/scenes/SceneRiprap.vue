<!--
  Riprap (Snyder) — "Lay down these words / Before your mind like rocks." High in the Sierra, a
  1950s trail-crew worker sets granite cobbles one by one into the trail, his pack horse waiting
  behind him; far off on a cloudy peak, a little robed hermit (Han-shan, Cold Mountain) laughs.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="mountains" time="day" />

    <!-- Cold Mountain: the hermit laughing among the clouds on the far peak -->
    <Figure
      part="hermit"
      body="robe"
      robe="stone-3"
      hair="long"
      hair-color="metal"
      beard
      beard-color="metal"
      :x="520"
      :y="214"
      :scale="0.2"
      mood="happy"
    />
    <g data-part="mist" :fill="c('highlight')" opacity="0.85">
      <ellipse cx="460" cy="222" rx="70" ry="16" />
      <ellipse cx="590" cy="214" rx="60" ry="14" />
    </g>

    <!-- the pack horse waiting -->
    <Horse
      part="horse"
      :x="1300"
      :y="800"
      :scale="0.62"
      coat="wood-2"
      mane="ink"
      saddle="cloth-d"
    />
    <g transform="translate(1300 800) scale(0.62)" :fill="c('cloth-a')">
      <rect x="-90" y="-330" width="80" height="70" rx="10" />
      <rect x="10" y="-330" width="80" height="70" rx="10" />
    </g>

    <!-- the trail of cobbles; the last three are still to be set -->
    <path
      d="M 0 812 C 300 800 700 806 1600 798"
      fill="none"
      :stroke="c('stone-2')"
      stroke-width="34"
      opacity="0.5"
    />
    <ellipse
      v-for="(s, i) in stones"
      :key="i"
      :data-part="`stone-${i}`"
      :cx="s[0]"
      cy="806"
      :rx="s[1]"
      ry="16"
      :fill="c(i % 2 ? 'stone-3' : 'stone-2')"
      :stroke="c('ink')"
      stroke-width="3"
    />

    <!-- the trail worker -->
    <Figure
      part="worker"
      body="coat"
      robe="cloth-b"
      shirt="cloth-b"
      trim="wood-2"
      legs="metal-2"
      hair="short"
      hair-color="hair"
      hat="brim"
      hat-color="wood"
      :x="760"
      :y="800"
      :scale="0.85"
      :look="0.4"
      :arm-l="20"
      :arm-r="-20"
      mood="neutral"
      mood-to="happy"
    />
    <!-- the cobble he carries -->
    <ellipse
      data-part="carry"
      cx="840"
      cy="640"
      rx="34"
      ry="18"
      :fill="c('stone-3')"
      :stroke="c('ink')"
      stroke-width="3"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, Horse, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [cx, rx]: set stones up to the worker, then three more to lay */
const stones: [number, number][] = [
  [120, 40],
  [210, 34],
  [290, 38],
  [380, 36],
  [470, 40],
  [560, 34],
  [650, 38],
  [880, 36],
  [970, 40],
  [1060, 34],
]
const toLay = [7, 8, 9]

function build({ tl, p, establish, turn, bob }: SceneApi) {
  tl.set(
    toLay.map((i) => p(`stone-${i}`)),
    { opacity: 0 },
    0
  )
  establish()
  // the clouds drift past the hermit, who laughs
  tl.to(p('mist'), { x: 40, duration: 2.4, ease: 'sine.inOut' }, 0)
  bob(p('hermit', 'pose'), 0.3, 2, 6, 0.2)
  // the horse shifts its weight and flicks its tail
  tl.to(
    p('horse', 'head'),
    { rotation: 6, duration: 0.5, yoyo: true, repeat: 1 },
    0.6
  )
  tl.to(
    p('horse', 'tail'),
    { rotation: 10, duration: 0.3, yoyo: true, repeat: 3 },
    0.2
  )

  // three cobbles, set one by one: lean in, lay it down, straighten
  toLay.forEach((s, i) => {
    const at = 0.15 + i * 0.7
    const [cx] = stones[s]!
    tl.set(p('carry'), { opacity: 1, x: 0, y: 0 }, at)
    tl.to(
      p('worker', 'pose'),
      { rotation: 18, duration: 0.25, ease: 'power2.in' },
      at
    )
    turn(p('worker', 'arm-r'), at, -60, 0.25)
    turn(p('worker', 'arm-l'), at, 60, 0.25)
    tl.to(
      p('carry'),
      { x: cx - 840, y: 166, duration: 0.3, ease: 'power2.in' },
      at + 0.05
    )
    tl.set(p('carry'), { opacity: 0 }, at + 0.35)
    tl.set(p(`stone-${s}`), { opacity: 1 }, at + 0.35)
    tl.from(p(`stone-${s}`), { y: -6, duration: 0.1 }, at + 0.35)
    tl.to(p('worker', 'pose'), { rotation: 0, duration: 0.25 }, at + 0.4)
    turn(p('worker', 'arm-r'), at + 0.4, -20, 0.25)
    turn(p('worker', 'arm-l'), at + 0.4, 20, 0.25)
  })
  tl.to(p('worker', 'face'), { opacity: 0, duration: 0.15 }, 2.3)
  tl.to(p('worker', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.3)
}
</script>
