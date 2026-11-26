<!--
  The Minister's Black Veil — a plain New England meetinghouse on a Sunday morning. The
  congregation sits waiting in the pews; Mr. Hooper walks in wearing a black crape veil over his
  face. Heads turn as he passes, faces fall into alarm, and he turns to them, veiled.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="paper" parlor-window="none" />

    <!-- tall plain windows of clear glass -->
    <g v-for="x in [190, 1250]" :key="x" :transform="`translate(${x} 0)`">
      <path
        d="M 0 520 L 0 210 Q 0 140 80 130 Q 160 140 160 210 L 160 520 Z"
        :fill="c('wood-3')"
      />
      <path
        d="M 14 506 L 14 216 Q 14 156 80 146 Q 146 156 146 216 L 146 506 Z"
        :fill="c('sky')"
      />
      <path
        d="M 80 146 L 80 506 M 14 300 L 146 300 M 14 410 L 146 410"
        :stroke="c('wood-3')"
        stroke-width="7"
      />
    </g>

    <!-- the congregation, seated -->
    <Figure
      v-for="(m, i) in congregation"
      :key="i"
      :part="`c${i}`"
      :x="m.x"
      :y="720"
      :scale="0.64"
      v-bind="m.look"
      mood="neutral"
      mood-to="alarmed"
    />
    <!-- the pew in front of them -->
    <rect x="120" y="640" width="1360" height="120" :fill="c('wood')" />
    <rect x="110" y="632" width="1380" height="18" rx="6" :fill="c('wood-3')" />
    <path d="M 120 700 L 1480 700" :stroke="c('wood-2')" stroke-width="6" />

    <!-- Mr. Hooper, in black gown and bands, with the veil -->
    <Figure
      part="hooper"
      :x="800"
      :y="880"
      :scale="0.95"
      robe="ink"
      trim="highlight"
      hat="veil"
      hair-color="hair"
      :look="0"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** Sunday dress: men in dark coats, women in white caps (an aisle left clear for Hooper) */
const congregation = [
  {
    x: 190,
    look: { body: 'coat', robe: 'ink', trim: 'highlight', hairColor: 'hair' },
  },
  {
    x: 385,
    look: {
      robe: 'cloth-b',
      hat: 'bonnet',
      hatColor: 'highlight',
      hair: 'long',
    },
  },
  {
    x: 580,
    look: {
      body: 'coat',
      robe: 'wood-2',
      trim: 'highlight',
      hairColor: 'metal',
      beard: true,
    },
  },
  {
    x: 1020,
    look: { robe: 'ink', hat: 'bonnet', hatColor: 'highlight', hair: 'long' },
  },
  {
    x: 1215,
    look: {
      body: 'coat',
      robe: 'stone-2',
      trim: 'highlight',
      hairColor: 'gold',
    },
  },
  {
    x: 1410,
    look: {
      robe: 'cloth-d',
      hat: 'bonnet',
      hatColor: 'highlight',
      hair: 'long',
    },
  },
] as const

function build({ tl, p, establish, bob, zoom }: SceneApi) {
  establish()

  // he walks slowly in, veiled
  tl.from(p('hooper'), { x: -120, duration: 1.3, ease: 'power1.out' }, 0)
  bob(p('hooper', 'pose'), 0, 1.3, 5, 0.42)

  // heads turn after him, one by one, and faces fall
  congregation.forEach((m, i) => {
    const at = 0.25 + (m.x / 1300) * 0.9
    tl.to(
      p(`c${i}`, 'head'),
      { rotation: m.x > 800 ? 8 : -8, duration: 0.3 },
      at
    )
    tl.to(p(`c${i}`, 'eyes'), { x: m.x > 800 ? -10 : 10, duration: 0.25 }, at)
    tl.to(p(`c${i}`, 'face'), { opacity: 0, duration: 0.12 }, at + 0.2)
    tl.to(p(`c${i}`, 'face-alt'), { opacity: 1, duration: 0.12 }, at + 0.2)
  })
  // one of the women puts a hand to her mouth
  tl.to(
    p('c3', 'arm-r'),
    { rotation: 125, duration: 0.3, ease: 'power2.out' },
    1.3
  )

  // he stops among them and turns his veiled face to the room
  tl.to(
    p('hooper', 'pose'),
    { y: -6, duration: 0.12, yoyo: true, repeat: 1 },
    1.4
  )
  zoom(1.7, 1.35, 0.7, { x: 800, y: 560 })
}
</script>
