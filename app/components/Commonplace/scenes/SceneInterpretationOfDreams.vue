<!--
  Freud, The Interpretation of Dreams — a Vienna bedroom, 1899. A man sleeps; a dream cloud rises
  over him showing a rebus: a house with a boat on its roof beside the sea, and a running man with
  no head (his hat floats where the head should be). The pieces shuffle, then lock into the hidden
  picture they were disguising: the boat settles in the water, the hat drops onto the runner's
  head. Manifest content, then latent content: the dream as a rebus to be read.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="night" wall="green-4" curtain="cloth-b" parlor-window="right" />

    <!-- a wardrobe, a rug, and a night table with a candle -->
    <rect x="40" y="250" width="210" height="512" rx="6" :fill="c('wood-3')" />
    <rect x="52" y="266" width="86" height="470" rx="4" :fill="c('wood-2')" />
    <rect x="152" y="266" width="86" height="470" rx="4" :fill="c('wood-2')" />
    <circle cx="128" cy="500" r="6" :fill="c('gold')" />
    <circle cx="162" cy="500" r="6" :fill="c('gold')" />
    <rect x="30" y="240" width="230" height="22" rx="4" :fill="c('wood')" />
    <ellipse cx="1290" cy="800" rx="360" ry="34" :fill="c('cloth-a')" opacity="0.55" />
    <rect x="880" y="632" width="100" height="12" :fill="c('wood')" />
    <rect x="890" y="644" width="10" height="116" :fill="c('wood')" />
    <rect x="960" y="644" width="10" height="116" :fill="c('wood')" />
    <rect x="892" y="660" width="76" height="60" rx="4" :fill="c('wood-2')" />
    <circle cx="930" cy="690" r="4" :fill="c('gold')" />
    <Candle part="candle" :x="930" :y="632" :h="58" :scale="0.9" />

    <!-- the bed: frame, mattress, pillow -->
    <rect x="1030" y="700" width="530" height="30" rx="6" :fill="c('wood')" />
    <rect x="1040" y="730" width="18" height="40" :fill="c('wood-3')" />
    <rect x="1534" y="730" width="18" height="40" :fill="c('wood-3')" />
    <rect x="1520" y="520" width="44" height="250" rx="12" :fill="c('wood-3')" />
    <rect x="1012" y="628" width="34" height="142" rx="10" :fill="c('wood-3')" />
    <rect x="1040" y="672" width="490" height="34" rx="12" :fill="c('cloth-c')" />
    <ellipse cx="1448" cy="662" rx="74" ry="28" :fill="c('highlight')" />

    <!-- the sleeper, lying with his head on the pillow, then the blanket over him -->
    <Figure
      part="sleeper"
      :x="1120"
      :y="650"
      :scale="0.92"
      :rotate="90"
      robe="cloth-c"
      hair="short"
      hair-color="hair"
      hat="cap"
      hat-color="cloth-a"
      beard
      beard-color="hair"
      eyes="closed"
      mood="neutral"
      :arms="false"
    />
    <g data-part="blanket">
      <path
        d="M 1060 668 Q 1160 636 1300 640 Q 1360 640 1384 650 L 1388 712 Q 1230 724 1060 712 Z"
        :fill="c('cloth-b')"
      />
      <path d="M 1384 650 Q 1396 680 1388 712" fill="none" :stroke="c('highlight')" stroke-width="8" stroke-linecap="round" />
      <path d="M 1100 672 Q 1220 650 1340 660" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.14" />
    </g>

    <!-- the dream: small bubbles rise from his head, then the cloud -->
    <circle data-part="bub-0" cx="1380" cy="590" r="11" :fill="c('highlight')" />
    <circle data-part="bub-1" cx="1250" cy="565" r="18" :fill="c('highlight')" />
    <circle data-part="bub-2" cx="1090" cy="510" r="28" :fill="c('highlight')" />

    <KitPlace part="dream" :x="630" :y="290">
      <g transform="scale(1.12)">
      <circle v-for="(s, i) in scallops" :key="i" :cx="s.x" :cy="s.y" :r="s.r" :fill="c('highlight')" />
      <ellipse rx="350" ry="180" :fill="c('highlight')" />
      <clipPath id="dream-pane"><ellipse rx="332" ry="160" /></clipPath>
      <g clip-path="url(#dream-pane)">
        <rect x="-330" y="-160" width="660" height="320" :fill="c('sky-2')" />
        <!-- the sea at the left, grass at the right -->
        <path d="M -340 70 Q -300 58 -260 70 Q -220 82 -180 70 Q -150 62 -120 70 L -120 170 L -340 170 Z" :fill="c('water')" />
        <path d="M -320 100 Q -300 92 -280 100 Q -260 108 -240 100 M -230 126 Q -210 118 -190 126 Q -170 134 -150 126" fill="none" :stroke="c('water-2')" stroke-width="5" stroke-linecap="round" />
        <rect x="-120" y="100" width="460" height="70" :fill="c('green-3')" />
        <path d="M -124 100 Q -118 88 -100 100 Z" :fill="c('green-3')" />

        <!-- the house -->
        <g transform="translate(80 0)"><g data-part="house">
          <rect x="-60" y="-42" width="16" height="38" :fill="c('brick-2')" />
          <rect x="-190" y="10" width="150" height="92" :fill="c('cloth-c')" />
          <path d="M -206 12 L -115 -58 L -24 12 Z" :fill="c('brick')" />
          <rect x="-126" y="52" width="26" height="50" rx="3" :fill="c('wood-3')" />
          <rect x="-172" y="34" width="26" height="24" :fill="c('sky')" />
          <rect x="-86" y="34" width="26" height="24" :fill="c('sky')" />
        </g></g>

        <!-- the boat, on the roof -->
        <Boat part="boat" :x="-35" :y="-44" :scale="0.42" :rotate="-6" hull="highlight" stripe="cloth-a" />

        <!-- the runner -->
        <Figure
          part="runner"
          :x="170"
          :y="104"
          :scale="0.44"
          body="coat"
          robe="cloth-a"
          trim="highlight"
          legs="ink"
          hair="short"
          hair-color="hair"
          :lean="14"
          :arm-r="-60"
          :arm-l="60"
          mood="alarmed"
        />
        <!-- and his hat, hovering over the empty collar -->
        <KitPlace part="hat" :x="172" :y="-44">
          <ellipse cy="10" rx="26" ry="6" :fill="c('ink')" />
          <path d="M -17 10 Q -17 -16 0 -16 Q 17 -16 17 10 Z" :fill="c('ink')" />
          <rect x="-17" y="-2" width="34" height="5" :fill="c('cloth-a')" />
        </KitPlace>
      </g>
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Boat, Candle, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the cloud's scalloped rim */
const scallops = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return { x: Math.round(Math.cos(a) * 340), y: Math.round(Math.sin(a) * 172), r: 62 + (i % 3) * 8 }
})

function build({ tl, p, establish, flicker, bob }: SceneApi) {
  establish()
  flicker(p('candle', 'flame'), 0)
  tl.set(`${p('bub-0')}, ${p('bub-1')}, ${p('bub-2')}`, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, 0)
  tl.set(p('dream'), { scale: 0.08, opacity: 0 }, 0)
  tl.set(p('runner', 'head'), { opacity: 0 }, 0)
  tl.set(`${p('boat', 'oar-l')}, ${p('boat', 'oar-r')}`, { opacity: 0 }, 0)

  // he breathes
  bob(p('blanket'), 0, undefined, 3, 0.9)

  // the dream rises in bubbles, then the cloud
  ;[0, 1, 2].forEach((i) =>
    tl.to(p(`bub-${i}`), { opacity: 1, scale: 1, duration: 0.2, ease: 'back.out(2)' }, 0.35 + i * 0.15)
  )
  tl.to(p('dream'), { opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.4)' }, 0.85)
  tl.to(`${p('bub-0')}, ${p('bub-1')}, ${p('bub-2')}`, { opacity: 0.85, duration: 0.1 }, 1.4)

  // the headless man runs on the spot
  bob(p('runner', 'pose'), 1.2, 1.3, 8, 0.2)
  tl.to(p('runner', 'arm-r'), { rotation: -100, duration: 0.2, yoyo: true, repeat: 5 }, 1.2)
  tl.to(p('runner', 'arm-l'), { rotation: 100, duration: 0.2, yoyo: true, repeat: 5 }, 1.2)
  bob(p('hat'), 1.2, 1.3, 6, 0.3)

  // the pieces shuffle: the boat hops over to the runner, the hat to the house
  tl.to(p('boat'), { x: 60, y: -98, rotation: 354, duration: 0.45, ease: 'power2.inOut' }, 1.55)
  tl.to(p('hat'), { x: -35, y: -92, rotation: -360, duration: 0.45, ease: 'power2.inOut' }, 1.55)
  tl.to(p('house'), { y: -14, duration: 0.15, yoyo: true, repeat: 1 }, 1.7)

  // ... and lock into the hidden picture: boat to the sea, hat onto the head
  tl.to(p('boat'), { x: -180, y: 84, rotation: 0, duration: 0.5, ease: 'power2.in' }, 2.05)
  tl.to(p('hat'), { x: 176, y: -26, rotation: 0, duration: 0.5, ease: 'power2.inOut' }, 2.05)
  tl.set(p('runner', 'head'), { opacity: 1 }, 2.5)
  tl.to(p('runner', 'face'), { opacity: 1, duration: 0.01 }, 2.5)
  bob(p('boat', 'hull'), 2.55, undefined, 3, 0.5)
}
</script>
