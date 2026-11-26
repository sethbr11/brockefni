<!--
  Come In — "As I came to the edge of the woods, / Thrush music — hark!" At dusk Frost walks along
  the edge of a dark pine wood. From the black opening between the trees a thrush's song drifts
  out and curls toward him like a call to come in; he takes a step toward the dark… then stops,
  looks up as the stars come out, and turns away. He was out for stars: he would not come in.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[520, 130]" />

    <!-- dusk falling over the open field -->
    <rect
      data-part="dusk"
      width="1600"
      height="900"
      :fill="c('cloth-d')"
      opacity="0.2"
    />

    <!-- stars coming out over the field -->
    <g data-part="evening-stars" :fill="c('star')">
      <circle
        v-for="(s, i) in stars"
        :key="i"
        :cx="s[0]"
        :cy="s[1]"
        :r="s[2]"
      />
    </g>

    <!-- the woods: a dense pine wall with a jagged top, and a black gap where the path goes in -->
    <path :d="treeline" :fill="c('green-4')" />
    <path :d="treeline" :fill="c('ink')" opacity="0.45" />
    <path
      d="M 1060 800 L 1060 600 C 1060 520 1170 520 1170 600 L 1170 800 Z"
      :fill="c('ink')"
    />
    <path
      v-for="(d, i) in frontPines"
      :key="i"
      :d="d"
      :fill="c(i % 2 ? 'green-2' : 'green-4')"
    />
    <!-- the thrush on a low bough at the edge of the dark, facing out of the wood toward Frost -->
    <path
      d="M 1080 590 L 1200 576"
      :stroke="c('ink')"
      stroke-width="9"
      stroke-linecap="round"
    />
    <Bird
      part="thrush"
      :x="1150"
      :y="582"
      :scale="1.1"
      flip
      color="wood"
      breast="paper"
    />

    <!-- the song, starting at the thrush's beak (≈ 1100, 545) -->
    <Note part="note-1" :x="1078" :y="522" :scale="0.9" />
    <Note part="note-2" :x="1084" :y="530" :scale="0.75" />
    <Note part="note-3" :x="1074" :y="514" :scale="0.85" />

    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="560"
      :y="800"
      :scale="0.9"
      :look="0.9"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import Note from '../kit/props/Note.vue'
// prettier-ignore
import {
  Backdrop,  Bird,  Figure,  SceneStage,  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the back of the wood: a jagged line of treetops from x 860 to the right edge */
const treeline = (() => {
  // starts as low brush at the wood's edge and rises to full height, no straight wall
  let d = 'M 700 800'
  for (let x = 700, i = 0; x < 1620; x += 48, i++) {
    const ramp = Math.min(1, (x - 700) / 260)
    const full = 300 + ((i * 47) % 110)
    const top = 800 - (800 - full) * (0.15 + 0.85 * ramp)
    d += ` L ${x + 24} ${top} L ${x + 48} ${top + 80 * (0.3 + 0.7 * ramp)}`
  }
  return d + ' L 1620 800 Z'
})()

/** tiered pines in front, leaving the gap at x 1060–1170 clear */
const pine = (x: number, base: number, h: number) =>
  `M ${x - 70} ${base} L ${x - 30} ${base - h * 0.5} L ${x - 50} ${base - h * 0.5} ` +
  `L ${x} ${base - h} L ${x + 50} ${base - h * 0.5} L ${x + 30} ${base - h * 0.5} ` +
  `L ${x + 70} ${base} Z`
const frontPines = [
  pine(900, 806, 380),
  pine(990, 800, 330),
  pine(1240, 800, 350),
  pine(1340, 806, 400),
  pine(1440, 800, 340),
  pine(1540, 806, 390),
]

// (kept clear of the setting sun's glow at x ≈ 520, y 130–280)
const stars: [number, number, number][] = [
  [300, 110, 8],
  [700, 80, 9],
  [840, 210, 7],
  [150, 300, 6],
  [880, 330, 6],
  [960, 120, 7],
]

function build({ tl, p, establish, blink, bob }: SceneApi) {
  const notes = [p('note-1'), p('note-2'), p('note-3')]
  tl.set(notes, { opacity: 0 }, 0)
  tl.set(
    p('evening-stars') + ' circle',
    { opacity: 0, scale: 0, transformOrigin: '50% 50%' },
    0
  )

  establish()
  tl.to(p('dusk'), { opacity: 0.45, duration: 2.4, ease: 'power1.in' }, 0)
  // the sun sinks low toward the hills (the backdrop draws it over the far hill, so it stops just
  // above the crest instead of sliding down in front of it)
  tl.to(p('sun'), { y: '+=150', duration: 2.4, ease: 'power1.in' }, 0)

  // he comes along the edge of the woods
  tl.from(p('frost'), { x: '-=160', duration: 0.6, ease: 'power1.out' }, 0)
  bob(p('frost', 'pose'), 0, 0.6, 6, 0.3)

  // thrush music, hark! the song curls out of the dark toward him, beckoning
  tl.to(
    p('thrush', 'head'),
    { rotation: -16, duration: 0.12, yoyo: true, repeat: 5 },
    0.4
  )
  notes.forEach((n, i) => {
    const at = 0.45 + i * 0.22
    tl.to(n, { opacity: 1, duration: 0.15 }, at)
    tl.to(
      n,
      {
        x: `-=${300 + i * 40}`,
        y: `-=${40 - i * 30}`,
        rotation: -20,
        duration: 1.0,
        ease: 'sine.inOut',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.75)
  })

  // he takes a step toward the dark, half-tempted
  tl.to(p('frost'), { x: '+=70', duration: 0.5, ease: 'power1.inOut' }, 0.85)
  bob(p('frost', 'pose'), 0.85, 0.5, 5, 0.25)
  tl.to(p('frost', 'pose'), { rotation: 6, duration: 0.4 }, 1.0)
  tl.to(p('frost', 'head'), { rotation: 8, duration: 0.4 }, 1.0)

  // …stops. He was out for stars.
  tl.to(
    p('frost', 'pose'),
    { rotation: 0, duration: 0.3, ease: 'back.out(1.6)' },
    1.5
  )
  tl.to(p('frost', 'head'), { rotation: -14, duration: 0.35 }, 1.55)
  tl.to(p('frost', 'eyes'), { x: -8, y: -10, duration: 0.3 }, 1.55)
  tl.to(
    p('evening-stars') + ' circle',
    { opacity: 1, scale: 1, duration: 0.3, stagger: 0.06, ease: 'back.out(3)' },
    1.6
  )
  blink('frost', 1.95)

  // and turns away from the woods, back the way he came
  tl.to(p('frost'), { x: '-=110', duration: 0.6, ease: 'power1.inOut' }, 2.05)
  bob(p('frost', 'pose'), 2.05, 0.6, 6, 0.3)
}
</script>
