<!--
  Big Two-Hearted River (Hemingway) — Nick, back from the war, alone on the river in Michigan.
  Behind him on the far hills stand the charred stumps of the burned country; downstream the dark
  swamp he does not want to fish yet. He wades in the clear current, his rod bends, and a big trout
  leaps clear of the water; Nick braces, steady and glad.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="river" time="day" :celestial="[620, 140]" />

    <!-- the burned country on the far hills -->
    <g :fill="c('ink')" opacity="0.7">
      <path
        v-for="(s, i) in stumps"
        :key="i"
        :d="`M ${s[0] - 5} ${s[1]} L ${s[0] - 3} ${s[1] - s[2]} L ${s[0] + 3} ${s[1] - s[2]} L ${s[0] + 5} ${s[1]} Z`"
      />
    </g>
    <path
      d="M 0 600 C 120 580 260 590 380 600 L 380 640 L 0 650 Z"
      :fill="c('ink')"
      opacity="0.2"
    />

    <!-- the swamp downstream: close, dark cedars -->
    <path :d="swamp" :fill="c('green-4')" />
    <path :d="swamp" :fill="c('ink')" opacity="0.45" />

    <!-- the trout -->
    <KitPlace part="trout" :x="1110" :y="742">
      <path
        d="M -46 0 C -26 -20 26 -20 44 0 C 26 18 -26 18 -46 0 Z"
        :fill="c('stone-2')"
      />
      <path
        d="M -40 2 C -20 8 20 8 40 2"
        fill="none"
        :stroke="c('cloth-a')"
        stroke-width="5"
        opacity="0.8"
      />
      <path d="M -46 0 L -70 -18 L -66 18 Z" :fill="c('stone-2')" />
      <circle cx="-10" cy="-6" r="2.5" :fill="c('ink')" />
      <circle cx="8" cy="-8" r="2.5" :fill="c('ink')" />
      <circle cx="30" cy="-4" r="3" :fill="c('ink')" />
    </KitPlace>
    <g data-part="splash" transform="translate(1110 748)">
      <ellipse
        rx="56"
        ry="10"
        fill="none"
        :stroke="c('foam')"
        stroke-width="6"
      />
      <path
        d="M -30 -4 L -40 -30 M 0 -6 L 0 -38 M 30 -4 L 40 -30"
        :stroke="c('foam')"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>

    <!-- Nick, wading, with his fly rod -->
    <Figure
      part="nick"
      v-bind="cast.nick"
      :x="660"
      :y="815"
      :scale="0.85"
      hat="cap"
      hat-color="stone-2"
      :look="0.7"
      :arm-r="-40"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <g data-part="rod" data-pivot>
          <path
            d="M 0 30 L 0 -300"
            :stroke="c('wood-3')"
            stroke-width="6"
            stroke-linecap="round"
            transform="rotate(80)"
          />
        </g>
      </template>
    </Figure>
    <!-- the line, slack and then taut to the fish -->
    <path
      data-part="line-slack"
      :d="LINE_SLACK"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="2.5"
      opacity="0.85"
    />
    <path
      data-part="line-taut"
      :d="LINE_TAUT"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="2.5"
      opacity="0"
    />

    <!-- the current around his legs -->
    <path
      d="M 0 768 C 160 762 320 774 480 768 S 800 762 960 768 S 1280 774 1440 768 S 1560 762 1600 768 L 1600 806 C 1300 812 1000 798 700 808 C 400 816 200 802 0 806 Z"
      :fill="c('water')"
    />
    <path
      d="M 590 772 C 620 762 700 762 730 772 M 560 790 C 610 780 710 780 760 790"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.8"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  KitPlace,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, base y, height] of the burned stumps on the far hills */
const stumps: [number, number, number][] = [
  [40, 590, 60],
  [110, 584, 44],
  [170, 588, 70],
  [240, 592, 50],
  [300, 596, 36],
  [350, 600, 56],
]
const swamp = (() => {
  let d = 'M 1260 690 L 1260 560'
  for (let x = 1260, i = 0; x < 1620; x += 40, i++) {
    const top = 440 + ((i * 41) % 60)
    d += ` L ${x + 20} ${top} L ${x + 40} ${top + 70}`
  }
  return d + ' L 1620 690 Z'
})()
/** the fly line from the rod tip out to the water, and pulled tight by the fish */
const LINE_SLACK = 'M 926 523 C 990 600 1050 700 1100 744'
const LINE_TAUT = 'M 932 528 L 1110 742'

function build({ tl, p, establish, bob, turn, blink }: SceneApi) {
  tl.set(`${p('trout')}, ${p('splash')}`, { opacity: 0 }, 0)
  establish()
  bob(p('ripples'), 0, undefined, 4, 1.2)
  blink('nick', 0.4)

  // he works the fly down the current
  turn(p('nick', 'arm-r'), 0.2, -48, 0.4, 'sine.inOut')
  turn(p('nick', 'arm-r'), 0.6, -40, 0.4, 'sine.inOut')

  // a strike: the line snaps taut, the rod bows
  tl.set(p('line-slack'), { opacity: 0 }, 1.0)
  tl.set(p('line-taut'), { opacity: 0.9 }, 1.0)
  tl.to(
    p('nick', 'rod'),
    { rotation: 14, duration: 0.12, ease: 'power2.out' },
    1.0
  )
  tl.to(
    p('nick', 'rod'),
    { rotation: 8, duration: 0.08, yoyo: true, repeat: 5 },
    1.12
  )
  tl.to(
    p('nick', 'pose'),
    { rotation: -6, duration: 0.2, ease: 'back.out(2)' },
    1.0
  )

  // and the trout leaps clear of the river
  tl.set(`${p('trout')}, ${p('splash')}`, { opacity: 1 }, 1.15)
  tl.to(p('trout'), { y: 620, duration: 0.3, ease: 'power2.out' }, 1.15)
  tl.to(p('trout'), { y: 742, duration: 0.3, ease: 'power2.in' }, 1.45)
  tl.fromTo(
    p('trout'),
    { rotation: -50 },
    { rotation: 50, duration: 0.6, ease: 'none' },
    1.15
  )
  tl.from(
    p('splash'),
    { scale: 0.3, transformOrigin: '50% 50%', duration: 0.4 },
    1.15
  )
  tl.to(p('splash'), { opacity: 0, duration: 0.3 }, 1.5)
  tl.set(p('trout'), { opacity: 0 }, 1.75)
  tl.to(
    p('line-taut'),
    {
      rotation: 3,
      transformOrigin: '0% 0%',
      duration: 0.1,
      yoyo: true,
      repeat: 5,
    },
    1.15
  )

  // Nick braces, steady and glad
  tl.to(p('nick', 'face'), { opacity: 0, duration: 0.15 }, 1.6)
  tl.to(p('nick', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.6)
  turn(p('nick', 'arm-l'), 1.7, 30, 0.3)
  tl.to(p('nick', 'pose'), { rotation: -3, duration: 0.4 }, 1.8)
}
</script>
