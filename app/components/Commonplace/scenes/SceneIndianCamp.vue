<!--
  Indian Camp (Hemingway) — the end of the story, not its middle. Early morning on the lake: Nick
  and his father row back from the camp as the sun comes up over the hills. Nick sits in the stern
  trailing his hand in the water, which feels warm in the sharp chill; a bass jumps, making a
  circle in the water, and Nick feels quite sure he will never die.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1180, 620]" />

    <!-- the far shore: dark hills and pines the sun is coming up behind -->
    <path
      d="M 0 548 L 0 470 C 200 440 420 470 600 450 C 820 426 1000 470 1200 446 C 1380 426 1500 456 1600 450 L 1600 548 Z"
      :fill="c('green-4')"
    />
    <path :d="pines" :fill="c('green-2')" />
    <path d="M 0 540 L 1600 540 L 1600 552 L 0 552 Z" :fill="c('green-4')" />

    <!-- mist on the water -->
    <!-- (soft, broad banks rather than thin lines, which read as stray bars) -->
    <g data-part="mist" :fill="c('highlight')" opacity="0.2">
      <rect x="60" y="566" width="560" height="26" rx="13" />
      <rect x="140" y="572" width="400" height="14" rx="7" />
      <rect x="740" y="584" width="680" height="24" rx="12" />
      <rect x="840" y="590" width="480" height="12" rx="6" />
      <rect x="280" y="612" width="500" height="22" rx="11" />
    </g>

    <!-- the bass, jumping -->
    <g data-part="ring" transform="translate(1190 698)" opacity="0">
      <ellipse
        rx="40"
        ry="8"
        fill="none"
        :stroke="c('foam')"
        stroke-width="5"
      />
    </g>
    <KitPlace part="bass" :x="1150" :y="700" :scale="1.6">
      <path
        d="M -34 0 C -20 -16 18 -16 32 0 C 18 14 -20 14 -34 0 Z"
        :fill="c('green-5')"
      />
      <path d="M -34 0 L -52 -14 L -50 14 Z" :fill="c('green-5')" />
      <circle cx="20" cy="-3" r="3" :fill="c('ink')" />
    </KitPlace>

    <!-- the boat, Nick's father at the oars, Nick in the stern -->
    <Boat
      part="boat"
      kind="dinghy"
      :x="640"
      :y="712"
      :scale="1.25"
      hull="wood"
      stripe="cloth-c"
    >
      <template #crew>
        <Figure
          part="nick"
          :x="-118"
          :y="-20"
          :scale="0.36"
          v-bind="cast.nickBoy"
          :look="0.6"
          :arm-l="35"
          mood="neutral"
          mood-to="happy"
        />
        <Figure
          part="father"
          :x="20"
          :y="-20"
          :scale="0.44"
          body="coat"
          robe="wood-2"
          shirt="cloth-c"
          trim="wood-2"
          hair-color="ink"
          beard
          beard-color="ink"
          :look="-0.4"
        />
      </template>
    </Boat>
    <!-- Nick's hand trailing in the water, and the wake behind the stern -->
    <path
      data-part="wake"
      d="M 470 706 C 430 712 380 716 330 720 M 470 714 C 430 724 390 732 350 740"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.7"
    />
    <!-- the water in front, so the boat sits in the lake -->
    <path :d="frontWater" :fill="c('water')" />
    <!-- the sun's path on the water carries on down through the near water (the backdrop's own
         glint stops at its edge, which left a cut-off box floating on the lake) -->
    <clipPath :id="clipId"><path :d="frontWater" /></clipPath>
    <rect
      :clip-path="`url(#${clipId})`"
      x="1120"
      y="680"
      width="120"
      height="220"
      :fill="c('sun')"
      opacity="0.14"
    />
    <path
      d="M 160 760 q 50 -12 100 0 M 900 740 q 50 -12 100 0 M 1300 790 q 60 -14 120 0 M 520 820 q 60 -14 120 0"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.5"
    />
    <!-- the early light over everything -->
    <rect
      data-part="dawn"
      width="1600"
      height="900"
      :fill="c('glow-2')"
      opacity="0.22"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import {
  Backdrop,
  Boat,
  Figure,
  KitPlace,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const frontWater =
  'M 0 696 C 120 690 240 702 360 696 S 600 690 720 696 S 960 702 1080 696 S 1320 690 1440 696 S 1560 702 1600 696 L 1600 900 L 0 900 Z'
const clipId = `cp-ic-${useId()}`

const pines = Array.from({ length: 24 }, (_, i) => {
  const x = i * 70 - 10
  const base = 548
  const h = 50 + ((i * 37) % 40)
  return `M ${x - 24} ${base} L ${x} ${base - h} L ${x + 24} ${base} Z`
}).join(' ')

function build({ tl, p, establish, bob, blink }: SceneApi) {
  tl.set(p('bass'), { opacity: 0 }, 0)
  establish()

  // the sun comes up behind the hills; the dawn light warms and fades
  tl.to(p('sun'), { y: '-=230', duration: 2.6, ease: 'power1.out' }, 0)
  tl.to(p('dawn'), { opacity: 0.08, duration: 2.6 }, 0)
  tl.to(p('mist'), { x: 60, opacity: 0.12, duration: 2.6, ease: 'none' }, 0)

  // his father rows them home across the still lake
  tl.to(p('boat'), { x: 780, duration: 2.6, ease: 'power1.inOut' }, 0)
  tl.to(p('wake'), { x: 140, duration: 2.6, ease: 'power1.inOut' }, 0)
  // four full strokes, 0.65 s each. The oar pivots at the oarlock: scaleX swings the blade fore
  // and aft (foreshortened as it comes round towards us), scaleY + y lift it. Catch: blade forward,
  // dropped in. Drive: it sweeps back under the water while he pulls the handles to his chest and
  // leans back. Finish: blade out, flat (feathered). Recovery: it swings forward above the water
  // while he reaches out towards the stern again.
  const oars = `${p('boat', 'oar-l')}, ${p('boat', 'oar-r')}`
  const out = { y: -14, scaleY: 0.42 }
  const stroke = 0.65
  tl.set(oars, { scaleX: 1, ...out }, 0)
  tl.set(p('father', 'arm-l'), { rotation: 70 }, 0)
  tl.set(p('father', 'arm-r'), { rotation: 30 }, 0)
  tl.set(p('father', 'pose'), { rotation: -7 }, 0)
  for (let i = 0; i < 4; i++) {
    const t = i * stroke
    // catch
    tl.to(oars, { y: 0, scaleY: 1, duration: 0.08, ease: 'power2.in' }, t)
    // drive
    tl.to(oars, { scaleX: 0.3, duration: 0.3, ease: 'power1.inOut' }, t + 0.06)
    tl.to(
      p('father', 'arm-l'),
      { rotation: 18, duration: 0.3, ease: 'power1.inOut' },
      t + 0.06
    )
    tl.to(
      p('father', 'arm-r'),
      { rotation: -22, duration: 0.3, ease: 'power1.inOut' },
      t + 0.06
    )
    tl.to(
      p('father', 'pose'),
      { rotation: 4, duration: 0.3, ease: 'power1.inOut' },
      t + 0.06
    )
    // finish
    tl.to(oars, { ...out, duration: 0.08, ease: 'power2.out' }, t + 0.36)
    if (i === 3) break // end on the finish, oars out of the water
    // recovery
    tl.to(oars, { scaleX: 1, duration: 0.25, ease: 'sine.inOut' }, t + 0.4)
    tl.to(
      p('father', 'arm-l'),
      { rotation: 70, duration: 0.25, ease: 'sine.inOut' },
      t + 0.4
    )
    tl.to(
      p('father', 'arm-r'),
      { rotation: 30, duration: 0.25, ease: 'sine.inOut' },
      t + 0.4
    )
    tl.to(
      p('father', 'pose'),
      { rotation: -7, duration: 0.25, ease: 'sine.inOut' },
      t + 0.4
    )
  }
  bob(p('boat', 'hull'), 0, undefined, 3, 1.4)
  blink('nick', 0.6)

  // a bass jumps, making a circle in the water
  tl.to(p('bass'), { opacity: 1, duration: 0.05 }, 1.1)
  tl.to(p('bass'), { y: 590, duration: 0.25, ease: 'power2.out' }, 1.1)
  tl.to(p('bass'), { y: 702, duration: 0.25, ease: 'power2.in' }, 1.35)
  tl.fromTo(
    p('bass'),
    { rotation: -40 },
    { rotation: 60, duration: 0.5, ease: 'none' },
    1.1
  )
  tl.set(p('bass'), { opacity: 0 }, 1.6)
  tl.set(p('ring'), { opacity: 0.9 }, 1.6)
  tl.from(
    p('ring'),
    {
      scale: 0.3,
      transformOrigin: '50% 50%',
      duration: 0.6,
      ease: 'power2.out',
    },
    1.6
  )
  tl.to(p('ring'), { opacity: 0, duration: 0.5 }, 1.9)

  // Nick turns to watch it, and is quite sure he will never die
  tl.to(p('nick', 'eyes'), { x: 10, duration: 0.2 }, 1.2)
  tl.to(p('nick', 'head'), { rotation: 8, duration: 0.3 }, 1.2)
  tl.to(p('nick', 'face'), { opacity: 0, duration: 0.15 }, 1.75)
  tl.to(p('nick', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.75)
}
</script>
