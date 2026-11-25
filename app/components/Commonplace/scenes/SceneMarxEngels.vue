<!--
  Marx & Engels, selections — the table from Capital. A Victorian carpenter in his open workshop
  builds a plain wooden table. He slides it along the bench through to the shop window next door,
  where a blank price tag is hung beside it. Then the table stands on its head and begins to dance,
  gleaming, while the carpenter behind it fades to a grey shadow of himself.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" time="day" :skyline="false" />

    <!-- the shopfront: brick, a plain sign board, a workshop bay (left) and a shop window (right) -->
    <rect x="80" y="130" width="1440" height="650" :fill="c('brick-2')" />
    <rect x="80" y="130" width="1440" height="650" :fill="c('ink')" opacity="0.06" />
    <g :stroke="c('ink')" stroke-width="3" opacity="0.14">
      <path v-for="r in 12" :key="r" :d="`M 80 ${130 + r * 54} L 1520 ${130 + r * 54}`" />
    </g>
    <rect x="80" y="130" width="1440" height="92" :fill="c('wood-3')" />
    <rect x="80" y="216" width="1440" height="12" :fill="c('wood-2')" />
    <!-- an unlettered fascia -->
    <rect x="130" y="148" width="1340" height="56" :fill="c('wood-2')" opacity="0.5" />

    <!-- workshop bay: dim inside, shavings on the floor -->
    <rect x="150" y="270" width="560" height="440" :fill="c('wood-3')" />
    <rect x="150" y="270" width="560" height="440" :fill="c('ink')" opacity="0.5" />
    <path d="M 150 640 L 710 640 L 710 710 L 150 710 Z" :fill="c('wood-2')" opacity="0.7" />
    <!-- tools on the back wall: saw and a hanging plane -->
    <path d="M 220 330 L 360 360 L 358 384 L 220 350 Z" :fill="c('metal')" />
    <rect x="212" y="326" width="22" height="30" rx="5" :fill="c('wood')" />
    <rect x="450" y="320" width="64" height="26" rx="4" :fill="c('wood-2')" />
    <path d="M 560 310 L 640 310 L 640 330 L 560 330 Z" :fill="c('metal-2')" />
    <path d="M 570 330 L 570 400 M 630 330 L 630 400" :stroke="c('wood-2')" stroke-width="6" />

    <!-- shop window: glass behind a frame, a display shelf -->
    <rect x="860" y="270" width="600" height="440" :fill="c('wood-2')" />
    <rect x="876" y="286" width="568" height="408" :fill="c('paper-2')" />
    <rect x="876" y="286" width="568" height="408" :fill="c('sky')" opacity="0.35" />
    <rect x="876" y="620" width="568" height="74" :fill="c('wood-2')" opacity="0.55" />
    <!-- a swag of cloth above the display -->
    <path d="M 876 286 C 960 350 1040 350 1100 296 C 1170 350 1250 350 1444 290 L 1444 286 Z" :fill="c('cloth-a')" />

    <!-- the pier between the bays, and the sill that runs across both -->
    <rect x="710" y="270" width="150" height="440" :fill="c('brick')" />
    <rect x="710" y="270" width="150" height="440" :fill="c('ink')" opacity="0.08" />
    <rect x="140" y="702" width="1330" height="22" :fill="c('stone-2')" />

    <!-- the carpenter -->
    <Figure
      part="carpenter"
      :x="330"
      :y="702"
      :scale="0.92"
      body="coat"
      robe="cloth-c"
      legs="wood-3"
      trim="wood"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      hat="cap"
      hat-color="wood-2"
      :arm-r="-30"
      mood="neutral"
    >
      <template #hand-r>
        <g data-part="hammer">
          <rect x="-4" y="-70" width="8" height="70" rx="3" :fill="c('wood-2')" />
          <rect x="-20" y="-86" width="40" height="22" rx="3" :fill="c('metal')" />
        </g>
      </template>
    </Figure>

    <!-- the carpenter's bench: its top runs level with the window shelf -->
    <rect x="160" y="620" width="520" height="22" :fill="c('wood-2')" />
    <rect x="180" y="642" width="22" height="60" :fill="c('wood-2')" />
    <rect x="640" y="642" width="22" height="60" :fill="c('wood-2')" />
    <!-- ledge carrying the bench on through the wall to the window -->
    <rect x="680" y="620" width="190" height="12" :fill="c('wood-2')" />

    <!-- the table: made of boards, then walked along the ledge -->
    <KitPlace part="table" :x="500" :y="553">
      <g data-part="table-glow" opacity="0">
        <circle r="100" :fill="c('glow')" opacity="0.28" />
        <circle r="62" :fill="c('glow')" opacity="0.3" />
      </g>
      <g data-part="legs">
        <rect x="-96" y="-52" width="20" height="116" :fill="c('wood-2')" />
        <rect x="76" y="-52" width="20" height="116" :fill="c('wood-2')" />
        <rect x="-76" y="-46" width="152" height="12" :fill="c('wood-3')" />
      </g>
      <g data-part="top">
        <rect x="-114" y="-70" width="228" height="20" rx="3" :fill="c('wood-3')" />
        <rect x="-114" y="-56" width="228" height="6" :fill="c('ink')" opacity="0.15" />
        <path d="M -60 -66 L 20 -66 M 40 -60 L 90 -60" :stroke="c('wood-2')" stroke-width="3" opacity="0.5" />
      </g>
      <g data-part="gleam" opacity="0">
        <path v-for="(g, i) in glints" :key="i" :transform="`translate(${g[0]} ${g[1]}) scale(${g[2]})`" d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" :fill="c('highlight')" />
      </g>
    </KitPlace>

    <!-- blank price tag, hung in the window -->
    <KitPlace part="tag" :x="1360" :y="300">
      <path d="M 0 0 L 0 84" :stroke="c('ink')" stroke-width="3" />
      <path d="M -30 104 L -14 86 L 14 86 L 30 104 L 30 190 L -30 190 Z" :fill="c('paper')" :stroke="c('wood-2')" stroke-width="3" />
      <circle cx="0" cy="98" r="4" :fill="c('wood-2')" />
      <circle cx="0" cy="156" r="14" :fill="c('gold')" />
    </KitPlace>

    <!-- glass sheen over the window -->
    <path d="M 900 286 L 980 286 L 900 480 Z M 1010 286 L 1050 286 L 920 640 L 900 640 L 900 600 Z" :fill="c('highlight')" opacity="0.14" />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const glints = [
  [-110, -120, 1],
  [100, -140, 0.7],
  [-30, -170, 0.5],
  [120, -40, 0.6],
]

function build({ tl, p, establish, turn }: SceneApi) {
  establish()
  tl.set(p('legs'), { opacity: 0 }, 0)
  tl.set(p('top'), { y: -90, opacity: 0 }, 0)
  tl.set(p('tag'), { opacity: 0, scale: 0.5 }, 0)

  // he builds it: legs go up, the top comes down, hammer taps
  tl.to(p('legs'), { opacity: 1, duration: 0.2 }, 0.25)
  tl.to(p('top'), { y: 0, opacity: 1, duration: 0.35, ease: 'bounce.out' }, 0.5)
  for (const t of [0.55, 0.85]) {
    turn(p('carpenter', 'arm-r'), t, -80, 0.14, 'power2.out')
    turn(p('carpenter', 'arm-r'), t + 0.14, -30, 0.14, 'power4.in')
  }
  tl.to(p('carpenter', 'pose'), { y: -6, duration: 0.14, yoyo: true, repeat: 3 }, 0.55)

  // he pushes it along the bench and through to the window
  turn(p('carpenter', 'arm-r'), 1.15, -70, 0.2)
  tl.to(p('carpenter'), { x: 400, duration: 0.5, ease: 'power1.inOut' }, 1.15)
  tl.to(p('table'), { x: 1150, duration: 0.65, ease: 'power2.inOut' }, 1.2)
  tl.to(p('tag'), { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, 1.75)
  turn(p('carpenter', 'arm-r'), 1.8, -10, 0.25)

  // it stands on its head and dances, gleaming; the maker goes grey
  tl.to(p('table'), { y: 480, duration: 0.2, ease: 'power2.out' }, 1.85)
  tl.to(p('table'), { scale: 1.5, duration: 0.4, ease: 'power2.inOut' }, 1.85)
  tl.to(p('table'), { rotation: 180, duration: 0.35, ease: 'power2.inOut' }, 1.85)
  tl.to(p('table'), { y: 515, duration: 0.2, ease: 'bounce.out' }, 2.15)
  tl.to(p('table-glow'), { opacity: 1, duration: 0.3 }, 2.15)
  tl.to(p('gleam'), { opacity: 1, duration: 0.3 }, 2.2)
  for (const [i, a] of [8, -8, 6, -6, 0].entries())
    tl.to(p('table'), { rotation: 180 + a, duration: 0.16, ease: 'sine.inOut' }, 2.35 + i * 0.16)
  tl.to(p('table'), { y: 490, duration: 0.16, yoyo: true, repeat: 3, ease: 'sine.out' }, 2.35)
  tl.to(p('carpenter'), { opacity: 0.32, filter: 'grayscale(1) brightness(1.8)', duration: 0.8 }, 1.9)
}
</script>
