<!--
  After Apple-Picking — "My long two-pointed ladder's sticking through a tree / Toward heaven
  still." Barrels full, Frost holds up the pane of ice he skimmed from the trough; the world goes
  hoary through it, an apple drops, and he drifts off into winter sleep.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" season="autumn" :celestial="[560, 170]" />

    <Tree kind="apple" :x="1080" :y="770" :scale="1.35" />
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

    <Apple part="drop" :x="1150" :y="480" :scale="1.1" />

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
        <g data-part="pane" opacity="0" transform="rotate(180)">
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
      </template>
    </Figure>

    <!-- the world seen through the ice: hoary grass -->
    <rect
      data-part="frost-wash"
      width="1600"
      height="900"
      :fill="c('snow')"
      opacity="0"
    />

    <g
      :fill="c('highlight')"
      class="cp-serif"
      font-size="46"
      font-style="italic"
      font-weight="700"
    >
      <text data-part="zzz" x="800" y="420">z</text>
      <text data-part="zzz" x="836" y="384" font-size="36">z</text>
      <text data-part="zzz" x="864" y="352" font-size="28">z</text>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Apple,
  Backdrop,
  Figure,
  SceneStage,
  Tools,
  Tree,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, turn, sway }: SceneApi) {
  tl.set(p('zzz'), { opacity: 0, y: '+=30' }, 0)
  establish()
  sway(p('canopy'), 0, undefined, 1.5, 1.6)

  // he holds the pane of ice up to his eye
  turn(p('frost', 'arm-r'), 0.3, -150, 0.5, 'power2.out')
  tl.to(p('frost', 'pane'), { opacity: 1, duration: 0.15 }, 0.35)
  tl.to(p('frost', 'head'), { rotation: -8, duration: 0.4 }, 0.5)

  // and the world goes hoary
  tl.to(p('frost-wash'), { opacity: 0.35, duration: 0.6 }, 0.8)

  // an apple lets go of the bough
  tl.to(p('drop'), { y: 800, duration: 0.45, ease: 'power2.in' }, 1.2)
  tl.to(
    p('drop'),
    { y: 760, duration: 0.15, ease: 'power1.out', yoyo: true, repeat: 1 },
    1.65
  )

  // the ice melts away; he lowers it, yawns, and drifts off
  tl.to(p('frost', 'pane'), { opacity: 0, duration: 0.3 }, 1.5)
  tl.to(p('frost-wash'), { opacity: 0.15, duration: 0.5 }, 1.5)
  turn(p('frost', 'arm-r'), 1.55, 0, 0.5, 'power1.inOut')
  tl.to(p('frost', 'face'), { opacity: 0, duration: 0.2 }, 1.7)
  tl.to(p('frost', 'face-alt'), { opacity: 1, duration: 0.2 }, 1.7)
  tl.to(p('frost', 'eyes'), { scaleY: 0.1, duration: 0.35 }, 1.85)
  tl.to(
    p('frost', 'head'),
    { rotation: 14, duration: 0.6, ease: 'sine.inOut' },
    1.85
  )
  tl.to(p('frost', 'pose'), { rotation: 4, duration: 0.6 }, 1.9)
  tl.to(p('zzz'), { opacity: 1, y: '-=30', duration: 0.4, stagger: 0.15 }, 2.0)
}
</script>
