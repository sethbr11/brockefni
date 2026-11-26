<!--
  John Donne — "The Good-morrow". Two lovers wake at dawn in a small chamber; between them, two
  separate hemispheres slide together into a single glowing golden globe as the room's walls
  dissolve outward into a wide open sky ("makes one little room an everywhere").
-->
<template>
  <SceneStage :build="build">
    <!-- wide open sky & morning sun revealed when the little room opens -->
    <Backdrop variant="hills" time="day" :celestial="[800, 250]" />

    <!-- the "little room": walls, floor, and window framing the dawn -->
    <KitPlace part="room" :x="800" :y="450">
      <rect x="-800" y="-450" width="1600" height="740" :fill="c('stone-3')" />
      <rect x="-800" y="290" width="1600" height="160" :fill="c('wood-2')" />
      <rect x="-800" y="276" width="1600" height="16" :fill="c('wood')" />
      <!-- central window opening -->
      <rect x="-220" y="-330" width="440" height="360" :fill="c('sky')" />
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
    </KitPlace>

    <!-- glowing aura behind the united globe -->
    <KitPlace part="globe-glow" :x="800" :y="490">
      <circle r="135" :fill="c('glow')" opacity="0.28" />
      <circle r="96" :fill="c('glow')" opacity="0.35" />
    </KitPlace>

    <!-- left hemisphere -->
    <KitPlace part="hemi-l" :x="680" :y="490">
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
    <KitPlace part="hemi-r" :x="920" :y="490">
      <path d="M 0 -76 A 76 76 0 0 1 0 76 Z" :fill="c('gold-2')" />
      <path
        d="M 0 -76 C 34 -42 34 42 0 76 M 0 -24 L 68 -24 M 0 24 L 68 24"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="4"
        opacity="0.65"
      />
    </KitPlace>

    <!-- the two lovers -->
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
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="lover-2"
      :x="1120"
      :y="740"
      :scale="0.9"
      body="dress"
      robe="cloth-a"
      skirt="cloth-c"
      trim="gold"
      hair="long"
      hair-color="hair"
      :look="-1"
      mood="neutral"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, turn }: SceneApi) {
  establish()
  tl.set(p('globe-glow'), { opacity: 0, scale: 0.7 }, 0)

  // the two lovers step inward and smile
  tl.to(p('lover-1'), { x: 560, duration: 0.85, ease: 'power1.inOut' }, 0.4)
  tl.to(p('lover-2'), { x: 1040, duration: 0.85, ease: 'power1.inOut' }, 0.4)
  tl.to(p('lover-1', 'face'), { opacity: 0, duration: 0.35 }, 0.9)
  tl.to(p('lover-1', 'face-alt'), { opacity: 1, duration: 0.35 }, 0.9)
  tl.to(p('lover-2', 'face'), { opacity: 0, duration: 0.35 }, 0.9)
  tl.to(p('lover-2', 'face-alt'), { opacity: 1, duration: 0.35 }, 0.9)
  turn(p('lover-1', 'arm-l'), 1.0, 38, 0.55)
  turn(p('lover-2', 'arm-r'), 1.0, -38, 0.55)

  // "two better hemispheres" unite into one glowing globe
  tl.to(p('hemi-l'), { x: 800, duration: 0.75, ease: 'power2.inOut' }, 0.8)
  tl.to(p('hemi-r'), { x: 800, duration: 0.75, ease: 'power2.inOut' }, 0.8)
  tl.to(p('globe-glow'), { opacity: 1, scale: 1, duration: 0.6 }, 1.35)

  // "makes one little room an everywhere": the chamber walls dissolve into open sky
  tl.to(
    p('room'),
    { scale: 1.12, opacity: 0, duration: 0.95, ease: 'power2.inOut' },
    1.25
  )
}
</script>
