<!--
  Strange Case of Dr Jekyll and Mr Hyde (Stevenson, 1886) — Jekyll's cabinet above the old
  laboratory, by lamplight: the barred window on the court, the glass press, the business table,
  the fire on the hearth and the cheval glass. He holds the graduated glass while the draught turns
  from red to dark purple to a watery green (Lanyon's account), and drinks. In the cheval glass his
  reflection shrinks into the smaller, hunched Hyde while Jekyll's own outline wavers.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="night"
      wall="green-4"
      parlor-window="left"
    >
      <template #view>
        <!-- the window on the court is barred with iron -->
        <rect x="260" y="170" width="260" height="300" :fill="c('night')" />
        <path
          d="M 212 400 L 212 260 L 330 200 L 330 470 Z"
          :fill="c('ink')"
          opacity="0.35"
        />
        <path
          d="M 292 170 L 292 470 M 357 170 L 357 470 M 422 170 L 422 470 M 487 170 L 487 470"
          :stroke="c('metal-2')"
          stroke-width="7"
        />
      </template>
    </Backdrop>
    <!-- lamplight dims the room -->
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.18" />

    <!-- the glass press: shelves of bottles behind glazed doors -->
    <g>
      <rect x="590" y="292" width="210" height="468" :fill="c('wood-2')" />
      <rect x="578" y="280" width="234" height="22" rx="3" :fill="c('wood')" />
      <rect x="606" y="312" width="86" height="300" :fill="c('ink')" opacity="0.55" />
      <rect x="698" y="312" width="86" height="300" :fill="c('ink')" opacity="0.55" />
      <g v-for="(row, r) in pressRows" :key="r">
        <rect
          x="606"
          :y="row.y"
          width="178"
          height="6"
          :fill="c('wood')"
        />
        <g v-for="(b, i) in row.bottles" :key="i">
          <rect
            :x="b.x"
            :y="row.y - b.h"
            width="16"
            :height="b.h"
            rx="4"
            :fill="c(b.c)"
            opacity="0.85"
          />
          <rect
            :x="b.x + 5"
            :y="row.y - b.h - 8"
            width="6"
            height="10"
            :fill="c(b.c)"
            opacity="0.85"
          />
        </g>
      </g>
      <path
        d="M 606 312 L 640 312 L 606 360 Z M 698 312 L 730 312 L 698 356 Z"
        :fill="c('highlight')"
        opacity="0.18"
      />
      <path
        d="M 692 312 L 692 612 M 784 312 L 784 612"
        :stroke="c('wood')"
        stroke-width="6"
      />
      <rect x="606" y="630" width="178" height="110" rx="4" :fill="c('ink')" opacity="0.2" />
    </g>

    <!-- the business table: lamp, papers, the phial and the paper of salt -->
    <Table :x="700" :y="790" :width="360" :cloth="false" />
    <Lamp part="lamp" kind="table" :x="590" :y="652" />
    <g>
      <rect x="640" y="636" width="70" height="14" rx="2" :fill="c('paper')" transform="rotate(-6 675 643)" />
      <rect x="652" y="628" width="64" height="12" rx="2" :fill="c('paper-2')" transform="rotate(4 684 634)" />
      <!-- the phial of blood-red liquor -->
      <rect x="760" y="600" width="22" height="50" rx="7" :fill="c('red')" />
      <rect x="765" y="586" width="12" height="16" rx="2" :fill="c('metal')" />
      <rect x="764" y="606" width="5" height="34" rx="2" :fill="c('highlight')" opacity="0.35" />
      <!-- a folded paper of white crystalline salt -->
      <path d="M 800 650 L 852 650 L 840 634 L 812 634 Z" :fill="c('paper')" />
      <path d="M 814 636 C 822 626 832 626 838 636 Z" :fill="c('highlight')" />
    </g>

    <!-- the hearth: a good fire glowing on it -->
    <g>
      <rect x="20" y="500" width="236" height="24" rx="3" :fill="c('stone')" />
      <rect x="30" y="524" width="216" height="236" :fill="c('stone-2')" />
      <path d="M 68 760 L 68 610 Q 138 570 208 610 L 208 760 Z" :fill="c('ink')" />
      <Fire part="hearth" :x="138" :y="756" :scale="0.62" />
      <rect x="20" y="752" width="236" height="18" :fill="c('stone')" />
    </g>

    <!-- the cheval glass, with his reflection in it -->
    <Mirror part="glass" kind="cheval" :x="1290" :y="800" :scale="1.26">
      <!-- the reflected room: green wall, wainscot, lamplight -->
      <rect x="-100" y="-430" width="200" height="360" :fill="c('green-4')" opacity="0.55" />
      <rect x="-100" y="-210" width="200" height="140" :fill="c('wood-3')" opacity="0.4" />
      <circle cx="70" cy="-250" r="60" :fill="c('glow')" opacity="0.18" />
      <Figure
        part="mirror-jekyll"
        :x="18"
        :y="-50"
        :scale="0.8"
        flip
        v-bind="jekyllDress"
        :arm-r="-60"
        :look="0.8"
        mood="neutral"
      >
        <template #hand-r>
          <g data-part="cup" data-pivot transform="rotate(60)">
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" :fill="c('highlight')" opacity="0.35" />
            <rect data-part="liq-red" x="-12" y="-30" width="24" height="50" :fill="c('red')" />
            <rect data-part="liq-purple" x="-12" y="-30" width="24" height="50" :fill="c('cloth-d')" opacity="0" />
            <rect data-part="liq-green" x="-12" y="-30" width="24" height="50" :fill="c('green-3')" opacity="0" />
          </g>
        </template>
      </Figure>
      <!-- Hyde: smaller, hunched, in the same (now too large) clothes -->
      <Figure
        part="mirror-hyde"
        :x="18"
        :y="-50"
        :scale="0.74"
        flip
        v-bind="jekyllDress"
        hair-color="ink"
        :lean="-5"
        :tilt="-8"
        :arm-l="8"
        :arm-r="-8"
        :look="0.9"
        mood="cool"
      />
    </Mirror>

    <!-- Jekyll -->
    <KitPlace part="jekyll-wrap" :x="930" :y="800" :scale="1.2">
      <Figure
        part="jekyll"
        v-bind="jekyllDress"
        :arm-r="-60"
        :look="0.4"
        mood="neutral"
        :mood-to="['alarmed']"
      >
        <template #hand-r>
          <g data-part="cup" data-pivot transform="rotate(60)">
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" :fill="c('highlight')" opacity="0.4" />
            <g data-part="liquid" data-pivot>
              <rect data-part="liq-red" x="-12" y="-30" width="24" height="50" :fill="c('red')" />
              <rect data-part="liq-purple" x="-12" y="-30" width="24" height="50" :fill="c('cloth-d')" opacity="0" />
              <rect data-part="liq-green" x="-12" y="-30" width="24" height="50" :fill="c('green-3')" opacity="0" />
            </g>
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" fill="none" :stroke="c('highlight')" stroke-width="3" opacity="0.7" />
            <path d="M -6 -50 L -5 10" :stroke="c('highlight')" stroke-width="3" opacity="0.5" />
            <!-- small fumes of vapour -->
            <path
              data-part="fume"
              d="M 0 -66 C -14 -84 12 -96 -2 -116 C -12 -128 6 -140 0 -152"
              fill="none"
              :stroke="c('highlight')"
              stroke-width="5"
              stroke-linecap="round"
              opacity="0"
            />
          </g>
        </template>
      </Figure>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  Fire,
  KitPlace,
  Lamp,
  Mirror,
  SceneStage,
  Table,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** large, well-made, smooth-faced man of fifty, in a black frock coat */
const jekyllDress = {
  body: 'coat' as const,
  robe: 'ink',
  legs: 'stone-2',
  trim: 'ink',
  hair: 'short' as const,
  hairColor: 'hair',
}

const pressRows = [
  {
    y: 410,
    bottles: [
      { x: 616, h: 44, c: 'green-2' },
      { x: 640, h: 56, c: 'metal' },
      { x: 664, h: 38, c: 'gold-2' },
      { x: 712, h: 50, c: 'metal' },
      { x: 738, h: 40, c: 'cloth-b' },
      { x: 760, h: 54, c: 'stone' },
    ],
  },
  {
    y: 510,
    bottles: [
      { x: 620, h: 50, c: 'metal' },
      { x: 646, h: 40, c: 'wood-3' },
      { x: 708, h: 46, c: 'green-4' },
      { x: 732, h: 58, c: 'metal' },
      { x: 758, h: 42, c: 'gold' },
    ],
  },
  {
    y: 604,
    bottles: [
      { x: 616, h: 42, c: 'stone' },
      { x: 642, h: 54, c: 'metal-2' },
      { x: 668, h: 40, c: 'cloth-b' },
      { x: 716, h: 48, c: 'metal' },
      { x: 744, h: 36, c: 'green-2' },
    ],
  },
]

function build({ tl, p, establish, flicker, blink }: SceneApi) {
  establish()
  flicker(p('lamp', 'halo'), 0)
  flicker(p('hearth', 'flame'), 0)
  tl.set(p('mirror-hyde'), { opacity: 0, scale: 0.8 }, 0)

  // he studies the glass: the draught brightens from red to dark purple…
  tl.to(p('jekyll', 'eyes'), { y: 6, duration: 0.2 }, 0.2)
  tl.to(p('fume'), { opacity: 0.5, y: -10, duration: 0.5 }, 0.4)
  tl.to(p('liq-purple'), { opacity: 1, duration: 0.18 }, 0.55)
  // …which fades again, more slowly, to a watery green
  tl.to(p('liq-green'), { opacity: 1, duration: 0.45 }, 0.9)
  tl.to(p('fume'), { opacity: 0, y: -30, duration: 0.4 }, 1.0)
  blink('jekyll', 1.15)

  // and drinks
  const arm = { rotation: -152, duration: 0.3, ease: 'power2.inOut' }
  const cup = { rotation: 30, duration: 0.3, ease: 'power2.inOut' }
  tl.to(p('jekyll', 'arm-r'), arm, 1.3)
  tl.to(p('jekyll', 'cup'), cup, 1.3)
  tl.to(p('mirror-jekyll', 'arm-r'), arm, 1.3)
  tl.to(p('mirror-jekyll', 'cup'), cup, 1.3)
  tl.to(p('jekyll', 'head'), { rotation: 16, duration: 0.3 }, 1.3)
  tl.to(p('jekyll', 'liquid'), { opacity: 0, duration: 0.25 }, 1.5)
  tl.to(p('mirror-jekyll', 'liq-green'), { opacity: 0, duration: 0.25 }, 1.5)
  const down = { rotation: -15, duration: 0.25, ease: 'power2.in' }
  tl.to(p('jekyll', 'arm-r'), down, 1.7)
  tl.to(p('jekyll', 'cup'), { rotation: 15, duration: 0.25 }, 1.7)
  tl.to(p('mirror-jekyll', 'arm-r'), down, 1.7)
  tl.to(p('mirror-jekyll', 'cup'), { rotation: 15, duration: 0.25 }, 1.7)
  tl.to(p('jekyll', 'head'), { rotation: 0, duration: 0.25 }, 1.7)

  // his own outline wavers…
  tl.to(
    p('jekyll-wrap'),
    {
      skewX: 3,
      duration: 0.09,
      yoyo: true,
      repeat: 7,
      ease: 'sine.inOut',
    },
    1.85
  )
  tl.to(
    p('jekyll'),
    { opacity: 0.7, duration: 0.09, yoyo: true, repeat: 5 },
    1.9
  )
  tl.to(p('jekyll', 'face'), { opacity: 0, duration: 0.12 }, 1.9)
  tl.to(p('jekyll', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.9)
  tl.to(p('jekyll', 'arm-l'), { rotation: 35, duration: 0.25 }, 1.9)
  tl.to(p('jekyll', 'eyes'), { x: 10, y: 0, duration: 0.2 }, 2.1)

  // …while in the glass he shrinks into Hyde
  tl.to(
    p('mirror-jekyll'),
    { scale: 0.62, opacity: 0, duration: 0.55, ease: 'power2.in' },
    1.95
  )
  tl.to(
    p('mirror-hyde'),
    { scale: 0.62, opacity: 1, duration: 0.55, ease: 'power2.out' },
    2.0
  )
}
</script>
