<!--
  The Importance of Being Earnest — the garden at the Manor House, Woolton, Act II. Both deceptions
  exposed, Jack (in deep mourning for his invented brother Ernest) is aghast that Algernon can sit
  "calmly eating muffins". He drags the dish away; Algernon calmly drags it back; they tug it to and
  fro, and Algernon ends with the last muffin while Jack is left holding the empty plate.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="garden" time="day" :celestial="[1300, 140]" />

    <!-- the tea table on the lawn -->
    <Table :x="800" :y="800" :width="380" cloth="highlight" :items="false" />
    <KitPlace part="dish" :x="800" :y="670" :scale="1.5">
      <ellipse cx="0" cy="0" rx="70" ry="12" :fill="c('highlight')" />
      <ellipse cx="0" cy="-2" rx="58" ry="8" :fill="c('stone-3')" />
      <g
        v-for="(m, i) in muffins"
        :key="i"
        :data-part="`muffin-${i}`"
        :transform="`translate(${m[0]} ${m[1]})`"
      >
        <path d="M -18 0 C -18 -22 18 -22 18 0 Z" :fill="c('gold-2')" />
        <path d="M -18 0 L 18 0 L 14 8 L -14 8 Z" :fill="c('wood-3')" />
      </g>
    </KitPlace>
    <g transform="translate(940 664)">
      <path
        d="M -20 0 L -20 -40 C -20 -58 30 -58 30 -40 L 30 0 Z"
        :fill="c('metal')"
      />
      <path
        d="M 30 -32 C 52 -32 52 -12 30 -12"
        fill="none"
        :stroke="c('metal')"
        stroke-width="6"
      />
    </g>

    <!-- Jack, in deep mourning -->
    <Figure
      part="jack"
      :x="560"
      :y="810"
      body="coat"
      robe="ink"
      trim="ink"
      shirt="highlight"
      legs="ink"
      hat="top-hat"
      hair-color="hair"
      :look="0.6"
      mood="stern"
      :mood-to="['alarmed', 'sad']"
    />

    <!-- Algernon, in a light summer suit and bowler, with a muffin -->
    <Figure
      part="algy"
      :x="1050"
      :y="810"
      :scale="0.96"
      body="coat"
      robe="cloth-c"
      trim="cloth-a"
      legs="cloth-c"
      hat="bowler"
      hat-color="wood-2"
      hair-color="gold-2"
      :look="-0.5"
      mood="happy"
    >
      <template #held-r>
        <g data-part="algy-muffin" transform="translate(0 16) rotate(180)">
          <path d="M -14 4 C -14 -14 14 -14 14 4 Z" :fill="c('gold-2')" />
          <path d="M -14 4 L 14 4 L 11 10 L -11 10 Z" :fill="c('wood-3')" />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  SceneStage,  Table,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const muffins: [number, number][] = [
  [-30, -6],
  [8, -8],
  [42, -4],
  [-8, -24],
]

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()

  // Algernon eats a muffin, calmly
  turn(p('algy', 'arm-r'), 0.15, 112, 0.25, 'power2.out')
  tl.to(p('algy', 'algy-muffin'), { scale: 0.5, duration: 0.1 }, 0.4)
  turn(p('algy', 'arm-r'), 0.5, 20, 0.2)
  tl.set(p('algy', 'algy-muffin'), { opacity: 0 }, 0.7)

  // Jack, outraged, drags the dish away from him
  tl.to(p('jack', 'face'), { opacity: 0, duration: 0.1 }, 0.4)
  tl.to(p('jack', 'face-alt'), { opacity: 1, duration: 0.1 }, 0.4)
  turn(p('jack', 'arm-r'), 0.45, -70, 0.2, 'power2.out')
  tl.to(p('dish'), { x: 680, duration: 0.25, ease: 'power2.out' }, 0.6)
  turn(p('jack', 'arm-r'), 0.62, -45, 0.25)

  // Algernon calmly draws it back and takes another
  turn(p('algy', 'arm-l'), 0.95, 72, 0.2, 'power2.out')
  tl.to(p('dish'), { x: 860, duration: 0.3, ease: 'power1.inOut' }, 1.1)
  turn(p('algy', 'arm-l'), 1.15, 40, 0.25)
  tl.set(p('muffin-3'), { opacity: 0 }, 1.35)
  blink('algy', 1.3)

  // a tug of war over the plate
  turn(p('jack', 'arm-r'), 1.4, -72, 0.15)
  turn(p('algy', 'arm-l'), 1.4, 72, 0.15)
  tl.to(
    p('dish'),
    { x: 780, duration: 0.09, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    1.5
  )
  tl.to(p('dish'), { rotation: 5, duration: 0.09, yoyo: true, repeat: 5 }, 1.5)

  // Jack wins the plate — but Algernon has the last muffins
  tl.set(
    [p('muffin-0'), p('muffin-1'), p('muffin-2')].join(', '),
    { opacity: 0 },
    2.0
  )
  tl.set(p('algy', 'algy-muffin'), { opacity: 1, scale: 1 }, 2.0)
  tl.to(p('dish'), { x: 690, duration: 0.2, ease: 'power2.out' }, 2.0)
  turn(p('algy', 'arm-l'), 2.0, 0, 0.2)
  turn(p('algy', 'arm-r'), 2.05, 112, 0.25, 'power2.out')
  tl.to(p('jack', 'face-alt'), { opacity: 0, duration: 0.12 }, 2.2)
  tl.to(p('jack', 'face-alt-2'), { opacity: 1, duration: 0.12 }, 2.2)
  tl.to(p('jack', 'head'), { rotation: 8, duration: 0.25 }, 2.2)
}
</script>
