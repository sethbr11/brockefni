<!--
  Crossing Brooklyn Ferry — the East River at sunset, "the sun there half an hour high". Whitman
  leans on the rail of the ferry as gulls wheel overhead and Manhattan's spires and masts line
  the far shore. Beside him at the rail, passengers from generations hence fade in, and he turns
  to greet them: "It avails not, time nor place — distance avails not."
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1230, 400]" />
    <rect
      data-part="sunset"
      width="1600"
      height="900"
      :fill="c('glow-2')"
      opacity="0.22"
    />

    <!-- Manhattan, 1856: low roofs, church spires, a forest of masts -->
    <g :fill="c('stone-2')">
      <rect x="0" y="500" width="1600" height="42" />
      <path
        v-for="(b, i) in shore"
        :key="i"
        :d="`M ${b[0]} 542 L ${b[0]} ${542 - b[1]} L ${b[0] + 46} ${542 - b[1]} L ${b[0] + 46} 542 Z`"
      />
      <path d="M 520 542 L 520 440 L 534 360 L 548 440 L 548 542 Z" />
      <!-- kept clear of where the ferry stops, so it never sprouts from a passenger's head -->
      <path d="M 1150 542 L 1150 450 L 1162 384 L 1174 450 L 1174 542 Z" />
    </g>
    <path :d="masts" :stroke="c('wood-2')" stroke-width="4" opacity="0.8" />

    <Bird
      v-for="(g, i) in gulls"
      :key="i"
      :part="`gull-${i}`"
      kind="gull"
      :x="g[0]"
      :y="g[1]"
      :scale="g[2]"
    />

    <Boat
      part="ferry"
      kind="ferry"
      :x="560"
      :y="690"
      :scale="0.95"
      hull="highlight"
      stripe="cloth-a"
    >
      <template #crew>
        <!-- passengers from times to come -->
        <g data-part="ghosts" opacity="0.5">
          <Figure
            part="ghost-1"
            :x="-60"
            :y="-120"
            :scale="0.55"
            body="coat"
            robe="metal-2"
            legs="metal-2"
            hat="fedora"
            :look="-0.6"
          />
          <Figure
            part="ghost-2"
            :x="40"
            :y="-120"
            :scale="0.5"
            robe="cloth-b"
            hair="short"
            hair-color="ink"
            skin="skin-3"
            skin2="skin-3-shade"
            :look="-0.6"
          />
          <Figure
            part="ghost-3"
            :x="120"
            :y="-120"
            :scale="0.4"
            body="coat"
            robe="cloth-a"
            legs="cloth-b"
            hat="cap"
            hat-color="cloth-b"
            :look="-0.8"
          />
        </g>
        <Figure
          part="walt"
          v-bind="cast.whitman"
          :x="-180"
          :y="-120"
          :scale="0.58"
          :look="0.6"
          mood="neutral"
          mood-to="happy"
        />
      </template>
    </Boat>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Bird,  Boat,  Figure,  SceneStage,  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const shore: [number, number][] = Array.from({ length: 26 }, (_, i) => [
  i * 62 - 10,
  14 + ((i * 37) % 40),
])
const masts = [140, 180, 230, 700, 740, 790, 1300, 1350, 1420]
  .map(
    (x, i) =>
      `M ${x} 542 L ${x} ${470 - (i % 3) * 22} M ${x - 14} ${492 - (i % 3) * 10} L ${x + 14} ${492 - (i % 3) * 10}`
  )
  .join(' ')
const gulls: [number, number, number][] = [
  [420, 260, 0.7],
  [760, 200, 0.55],
  [1000, 300, 0.65],
]

function build({ tl, p, establish, bob, blink, turn }: SceneApi) {
  tl.set(p('ferry', 'ghosts') + ' > *', { opacity: 0 }, 0)
  establish()

  // the ferry pushes across the flood-tide, smoke trailing, wheel turning
  tl.to(p('ferry'), { x: 860, duration: 2.6, ease: 'power1.inOut' }, 0)
  bob(p('ferry', 'hull'), 0, undefined, 4, 1.2)
  tl.to(p('ferry', 'wheel'), { rotation: 360, duration: 2.6, ease: 'none' }, 0)
  tl.fromTo(
    p('ferry', 'smoke'),
    { scale: 0.85, opacity: 0.8 },
    {
      scale: 1.15,
      opacity: 1,
      duration: 0.5,
      yoyo: true,
      repeat: 4,
      ease: 'sine.inOut',
    },
    0
  )

  // gulls wheeling overhead
  for (let i = 0; i < 3; i++) {
    tl.to(
      p(`gull-${i}`),
      {
        x: `+=${140 - i * 30}`,
        y: `-=${30 - i * 20}`,
        duration: 2.6,
        ease: 'sine.inOut',
      },
      0
    )
    tl.fromTo(
      `${p(`gull-${i}`)} [data-part^="wing-"]`,
      { scaleY: 1 },
      {
        scaleY: -0.3,
        duration: 0.18 + i * 0.03,
        yoyo: true,
        repeat: 9,
        ease: 'sine.inOut',
      },
      0
    )
  }

  // Whitman at the rail, watching the water
  tl.to(p('walt', 'head'), { rotation: 6, duration: 0.5 }, 0.4)
  blink('walt', 0.8)

  // others who will cross, years hence, appear beside him
  tl.to(
    p('ferry', 'ghosts') + ' > *',
    { opacity: 1, duration: 0.5, stagger: 0.25 },
    0.9
  )

  // he turns to them, smiling, and lifts a hand
  tl.to(p('walt', 'face'), { opacity: 0, duration: 0.15 }, 1.75)
  tl.to(p('walt', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.75)
  turn(p('walt', 'arm-r'), 1.8, -120, 0.35, 'back.out(1.8)')
}
</script>
