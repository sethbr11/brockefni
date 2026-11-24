<!--
  Harlem (Hughes) — "What happens to a dream deferred?" A young man on a Harlem street in the hot
  sun holds his dream, a glowing orb, in his hands. It dries up like a raisin in the sun; it crusts
  and sugars over; it grows into a heavy load that bows him down — "Or does it explode?" It does.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" time="day" :celestial="[1240, 150]" />
    <!-- the beating sun -->
    <g data-part="heat" transform="translate(1240 150)" :fill="c('sun')">
      <circle r="140" opacity="0.18" />
    </g>

    <!-- the heavy load (later): a burlap sack bowing him down -->
    <g data-part="load" transform="translate(800 400)">
      <path
        d="M -130 60 C -150 -40 -90 -100 0 -100 C 90 -100 150 -40 130 60 C 80 100 -80 100 -130 60 Z"
        :fill="c('wood')"
      />
      <path d="M -24 -100 L -40 -136 L 40 -136 L 24 -100 Z" :fill="c('wood')" />
      <path
        d="M -34 -104 L 34 -104"
        :stroke="c('wood-2')"
        stroke-width="10"
        stroke-linecap="round"
      />
      <path
        d="M -80 -20 C -40 0 40 0 80 -20 M -96 30 C -40 50 40 50 96 30"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="5"
        opacity="0.6"
      />
    </g>

    <Figure
      part="man"
      v-bind="cast.hughes"
      :x="800"
      :y="840"
      :scale="1.3"
      :arm-l="12"
      :arm-r="-140"
      :look="0.3"
      mood="happy"
      :mood-to="['sad', 'alarmed']"
    >
      <!-- the dream, held up to the sun; it withers to a raisin, then crusts with sugar -->
      <template #hand-r>
        <g data-part="dream" transform="translate(0 34)">
          <circle r="44" :fill="c('glow')" opacity="0.4" />
          <circle r="30" :fill="c('gold')" />
          <circle cx="-9" cy="-9" r="9" :fill="c('highlight')" opacity="0.6" />
        </g>
        <g data-part="raisin" transform="translate(0 26)">
          <ellipse rx="20" ry="15" :fill="c('cloth-d')" />
          <path
            d="M -14 -4 C -6 -10 4 -2 14 -8 M -12 6 C -3 0 6 9 14 3"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            opacity="0.5"
          />
          <g data-part="sugar" :fill="c('highlight')">
            <circle cx="-9" cy="-9" r="3.5" />
            <circle cx="8" cy="-11" r="3" />
            <circle cx="13" cy="5" r="3.5" />
            <circle cx="-3" cy="10" r="3" />
            <circle cx="-15" cy="3" r="2.5" />
          </g>
        </g>
      </template>
    </Figure>
    <Burst part="boom" :x="800" :y="360" :scale="1.3" color="glow" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Burst,
  Figure,
  SceneStage,
  cast,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, pop, shake, turn }: SceneApi) {
  tl.set(
    `${p('raisin')}, ${p('sugar')}, ${p('load')}, ${p('boom')}`,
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

  // he holds his dream up, glowing…
  tl.to(
    p('dream'),
    {
      scale: 1.12,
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
      scale: 0.5,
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
    { scale: 1.5, duration: 0.2, transformOrigin: '50% 50%' },
    0.85
  )
  tl.to(p('man', 'face'), { opacity: 0, duration: 0.15 }, 0.85)
  tl.to(p('man', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.85)

  // …crusts and sugars over
  tl.set(p('sugar'), { opacity: 1 }, 1.1)
  tl.from(
    `${p('sugar')} circle`,
    { scale: 0, transformOrigin: '50% 50%', duration: 0.12, stagger: 0.04 },
    1.1
  )

  // …sags like a heavy load on his back
  tl.to(p('raisin'), { opacity: 0, duration: 0.12 }, 1.42)
  tl.set(p('load'), { opacity: 1 }, 1.42)
  tl.from(
    p('load'),
    { scale: 0.15, x: 960, y: 260, duration: 0.3, ease: 'power2.out' },
    1.42
  )
  turn(p('man', 'arm-r'), 1.42, -8, 0.3)
  turn(p('man', 'arm-l'), 1.42, 8, 0.3)
  tl.to(
    p('man', 'pose'),
    { scaleY: 0.9, rotation: 3, duration: 0.3, ease: 'power2.in' },
    1.65
  )
  tl.to(
    p('load'),
    { y: 440, rotation: 3, duration: 0.3, ease: 'power2.in' },
    1.65
  )

  // Or does it explode?
  tl.to(
    p('load'),
    {
      scale: 1.15,
      duration: 0.12,
      yoyo: true,
      repeat: 1,
      transformOrigin: '50% 50%',
    },
    1.98
  )
  tl.set(p('load'), { opacity: 0 }, 2.22)
  tl.set(p('boom'), { opacity: 1 }, 2.22)
  pop(p('boom'), 2.22, 0.3)
  shake(2.22, 18, 0.4)
  tl.to(
    p('man', 'pose'),
    { scaleY: 1, rotation: 0, duration: 0.2, ease: 'back.out(2)' },
    2.22
  )
  tl.to(p('man', 'face-alt'), { opacity: 0, duration: 0.1 }, 2.22)
  tl.to(p('man', 'face-alt-2'), { opacity: 1, duration: 0.1 }, 2.22)
}
</script>
