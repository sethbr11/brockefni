<!--
  Song of Myself (1855) — "I lean and loafe at my ease observing a spear of summer grass." Whitman
  lies in the long grass above Brooklyn chewing a stalk of summer grass, then springs up into his
  frontispiece pose, hat cocked, and sounds his barbaric yawp over the roofs of the world: the
  shout rolls out over the rooftops and the flock wheeling above them scatters.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1380, 140]" />

    <!-- Brooklyn's roofs and a church spire on the far rise -->
    <g :fill="c('stone-2')">
      <path
        v-for="(h, i) in roofs"
        :key="i"
        :d="`M ${h[0]} 620 L ${h[0]} ${612 - h[1]} L ${h[0] + 30} ${582 - h[1]} L ${h[0] + 60} ${612 - h[1]} L ${h[0] + 60} 620 Z`"
      />
      <path d="M 1150 620 L 1150 482 L 1170 412 L 1190 482 L 1190 620 Z" />
    </g>
    <!-- the rise the town stands on -->
    <path
      d="M 820 690 L 820 620 C 950 606 1250 602 1420 614 L 1420 690 Z"
      :fill="c('mid')"
    />
    <Bird
      v-for="(b, i) in birds"
      :key="i"
      :part="`bird-${i}`"
      kind="gull"
      :x="b[0]"
      :y="b[1]"
      :scale="0.42"
      color="ink"
    />

    <!-- the yawp, rolling out over the rooftops -->
    <g
      v-for="i in 4"
      :key="i"
      data-part="ring"
      data-pivot
      transform="translate(712 572)"
    >
      <path
        d="M -70 10 A 70 70 0 0 1 70 10"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="9"
        stroke-linecap="round"
      />
    </g>

    <!-- long summer grass -->
    <path
      :d="grass"
      fill="none"
      :stroke="c('green-2')"
      stroke-width="5"
      stroke-linecap="round"
    />

    <Figure
      part="walt"
      v-bind="cast.whitman"
      :x="700"
      :y="800"
      :scale="0.9"
      :arm-r="125"
      mood="happy"
      mood-to="alarmed"
    >
      <template #hand-r>
        <!-- a stalk of summer grass, held at his lips -->
        <g data-part="blade" data-pivot>
          <path
            d="M 0 0 C 2 -30 6 -60 14 -88"
            fill="none"
            :stroke="c('green-3')"
            stroke-width="4"
            stroke-linecap="round"
          />
          <ellipse
            cx="16"
            cy="-98"
            rx="5"
            ry="13"
            transform="rotate(12 16 -98)"
            :fill="c('gold-2')"
          />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Bird,
  Figure,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, wall height] for the far houses */
const roofs: [number, number][] = [
  [860, 40],
  [940, 60],
  [1010, 34],
  [1080, 52],
  [1220, 46],
  [1290, 62],
  [1360, 38],
]
/** a small flock wheeling over the town */
const birds: [number, number][] = [
  [980, 400],
  [1080, 370],
  [1180, 410],
  [1270, 380],
]
const grass = Array.from({ length: 46 }, (_, i) => {
  const x = (i * 37) % 1600
  const y = 850 + ((i * 29) % 50)
  return `M ${x} ${y} q 4 -30 12 -48 M ${x + 10} ${y} q -2 -26 -10 -40`
}).join(' ')

function build({ tl, p, root, establish, bob, blink, turn, shake }: SceneApi) {
  const rings = root.querySelectorAll(p('ring'))
  tl.set(rings, { scale: 0.2, opacity: 0 }, 0)
  // lying back in the grass
  tl.set(p('walt', 'pose'), { rotation: -90, y: -78 }, 0)

  establish()

  // loafing at his ease, a spear of summer grass bobbing as he chews it
  tl.fromTo(
    p('walt', 'blade'),
    { rotation: -6 },
    { rotation: 8, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0.1
  )
  blink('walt', 0.6)

  // up he springs, into the frontispiece pose: hat cocked, hand at his hip
  tl.to(p('walt', 'blade'), { opacity: 0, duration: 0.15 }, 1.0)
  tl.to(
    p('walt', 'pose'),
    { rotation: 0, y: 0, duration: 0.45, ease: 'back.out(1.5)' },
    1.0
  )
  turn(p('walt', 'arm-r'), 1.0, -20, 0.4)
  turn(p('walt', 'arm-l'), 1.1, 28, 0.3)
  tl.to(p('walt', 'head'), { rotation: 8, duration: 0.3 }, 1.25)

  // and sounds his barbaric yawp over the roofs of the world
  tl.to(p('walt', 'face'), { opacity: 0, duration: 0.1 }, 1.65)
  tl.to(p('walt', 'face-alt'), { opacity: 1, duration: 0.1 }, 1.65)
  tl.to(p('walt', 'head'), { rotation: -10, duration: 0.2 }, 1.65)
  turn(p('walt', 'arm-l'), 1.65, 120, 0.25, 'back.out(2)')
  turn(p('walt', 'arm-r'), 1.65, -120, 0.25, 'back.out(2)')
  shake(1.7, 8, 0.3)
  rings.forEach((r, i) => {
    const at = 1.7 + i * 0.13
    tl.to(r, { opacity: 0.9, duration: 0.05 }, at)
    tl.to(
      r,
      { scale: 4 + i, opacity: 0, duration: 0.7, ease: 'power1.out' },
      at
    )
  })
  // the flock wheels over the town, wings beating, until the yawp scatters it
  for (let i = 0; i < 4; i++) {
    const wings = `${p(`bird-${i}`)} [data-part^="wing-"]`
    tl.fromTo(
      wings,
      { scaleY: 1 },
      {
        scaleY: -0.5,
        duration: 0.17,
        yoyo: true,
        repeat: 13,
        ease: 'sine.inOut',
      },
      i * 0.05
    )
    tl.to(
      p(`bird-${i}`),
      {
        x: `+=${60 - i * 12}`, // always forward (they face right)
        y: `${i % 2 ? '+' : '-'}=18`,
        duration: 1.8,
        ease: 'sine.inOut',
      },
      0
    )
    tl.to(
      p(`bird-${i}`),
      {
        x: `+=${140 + i * 50}`,
        y: `-=${170 + i * 30}`,
        duration: 0.65,
        ease: 'power2.out',
      },
      1.85 + i * 0.04
    )
  }
  bob(p('walt', 'pose'), 1.7, 0.6, 4, 0.2)
}
</script>
