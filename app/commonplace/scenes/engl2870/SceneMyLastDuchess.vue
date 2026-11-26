<!--
  My Last Duchess (Browning) — Ferrara, the Duke's gallery, c. 1560. The Duke draws back the
  curtain on his late Duchess's portrait for the Count's envoy. She smiles out of the frame; the
  envoy leans in, charmed; the Duke's look hardens, and the painted smile stops: "I gave commands;
  / Then all smiles stopped together."
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="red" parlor-window="none" />

    <!-- the portrait in its gilt frame -->
    <rect x="356" y="128" width="328" height="372" rx="6" :fill="c('gold-2')" />
    <rect x="370" y="142" width="300" height="344" :fill="c('gold')" />
    <clipPath id="duchess-canvas">
      <rect x="388" y="160" width="264" height="308" />
    </clipPath>
    <g clip-path="url(#duchess-canvas)">
      <rect x="388" y="160" width="264" height="308" :fill="c('green-4')" />
      <Figure
        part="duchess"
        :x="520"
        :y="640"
        :scale="1.1"
        robe="cloth-b"
        trim="gold"
        ornament="gold"
        hair="long"
        hair-color="gold-2"
        mood="happy"
        mood-to="neutral"
        :arms="false"
      />
    </g>
    <!-- the curtain the Duke keeps drawn over her -->
    <rect x="350" y="112" width="340" height="12" rx="6" :fill="c('wood-2')" />
    <KitPlace part="drape" :x="356" :y="122">
      <rect width="328" height="388" :fill="c('cloth-d')" />
      <path
        d="M 60 0 L 60 388 M 130 0 L 130 388 M 200 0 L 200 388 M 270 0 L 270 388"
        :stroke="c('ink')"
        stroke-width="10"
        opacity="0.15"
      />
    </KitPlace>

    <!-- Neptune taming a sea-horse, in bronze -->
    <rect x="1320" y="640" width="200" height="120" :fill="c('stone-3')" />
    <rect x="1306" y="626" width="228" height="18" :fill="c('stone')" />
    <g transform="translate(-16 0)">
      <g :fill="c('gold-2')">
        <!-- the sea-horse: a rearing horse's head and neck ending in a curling fish tail -->
        <path
          d="M 1340 626 C 1330 590 1350 560 1378 552 C 1372 524 1384 498 1404 490 L 1446 512 C 1450 518 1446 526 1438 526 L 1422 524 C 1428 540 1424 556 1410 566 C 1440 580 1450 610 1440 626 Z"
        />
        <path
          d="M 1340 626 C 1316 610 1312 586 1330 574 C 1326 596 1334 608 1350 614 Z"
        />
      </g>
      <!-- shade the sea-horse a little darker than the god, and give it an eye, ear and mane -->
      <path
        d="M 1340 626 C 1330 590 1350 560 1378 552 C 1372 524 1384 498 1404 490 L 1446 512 C 1450 518 1446 526 1438 526 L 1422 524 C 1428 540 1424 556 1410 566 C 1440 580 1450 610 1440 626 Z"
        :fill="c('ink')"
        opacity="0.18"
      />
      <path d="M 1398 494 L 1394 474 L 1410 490 Z" :fill="c('gold-2')" />
      <circle cx="1420" cy="504" r="3.5" :fill="c('ink')" opacity="0.7" />
      <path
        d="M 1394 498 C 1380 516 1378 540 1384 556 M 1384 516 L 1374 522 M 1381 530 L 1371 535 M 1380 544 L 1370 548 M 1336 600 C 1342 606 1350 606 1356 600 M 1344 588 C 1350 594 1358 594 1364 588"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.35"
      />
    </g>
    <Figure
      :x="1482"
      :y="626"
      :scale="0.56"
      skin="gold-2"
      skin2="gold-2"
      robe="gold-2"
      trim="gold-2"
      hair-color="gold-2"
      beard="long"
      beard-color="gold-2"
      :arm-r="-165"
      :arm-l="40"
      :arms="true"
      mood="stern"
    >
      <template #hand-r>
        <g
          transform="rotate(180)"
          :stroke="c('gold-2')"
          stroke-width="6"
          stroke-linecap="round"
          fill="none"
        >
          <path
            d="M 0 60 L 0 -150 M -18 -150 L -18 -118 M 18 -150 L 18 -118 M -18 -118 L 18 -118"
          />
        </g>
      </template>
    </Figure>

    <!-- the Duke and the envoy -->
    <Figure
      part="duke"
      :x="840"
      :y="800"
      :scale="0.92"
      robe="ink"
      trim="gold"
      ornament="gold"
      hat="cap"
      hat-color="ink"
      beard
      :look="-0.4"
      mood="happy"
      mood-to="stern"
    />
    <Figure
      part="envoy"
      :x="1100"
      :y="800"
      :scale="0.86"
      body="tunic"
      robe="cloth-b"
      trim="cloth-c"
      legs="cloth-c"
      hat="cap"
      hat-color="cloth-b"
      :look="-0.6"
      mood="neutral"
      :mood-to="['happy', 'alarmed']"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()

  // "Will't please you sit and look at her?" — he draws the curtain aside
  turn(p('duke', 'arm-l'), 0.3, 100, 0.3, 'power2.out')
  tl.to(
    p('drape'),
    { scaleX: 0.14, duration: 0.45, ease: 'power2.inOut' },
    0.55
  )
  turn(p('duke', 'arm-l'), 0.55, 135, 0.45, 'power2.inOut')
  turn(p('duke', 'arm-l'), 1.05, 0, 0.3)

  // the envoy leans in, charmed by her smile
  tl.to(p('envoy', 'pose'), { rotation: -7, duration: 0.4 }, 0.95)
  tl.to(p('envoy', 'eyes'), { x: -10, y: -6, duration: 0.3 }, 0.95)
  tl.to(p('envoy', 'face'), { opacity: 0, duration: 0.15 }, 1.05)
  tl.to(p('envoy', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.05)

  // the Duke watches him, and his look hardens
  tl.to(p('duke', 'eyes'), { x: 10, duration: 0.25 }, 1.35)
  tl.to(p('duke', 'face'), { opacity: 0, duration: 0.15 }, 1.5)
  tl.to(p('duke', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.5)
  blink('duke', 1.7)

  // "then all smiles stopped together"
  tl.to(p('duchess', 'face'), { opacity: 0, duration: 0.25 }, 1.85)
  tl.to(p('duchess', 'face-alt'), { opacity: 1, duration: 0.25 }, 1.85)
  tl.to(p('envoy', 'face-alt'), { opacity: 0, duration: 0.15 }, 2.05)
  tl.to(p('envoy', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 2.05)
  tl.to(p('envoy', 'pose'), { rotation: 2, duration: 0.3 }, 2.05)
}
</script>
