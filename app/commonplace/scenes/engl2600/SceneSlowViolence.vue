<!--
  Nixon, Slow Violence — a time-lapse of a riverside village below a distant refinery. Suns and
  moons whir across the sky; nothing dramatic happens, but the river dulls to a muddy brown, the
  fish thin out, the leaves go from the trees and the two children on the bank grow up. Midway a
  TV news van rolls through, looks about for a spectacle, finds none, and drives on out of frame.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="river" time="day" :celestial="[-500, -500]" />

    <!-- the refinery on the far hills: tanks, a column, a stack, a haze of smoke -->
    <g data-part="refinery">
      <g :fill="c('stone-2')">
        <rect x="1040" y="440" width="80" height="44" />
        <ellipse cx="1080" cy="440" rx="40" ry="9" :fill="c('stone')" />
        <rect x="1130" y="430" width="90" height="54" />
        <ellipse cx="1175" cy="430" rx="45" ry="10" :fill="c('stone')" />
        <rect x="1230" y="440" width="70" height="44" />
        <ellipse cx="1265" cy="440" rx="35" ry="8" :fill="c('stone')" />
      </g>
      <g :fill="c('metal-2')">
        <rect x="1330" y="330" width="26" height="154" />
        <rect x="1328" y="330" width="30" height="8" :fill="c('metal')" />
        <rect x="1366" y="368" width="22" height="116" />
        <rect x="1410" y="300" width="14" height="184" />
      </g>
      <g :fill="c('stone-3')" opacity="0.8">
        <rect x="1330" y="376" width="26" height="6" />
        <rect x="1330" y="414" width="26" height="6" />
        <rect x="1410" y="360" width="14" height="6" />
      </g>
      <path d="M 1090 440 L 1090 400 L 1170 400 L 1170 430 M 1220 440 L 1330 400 M 1300 460 L 1360 420" fill="none" :stroke="c('metal')" stroke-width="5" />
      <g :fill="c('stone-2')">
        <circle data-part="smoke" cx="1417" cy="284" r="20" opacity="0.6" />
        <circle data-part="smoke" cx="1417" cy="284" r="16" opacity="0.6" />
        <circle data-part="smoke" cx="1417" cy="284" r="24" opacity="0.6" />
        <circle data-part="smoke" cx="1417" cy="284" r="18" opacity="0.6" />
      </g>
    </g>
    <!-- the haze it leaves, thickening over the years -->
    <rect data-part="haze" width="1600" height="720" :fill="c('stone-2')" opacity="0" />

    <!-- far bank: the village -->
    <g v-for="h in houses" :key="h.x" :transform="`translate(${h.x} 690) scale(${h.s})`">
      <rect x="-70" y="-90" width="140" height="90" :fill="c(h.wall)" />
      <path d="M -88 -86 L 0 -150 L 88 -86 Z" :fill="c(h.roof)" />
      <rect x="-14" y="-52" width="28" height="52" :fill="c('wood-2')" />
      <rect x="30" y="-72" width="26" height="26" :fill="c('night-2')" />
      <rect x="-56" y="-72" width="26" height="26" :fill="c('night-2')" />
    </g>
    <g v-for="(t, i) in farTrees" :key="`ft${i}`">
      <Tree kind="bare" :x="t[0]" :y="t[1]" :scale="t[2]" />
      <Tree data-part="leafy" kind="round" :x="t[0]" :y="t[1]" :scale="t[2]" leaves="green" />
    </g>

    <!-- the river's slow change: a muddy brown stain over the water -->
    <path
      data-part="stain"
      d="M 0 680 C 300 665 600 690 900 680 C 1200 670 1400 685 1600 678 L 1600 800 C 1300 810 1000 790 700 805 C 400 815 200 798 0 806 Z"
      :fill="c('ground')"
      opacity="0"
    />
    <!-- the fish -->
    <g
      v-for="(f, i) in fish"
      :key="`fi${i}`"
      data-part="fish"
      :transform="`translate(${f[0]} ${f[1]}) scale(${f[2] * 1.3})`"
    >
      <path d="M -22 0 C -10 -12 12 -12 24 0 C 12 10 -10 10 -22 0 Z M -20 0 L -34 -10 L -34 10 Z" :fill="c('foam')" />
      <circle cx="14" cy="-2" r="2" :fill="c('ink')" />
    </g>

    <!-- near bank -->
    <path
      d="M 0 800 C 300 790 600 812 900 800 C 1200 790 1400 806 1600 798 L 1600 900 L 0 900 Z"
      :fill="c('near')"
    />
    <path d="M 0 872 C 400 862 900 880 1600 866 L 1600 900 L 0 900 Z" :fill="c('ground')" />

    <g v-for="(t, i) in nearTrees" :key="`nt${i}`">
      <Tree kind="bare" :x="t[0]" :y="t[1]" :scale="t[2]" />
      <Tree data-part="leafy" kind="round" :x="t[0]" :y="t[1]" :scale="t[2]" leaves="green" />
    </g>

    <!-- two children on the bank who grow up -->
    <template v-for="k in kids" :key="k.part">
      <Figure
        :part="`${k.part}-child`"
        :x="k.x"
        :y="k.y"
        :scale="1"
        age="child"
        v-bind="k.look"
        mood="happy"
      />
      <Figure
        :part="`${k.part}-adult`"
        :x="k.x"
        :y="k.y"
        :scale="0.98"
        v-bind="k.look"
        mood="neutral"
      />
    </template>

    <!-- the news van: a dish on the roof, nobody about -->
    <KitPlace part="van" :x="-300" :y="896" :scale="0.8">
      <rect x="-130" y="-120" width="230" height="92" :fill="c('highlight')" />
      <rect x="-130" y="-70" width="230" height="14" :fill="c('cloth-a')" />
      <path d="M 100 -120 L 150 -120 L 184 -72 L 188 -28 L 100 -28 Z" :fill="c('highlight')" />
      <path d="M 110 -110 L 146 -110 L 172 -74 L 110 -74 Z" :fill="c('sky')" />
      <rect x="-130" y="-34" width="318" height="12" :fill="c('metal')" />
      <g data-part="dish" data-pivot transform="translate(-30 -120)">
        <path d="M 0 0 L 0 -34" :stroke="c('metal')" stroke-width="7" />
        <path d="M -30 -50 C -16 -26 16 -26 30 -50 C 14 -40 -14 -40 -30 -50 Z" :fill="c('metal-2')" :stroke="c('metal')" stroke-width="4" transform="translate(0 -4) rotate(-20)" />
      </g>
      <circle cx="-70" cy="-22" r="26" :fill="c('ink')" />
      <circle cx="-70" cy="-22" r="12" :fill="c('metal-2')" />
      <circle cx="130" cy="-22" r="26" :fill="c('ink')" />
      <circle cx="130" cy="-22" r="12" :fill="c('metal-2')" />
    </KitPlace>

    <!-- day and night: the night veil, then the sun and moon on their wheel (clipped to the sky) -->
    <rect data-part="veil" width="1600" height="900" :fill="c('night')" opacity="0" />
    <clipPath id="sv-sky">
      <path d="M 0 0 L 1600 0 L 1600 490 C 1460 500 1320 450 1120 460 C 900 470 760 545 560 520 C 380 500 200 470 0 540 Z" />
    </clipPath>
    <g clip-path="url(#sv-sky)">
      <g data-part="wheel">
        <Celestial time="day" :x="170" :y="720" :scale="0.8" />
        <Celestial time="night" :x="1430" :y="720" :scale="0.8" />
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Celestial,  Figure,  KitPlace,  SceneStage,  Tree,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const houses = [
  { x: 150, s: 0.8, wall: 'cloth-c', roof: 'cloth-a' },
  { x: 330, s: 0.7, wall: 'wood-3', roof: 'wood-2' },
  { x: 500, s: 0.85, wall: 'highlight', roof: 'brick' },
  { x: 700, s: 0.7, wall: 'cloth-c', roof: 'wood-2' },
]
const farTrees: [number, number, number][] = [
  [60, 692, 0.3],
  [600, 692, 0.34],
  [820, 692, 0.3],
  [1010, 694, 0.36],
  [1500, 690, 0.32],
]
const nearTrees: [number, number, number][] = [
  [1330, 848, 0.95],
  [1530, 848, 0.8],
  [90, 848, 0.8],
]
const fish: [number, number, number][] = [
  [130, 760, 1.2],
  [330, 735, 0.9],
  [560, 770, 0.8],
  [820, 745, 1],
  [1020, 765, 0.9],
  [1260, 725, 0.9],
  [1370, 772, 0.8],
  [1500, 740, 0.9],
]
const kids = [
  {
    part: 'kid-a',
    x: 1420,
    y: 842,
    look: {
      body: 'dress',
      robe: 'cloth-a',
      skirt: 'cloth-b',
      skin: 'skin-3',
      skin2: 'skin-3-shade',
      hair: 'long',
      hairColor: 'ink',
    },
  },
  {
    part: 'kid-b',
    x: 1490,
    y: 846,
    look: {
      body: 'suit',
      robe: 'cloth-c',
      legs: 'wood-2',
      trim: 'cloth-c',
      skin: 'skin-4',
      skin2: 'skin-4-shade',
      hair: 'short',
      hairColor: 'ink',
    },
  },
]

function build({ tl, p, root, establish }: SceneApi) {
  const q = (s: string) => Array.from(root.querySelectorAll(p(s)))
  const smoke = q('smoke')
  const fishEls = q('fish')
  const leafy = root.querySelectorAll(p('leafy') + ' ' + p('canopy'))
  tl.set(p('kid-a-adult') + ',' + p('kid-b-adult'), { opacity: 0 }, 0)
  establish()

  // suns and moons whir across the sky, nights falling over the village between them
  tl.to(p('wheel'), { rotation: 770, svgOrigin: '800 720', duration: 2.5, ease: 'none' }, 0)
  const day = 2.5 / (770 / 360)
  for (let i = 0; i < 2; i++) {
    tl.to(p('veil'), { opacity: 0.5, duration: 0.14, ease: 'sine.inOut' }, i * day + 0.46 * day)
    tl.to(p('veil'), { opacity: 0, duration: 0.14, ease: 'sine.inOut' }, i * day + 0.95 * day)
  }

  // the refinery smokes, and the haze creeps over the whole valley
  smoke.forEach((el, i) => {
    tl.fromTo(
      el,
      { x: 0, y: 0, scale: 0.6, opacity: 0.6 },
      { x: 230 + i * 20, y: -70 - i * 12, scale: 2.4 + i * 0.3, opacity: 0, duration: 1.1, ease: 'power1.out' },
      0.1 + i * 0.5 + (i > 1 ? 0.2 : 0)
    )
  })
  tl.to(p('haze'), { opacity: 0.32, duration: 2.5, ease: 'power1.in' }, 0)

  // the river dulls
  tl.to(p('stain'), { opacity: 0.6, duration: 2.5, ease: 'power1.in' }, 0)
  // the fish thin out, a few swimming on
  fishEls.forEach((el, i) => {
    tl.to(el, { x: i % 2 ? '-=90' : '+=80', duration: 2.5, ease: 'sine.inOut' }, 0)
    if (i !== 5) tl.to(el, { opacity: 0, duration: 0.4 }, 0.5 + i * 0.22)
  })
  // the trees lose their leaves
  tl.to(leafy, { opacity: 0, scale: 0.8, duration: 0.7, stagger: 0.15, ease: 'power1.in' }, 0.7)

  // the children grow up
  for (const k of ['kid-a', 'kid-b']) {
    tl.to(p(`${k}-child`), { scale: 1.3, duration: 1.0, ease: 'power1.inOut' }, 0.9)
    tl.to(p(`${k}-child`), { opacity: 0, duration: 0.3 }, 1.6)
    tl.fromTo(p(`${k}-adult`), { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 0.98, duration: 0.3 }, 1.6)
  }

  // a news van rolls through, pauses to look around for something to film, and drives on
  tl.to(p('van'), { x: 720, duration: 0.7, ease: 'power2.out' }, 0.6)
  tl.to(p('dish'), { rotation: 30, duration: 0.2, ease: 'sine.inOut' }, 1.3)
  tl.to(p('dish'), { rotation: -30, duration: 0.3, ease: 'sine.inOut' }, 1.5)
  tl.to(p('dish'), { rotation: 0, duration: 0.15, ease: 'sine.inOut' }, 1.8)
  tl.to(p('van'), { x: 1950, duration: 0.7, ease: 'power2.in' }, 1.95)
}
</script>
