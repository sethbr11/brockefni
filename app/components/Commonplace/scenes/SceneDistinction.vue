<!--
  Bourdieu, Distinction — a gallery. A visitor in a suit walks in from the left and stops at an
  abstract canvas; a visitor in work clothes walks in from the right and stops at a sunset
  picture. As each one settles on a picture, the floor under their feet moves: one platform
  rises, the other sinks. Taste sorts people into places. Both visitors are drawn with the same
  care and the same calm; neither picture is made out to be the better one.
-->
<template>
  <SceneStage :build="build">
    <!-- the gallery: pale walls, a picture rail, a parquet floor -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <rect y="0" width="1600" height="110" :fill="c('paper-2')" />
    <rect y="104" width="1600" height="10" :fill="c('stone-2')" opacity="0.6" />
    <rect y="700" width="1600" height="16" :fill="c('stone')" />
    <rect y="716" width="1600" height="184" :fill="c('wood')" />
    <path
      v-for="x in 24"
      :key="x"
      :d="`M ${800 + (x - 12.5) * 140} 716 L ${800 + (x - 12.5) * 340} 900`"
      :stroke="c('wood-3')"
      stroke-width="3"
      opacity="0.4"
    />
    <path d="M 0 770 L 1600 770 M 0 840 L 1600 840" :stroke="c('wood-3')" stroke-width="3" opacity="0.4" />

    <!-- track lights over the pictures -->
    <g v-for="x in [420, 800, 1180]" :key="x">
      <rect :x="x - 60" y="114" width="120" height="8" :fill="c('metal-2')" />
      <path :d="`M ${x - 18} 122 L ${x + 18} 122 L ${x + 10} 150 L ${x - 10} 150 Z`" :fill="c('metal')" />
    </g>

    <!-- a bench in the middle of the room, and a few quiet pictures between the two big ones -->
    <rect x="720" y="660" width="160" height="14" rx="3" :fill="c('wood-2')" />
    <rect x="732" y="674" width="12" height="40" :fill="c('wood-2')" />
    <rect x="856" y="674" width="12" height="40" :fill="c('wood-2')" />
    <g v-for="q in quiet" :key="q.x">
      <rect :x="q.x" :y="q.y" :width="q.w" :height="q.h" :fill="c('wood-2')" />
      <rect :x="q.x + 8" :y="q.y + 8" :width="q.w - 16" :height="q.h - 16" :fill="c(q.a)" />
      <rect :x="q.x + 8" :y="q.y + 8 + (q.h - 16) * 0.55" :width="q.w - 16" :height="(q.h - 16) * 0.45" :fill="c(q.b)" />
    </g>

    <!-- the abstract canvas (left): bold blocks and a sweep -->
    <g transform="translate(-50 -40)">
      <rect x="300" y="190" width="260" height="320" :fill="c('wood-3')" />
      <rect x="312" y="202" width="236" height="296" :fill="c('paper-2')" />
      <clipPath id="distinction-canvas"><rect x="312" y="202" width="236" height="296" /></clipPath>
      <g clip-path="url(#distinction-canvas)">
      <rect x="326" y="216" width="110" height="150" :fill="c('cloth-a')" />
      <rect x="436" y="216" width="98" height="96" :fill="c('cloth-b')" />
      <rect x="436" y="312" width="98" height="54" :fill="c('gold')" />
      <path d="M 340 450 C 390 390 460 490 520 420" fill="none" :stroke="c('ink')" stroke-width="14" stroke-linecap="round" />
      <circle cx="386" cy="290" r="28" :fill="c('paper')" />
      </g>
    </g>

    <!-- the sunset picture (right): sun low over water -->
    <g transform="translate(70 -30)">
      <rect x="1030" y="190" width="300" height="240" :fill="c('wood-3')" />
      <clipPath id="distinction-sunset"><rect x="1042" y="202" width="276" height="216" /></clipPath>
      <g clip-path="url(#distinction-sunset)">
        <rect x="1042" y="202" width="276" height="216" :fill="c('glow-2')" />
        <rect x="1042" y="202" width="276" height="90" :fill="c('sky')" opacity="0.5" />
        <circle cx="1180" cy="330" r="46" :fill="c('sun')" />
        <rect x="1042" y="338" width="276" height="80" :fill="c('water')" />
        <path d="M 1150 346 L 1210 346 M 1138 362 L 1222 362 M 1160 378 L 1200 378" :stroke="c('glow')" stroke-width="7" stroke-linecap="round" />
        <path d="M 1042 340 C 1100 320 1140 330 1180 336 C 1220 330 1280 318 1318 338 L 1318 342 L 1042 342 Z" :fill="c('far')" />
      </g>
    </g>

    <!-- the pits the platforms move in, and the platforms -->
    <g data-part="pit-r" opacity="0">
      <rect x="950" y="716" width="300" height="184" :fill="c('ink')" opacity="0.5" />
    </g>
    <g data-part="plat-l">
      <rect x="270" y="0" width="300" height="1" fill="none" />
      <rect x="270" y="716" width="300" height="12" rx="2" :fill="c('stone-2')" />
      <rect x="270" y="728" width="300" height="400" :fill="c('stone')" />
      <rect x="270" y="728" width="300" height="400" :fill="c('ink')" opacity="0.1" />
    </g>
    <g data-part="plat-r">
      <rect x="950" y="716" width="300" height="12" rx="2" :fill="c('stone-2')" />
      <rect x="950" y="728" width="300" height="400" :fill="c('stone')" />
      <rect x="950" y="728" width="300" height="400" :fill="c('ink')" opacity="0.1" />
    </g>

    <!-- visitors -->
    <Figure
      part="suit"
      :x="-80"
      :y="722"
      body="suit"
      robe="metal-2"
      legs="metal-2"
      trim="cloth-a"
      skin="skin-2"
      skin2="skin-2"
      hair="short"
      hair-color="hair"
      :look="0.8"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="work"
      :x="1680"
      :y="722"
      flip
      body="suit"
      robe="cloth-b"
      legs="wood-3"
      trim="cloth-b"
      hat="cap"
      hat-color="wood-2"
      skin="skin-4"
      skin2="skin-4-shade"
      hair="short"
      hair-color="ink"
      :look="0.8"
      mood="neutral"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const quiet = [
  { x: 640, y: 230, w: 90, h: 120, a: 'sky-2', b: 'ground' },
  { x: 870, y: 230, w: 90, h: 120, a: 'sky', b: 'far' },
  { x: 740, y: 400, w: 120, h: 80, a: 'cloth-c', b: 'wood-3' },
]

function build({ tl, p, establish, turn }: SceneApi) {
  establish()
  tl.set(p('plat-l'), { y: 0 }, 0)

  // they walk in, one from each side
  tl.to(p('suit'), { x: 480, duration: 1.3, ease: 'power1.out' }, 0.2)
  tl.to(p('suit', 'pose'), { y: -9, duration: 0.17, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.2)
  tl.to(p('work'), { x: 1110, duration: 1.3, ease: 'power1.out' }, 0.3)
  tl.to(p('work', 'pose'), { y: -9, duration: 0.17, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.3)

  // each settles in front of a picture, chin up
  turn(p('suit', 'head'), 1.5, -5, 0.3)
  turn(p('work', 'head'), 1.55, -5, 0.3)
  tl.to(p('suit', 'face'), { opacity: 0, duration: 0.15 }, 1.6)
  tl.to(p('suit', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.6)
  tl.to(p('work', 'face'), { opacity: 0, duration: 0.15 }, 1.65)
  tl.to(p('work', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.65)

  // and the floor under them sorts them: one platform rises, the other sinks
  tl.to(p('pit-r'), { opacity: 1, duration: 0.2 }, 1.6)
  tl.to([p('plat-l'), p('suit')], { y: '-=60', duration: 0.7, ease: 'power2.inOut' }, 1.7)
  tl.to([p('plat-r'), p('work')], { y: '+=70', duration: 0.7, ease: 'power2.inOut' }, 1.7)
}
</script>
