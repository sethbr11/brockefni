<!--
  After Apple-Picking — "My long two-pointed ladder's sticking through a tree / Toward heaven
  still." Barrels full, the grass already hoary from the night, the drinking trough skinned with
  ice. Frost holds up the pane he skimmed from the trough this morning and looks through it at the
  world; it melts, slips from his fingers, falls and breaks; and he drifts off into winter sleep.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="hills"
      time="day"
      season="autumn"
      :celestial="[560, 170]"
    />

    <!-- the farm behind the orchard, and another tree down the row -->
    <Farmhouse kind="house" :x="250" :y="700" :scale="0.5" />
    <Farmhouse kind="barn" :x="1460" :y="710" :scale="0.46" />
    <Tree kind="apple" :x="1300" :y="730" :scale="0.6" />
    <Meadow
      :x="0"
      :y="770"
      :width="1600"
      :depth="130"
      season="autumn"
      :seed="33"
    />

    <Tree kind="round" :x="1080" :y="770" :scale="1.35" />
    <!-- the two or three apples left unpicked upon some bough -->
    <g :fill="c('red')">
      <circle cx="1215" cy="486" r="20" />
      <circle cx="999" cy="419" r="20" />
      <circle cx="1040" cy="297" r="20" />
    </g>
    <Tools kind="ladder" :x="1010" :y="780" :scale="1.05" :rotate="12" />

    <!-- barrels heaped with apples -->
    <g v-for="(b, i) in [330, 480]" :key="i" :transform="`translate(${b} 790)`">
      <path d="M -54 0 L 54 0 L 62 -120 L -62 -120 Z" :fill="c('wood')" />
      <path
        d="M -58 -30 L 58 -30 M -60 -90 L 60 -90"
        :stroke="c('wood-2')"
        stroke-width="8"
      />
      <circle
        v-for="(a, j) in [-34, -6, 22, 46, -20, 10]"
        :key="j"
        :cx="a"
        :cy="j < 4 ? -126 : -146"
        r="18"
        :fill="c('red')"
      />
    </g>

    <!-- the morning's hoarfrost, already on the grass before he lifts the pane -->
    <g data-part="hoar">
      <path
        d="M 0 760 C 300 748 700 770 1100 756 C 1300 750 1500 760 1600 756 L 1600 900 L 0 900 Z"
        :fill="c('snow')"
        opacity="0.6"
      />
      <path
        :d="tufts"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4"
        stroke-linecap="round"
      />
    </g>

    <!-- the drinking trough he skimmed the ice from, still skinned over -->
    <g transform="translate(570 800)">
      <path d="M -70 0 L 70 0 L 78 -56 L -78 -56 Z" :fill="c('wood-2')" />
      <rect x="-70" y="-62" width="140" height="10" rx="3" :fill="c('snow')" />
      <path d="M -84 -60 L 84 -60" :stroke="c('wood-3')" stroke-width="8" />
      <path
        d="M -40 0 L -40 -56 M 40 0 L 40 -56"
        :stroke="c('wood-3')"
        stroke-width="5"
      />
    </g>

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="730"
      :y="800"
      :look="0.4"
      mood="happy"
      mood-to="sad"
    >
      <template #hand-r>
        <!-- turned against the arm as it rises (rotation = -arm) so the pane stays level -->
        <g data-part="pane-level" data-pivot>
          <g data-part="pane" data-pivot>
            <rect
              x="-46"
              y="-30"
              width="92"
              height="74"
              rx="8"
              :fill="c('snow')"
              opacity="0.55"
            />
            <path
              d="M -30 -14 L -6 10 M 10 -20 L 34 4"
              :stroke="c('highlight')"
              stroke-width="4"
              opacity="0.8"
            />
          </g>
          <!-- meltwater running off it in the sun -->
          <g data-part="drips" opacity="0" :fill="c('water-2')">
            <ellipse cx="-24" cy="52" rx="4" ry="7" />
            <ellipse cx="10" cy="56" rx="4" ry="7" />
            <ellipse cx="30" cy="50" rx="4" ry="6" />
          </g>
        </g>
      </template>
    </Figure>

    <!-- the pane broken on the frozen ground -->
    <g
      data-part="shards"
      :fill="c('snow-2')"
      :stroke="c('water-2')"
      stroke-width="3"
      stroke-linejoin="round"
    >
      <path
        v-for="(d, i) in shards"
        :key="i"
        data-part="shard"
        data-pivot
        :d="d"
        :transform="`translate(${shardAt[0]} ${shardAt[1]})`"
        opacity="0"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Farmhouse,
  Figure,
  Meadow,
  SceneStage,
  Tools,
  Tree,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** where the pane lands, under his raised hand */
const shardAt: [number, number] = [700, 818]
/** the broken pane: a few slivers of ice, each drawn around (0, 0) */
const shards = [
  'M -22 -12 L 18 -18 L 6 15 Z',
  'M -15 -9 L 15 -6 L -3 14 Z',
  'M -12 -15 L 14 -9 L 9 12 L -14 6 Z',
  'M -18 0 L 0 -15 L 18 3 Z',
  'M -9 -14 L 12 -3 L -6 12 Z',
]
/** which way each sliver skids across the frozen ground */
const scatter = [
  [-58, -4, -160],
  [-24, -14, 120],
  [10, -10, -90],
  [40, -6, 140],
  [70, 0, -200],
]
/** frosted grass tufts along the ground */
const tufts = Array.from({ length: 30 }, (_, i) => {
  const x = (i * 59) % 1600
  const y = 790 + ((i * 37) % 90)
  return `M ${x} ${y} l -7 -18 M ${x} ${y} l 2 -22 M ${x} ${y} l 9 -16`
}).join(' ')

function build({ tl, p, root, establish, turn, sway }: SceneApi) {
  establish()
  sway(p('canopy'), 0, undefined, 1.5, 1.6)

  // he lifts the pane of ice to his eyes; it turns against the arm so it rises level
  turn(p('frost', 'arm-r'), 0.25, 136, 0.55, 'power2.out')
  tl.to(
    p('frost', 'pane-level'),
    { rotation: -136, duration: 0.55, ease: 'power2.out' },
    0.25
  )
  tl.to(p('frost', 'head'), { rotation: -8, duration: 0.4 }, 0.5)

  // and looks through it at the world a moment, while it melts in his fingers
  tl.to(p('frost', 'drips'), { opacity: 1, duration: 0.15 }, 1.0)
  tl.to(
    p('frost', 'drips'),
    { y: '+=60', opacity: 0, duration: 0.45, ease: 'power2.in' },
    1.1
  )

  // it slips, falls…
  tl.to(
    p('frost', 'pane'),
    { y: '+=250', rotation: 50, duration: 0.38, ease: 'power2.in' },
    1.45
  )
  tl.set(p('frost', 'pane'), { opacity: 0 }, 1.83)
  // …and breaks on the frozen ground
  const slivers = root.querySelectorAll(p('shard'))
  tl.set(slivers, { opacity: 1 }, 1.83)
  slivers.forEach((el, i) => {
    const [dx, dy, r] = scatter[i]!
    tl.to(
      el,
      {
        x: `+=${dx}`,
        y: `+=${dy}`,
        rotation: r,
        duration: 0.3,
        ease: 'power2.out',
      },
      1.83
    )
    tl.to(el, { y: `-=${dy}`, duration: 0.15, ease: 'power1.in' }, 1.98)
  })
  tl.to(p('frost', 'head'), { rotation: 0, duration: 0.25 }, 1.5)

  // and he drifts off into winter sleep
  turn(p('frost', 'arm-r'), 1.9, 0, 0.35)
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.2 }, 1.95)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.2 }, 1.95)
  tl.to(p('frost', 'eyes'), { scaleY: 0.1, duration: 0.3 }, 2.05)
  tl.to(
    p('frost', 'head'),
    { rotation: 16, duration: 0.5, ease: 'sine.inOut' },
    2.05
  )
  tl.to(p('frost', 'pose'), { rotation: 4, duration: 0.5 }, 2.1)
}
</script>
