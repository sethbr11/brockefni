<!--
  John Donne — "The Good-morrow". Two lovers wake at dawn in a small chamber; as the morning sun
  rises through the window, they open their eyes, step together, and reach inward as two separate
  hemispheres unite into a single glowing golden globe. The room's walls dissolve outward into a
  wide open sky ("makes one little room an everywhere").
-->
<template>
  <SceneStage :build="build">
    <!-- wide open sky & morning sun revealed through the window and when the little room opens -->
    <Backdrop variant="hills" time="day" :celestial="[800, 240]" />

    <!-- the "little room": walls with a true window cutout, floor, and morning light beam -->
    <KitPlace part="room" :x="800" :y="450">
      <!-- wall with rectangular window cutout (x: -220..220, y: -330..30) -->
      <path
        d="M -800 -450 H 800 V 290 H -800 Z M -220 -330 V 30 H 220 V -330 Z"
        fill-rule="evenodd"
        :fill="c('stone-3')"
      />
      <rect x="-800" y="290" width="1600" height="160" :fill="c('wood-2')" />
      <rect x="-800" y="276" width="1600" height="16" :fill="c('wood')" />
      <!-- window frame and mullions -->
      <rect
        x="-220"
        y="-330"
        width="440"
        height="360"
        fill="none"
        :stroke="c('wood-3')"
        stroke-width="18"
      />
      <path
        d="M 0 -330 L 0 30 M -220 -150 L 220 -150"
        :stroke="c('wood-3')"
        stroke-width="10"
      />
      <!-- morning light falling into the chamber -->
      <polygon
        data-part="beam"
        points="-220,30 220,30 420,450 -420,450"
        :fill="c('glow')"
        opacity="0"
      />
      <!-- pre-dawn dimness inside the room -->
      <rect
        data-part="night-dim"
        x="-800"
        y="-450"
        width="1600"
        height="900"
        :fill="c('night')"
        opacity="0.38"
      />
    </KitPlace>

    <!-- glowing aura behind the united globe -->
    <KitPlace part="globe-glow" :x="800" :y="490">
      <circle r="140" :fill="c('glow')" opacity="0.28" />
      <circle r="96" :fill="c('glow')" opacity="0.38" />
    </KitPlace>

    <!-- left hemisphere -->
    <KitPlace part="hemi-l" :x="660" :y="490">
      <path d="M 0 -76 A 76 76 0 0 0 0 76 Z" :fill="c('gold')" />
      <path
        d="M 0 -76 C -34 -42 -34 42 0 76 M -68 -24 L 0 -24 M -68 24 L 0 24"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4"
        opacity="0.65"
      />
    </KitPlace>

    <!-- right hemisphere -->
    <KitPlace part="hemi-r" :x="940" :y="490">
      <path d="M 0 -76 A 76 76 0 0 1 0 76 Z" :fill="c('gold-2')" />
      <path
        d="M 0 -76 C 34 -42 34 42 0 76 M 0 -24 L 68 -24 M 0 24 L 68 24"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4"
        opacity="0.65"
      />
    </KitPlace>

    <!-- the two lovers, waking at dawn -->
    <Figure
      part="lover-1"
      :x="480"
      :y="740"
      :scale="0.92"
      body="tunic"
      robe="cloth-b"
      legs="wood-3"
      trim="gold"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      :look="1"
      eyes="closed"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="lover-2"
      :x="1120"
      :y="740"
      :scale="0.9"
      body="robe"
      robe="cloth-a"
      trim="gold"
      hair="long"
      hair-color="hair"
      :look="-1"
      eyes="closed"
      mood="neutral"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, flicker, turn }: SceneApi) {
  establish()
  tl.set(p('sun'), { y: 410 }, 0)
  tl.set(p('globe-glow'), { opacity: 0, scale: 0.7 }, 0)
  tl.set(p('hemi-l'), { opacity: 0, scale: 0.85 }, 0)
  tl.set(p('hemi-r'), { opacity: 0, scale: 0.85 }, 0)

  // "good-morrow to our waking souls": dawn breaks through the window and both lovers wake
  tl.to(p('sun'), { y: 240, duration: 1.0, ease: 'power2.out' }, 0.25)
  tl.to(p('night-dim'), { opacity: 0, duration: 0.8, ease: 'power1.out' }, 0.3)
  tl.to(p('beam'), { opacity: 0.16, duration: 0.75, ease: 'power1.out' }, 0.45)

  for (const who of ['lover-1', 'lover-2']) {
    tl.to(p(who, 'eyes-closed'), { opacity: 0, duration: 0.25 }, 0.55)
    tl.to(p(who, 'eyes-open'), { opacity: 1, duration: 0.25 }, 0.55)
    tl.to(p(who, 'face'), { opacity: 0, duration: 0.35 }, 0.95)
    tl.to(p(who, 'face-alt'), { opacity: 1, duration: 0.35 }, 0.95)
  }

  // they step toward each other and reach inward
  tl.to(p('lover-1'), { x: 575, duration: 0.9, ease: 'power1.inOut' }, 0.65)
  tl.to(p('lover-2'), { x: 1025, duration: 0.9, ease: 'power1.inOut' }, 0.65)
  turn(p('lover-1', 'head'), 0.85, 6, 0.45)
  turn(p('lover-2', 'head'), 0.85, -6, 0.45)
  turn(p('lover-1', 'arm-r'), 1.0, -56, 0.6, 'power2.inOut')
  turn(p('lover-2', 'arm-l'), 1.0, 56, 0.6, 'power2.inOut')

  // "two better hemispheres" appear between them and unite into one glowing globe
  tl.to(
    [p('hemi-l'), p('hemi-r')],
    { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' },
    0.95
  )
  tl.to(p('hemi-l'), { x: 800, duration: 0.8, ease: 'power2.inOut' }, 1.2)
  tl.to(p('hemi-r'), { x: 800, duration: 0.8, ease: 'power2.inOut' }, 1.2)
  tl.to(
    p('globe-glow'),
    { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' },
    1.8
  )
  flicker(p('globe-glow'), 2.45)

  // "makes one little room an everywhere": the chamber walls dissolve into open sky
  tl.to(
    p('room'),
    { scale: 1.14, opacity: 0, duration: 1.05, ease: 'power2.inOut' },
    1.85
  )
}
</script>
