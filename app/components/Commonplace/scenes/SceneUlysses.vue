<!--
  Ulysses (Tennyson) — Ithaca at sunset, "the long day wanes". The old king stands at the prow of
  his ship among his grey mariners, turns to rally them ("Come, my friends"), points to the
  sinking sun, and the ship pulls away from the rocky shore "to sail beyond the sunset".
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1300, 430]" />

    <KitPlace part="vessel" :x="0" :y="0">
      <!-- a Greek galley: square sail, curling stern, ram and a painted eye at the bow -->
      <g transform="translate(640 660) scale(0.8)">
        <rect x="-8" y="-430" width="16" height="320" :fill="c('wood-2')" />
        <rect
          x="-170"
          y="-420"
          width="340"
          height="12"
          rx="6"
          :fill="c('wood-2')"
        />
        <g transform="translate(0 -410)">
          <g data-part="sail" data-pivot>
            <path
              d="M -160 0 L 160 0 C 172 90 172 170 160 230 L -160 230 C -150 170 -150 90 -160 0 Z"
              :fill="c('cloth-c')"
            />
            <path
              d="M -100 0 L -100 230 M -40 0 L -40 230 M 20 0 L 20 230 M 80 0 L 80 230"
              :stroke="c('wood-3')"
              stroke-width="3"
              opacity="0.6"
            />
            <path
              d="M 90 0 L 160 0 C 172 90 172 170 160 230 L 110 230 C 124 160 120 80 90 0 Z"
              :fill="c('ink')"
              opacity="0.1"
            />
          </g>
        </g>
        <path
          v-for="x in [-200, -130, -60, 10, 80, 150]"
          :key="`o${x}`"
          :d="`M ${x} -60 L ${x - 40} 30`"
          :stroke="c('wood-3')"
          stroke-width="9"
          stroke-linecap="round"
        />
      </g>
      <!-- the grey mariners, and Ulysses at the prow -->
      <Figure
        part="m1"
        :x="470"
        :y="610"
        :scale="0.5"
        body="tunic"
        robe="wood-3"
        hair-color="metal"
        beard
        beard-color="metal"
        :look="0.6"
      />
      <Figure
        part="m2"
        :x="580"
        :y="612"
        :scale="0.5"
        body="tunic"
        robe="cloth-c"
        hair-color="stone-2"
        beard
        beard-color="stone-2"
        :look="0.6"
      />
      <Figure
        part="ulysses"
        :x="790"
        :y="606"
        :scale="0.6"
        robe="cloth-d"
        trim="gold"
        cape="cloth-a"
        hair-color="metal"
        beard="long"
        beard-color="metal"
        :look="-0.5"
        mood="stern"
        mood-to="happy"
      />
      <!-- the hull and near gunwale, in front of the crew (hides their legs) -->
      <g transform="translate(640 660) scale(0.8)">
        <path
          d="M -330 -100 C -340 -170 -310 -230 -270 -250 C -290 -200 -280 -150 -250 -116 L 250 -116 C 290 -116 320 -110 340 -96 L 360 -50 L 300 -40 C 270 -10 230 0 190 0 L -220 0 C -290 0 -320 -50 -330 -100 Z"
          :fill="c('wood')"
        />
        <path
          d="M -310 -60 C -200 -40 200 -40 320 -60"
          fill="none"
          :stroke="c('ink')"
          stroke-width="5"
          opacity="0.22"
        />
        <ellipse cx="280" cy="-78" rx="20" ry="11" :fill="c('highlight')" />
        <circle cx="284" cy="-78" r="7" :fill="c('ink')" />
        <path
          d="M -300 -122 L 300 -122 L 300 -96 L -300 -96 Z"
          :fill="c('wood')"
        />
        <path
          d="M -300 -110 L 300 -110"
          :stroke="c('cloth-a')"
          stroke-width="6"
        />
      </g>
    </KitPlace>

    <!-- the sea in front of the hull, so the galley sits down in the water -->
    <path
      d="M 0 632 C 80 624 160 640 240 632 S 400 624 480 632 S 640 640 720 632 S 880 624 960 632 S 1120 640 1200 632 S 1360 624 1440 632 S 1560 640 1600 632 L 1600 900 L 0 900 Z"
      :fill="c('water')"
    />
    <rect
      x="1240"
      y="632"
      width="120"
      height="268"
      :fill="c('sun')"
      opacity="0.14"
    />
    <path
      d="M 300 664 q 40 -10 80 0 M 620 690 q 50 -12 100 0 M 980 670 q 40 -10 80 0 M 1180 720 q 60 -14 120 0 M 820 760 q 60 -14 120 0 M 480 740 q 50 -12 100 0"
      fill="none"
      :stroke="c('foam')"
      stroke-width="6"
      stroke-linecap="round"
      opacity="0.6"
    />

    <!-- the evening light over sea and ship -->
    <rect
      data-part="sunset"
      width="1600"
      height="900"
      :fill="c('glow-2')"
      opacity="0.22"
    />

    <!-- the rocky shore of Ithaca -->
    <path
      d="M 0 560 C 60 540 120 556 170 590 C 230 600 270 640 300 700 C 330 760 300 820 260 900 L 0 900 Z"
      :fill="c('stone-2')"
    />
    <path
      d="M 0 640 C 70 620 140 640 190 690 C 230 740 220 820 180 900 L 0 900 Z"
      :fill="c('stone')"
    />
    <path
      d="M 30 600 L 90 588 M 60 700 L 130 690 M 20 780 L 100 770"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.18"
      stroke-linecap="round"
    />
    <path
      d="M 160 600 C 190 560 230 560 250 600 Z M 230 690 C 260 650 300 660 310 700 Z"
      :fill="c('green-4')"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, turn, blink }: SceneApi) {
  establish()
  bob(p('vessel'), 0, undefined, 5, 1.6)

  // "Come, my friends": he turns to his mariners and rallies them
  tl.to(p('ulysses', 'head'), { rotation: -8, duration: 0.3 }, 0.3)
  turn(p('ulysses', 'arm-l'), 0.35, 115, 0.35, 'back.out(1.6)')
  blink('m1', 0.6)
  tl.to(p('ulysses', 'face'), { opacity: 0, duration: 0.15 }, 0.75)
  tl.to(p('ulysses', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.75)

  // and points them to the sunset
  turn(p('ulysses', 'arm-l'), 1.0, 10, 0.3)
  tl.to(p('ulysses', 'head'), { rotation: 6, duration: 0.3 }, 1.0)
  tl.to(p('ulysses', 'eyes'), { x: 10, duration: 0.25 }, 1.0)
  turn(p('ulysses', 'arm-r'), 1.05, -100, 0.35, 'back.out(1.8)')
  tl.to(
    `${p('m1', 'eyes')}, ${p('m2', 'eyes')}`,
    { x: 10, duration: 0.25 },
    1.15
  )

  // the sail fills and the ship pulls away toward the sinking sun
  tl.fromTo(
    p('sail'),
    { scaleX: 0.9 },
    { scaleX: 1.08, duration: 0.4, ease: 'power2.out' },
    1.2
  )
  tl.to(p('vessel'), { x: 420, duration: 1.4, ease: 'power1.inOut' }, 1.25)
  tl.to(p('sun'), { y: '+=70', duration: 2.4, ease: 'power1.in' }, 0.2)
  tl.to(p('sunset'), { opacity: 0.36, duration: 2.4 }, 0.2)
}
</script>
