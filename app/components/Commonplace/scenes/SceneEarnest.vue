<!--
  The Importance of Being Earnest — Algernon's flat in Half Moon Street, 1895. Lady Bracknell
  interviews Jack as a suitor and raises her lorgnette; Jack sheepishly holds up the handbag he was
  found in. Lady Bracknell recoils — "A handbag?" — and all but swoons, while Algernon, by the
  tea table, works steadily through the cucumber sandwiches.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="day"
      wall="cloth-c"
      curtain="red"
      parlor-window="right"
    />

    <!-- a gilt-framed landscape and the tea table -->
    <rect x="160" y="170" width="220" height="160" :fill="c('gold')" />
    <rect x="172" y="182" width="196" height="136" :fill="c('sky')" />
    <path
      d="M 172 318 L 172 280 C 220 260 280 290 368 262 L 368 318 Z"
      :fill="c('mid')"
    />
    <Table :x="1230" :y="800" :width="300" cloth="highlight" :items="false" />
    <g transform="translate(1230 670)">
      <ellipse cx="-70" cy="0" rx="56" ry="10" :fill="c('highlight')" />
      <path
        data-part="sandwiches"
        d="M -110 -4 L -80 -26 L -60 -4 Z M -84 -4 L -54 -24 L -34 -4 Z"
        :fill="c('paper')"
      />
      <path
        d="M 40 -2 L 40 -42 C 40 -60 90 -60 90 -42 L 90 -2 Z"
        :fill="c('metal')"
      />
      <path
        d="M 90 -34 C 112 -34 112 -14 90 -14"
        fill="none"
        :stroke="c('metal')"
        stroke-width="6"
      />
      <ellipse cx="0" cy="-4" rx="22" ry="6" :fill="c('highlight')" />
    </g>

    <!-- Lady Bracknell, with lorgnette -->
    <Figure
      part="bracknell"
      :x="480"
      :y="810"
      robe="cloth-d"
      trim="gold"
      ornament="gold"
      hair="long"
      hair-color="metal"
      hat="brim"
      hat-color="cloth-d"
      :look="0.6"
      mood="stern"
      mood-to="alarmed"
    >
      <template #hand-r>
        <g>
          <path d="M 0 30 L 0 -30" :stroke="c('gold')" stroke-width="5" />
          <circle
            cx="-14"
            cy="-40"
            r="13"
            fill="none"
            :stroke="c('gold')"
            stroke-width="5"
          />
          <circle
            cx="14"
            cy="-40"
            r="13"
            fill="none"
            :stroke="c('gold')"
            stroke-width="5"
          />
        </g>
      </template>
    </Figure>

    <!-- Jack, in his frock coat, with the handbag -->
    <Figure
      part="jack"
      :x="830"
      :y="810"
      :scale="0.95"
      body="coat"
      robe="ink"
      trim="cloth-b"
      legs="stone-2"
      hair-color="hair"
      :look="-0.5"
      mood="neutral"
      mood-to="sad"
    >
      <template #hand-r>
        <g data-part="bag" opacity="0">
          <Tools kind="handbag" color="ink" :y="40" />
        </g>
      </template>
    </Figure>

    <!-- Algernon, by the sandwiches -->
    <Figure
      part="algy"
      :x="1100"
      :y="810"
      :scale="0.9"
      body="coat"
      robe="wood-2"
      trim="cloth-a"
      legs="stone-2"
      hair-color="gold-2"
      :look="-0.5"
      mood="happy"
    >
      <template #hand-r>
        <path d="M -16 0 L 0 -20 L 16 0 Z" :fill="c('paper')" />
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  SceneStage,
  Table,
  Tools,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, turn, shake, blink }: SceneApi) {
  establish()

  // Algernon, munching steadily throughout
  for (const at of [0.2, 1.1, 1.95]) {
    turn(p('algy', 'arm-r'), at, 125, 0.22, 'power2.out')
    turn(p('algy', 'arm-r'), at + 0.35, 20, 0.22, 'power2.in')
  }

  // Lady Bracknell raises her lorgnette and examines the suitor
  turn(p('bracknell', 'arm-r'), 0.2, 125, 0.35, 'power2.out')
  tl.to(p('bracknell', 'head'), { rotation: 5, duration: 0.3 }, 0.3)

  // Jack, found in a handbag, holds up the handbag
  blink('jack', 0.45)
  tl.to(p('jack', 'bag'), { opacity: 1, duration: 0.1 }, 0.6)
  turn(p('jack', 'arm-r'), 0.6, -95, 0.35, 'back.out(1.6)')

  // "A handbag?"
  tl.to(p('bracknell', 'face'), { opacity: 0, duration: 0.1 }, 1.05)
  tl.to(p('bracknell', 'face-alt'), { opacity: 1, duration: 0.1 }, 1.05)
  tl.to(
    p('bracknell', 'pose'),
    { rotation: -9, duration: 0.2, ease: 'back.out(2)' },
    1.05
  )
  shake(1.08, 7, 0.25)
  // she all but swoons
  turn(p('bracknell', 'arm-r'), 1.4, 20, 0.3)
  turn(p('bracknell', 'arm-l'), 1.45, 160, 0.35, 'power2.out')
  tl.to(p('bracknell', 'pose'), { rotation: -14, duration: 0.4 }, 1.45)
  tl.to(p('bracknell', 'head'), { rotation: -10, duration: 0.4 }, 1.45)

  // and Jack lowers the bag, crestfallen
  tl.to(p('jack', 'face'), { opacity: 0, duration: 0.15 }, 1.8)
  tl.to(p('jack', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.8)
  turn(p('jack', 'arm-r'), 1.9, -35, 0.35, 'power1.inOut')
}
</script>
