<!--
  Theme for English B (Hughes) — "I go home and write this page." His room at the Harlem Y, night:
  through the window, Harlem's roofs below and the college up on the hill. He writes at his desk;
  the record player turns — Bessie, bop, or Bach — and the music drifts across to him; he looks up
  at the college, smiles, and goes back to filling his page.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="night"
      wall="paper-2"
      curtain="cloth-b"
      parlor-window="right"
    >
      <!-- the view: Harlem roofs below, the college on the hill above -->
      <template #view>
        <rect x="1080" y="170" width="260" height="300" :fill="c('night')" />
        <circle cx="1120" cy="200" r="3" :fill="c('star')" />
        <circle cx="1300" cy="230" r="2.5" :fill="c('star')" />
        <path
          d="M 1080 330 C 1150 290 1260 280 1340 310 L 1340 470 L 1080 470 Z"
          :fill="c('night-2')"
        />
        <!-- the college: a domed library with columns, lit -->
        <g transform="translate(1272 300)">
          <rect x="-50" y="-30" width="100" height="34" :fill="c('stone-3')" />
          <path d="M -30 -30 C -30 -64 30 -64 30 -30 Z" :fill="c('stone-3')" />
          <path
            d="M -40 -26 L -40 2 M -24 -26 L -24 2 M -8 -26 L -8 2 M 8 -26 L 8 2 M 24 -26 L 24 2 M 40 -26 L 40 2"
            :stroke="c('stone-2')"
            stroke-width="4"
          />
          <circle cx="0" cy="-44" r="40" :fill="c('glow')" opacity="0.15" />
        </g>
        <g :fill="c('ink')" opacity="0.8">
          <rect x="1080" y="400" width="70" height="70" />
          <rect x="1150" y="380" width="60" height="90" />
          <rect x="1210" y="410" width="80" height="60" />
          <rect x="1290" y="390" width="50" height="80" />
        </g>
        <g :fill="c('glow')">
          <rect x="1094" y="416" width="10" height="12" />
          <rect x="1170" y="400" width="10" height="12" />
          <rect x="1240" y="426" width="10" height="12" />
          <rect x="1306" y="410" width="10" height="12" />
        </g>
      </template>
    </Backdrop>

    <!-- his narrow bed and a shelf of books -->
    <rect x="80" y="640" width="320" height="60" rx="8" :fill="c('cloth-b')" />
    <rect
      x="80"
      y="620"
      width="90"
      height="40"
      rx="14"
      :fill="c('highlight')"
    />
    <path
      d="M 84 580 L 84 770 M 396 640 L 396 770"
      :stroke="c('metal-2')"
      stroke-width="10"
      stroke-linecap="round"
    />
    <rect x="130" y="380" width="220" height="12" :fill="c('wood-3')" />
    <g>
      <rect
        v-for="(b, i) in books"
        :key="i"
        :x="140 + i * 26"
        :y="380 - b[0]"
        width="22"
        :height="b[0]"
        :fill="c(b[1])"
      />
    </g>
    <!-- the record player on its stand -->
    <rect x="860" y="620" width="160" height="140" :fill="c('wood-2')" />
    <rect x="850" y="600" width="180" height="26" rx="4" :fill="c('wood')" />
    <!-- the platter seen at a low angle: a disc squashed to 1/5 height, so a glint rotating
         in its plane runs round an ellipse and the record reads as spinning -->
    <g data-part="record" transform="translate(940 600)">
      <ellipse rx="70" ry="14" :fill="c('ink')" />
      <g transform="scale(1 0.2)">
        <circle
          v-for="r in [60, 50, 40, 31]"
          :key="r"
          :r="r"
          fill="none"
          :stroke="c('stone-2')"
          stroke-width="5"
          opacity="0.22"
        />
        <g data-part="record-glint" data-pivot>
          <path
            d="M 55 -20 A 58.5 58.5 0 0 1 58.5 0 M 40 -14 A 42.5 42.5 0 0 1 42.5 0"
            fill="none"
            :stroke="c('highlight')"
            stroke-width="9"
            stroke-linecap="round"
            opacity="0.5"
          />
        </g>
      </g>
      <ellipse rx="22" ry="5" :fill="c('cloth-a')" />
      <ellipse rx="3" ry="1.2" :fill="c('ink')" />
    </g>
    <!-- the tonearm: pivot post and counterweight at the back right, arm reaching in over the
         record, its headshell resting on the outer grooves -->
    <g>
      <rect
        x="1006"
        y="590"
        width="12"
        height="10"
        rx="2"
        :fill="c('metal-2')"
      />
      <path
        d="M 1028 591 L 1012 591 L 1000 596 L 968 604"
        fill="none"
        :stroke="c('metal')"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <rect
        x="1024"
        y="586"
        width="9"
        height="10"
        rx="2"
        :fill="c('metal-2')"
      />
      <path
        d="M 972 603 L 960 606"
        :stroke="c('metal-2')"
        stroke-width="7"
        stroke-linecap="round"
      />
      <circle cx="1012" cy="591" r="4" :fill="c('metal-2')" />
    </g>
    <Note
      v-for="i in 3"
      :key="i"
      :part="`note-${i}`"
      :x="940"
      :y="560"
      :scale="0.85"
      :color="['cloth-b', 'gold', 'highlight'][i - 1]"
    />

    <!-- the student at his desk -->
    <Figure
      part="student"
      v-bind="cast.hughes"
      :x="620"
      :y="800"
      :scale="1.05"
      :arm-r="-30"
      :look="0.3"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <path
          d="M 0 20 L 0 -20"
          :stroke="c('ink')"
          stroke-width="4"
          stroke-linecap="round"
        />
      </template>
    </Figure>
    <Table
      :x="620"
      :y="800"
      :width="400"
      :cloth="false"
      :items="false"
      top="wood"
    />
    <Lamp kind="table" :x="470" :y="664" :scale="0.9" shade="green-2" />
    <g transform="translate(680 660)">
      <path d="M -60 4 L 60 4 L 52 -6 L -52 -6 Z" :fill="c('paper')" />
      <path
        v-for="k in 4"
        :key="k"
        data-part="writing"
        pathLength="1"
        :d="`M ${-44 + k * 4} ${-2 + k * 0} L ${30 - k * 6} ${-2}`"
        fill="none"
        :stroke="c('ink')"
        stroke-width="1.5"
        :transform="`translate(0 ${k * -0.1})`"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import Note from '../kit/props/Note.vue'
// prettier-ignore
import {
  Backdrop,  Figure,  Lamp,  SceneStage,  Table,  cast,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const books: [number, string][] = [
  [70, 'cloth-a'],
  [60, 'cloth-d'],
  [76, 'green-2'],
  [56, 'gold-2'],
  [66, 'cloth-b'],
  [72, 'wood-2'],
  [58, 'cloth-a'],
]

function build({ tl, p, establish, draw }: SceneApi) {
  const notes = [1, 2, 3].map((i) => p(`note-${i}`))
  tl.set(notes, { opacity: 0 }, 0)
  establish()

  // he writes
  tl.to(
    p('student', 'arm-r'),
    { rotation: -40, duration: 0.1, yoyo: true, repeat: 5 },
    0.15
  )
  draw(`${p('writing')}`, 0.2, 0.7)

  // the record turns (a glint runs round it); Bessie, bop, Bach drift across the room
  tl.fromTo(
    p('record-glint'),
    { rotation: 0 },
    { rotation: 360 * 3, duration: 2.55, ease: 'none' },
    0
  )
  notes.forEach((n, i) => {
    const at = 0.5 + i * 0.35
    tl.to(n, { opacity: 1, duration: 0.1 }, at)
    tl.to(
      n,
      {
        // relative drift from the record toward him (tween x / y are absolute stage positions)
        x: `-=${170 + i * 30}`,
        y: `-=${150 - i * 30}`,
        rotation: -15,
        duration: 1.1,
        ease: 'sine.inOut',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.85)
  })

  // he looks up, out at the college on the hill, and smiles
  tl.to(p('student', 'head'), { rotation: 8, duration: 0.3 }, 1.0)
  tl.to(p('student', 'eyes'), { x: 12, y: -6, duration: 0.25 }, 1.0)
  tl.to(p('student', 'face'), { opacity: 0, duration: 0.15 }, 1.35)
  tl.to(p('student', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.35)

  // and goes back to his page
  tl.to(p('student', 'head'), { rotation: -4, duration: 0.3 }, 1.8)
  tl.to(p('student', 'eyes'), { x: 4, y: 6, duration: 0.25 }, 1.8)
  tl.to(
    p('student', 'arm-r'),
    { rotation: -40, duration: 0.1, yoyo: true, repeat: 5 },
    1.95
  )
}
</script>
