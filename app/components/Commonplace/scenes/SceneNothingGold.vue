<!--
  Nothing Gold Can Stay — a spring time-lapse on one tree at dawn. Nature's first green is gold:
  the young leaves shine gold and break into blossom, but only so an hour; the gold subsides to
  plain green, the blossoms drop from the boughs to the grass, and the gold dawn goes down to
  ordinary day.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1260, 210]" />
    <rect
      data-part="dawn"
      width="1600"
      height="900"
      :fill="c('glow')"
      opacity="0.3"
    />

    <!-- spring on the far hills: young trees, a fence line -->
    <Tree
      v-for="(t, i) in farTrees"
      :key="`f${i}`"
      kind="round"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      leaves="green-3"
    />
    <path
      :d="fence"
      fill="none"
      :stroke="c('wood-3')"
      stroke-width="7"
      stroke-linecap="round"
    />
    <Meadow :x="0" :y="770" :width="1600" :depth="130" flowers :seed="22" />

    <Tree part="green" kind="round" :x="800" :y="760" :scale="1.25" />
    <Tree
      part="gold"
      kind="round"
      :x="800"
      :y="760"
      :scale="1.25"
      leaves="gold"
    />
    <!-- the early leaf's a flower -->
    <g data-part="blossoms">
      <g
        v-for="(b, i) in blossoms"
        :key="i"
        data-part="blossom"
        data-pivot
        :transform="`translate(${b[0]} ${b[1]})`"
      >
        <circle
          v-for="k in 5"
          :key="k"
          :cx="Math.cos((k * 2 * Math.PI) / 5) * 8"
          :cy="Math.sin((k * 2 * Math.PI) / 5) * 8"
          r="7"
          :fill="c(i % 2 ? 'highlight' : 'cloth-c')"
        />
        <circle r="4" :fill="c('gold')" />
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Meadow, SceneStage, Tree, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const farTrees: [number, number, number][] = [
  [180, 640, 0.32],
  [310, 650, 0.26],
  [1220, 640, 0.3],
  [1390, 660, 0.36],
  [1500, 650, 0.28],
]
/** a zigzag split-rail fence running across the field behind the tree */
const fence = (() => {
  let d = ''
  for (let x = -20; x < 1620; x += 70) {
    const up = (x / 70) % 2 ? 0 : 1
    d += `M ${x} ${720 - up * 6} L ${x + 70} ${720 - (1 - up) * 6} `
    d += `M ${x} ${742 - up * 6} L ${x + 70} ${742 - (1 - up) * 6} `
    d += `M ${x} ${700} L ${x} ${752} `
  }
  return d
})()

const blossoms: [number, number][] = [
  [700, 330],
  [780, 260],
  [880, 300],
  [930, 400],
  [690, 440],
  [820, 380],
  [760, 470],
  [900, 470],
  [640, 370],
  [960, 330],
]
/** where each blossom comes to rest in the grass under the tree */
const landing = blossoms.map(([x], i) => ({
  x: x + (i % 2 ? 40 : -50) + (i % 3) * 12,
  y: 772 + ((i * 7) % 22),
}))

function build({ tl, p, root, establish, sway }: SceneApi) {
  const flowers = root.querySelectorAll(p('blossom'))
  tl.set(flowers, { scale: 0 }, 0)

  establish()
  sway(p('gold', 'canopy'), 0, 1.2, 2, 1.2)
  sway(p('green', 'canopy'), 0, undefined, 2, 1.2)

  // so dawn goes down to day: the sun climbs out of the gold glow
  tl.from(
    `${p('sun')}, ${p('moon')}`,
    { y: '+=200', duration: 2.3, ease: 'power1.out' },
    0
  )
  tl.to(p('dawn'), { opacity: 0, duration: 1.9, ease: 'power1.inOut' }, 0.6)

  // her early leaf's a flower…
  tl.to(
    flowers,
    { scale: 1, duration: 0.3, stagger: 0.05, ease: 'back.out(3)' },
    0.35
  )

  // …but only so an hour: the gold subsides to plain green
  tl.to(p('gold'), { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 1.0)

  // and the blossoms let go, fluttering down to the grass
  flowers.forEach((el, i) => {
    const at = 1.15 + i * 0.07
    const to = landing[i]!
    tl.to(el, { x: to.x, y: to.y, duration: 0.9, ease: 'power1.in' }, at)
    tl.to(
      el,
      { rotation: i % 2 ? 160 : -160, scale: 0.8, duration: 0.9, ease: 'none' },
      at
    )
  })
}
</script>
