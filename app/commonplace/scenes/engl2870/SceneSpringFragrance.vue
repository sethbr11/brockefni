<!--
  Mrs. Spring Fragrance (Sui Sin Far) — a Seattle street of bungalows, 1910. Next door, young
  Laura (Mai Gwi Far) stands sad in her garden, promised to a stranger. Mrs. Spring Fragrance
  brings her the young man she really loves, Kai Tzu; the two take hands and Mrs. Spring Fragrance
  clasps hers in delight, while on the porch Mr. Spring Fragrance looks up from his letter,
  puzzled, and then smiles.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1240, 140]" />

    <!-- the two bungalows close by on either side, a low fence between the gardens -->
    <!-- the garden tree stands clear of Mrs. Spring Fragrance's waving arm (behind it, her hand looked to grip the trunk) -->
    <Tree kind="round" :x="548" :y="660" :scale="0.6" />
    <path
      :d="fence"
      :stroke="c('highlight')"
      stroke-width="10"
      stroke-linecap="round"
    />
    <path
      d="M 380 690 L 1260 690 M 380 716 L 1260 716"
      :stroke="c('highlight')"
      stroke-width="6"
    />
    <Meadow
      :x="0"
      :y="740"
      :width="1600"
      :depth="160"
      grass="short"
      flowers
      :seed="44"
    />
    <Farmhouse
      kind="house"
      :x="150"
      :y="770"
      :scale="1.3"
      walls="cloth-c"
      roof="brick-2"
    />
    <Farmhouse
      kind="house"
      :x="1480"
      :y="760"
      :scale="1.15"
      walls="sky-2"
      roof="stone-2"
    />

    <!-- Mr. Spring Fragrance on his porch with a letter -->
    <rect x="20" y="760" width="440" height="22" :fill="c('wood-3')" />
    <rect x="300" y="782" width="160" height="16" :fill="c('wood-2')" />
    <Figure
      part="husband"
      :x="330"
      :y="764"
      :scale="0.7"
      body="coat"
      robe="wood-2"
      trim="ink"
      legs="ink"
      hair-color="ink"
      :look="0.4"
      :arm-r="60"
      :arm-l="-60"
      mood="neutral"
      mood-to="happy"
    >
      <!-- the open letter held in both hands at his chest, well below the chin (counter-rotated upright against the arm) -->
      <template #hand-r>
        <g transform="rotate(-60)">
          <rect x="-6" y="-46" width="72" height="58" :fill="c('paper')" />
          <path
            d="M -6 -17 L 66 -17"
            :stroke="c('ink')"
            stroke-width="2"
            opacity="0.15"
          />
        </g>
      </template>
    </Figure>

    <!-- Mrs. Spring Fragrance -->
    <Figure
      part="jade"
      :x="700"
      :y="820"
      :scale="0.82"
      robe="cloth-a"
      trim="gold"
      ornament="gold"
      hair="long"
      hair-color="ink"
      :look="0.6"
      mood="neutral"
      mood-to="happy"
    />
    <!-- Laura, in a shirtwaist and skirt -->
    <Figure
      part="laura"
      :x="1000"
      :y="815"
      :scale="0.76"
      robe="cloth-b"
      trim="highlight"
      hair="long"
      hair-color="ink"
      :look="-0.3"
      :tilt="10"
      mood="sad"
      mood-to="happy"
    />
    <!-- Kai Tzu, in a straw boater -->
    <Figure
      part="kai"
      :x="1240"
      :y="818"
      :scale="0.8"
      body="coat"
      robe="stone-2"
      trim="cloth-a"
      legs="stone-2"
      hat="brim"
      hat-color="wood-3"
      hair-color="ink"
      :look="-0.6"
      mood="neutral"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Farmhouse,  Figure,  Meadow,  SceneStage,  Tree,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const fence = Array.from(
  { length: 30 },
  (_, i) => `M ${386 + i * 30} 676 L ${386 + i * 30} 730`
).join(' ')

function build({ tl, p, establish, bob, blink, turn }: SceneApi) {
  tl.set(p('husband', 'eyes'), { x: -2, y: 4 }, 0) // reading, eyes down on the letter
  establish()

  // Kai Tzu comes up the street
  tl.from(p('kai'), { x: 1700, duration: 0.8, ease: 'power1.out' }, 0)
  bob(p('kai', 'pose'), 0, 0.8, 7, 0.34)
  blink('laura', 0.4)

  // Mrs. Spring Fragrance waves him over to Laura
  turn(p('jade', 'arm-r'), 0.7, -120, 0.3, 'back.out(1.8)')
  tl.to(
    p('jade', 'arm-r'),
    { rotation: -95, duration: 0.12, yoyo: true, repeat: 3 },
    1.0
  )
  tl.to(p('jade', 'face'), { opacity: 0, duration: 0.15 }, 0.8)
  tl.to(p('jade', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.8)

  // Laura looks up and sees him
  tl.to(p('laura', 'head'), { rotation: -10, duration: 0.3 }, 1.05)
  tl.to(p('laura', 'eyes'), { x: 10, duration: 0.25 }, 1.05)
  tl.to(p('laura', 'face'), { opacity: 0, duration: 0.15 }, 1.2)
  tl.to(p('laura', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.2)
  tl.to(p('kai', 'face'), { opacity: 0, duration: 0.15 }, 1.2)
  tl.to(p('kai', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.2)

  // they step together and take hands
  tl.to(p('kai'), { x: 1150, duration: 0.35, ease: 'power1.inOut' }, 1.35)
  turn(p('kai', 'arm-l'), 1.45, 55, 0.3)
  turn(p('laura', 'arm-r'), 1.45, -55, 0.3)

  // she clasps her hands in delight
  // (hands meet in front of her waist; higher angles land them on her mouth instead)
  turn(p('jade', 'arm-r'), 1.75, 38, 0.3, 'power2.out')
  turn(p('jade', 'arm-l'), 1.75, -38, 0.3, 'power2.out')
  tl.to(
    p('jade', 'pose'),
    { y: -8, duration: 0.12, yoyo: true, repeat: 1 },
    2.0
  )

  // on the porch, her husband looks up from his letter, puzzled… then smiles
  tl.to(p('husband', 'eyes'), { x: 10, y: 0, duration: 0.2 }, 1.7)
  turn(p('husband', 'arm-r'), 1.8, 35, 0.3)
  turn(p('husband', 'arm-l'), 1.8, -35, 0.3)
  tl.to(p('husband', 'face'), { opacity: 0, duration: 0.15 }, 2.1)
  tl.to(p('husband', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.1)

  // a last happy beat: the couple bob, she blinks at him, the husband chuckles
  tl.to(
    p('laura', 'pose'),
    { y: -6, duration: 0.14, yoyo: true, repeat: 1 },
    2.3
  )
  tl.to(
    p('kai', 'pose'),
    { y: -6, duration: 0.14, yoyo: true, repeat: 1 },
    2.36
  )
  blink('laura', 2.5)
  tl.to(
    p('husband', 'pose'),
    { y: -4, duration: 0.1, yoyo: true, repeat: 3 },
    2.3
  )
}
</script>
