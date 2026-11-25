<!--
  Sedgwick, Between Men — a Regency drawing room. Two suitors bow and press their gifts on the
  same woman, and glowing threads show the triangle. The two threads that run to her fade while
  the one between the men glows brighter; they turn to each other, shake hands and walk off
  together, leaving her holding the gifts. The erotic triangle: the woman as the conduit of a
  bond between men.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="cloth-c" curtain="cloth-b" />

    <!-- fireplace, with a looking-glass and candlesticks on the mantel -->
    <rect x="120" y="526" width="300" height="234" :fill="c('stone-3')" />
    <rect x="120" y="526" width="300" height="234" :fill="c('ink')" opacity="0.05" />
    <path d="M 180 760 L 180 620 Q 270 580 360 620 L 360 760 Z" :fill="c('ink')" />
    <Fire part="hearth" :x="270" :y="756" :scale="0.45" />
    <rect x="100" y="508" width="340" height="22" rx="3" :fill="c('stone')" />
    <Mirror kind="wall" :x="270" :y="372" :scale="0.68" />
    <Candle :x="150" :y="508" :h="60" :scale="0.8" />
    <Candle :x="390" :y="508" :h="60" :scale="0.8" />

    <!-- a pier table and vase between the hearth and the window -->
    <rect x="1440" y="640" width="140" height="14" :fill="c('wood')" />
    <rect x="1450" y="654" width="10" height="106" :fill="c('wood')" />
    <rect x="1560" y="654" width="10" height="106" :fill="c('wood')" />
    <path d="M 1496 640 C 1484 620 1490 600 1500 592 L 1520 592 C 1530 600 1536 620 1524 640 Z" :fill="c('stone-3')" />
    <rect x="1496" y="586" width="28" height="8" rx="3" :fill="c('stone')" />

    <!-- the lady, in white muslin -->
    <Figure
      part="lady"
      :x="800"
      :y="770"
      :scale="0.92"
      robe="highlight"
      trim="cloth-b"
      hair="long"
      hair-color="wood-3"
      mood="happy"
      mood-to="sad"
    >
      <template #held-l>
        <g data-part="lady-flowers" opacity="0" transform="rotate(-40)">
          <Bouquet />
        </g>
      </template>
      <template #held-r>
        <g data-part="lady-case" opacity="0" transform="rotate(40)">
          <GiftCase />
        </g>
      </template>
    </Figure>

    <!-- the two suitors, in tailcoats and cravats -->
    <Figure
      part="suitor-a"
      :x="520"
      :y="800"
      body="coat"
      robe="cloth-b"
      trim="highlight"
      legs="cloth-c"
      hair="short"
      hair-color="hair"
      :look="0.6"
      mood="happy"
    >
      <template #held-r>
        <g data-part="a-flowers" transform="rotate(60)">
          <Bouquet />
        </g>
      </template>
    </Figure>
    <Figure
      part="suitor-b"
      :x="1080"
      :y="800"
      body="coat"
      robe="green-3"
      trim="highlight"
      legs="cloth-c"
      hair="short"
      hair-color="gold-2"
      :look="-0.6"
      mood="happy"
    >
      <template #held-l>
        <g data-part="b-case" transform="rotate(-60)">
          <GiftCase />
        </g>
      </template>
    </Figure>

    <!-- the triangle -->
    <Threads
      part="ties"
      :points="[
        [548, 540],
        [1052, 540],
        [800, 530],
      ]"
      :pairs="[
        [0, 2],
        [1, 2],
      ]"
      color="pink"
      :width="7"
    />
    <Threads
      part="bond"
      :points="[
        [1052, 540],
        [548, 540],
      ]"
      :pairs="[[0, 1]]"
      :bend="0.22"
      color="pink"
      :width="7"
    />
    <Threads
      part="bond-bright"
      :points="[
        [1052, 540],
        [548, 540],
      ]"
      :pairs="[[0, 1]]"
      :bend="0.22"
      color="gold"
      :width="10"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'
import {
  Backdrop,
  Candle,
  Figure,
  Fire,
  Mirror,
  SceneStage,
  Threads,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** a posy of flowers; anchor = the hand round the stems, flowers toward -y */
const Bouquet = defineComponent(() => () =>
  h('g', [
    h('path', {
      d: 'M -4 10 L -14 -40 M 0 10 L 0 -44 M 4 10 L 14 -40',
      stroke: c('green-3'),
      'stroke-width': 5,
      'stroke-linecap': 'round',
    }),
    ...[
      [-16, -46, 'pink'],
      [0, -54, 'cloth-a'],
      [16, -46, 'gold'],
      [-6, -40, 'highlight'],
      [8, -38, 'pink'],
    ].map(([x, y, col]) =>
      h('circle', { cx: x, cy: y, r: 11, fill: c(col as string) })
    ),
    h('path', { d: 'M -10 -24 L 10 -24 L 6 -8 L -6 -8 Z', fill: c('highlight') }),
  ])
)
/** a small jewel case; anchor = the hand underneath it */
const GiftCase = defineComponent(() => () =>
  h('g', [
    h('rect', { x: -22, y: -34, width: 44, height: 28, rx: 4, fill: c('cloth-a') }),
    h('rect', { x: -22, y: -34, width: 44, height: 9, rx: 4, fill: c('ink'), opacity: 0.2 }),
    h('circle', { cx: 0, cy: -18, r: 3.5, fill: c('gold') }),
  ])
)

function build({ tl, p, establish, turn, blink, bob, draw, flicker }: SceneApi) {
  tl.set(p('bond-bright'), { opacity: 0 }, 0)
  establish()
  flicker(p('hearth', 'flame'), 0)

  // both suitors bow and press their gifts on her
  turn(p('suitor-a', 'arm-r'), 0.1, -60, 0.35, 'power2.out')
  turn(p('suitor-b', 'arm-l'), 0.1, 60, 0.35, 'power2.out')
  tl.to(p('suitor-a', 'pose'), { rotation: 10, duration: 0.35, ease: 'power2.out' }, 0.1)
  tl.to(p('suitor-b', 'pose'), { rotation: -10, duration: 0.35, ease: 'power2.out' }, 0.1)
  turn(p('lady', 'arm-l'), 0.45, 40, 0.25)
  turn(p('lady', 'arm-r'), 0.45, -40, 0.25)
  tl.set(`${p('a-flowers')}, ${p('b-case')}`, { opacity: 0 }, 0.7)
  tl.set(`${p('lady-flowers')}, ${p('lady-case')}`, { opacity: 1 }, 0.7)
  turn(p('suitor-a', 'arm-r'), 0.72, 0, 0.3)
  turn(p('suitor-b', 'arm-l'), 0.72, 0, 0.3)
  tl.to(`${p('suitor-a', 'pose')}, ${p('suitor-b', 'pose')}`, { rotation: 0, duration: 0.3 }, 0.72)
  blink('lady', 0.8)

  // the triangle draws itself
  draw(p('ties', 'thread-0'), 0.8, 0.3)
  draw(p('ties', 'thread-1'), 0.85, 0.3)
  draw(p('bond', 'thread-0'), 0.95, 0.35)

  // her threads fade; the one between the men glows
  tl.to(p('ties'), { opacity: 0.12, duration: 0.35 }, 1.3)
  tl.to(p('bond-bright'), { opacity: 1, duration: 0.35 }, 1.3)
  tl.to(p('suitor-a', 'eyes'), { x: 14, duration: 0.2 }, 1.3)
  tl.to(p('suitor-b', 'eyes'), { x: -14, duration: 0.2 }, 1.3)
  tl.to(p('lady', 'face'), { opacity: 0, duration: 0.15 }, 1.45)
  tl.to(p('lady', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.45)

  // they step together and shake hands
  tl.to(`${p('ties')}, ${p('bond')}, ${p('bond-bright')}`, { opacity: 0, duration: 0.3 }, 1.55)
  tl.to(p('suitor-a'), { x: 950, duration: 0.4, ease: 'power1.inOut' }, 1.5)
  bob(p('suitor-a', 'pose'), 1.5, 0.4, 6, 0.2)
  tl.to(p('suitor-b'), { x: 1204, duration: 0.3, ease: 'power1.inOut' }, 1.6)
  bob(p('suitor-b', 'pose'), 1.6, 0.3, 6, 0.15)
  turn(p('suitor-a', 'arm-r'), 1.8, -45, 0.15)
  turn(p('suitor-b', 'arm-l'), 1.8, 45, 0.15)
  tl.to(
    [p('suitor-a', 'arm-r'), p('suitor-b', 'arm-l')].join(', '),
    { y: '+=8', duration: 0.07, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    1.95
  )

  // and walk off together, leaving her holding the gifts
  turn(p('suitor-a', 'arm-r'), 2.25, 0, 0.15)
  turn(p('suitor-b', 'arm-l'), 2.25, 0, 0.15)
  tl.to(p('suitor-a'), { x: 1780, duration: 0.55, ease: 'power1.in' }, 2.25)
  tl.to(p('suitor-b'), { x: 2040, duration: 0.55, ease: 'power1.in' }, 2.25)
  bob(p('suitor-a', 'pose'), 2.25, 0.55, 6, 0.18)
  bob(p('suitor-b', 'pose'), 2.25, 0.55, 6, 0.18)
  tl.to(p('lady', 'eyes'), { x: 12, duration: 0.25 }, 2.25)
  turn(p('lady', 'arm-l'), 2.35, 75, 0.3)
  turn(p('lady', 'arm-r'), 2.35, -75, 0.3)
  tl.to(p('lady', 'head'), { rotation: 6, duration: 0.3 }, 2.4)
}
</script>
