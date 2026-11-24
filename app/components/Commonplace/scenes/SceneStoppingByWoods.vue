<!--
  Stopping by Woods on a Snowy Evening — the darkest evening of the year. Frost stands at the
  edge of the snowy woods beside his little horse, watching them fill up with snow; the horse
  gives its harness bells a shake, and Frost turns back to the road: miles to go.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="forest"
      season="winter"
      time="night"
      :celestial="[1400, 130]"
    />

    <Horse
      part="horse"
      :x="520"
      :y="800"
      :scale="0.8"
      coat="wood"
      mane="ink"
      saddle="cloth-a"
    />
    <!-- harness bells at the horse's neck -->
    <g data-part="bells" data-pivot transform="translate(640 540)">
      <circle cx="0" cy="0" r="11" :fill="c('gold')" />
      <circle cx="22" cy="8" r="11" :fill="c('gold')" />
      <circle cx="-20" cy="10" r="11" :fill="c('gold')" />
      <path
        d="M -40 -10 C 0 6 30 4 50 -6"
        fill="none"
        :stroke="c('cloth-a')"
        stroke-width="6"
      />
    </g>
    <g
      data-part="jingle"
      :stroke="c('gold')"
      stroke-width="6"
      stroke-linecap="round"
      fill="none"
    >
      <path d="M 700 500 L 740 480" pathLength="1" />
      <path d="M 708 540 L 754 540" pathLength="1" />
      <path d="M 700 580 L 740 600" pathLength="1" />
    </g>

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="960"
      :y="810"
      hat="fur-cap"
      hat-color="wood-2"
      :look="0.6"
      :tilt="-6"
    />

    <Particles part="snow" kind="snow" :count="90" />

    <Lettering
      part="miles"
      :x="1000"
      :y="270"
      :size="62"
      italic
      text="And miles to go…"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  Horse,
  Lettering,
  Particles,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, fall, draw, blink, turn, bob }: SceneApi) {
  tl.set(p('miles') + ' [data-part^="word-"]', { opacity: 0, y: '+=30' }, 0)
  tl.set(p('jingle') + ' path', { opacity: 0 }, 0)

  establish()
  fall(p('snow'), 0, undefined, 6)

  // he stops to watch the woods fill up with snow
  blink('frost', 0.5)
  tl.to(
    p('frost', 'head'),
    { rotation: 4, duration: 0.8, ease: 'sine.inOut' },
    0.4
  )

  // the horse gives his harness bells a shake
  tl.to(
    `${p('horse', 'head')}, ${p('bells')}`,
    { rotation: 8, duration: 0.08, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    1.0
  )
  tl.to(p('jingle') + ' path', { opacity: 1, duration: 0.05 }, 1.0)
  draw(p('jingle') + ' path', 1.0, 0.25)
  tl.to(p('jingle') + ' path', { opacity: 0, duration: 0.3 }, 1.4)

  // Frost turns to the horse, takes the reins…
  tl.to(p('frost', 'eyes'), { x: -14, duration: 0.15 }, 1.45)
  tl.to(p('frost', 'head'), { rotation: -6, duration: 0.3 }, 1.45)
  turn(p('frost', 'arm-r'), 1.6, -55, 0.35, 'power2.out')

  // …and the two of them move on
  tl.to(
    `${p('frost')}, ${p('horse')}, ${p('bells')}`,
    { x: '+=150', duration: 1.0, ease: 'power1.inOut' },
    2.0
  )
  bob(p('frost', 'pose'), 2.0, 1.0, 8, 0.4)
  bob(p('horse', 'body'), 2.0, 1.0, 6, 0.4)
  tl.to(
    p('miles') + ' [data-part^="word-"]',
    {
      opacity: 1,
      y: '-=30',
      duration: 0.4,
      stagger: 0.15,
      ease: 'back.out(2)',
    },
    2.1
  )
}
</script>
