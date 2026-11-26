<!--
  Stopping by Woods on a Snowy Evening — the darkest evening of the year. Frost has stopped his
  sleigh at the edge of the woods to watch them fill up with snow; his little horse gives its
  harness bells a shake, and Frost takes up the reins and drives on.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="forest"
      season="winter"
      time="night"
      :celestial="[1380, 130]"
    />

    <KitPlace part="rig" :x="0" :y="0">
      <!-- shafts from the sleigh to the horse -->
      <path
        d="M 690 720 L 900 650 M 690 744 L 910 676"
        :stroke="c('wood-2')"
        stroke-width="9"
        stroke-linecap="round"
      />
      <Horse
        part="horse"
        :x="960"
        :y="800"
        :scale="0.75"
        coat="wood"
        mane="ink"
        :saddle="false"
      />
      <!-- collar and harness bells, drawn in the horse's neck coordinates (pivot = neck base)
           so they turn with the head when it shakes -->
      <g data-part="bells" data-pivot transform="translate(1057.5 620)">
        <g transform="scale(0.75)">
          <path
            d="M -38 12 C -10 22 30 14 62 -6"
            fill="none"
            :stroke="c('wood-2')"
            stroke-width="22"
            stroke-linecap="round"
          />
          <path
            d="M -36 16 C -10 26 30 18 60 0"
            fill="none"
            :stroke="c('cloth-a')"
            stroke-width="9"
            stroke-linecap="round"
          />
          <circle cx="-12" cy="34" r="10" :fill="c('gold')" />
          <circle cx="12" cy="34" r="10" :fill="c('gold')" />
          <circle cx="36" cy="24" r="10" :fill="c('gold')" />
        </g>
      </g>

      <!-- Frost in the sleigh, lap robe over his knees -->
      <Figure
        part="frost"
        v-bind="cast.frost"
        :x="560"
        :y="752"
        :scale="0.8"
        hat="fur-cap"
        hat-color="wood-2"
        :look="-0.3"
        :arm-r="-30"
      />
      <!-- reins -->
      <path
        data-part="reins"
        d="M 640 650 Q 900 700 1172 572"
        fill="none"
        :stroke="c('ink')"
        stroke-width="4"
      />
      <g data-part="sleigh">
        <path
          d="M 440 650 L 690 650 L 700 760 L 450 760 Z"
          :fill="c('cloth-a')"
        />
        <path
          d="M 440 650 L 690 650 L 692 672 L 442 672 Z"
          :fill="c('gold-2')"
        />
        <path
          d="M 400 800 L 720 800 C 770 800 780 760 750 740"
          fill="none"
          :stroke="c('ink')"
          stroke-width="9"
          stroke-linecap="round"
        />
        <path
          d="M 480 760 L 470 800 M 660 760 L 670 800"
          :stroke="c('ink')"
          stroke-width="8"
        />
      </g>
    </KitPlace>

    <g
      data-part="jingle"
      :stroke="c('gold')"
      stroke-width="6"
      stroke-linecap="round"
      fill="none"
    >
      <path d="M 1110 620 L 1146 606" pathLength="1" />
      <path d="M 1116 648 L 1158 648" pathLength="1" />
      <path d="M 1110 676 L 1146 690" pathLength="1" />
    </g>

    <Particles part="snow" kind="snow" :count="90" />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  Horse,  KitPlace,  Particles,  SceneStage,  c,  cast,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, fall, draw, blink, bob }: SceneApi) {
  const jingle = p('jingle') + ' path'
  tl.set(jingle, { opacity: 0 }, 0)

  // "the darkest evening of the year", and snow falling from a low sky: no moon, no stars
  tl.set(`${p('moon')}, ${p('stars')}`, { opacity: 0 }, 0)

  establish()
  fall(p('snow'), 0, undefined, 6)

  // he sits and watches the woods fill up with snow
  tl.to(
    p('frost', 'head'),
    { rotation: -6, duration: 0.6, ease: 'sine.inOut' },
    0.3
  )
  tl.to(p('frost', 'eyes'), { x: -6, y: -4, duration: 0.4 }, 0.3)
  blink('frost', 0.75)

  // the horse gives his harness bells a shake
  tl.to(
    `${p('horse', 'head')}, ${p('bells')}`,
    { rotation: 7, duration: 0.07, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    0.95
  )
  tl.to(jingle, { opacity: 1, duration: 0.05 }, 0.95)
  draw(jingle, 0.95, 0.25)
  tl.to(jingle, { opacity: 0, duration: 0.25 }, 1.3)

  // Frost turns to him and shakes out the reins
  tl.to(p('frost', 'head'), { rotation: 4, duration: 0.3 }, 1.35)
  tl.to(p('frost', 'eyes'), { x: 8, y: 0, duration: 0.25 }, 1.35)
  tl.to(
    p('frost', 'arm-r'),
    { rotation: -50, duration: 0.12, yoyo: true, repeat: 1 },
    1.6
  )
  tl.to(
    p('reins'),
    {
      attr: { d: 'M 640 650 Q 900 610 1172 572' },
      duration: 0.12,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
    },
    1.6
  )

  // and they drive on: the horse walks, the sleigh glides after him
  tl.to(p('rig'), { x: 190, duration: 0.9, ease: 'power1.inOut' }, 1.75)
  bob(p('horse', 'body'), 1.75, 0.9, 5, 0.3)
  for (const [leg, dir] of [
    ['leg-fl', 1],
    ['leg-br', 1],
    ['leg-fr', -1],
    ['leg-bl', -1],
  ] as const) {
    tl.fromTo(
      p('horse', leg),
      { rotation: -14 * dir },
      {
        rotation: 14 * dir,
        duration: 0.22,
        yoyo: true,
        repeat: 3,
        ease: 'sine.inOut',
      },
      1.75
    )
    tl.to(p('horse', leg), { rotation: 0, duration: 0.1 }, 2.63)
  }
}
</script>
