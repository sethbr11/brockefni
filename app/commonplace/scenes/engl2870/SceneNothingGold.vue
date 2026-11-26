<!--
  Nothing Gold Can Stay — a spring time-lapse on one tree at dawn. "Nature's first green is gold":
  the bare boughs break into tiny pale-gold first leaves, and the early leaf's a flower, blossoms
  opening among them; but only so an hour. Then leaf subsides to leaf: the full green canopy fills
  in over the gold, the blossoms drop from the boughs to the grass, and the gold dawn goes down to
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
      opacity="0.42"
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

    <!-- the boughs, still bare at first light -->
    <Tree part="bare" kind="bare" :x="800" :y="760" :scale="1.25" />
    <!-- nature's first green is gold: tufts of tiny new leaves breaking along the boughs -->
    <g :fill="c('glow')">
      <g
        v-for="(b, i) in buds"
        :key="i"
        data-part="bud"
        data-pivot
        :transform="`translate(${b[0]} ${b[1]})`"
      >
        <ellipse
          v-for="a in [-50, 10, 70]"
          :key="a"
          rx="18"
          ry="8.5"
          :transform="`rotate(${a + (i % 3) * 20}) translate(13 0)`"
        />
        <ellipse
          rx="9"
          ry="5"
          :fill="c('gold')"
          opacity="0.55"
          :transform="`rotate(${130 + (i % 4) * 15}) translate(8 0)`"
        />
      </g>
    </g>
    <!-- then leaf subsides to leaf: the summer canopy, grown in over the gold -->
    <Tree part="green" kind="round" :x="800" :y="760" :scale="1.25" />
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
import { Backdrop, Meadow, SceneStage, Tree, c, type SceneApi } from '../kit'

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

/** the bare tree's boughs (tree units from the trunk's foot) where the first leaves break */
const BOUGHS: [number, number][] = [
  [-22, -178],
  [-52, -208],
  [-86, -238],
  [-112, -268],
  [-130, -300],
  [-52, -246],
  [-40, -290],
  [14, -238],
  [12, -290],
  [6, -336],
  [0, -380],
  [40, -186],
  [80, -220],
  [114, -258],
  [140, -300],
  [130, -250],
  [102, -236],
  [-14, -330],
]
/** …in scene coordinates (the tree stands at 800, 760, scale 1.25) */
const buds = BOUGHS.map(([x, y]) => [800 + 1.25 * x, 760 + 1.25 * y] as const)

/** the early leaf's a flower: blossoms open at some of the budding tips */
const blossoms: [number, number][] = [4, 6, 10, 14, 2, 8, 12, 16, 5, 13].map(
  (k, i) => [buds[k]![0] + (i % 2 ? 14 : -12), buds[k]![1] - 10 + (i % 3) * 8]
)
/** where each blossom comes to rest in the grass under the tree */
const landing = blossoms.map(([x], i) => ({
  x: x + (i % 2 ? 40 : -50) + (i % 3) * 12,
  y: 772 + ((i * 7) % 22),
}))

function build({ tl, p, root, establish, sway }: SceneApi) {
  const flowers = root.querySelectorAll(p('blossom'))
  tl.set(`${p('bud')}, ${p('blossom')}`, { scale: 0 }, 0)
  tl.set(p('green', 'canopy'), { scale: 0.45, opacity: 0 }, 0)

  establish()
  sway(p('green', 'canopy'), 0, undefined, 2, 1.2)

  // so dawn goes down to day: the sun climbs out of the gold glow
  tl.from(
    `${p('sun')}, ${p('moon')}`,
    { y: '+=200', duration: 2.3, ease: 'power1.out' },
    0
  )
  tl.to(p('dawn'), { opacity: 0, duration: 1.9, ease: 'power1.inOut' }, 0.6)

  // nature's first green is gold: the new leaves break along the bare boughs…
  tl.to(
    p('bud'),
    {
      scale: 1,
      duration: 0.3,
      stagger: { each: 0.025, from: 'random' },
      ease: 'back.out(2)',
    },
    0.2
  )
  // …and her early leaf's a flower
  tl.to(
    flowers,
    { scale: 1, duration: 0.3, stagger: 0.04, ease: 'back.out(3)' },
    0.5
  )

  // but only so an hour: then leaf subsides to leaf, the plain green canopy filling in over
  // the gold as it fades
  tl.to(
    p('green', 'canopy'),
    { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.inOut' },
    1.0
  )
  tl.to(p('bud'), { opacity: 0, duration: 0.6, ease: 'power1.in' }, 1.05)
  // the bare boughs' tips would poke through the full crown: let them go once it's grown in
  tl.to(p('bare'), { opacity: 0, duration: 0.2 }, 1.65)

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
