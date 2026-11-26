<!--
  Harlem (Hughes) — "What happens to a dream deferred?" A young man on a Harlem street in the hot
  sun holds his dream, a glowing orb, up over his head in both hands. It dries up like a raisin in the sun; it crusts
  and sugars over; it grows into a heavy load that bows him down — "Or does it explode?" It does.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" time="day" :celestial="[1240, 150]" />
    <!-- the beating sun -->
    <g data-part="heat" transform="translate(1240 150)" :fill="c('sun')">
      <circle r="140" opacity="0.18" />
    </g>

    <Figure
      part="man"
      v-bind="cast.hughes"
      :x="800"
      :y="840"
      :scale="1.3"
      :arm-l="178"
      :arm-r="-178"
      :look="0"
      mood="happy"
      :mood-to="['sad', 'alarmed']"
    />

    <!-- what he holds up over his head with both hands: the dream, which withers to a raisin,
         crusts with sugar, then swells into a sack that bears him down -->
    <g data-part="held" transform="translate(800 384)">
      <g data-part="sack">
        <path
          d="M -120 66 C -140 -30 -84 -84 0 -84 C 84 -84 140 -30 120 66 C 74 96 -74 96 -120 66 Z"
          :fill="c('wood')"
        />
        <path d="M -22 -84 L -36 -116 L 36 -116 L 22 -84 Z" :fill="c('wood')" />
        <path
          d="M -32 -88 L 32 -88"
          :stroke="c('wood-2')"
          stroke-width="10"
          stroke-linecap="round"
        />
        <path
          d="M -76 -6 C -36 12 36 12 76 -6 M -92 40 C -36 58 36 58 92 40"
          fill="none"
          :stroke="c('wood-2')"
          stroke-width="5"
          opacity="0.6"
        />
      </g>
      <g data-part="dream">
        <circle r="84" :fill="c('glow')" opacity="0.35" />
        <circle r="62" :fill="c('gold')" />
        <circle cx="-20" cy="-20" r="18" :fill="c('highlight')" opacity="0.6" />
      </g>
      <g data-part="raisin" transform="translate(0 30)">
        <ellipse rx="36" ry="27" :fill="c('cloth-d')" />
        <path
          d="M -26 -8 C -12 -18 6 -4 26 -14 M -22 10 C -6 0 10 16 26 6"
          fill="none"
          :stroke="c('ink')"
          stroke-width="4"
          opacity="0.5"
        />
        <g data-part="sugar" :fill="c('highlight')">
          <circle cx="-16" cy="-16" r="5" />
          <circle cx="14" cy="-19" r="4.5" />
          <circle cx="24" cy="8" r="5" />
          <circle cx="-4" cy="18" r="4.5" />
          <circle cx="-27" cy="5" r="4" />
          <circle cx="6" cy="-2" r="3.5" />
        </g>
      </g>
    </g>
    <!-- centred on the top of the sack, so his face stays visible under the blast -->
    <Burst part="boom" :x="800" :y="330" :scale="1.3" color="glow" />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Burst,  Figure,  SceneStage,  cast,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, pop, shake, turn }: SceneApi) {
  tl.set(
    `${p('raisin')}, ${p('sugar')}, ${p('sack')}, ${p('boom')}`,
    { opacity: 0 },
    0
  )
  establish()
  tl.to(
    p('heat'),
    {
      scale: 1.25,
      duration: 0.4,
      yoyo: true,
      repeat: 3,
      transformOrigin: '50% 50%',
    },
    0
  )

  // he holds his dream up high, glowing…
  tl.to(
    p('dream'),
    {
      scale: 1.08,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      transformOrigin: '50% 50%',
    },
    0.1
  )

  // …and in the sun it dries up like a raisin
  tl.to(
    p('dream'),
    {
      scale: 0.45,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
      transformOrigin: '50% 50%',
    },
    0.55
  )
  tl.set(p('raisin'), { opacity: 1 }, 0.85)
  tl.from(
    p('raisin'),
    { scale: 1.6, duration: 0.2, transformOrigin: '50% 50%' },
    0.85
  )
  tl.to(p('man', 'face'), { opacity: 0, duration: 0.15 }, 0.85)
  tl.to(p('man', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.85)

  // …crusts and sugars over
  tl.set(p('sugar'), { opacity: 1 }, 1.08)
  tl.from(
    `${p('sugar')} circle`,
    { scale: 0, transformOrigin: '50% 50%', duration: 0.12, stagger: 0.035 },
    1.08
  )

  // …swells into a heavy load, and bears him down
  tl.to(p('raisin'), { opacity: 0, duration: 0.15 }, 1.4)
  tl.set(p('sack'), { opacity: 1 }, 1.4)
  tl.from(
    p('sack'),
    {
      scale: 0.3,
      y: 40,
      duration: 0.3,
      ease: 'back.out(1.4)',
      transformOrigin: '50% 100%',
    },
    1.4
  )
  tl.to(
    p('man', 'pose'),
    { scaleY: 0.86, duration: 0.32, ease: 'power2.in' },
    1.66
  )
  turn(p('man', 'arm-l'), 1.66, 186, 0.32)
  turn(p('man', 'arm-r'), 1.66, -186, 0.32)
  tl.to(p('held'), { y: 436, duration: 0.32, ease: 'power2.in' }, 1.66)

  // Or does it explode?
  tl.to(
    p('sack'),
    {
      scale: 1.12,
      duration: 0.11,
      yoyo: true,
      repeat: 1,
      transformOrigin: '50% 50%',
    },
    2.0
  )
  tl.set(p('held'), { opacity: 0 }, 2.22)
  tl.set(p('boom'), { opacity: 1 }, 2.22)
  pop(p('boom'), 2.22, 0.3)
  shake(2.22, 18, 0.4)
  tl.to(
    p('man', 'pose'),
    { scaleY: 1, duration: 0.2, ease: 'back.out(2)' },
    2.22
  )
  turn(p('man', 'arm-l'), 2.22, 120, 0.2, 'back.out(2)')
  turn(p('man', 'arm-r'), 2.22, -120, 0.2, 'back.out(2)')
  tl.to(p('man', 'face-alt'), { opacity: 0, duration: 0.1 }, 2.22)
  tl.to(p('man', 'face-alt-2'), { opacity: 1, duration: 0.1 }, 2.22)
}
</script>
