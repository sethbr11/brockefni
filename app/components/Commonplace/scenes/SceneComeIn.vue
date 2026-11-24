<!--
  Come In — at dusk, at the edge of the woods. Thrush music rises out of the dark among the
  trees; Frost leans in to listen, almost tempted… then straightens, looks up at the stars, and
  walks on. He was out for stars: he would not come in.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="forest" :celestial="[1350, 120]" />

    <!-- dusk falling over everything -->
    <rect
      data-part="dusk"
      width="1600"
      height="900"
      :fill="c('cloth-d')"
      opacity="0.25"
    />

    <!-- the dark inside the woods -->
    <path
      d="M 900 780 C 880 600 960 430 1100 390 C 1240 350 1420 400 1600 380 L 1600 780 Z"
      :fill="c('ink')"
      opacity="0.75"
    />
    <path
      d="M 1000 780 L 1010 470 M 1180 780 L 1190 420 M 1380 780 L 1370 430 M 1520 780 L 1530 410"
      :stroke="c('ink')"
      stroke-width="24"
    />
    <!-- the thrush, barely visible on a bough -->
    <path
      d="M 1150 560 L 1320 540"
      :stroke="c('ink')"
      stroke-width="10"
      stroke-linecap="round"
    />
    <Bird
      part="thrush"
      :x="1240"
      :y="552"
      :scale="1.2"
      color="wood-2"
      breast="stone-2"
    />

    <!-- stars coming out -->
    <g data-part="stars" :fill="c('star')">
      <circle
        v-for="(s, i) in stars"
        :key="i"
        :cx="s[0]"
        :cy="s[1]"
        :r="s[2]"
      />
    </g>

    <Note part="note-1" :x="1180" :y="490" color="highlight" />
    <Note part="note-2" :x="1260" :y="470" :scale="0.8" color="highlight" />
    <Note part="note-3" :x="1210" :y="450" :scale="0.9" color="highlight" />

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="640"
      :y="790"
      :look="1"
      mood="neutral"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import Note from './kit/props/Note.vue'
import {
  Backdrop,
  Bird,
  Figure,
  SceneStage,
  c,
  cast,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const stars: [number, number, number][] = [
  [220, 120, 5],
  [380, 70, 4],
  [520, 160, 6],
  [700, 90, 4],
  [860, 150, 5],
  [300, 230, 3.5],
]

function build({ tl, p, establish, blink, turn, bob }: SceneApi) {
  const notes = [p('note-1'), p('note-2'), p('note-3')]
  tl.set(notes, { opacity: 0 }, 0)
  tl.set(
    p('stars') + ' circle',
    { opacity: 0, scale: 0, transformOrigin: '50% 50%' },
    0
  )

  establish()
  tl.to(p('dusk'), { opacity: 0.45, duration: 2.6, ease: 'power1.in' }, 0)

  // thrush music — hark!
  tl.to(
    p('thrush', 'head'),
    { rotation: -18, duration: 0.15, yoyo: true, repeat: 3 },
    0.4
  )
  notes.forEach((n, i) => {
    const at = 0.45 + i * 0.25
    tl.to(n, { opacity: 1, duration: 0.15 }, at)
    tl.to(
      n,
      {
        y: '-=110',
        x: `-=${60 + i * 40}`,
        rotation: -15,
        duration: 1.0,
        ease: 'sine.out',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.7)
  })

  // he leans toward the dark, almost as if to come in
  tl.to(
    p('frost', 'pose'),
    { rotation: 10, duration: 0.6, ease: 'power2.inOut' },
    0.7
  )
  turn(p('frost', 'arm-r'), 0.75, -120, 0.4)
  blink('frost', 1.2)

  // but no, he was out for stars
  tl.to(
    p('frost', 'pose'),
    { rotation: 0, duration: 0.4, ease: 'back.out(1.6)' },
    1.6
  )
  turn(p('frost', 'arm-r'), 1.6, 0, 0.3)
  tl.to(p('frost', 'head'), { rotation: -14, duration: 0.35 }, 1.75)
  tl.to(p('frost', 'eyes'), { x: -6, y: -10, duration: 0.3 }, 1.75)
  tl.to(
    p('stars') + ' circle',
    { opacity: 1, scale: 1, duration: 0.3, stagger: 0.07, ease: 'back.out(3)' },
    1.8
  )

  // and walks on, away from the woods
  tl.to(p('frost'), { x: '-=110', duration: 0.8, ease: 'power1.inOut' }, 2.2)
  bob(p('frost', 'pose'), 2.2, 0.8, 8, 0.4)
}
</script>
