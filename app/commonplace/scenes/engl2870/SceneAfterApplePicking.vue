<!--
  After Apple-Picking — "My long two-pointed ladder's sticking through a tree / Toward heaven
  still, / And there's a barrel that I didn't fill / Beside it, and there may be two or three /
  Apples I didn't pick upon some bough." Night comes down on the orchard at the end of the
  harvest. Frost, done with apple-picking, rubs at the strangeness he "cannot rub" from his sight,
  lies back in the grass and drifts off; in his sleep magnified apples appear and disappear, stem
  end and blossom end, every fleck of russet showing clear, and he feels the ladder sway as the
  boughs bend.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="hills"
      time="day"
      season="autumn"
      :celestial="[300, 420]"
    />

    <!-- the farm behind the orchard, and another tree down the row -->
    <Farmhouse kind="house" :x="190" :y="700" :scale="0.5" />
    <Farmhouse kind="barn" :x="1150" :y="705" :scale="0.42" />
    <Tree kind="apple" :x="960" :y="730" :scale="0.6" />
    <Meadow
      :x="0"
      :y="770"
      :width="1600"
      :depth="130"
      season="autumn"
      :seed="33"
    />
    <!-- the grass going hoary as the cold night comes on -->
    <path
      :d="tufts"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="4"
      stroke-linecap="round"
      opacity="0.7"
    />

    <!-- the day's barrels, heaped full -->
    <g v-for="(b, i) in [300, 432]" :key="i" :transform="`translate(${b} 790)`">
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

    <!-- the long two-pointed ladder, sticking up through the tree toward heaven: drawn ahead of
         the trunk, with a bough of leaves over its middle so it reads as passing in among the
         branches, its point clear above the crown -->
    <Tree kind="round" :x="TREE[0]" :y="TREE[1]" :scale="1.35" />
    <Tools
      part="ladder"
      kind="ladder"
      :x="TREE[0] - 95"
      :y="TREE[1] + 16"
      :scale="1.5"
      :rotate="8"
    />
    <g :transform="`translate(${CANOPY[0]} ${CANOPY[1]})`">
      <g data-part="canopy" data-pivot>
        <circle
          v-for="(b, i) in BOUGH"
          :key="i"
          :cx="b[0]"
          :cy="b[1]"
          :r="b[2]"
          :fill="c('green')"
        />
      </g>
    </g>
    <!-- the two or three apples left unpicked upon some bough -->
    <g :fill="c('red')">
      <circle
        v-for="(a, i) in LEFT_ON_BOUGH"
        :key="i"
        :cx="TREE[0] + a[0]"
        :cy="a[1]"
        r="20"
      />
    </g>

    <!-- the barrel he didn't fill, beside the tree: open, only a couple of apples in it -->
    <g :transform="`translate(${TREE[0] + 150} 792)`">
      <path d="M -50 0 L 50 0 L 57 -110 L -57 -110 Z" :fill="c('wood')" />
      <ellipse cx="0" cy="-110" rx="57" ry="13" :fill="c('wood-2')" />
      <ellipse cx="0" cy="-108" rx="49" ry="9" :fill="c('ink')" opacity="0.7" />
      <circle cx="-14" cy="-110" r="13" :fill="c('red')" />
      <circle cx="12" cy="-108" r="12" :fill="c('red')" />
      <path
        d="M -54 -28 L 54 -28 M -56 -82 L 56 -82"
        :stroke="c('wood-2')"
        stroke-width="8"
      />
    </g>

    <!-- the drinking trough he skimmed the pane of ice from this morning, skinned over again -->
    <g transform="translate(1050 800)">
      <path d="M -70 0 L 70 0 L 78 -56 L -78 -56 Z" :fill="c('wood-2')" />
      <rect x="-70" y="-62" width="140" height="10" rx="3" :fill="c('snow')" />
      <path d="M -84 -60 L 84 -60" :stroke="c('wood-3')" stroke-width="8" />
      <path
        d="M -40 0 L -40 -56 M 40 0 L 40 -56"
        :stroke="c('wood-3')"
        stroke-width="5"
      />
    </g>

    <!-- Frost, off to the side of the orchard, where there's room to lie down in the grass (and
         where the title banner, across the lower middle of the stage, won't cover him asleep) -->
    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="FROST.x"
      :y="FROST.y"
      :scale="FROST.scale"
      :look="-0.3"
      mood="neutral"
    />

    <!-- "essence of winter sleep is on the night": the evening comes down over everything -->
    <rect
      data-part="dusk"
      width="1600"
      height="900"
      :fill="c('cloth-d')"
      opacity="0.1"
    />

    <!-- his dream, rising from his head as he sleeps: magnified apples that appear and
         disappear, stem end and blossom end -->
    <g data-part="dream">
      <circle
        v-for="(b, i) in PUFFS"
        :key="i"
        data-part="puff"
        data-pivot
        :transform="`translate(${b[0]} ${b[1]})`"
        :r="b[2]"
        :fill="c('snow')"
        opacity="0.85"
      />
      <g
        data-part="bubble"
        data-pivot
        :transform="`translate(${BUBBLE[0]} ${BUBBLE[1]})`"
      >
        <circle :r="BUBBLE[2]" :fill="c('snow')" opacity="0.85" />
        <!-- the stem end -->
        <g data-part="apple-stem" opacity="0">
          <g data-part="apple-stem-grow" data-pivot>
            <Apple :x="0" :y="6" :scale="1.7" color="red" />
            <g :fill="c('wood')" opacity="0.75" transform="scale(0.72)">
              <circle
                v-for="(f, i) in flecks"
                :key="i"
                :cx="f[0]"
                :cy="f[1] + 8"
                :r="f[2] / 0.72"
              />
            </g>
          </g>
        </g>
        <!-- the blossom end: the dried calyx at its heart, every fleck of russet showing -->
        <g data-part="apple-blossom" opacity="0">
          <g data-part="apple-blossom-grow" data-pivot>
            <circle r="62" :fill="c('red')" />
            <path
              d="M -38 -22 C -38 -40 -22 -50 -8 -48"
              fill="none"
              :stroke="c('highlight')"
              stroke-width="8"
              stroke-linecap="round"
              opacity="0.6"
            />
            <circle r="13" :fill="c('wood-2')" opacity="0.6" />
            <path :d="calyx" :fill="c('wood-2')" />
            <g :fill="c('wood')" opacity="0.75">
              <circle
                v-for="(f, i) in flecks"
                :key="i"
                :cx="f[0] * 0.75 + 4"
                :cy="f[1] * 0.75 - 3"
                :r="f[2]"
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Apple,  Backdrop,  Farmhouse,  Figure,  Meadow,  SceneStage,  Tools,  Tree,
  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the apple tree with the ladder in it (foot of the trunk) */
const TREE: [number, number] = [700, 770]
/** the tree's canopy pivot (its base, scale 1.35 × 200 up the trunk), so the bough of leaves
 *  drawn over the ladder sways with the rest of the crown */
const CANOPY: [number, number] = [TREE[0], TREE[1] - 1.35 * 200]
/** the leafy bough over the middle of the ladder (x, y, r from the canopy pivot), inside the
 *  crown's outline */
const BOUGH: [number, number, number][] = [
  [-40, -80, 58],
  [-18, -158, 52],
]
/** the apples left unpicked (x from the trunk, scene y) */
const LEFT_ON_BOUGH: [number, number][] = [
  [135, 486],
  [-122, 446],
  [48, 262],
]

/** where Frost stands; lying back, his head comes to rest to the right of his feet */
const FROST = { x: 1250, y: 800, scale: 0.9 }
/** lying on his back: the pose turns about his feet and lifts by half his thickness (figure
 *  units) so his back, not his middle, rests on the ground */
const LIE = { rotation: 90, lift: -78 }
/** the dream bubble (x, y, r) above his sleeping head, and the puffs that rise to it */
const BUBBLE: [number, number, number] = [1395, 445, 105]
const PUFFS: [number, number, number][] = [
  [1468, 662, 10],
  [1446, 610, 15],
  [1420, 560, 21],
]

/** frosted grass tufts along the ground */
const tufts = Array.from({ length: 30 }, (_, i) => {
  const x = (i * 59) % 1600
  const y = 790 + ((i * 37) % 90)
  return `M ${x} ${y} l -7 -18 M ${x} ${y} l 2 -22 M ${x} ${y} l 9 -16`
}).join(' ')

/** russet flecks on the magnified apples (x, y, r around the apple's centre) */
const flecks: [number, number, number][] = [
  [-40, 6, 3],
  [-22, 34, 2.5],
  [8, 46, 3],
  [34, 22, 2.5],
  [46, -10, 3],
  [20, -40, 2],
  [-30, -30, 2.5],
  [-56, -4, 2],
  [0, 18, 2],
  [56, 30, 2],
]

/** the dried five-pointed calyx at the blossom end */
const calyx = Array.from({ length: 5 }, (_, k) => {
  const a = (k * 2 * Math.PI) / 5 - Math.PI / 2
  const b = a + Math.PI / 5
  const p = (r: number, t: number) =>
    `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`
  return `${k ? 'L' : 'M'} ${p(15, a)} L ${p(5, b)}`
})
  .join(' ')
  .concat(' Z')

function build({ tl, p, establish, sway, turn }: SceneApi) {
  tl.set(`${p('puff')}, ${p('bubble')}`, { scale: 0 }, 0)
  establish()
  sway(p('canopy'), 0, undefined, 1.5, 1.6)

  // the sun goes down behind the hills and night comes on
  tl.to(p('sun'), { y: '+=260', duration: 2.4, ease: 'power1.in' }, 0)
  tl.to(p('dusk'), { opacity: 0.4, duration: 2.4, ease: 'power1.in' }, 0)

  // "I cannot rub the strangeness from my sight": both hands up to his eyes, rubbing
  turn(p('frost', 'arm-r'), 0.2, 150, 0.3, 'power2.out')
  turn(p('frost', 'arm-l'), 0.2, -150, 0.3, 'power2.out')
  tl.to(p('frost', 'head'), { rotation: 6, duration: 0.3 }, 0.2)
  for (let i = 0; i < 2; i++) {
    const at = 0.5 + i * 0.14
    tl.to(
      p('frost', 'arm-r'),
      {
        rotation: 142,
        duration: 0.07,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      },
      at
    )
    tl.to(
      p('frost', 'arm-l'),
      {
        rotation: -142,
        duration: 0.07,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      },
      at + 0.035
    )
  }
  turn(p('frost', 'arm-r'), 0.82, 0, 0.3)
  turn(p('frost', 'arm-l'), 0.82, 0, 0.3)
  tl.to(p('frost', 'head'), { rotation: 0, duration: 0.3 }, 0.82)
  tl.to(p('frost', 'eyes'), { scaleY: 0.5, duration: 0.25 }, 0.9)

  // he lies back in the grass…
  tl.to(
    p('frost', 'pose'),
    {
      rotation: LIE.rotation,
      y: LIE.lift,
      duration: 0.6,
      ease: 'power1.inOut',
    },
    0.95
  )
  // …and drifts off
  tl.to(p('frost', 'eyes'), { scaleY: 0.1, duration: 0.3 }, 1.45)
  tl.to(
    p('frost', 'head'),
    { rotation: -10, duration: 0.4, ease: 'sine.inOut' },
    1.5
  )

  // in his sleep, magnified apples appear and disappear: first the stem end, then the blossom end
  tl.to(
    p('puff'),
    { scale: 1, duration: 0.18, stagger: 0.08, ease: 'back.out(2)' },
    1.6
  )
  tl.to(p('bubble'), { scale: 1, duration: 0.25, ease: 'back.out(1.6)' }, 1.82)
  tl.to(p('apple-stem'), { opacity: 1, duration: 0.15 }, 1.9)
  tl.fromTo(
    p('apple-stem-grow'),
    { scale: 0.6 },
    { scale: 1, duration: 0.35, ease: 'power1.out' },
    1.9
  )
  tl.to(p('apple-stem'), { opacity: 0, duration: 0.15 }, 2.2)
  tl.to(p('apple-blossom'), { opacity: 1, duration: 0.15 }, 2.25)
  tl.fromTo(
    p('apple-blossom-grow'),
    { scale: 0.6 },
    { scale: 1, duration: 0.35, ease: 'power1.out' },
    2.25
  )

  // and he feels the ladder sway as the boughs bend
  tl.to(
    p('ladder'),
    {
      rotation: 1.4,
      duration: 0.3,
      yoyo: true,
      repeat: 3,
      ease: 'sine.inOut',
    },
    1.5
  )
}
</script>
