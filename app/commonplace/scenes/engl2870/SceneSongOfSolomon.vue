<!--
  Song of Solomon (Morrison) — the opening, 1931: on the roof of Mercy Hospital, Robert Smith, the
  insurance agent, in blue silk wings. Below, a crowd in winter coats watches; red velvet rose
  petals tumble across the snow; Pilate sings. He spreads his wings and steps off — and here, at
  the start of a book about flight, he flies.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" time="day" season="winter" />

    <!-- February snow on the street -->
    <path
      d="M 0 772 C 300 760 600 780 900 766 C 1200 756 1400 774 1600 764 L 1600 900 L 0 900 Z"
      :fill="c('snow')"
    />
    <path
      d="M 0 820 C 400 810 800 830 1600 812"
      fill="none"
      :stroke="c('snow-2')"
      stroke-width="10"
      opacity="0.6"
    />
    <!-- Mercy Hospital: white brick, its roof and parapet -->
    <rect x="440" y="300" width="520" height="460" :fill="c('stone-3')" />
    <rect x="420" y="284" width="560" height="24" :fill="c('snow')" />
    <g :fill="c('night-2')">
      <template v-for="r in 3" :key="r">
        <rect
          v-for="k in 5"
          :key="k"
          :x="470 + (k - 1) * 100"
          :y="340 + (r - 1) * 120"
          width="60"
          height="80"
        />
      </template>
    </g>
    <path
      d="M 670 760 L 670 680 C 670 650 730 650 730 680 L 730 760 Z"
      :fill="c('wood-2')"
    />

    <!-- Robert Smith on the roof -->
    <Figure
      part="smith"
      body="coat"
      robe="ink"
      legs="ink"
      trim="highlight"
      hair="short"
      hair-color="hair"
      skin="skin-3"
      skin2="skin-3-shade"
      wings
      wing-color="cloth-b"
      :x="700"
      :y="288"
      :scale="0.5"
      :arm-l="10"
      :arm-r="-10"
      mood="neutral"
      mood-to="happy"
    />

    <Particles part="flakes" kind="snow" :count="30" :seed="3" />
    <!-- rose petals tumbling over the snow -->
    <Particles
      part="petals"
      kind="petal"
      :count="22"
      color="red"
      color2="cloth-a"
      :seed="7"
    />

    <!-- the crowd below, in winter coats; Pilate singing at the left -->
    <Figure
      v-for="g in crowd"
      :key="g.part"
      :part="g.part"
      body="coat"
      :robe="g.robe"
      :legs="g.legs"
      :hat="g.hat"
      :hat-color="g.hatColor"
      :hair="g.hair"
      hair-color="hair"
      skin="skin-3"
      skin2="skin-3-shade"
      :x="g.x"
      :y="880"
      :scale="0.6"
      :look="g.x < 700 ? 0.4 : -0.4"
      mood="alarmed"
      mood-to="happy"
    />
    <Note
      v-for="i in 3"
      :key="i"
      :part="`note-${i}`"
      :x="250"
      :y="640"
      :scale="0.6"
      :color="i === 2 ? 'gold' : 'highlight'"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import Note from '../kit/props/Note.vue'
// prettier-ignore
import {
  Backdrop,  Figure,  Particles,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const crowd = [
  {
    part: 'pilate',
    x: 200,
    robe: 'cloth-d',
    legs: 'cloth-d',
    hat: 'fur-cap',
    hatColor: 'wood',
    hair: 'long',
  },
  {
    part: 'c1',
    x: 380,
    robe: 'wood-2',
    legs: 'ink',
    hat: 'fedora',
    hatColor: 'ink',
    hair: 'short',
  },
  {
    part: 'c2',
    x: 1060,
    robe: 'cloth-a',
    legs: 'ink',
    hat: 'bonnet',
    hatColor: 'cloth-a',
    hair: 'long',
  },
  {
    part: 'c3',
    x: 1240,
    robe: 'stone-2',
    legs: 'ink',
    hat: 'fedora',
    hatColor: 'wood',
    hair: 'short',
  },
  {
    part: 'c4',
    x: 1420,
    robe: 'metal-2',
    legs: 'ink',
    hat: 'brim',
    hatColor: 'ink',
    hair: 'short',
  },
] as const

function build({ tl, p, establish, turn, fall, bob }: SceneApi) {
  const notes = [1, 2, 3].map((i) => p(`note-${i}`))
  tl.set(notes, { opacity: 0 }, 0)
  establish()
  fall(p('petals'), 0, undefined, 5)
  fall(p('flakes'), 0, undefined, 6)

  // Pilate sings
  notes.forEach((n, i) => {
    const at = 0.1 + i * 0.4
    tl.to(n, { opacity: 1, duration: 0.1 }, at)
    tl.to(
      n,
      // relative drift up from her (tween x / y are absolute stage positions)
      {
        x: `+=${60 + i * 30}`,
        y: '-=160',
        rotation: 12,
        duration: 1,
        ease: 'sine.out',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.7)
  })

  // he spreads his blue silk wings…
  turn(p('smith', 'arm-l'), 0.3, 95, 0.35, 'power2.out')
  turn(p('smith', 'arm-r'), 0.3, -95, 0.35, 'power2.out')
  // …steps off the edge…
  tl.to(p('smith'), { x: 880, duration: 0.3, ease: 'power1.in' }, 0.8)
  tl.to(p('smith'), { y: 340, duration: 0.25, ease: 'power2.in' }, 1.05)
  // …and rises into the winter sky
  tl.to(
    p('smith'),
    { x: 1020, y: 170, scale: 0.42, duration: 1.2, ease: 'power1.out' },
    1.3
  )
  bob(p('smith', 'pose'), 1.3, 1.2, 10, 0.3)
  tl.to(p('smith', 'face'), { opacity: 0, duration: 0.15 }, 1.4)
  tl.to(p('smith', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.4)

  // the crowd looks up — astonished, then glad
  crowd.forEach((g, i) => {
    tl.to(
      p(g.part, 'head'),
      { rotation: g.x < 700 ? -10 : 10, duration: 0.3 },
      1.0 + i * 0.05
    )
    tl.to(
      p(g.part, 'eyes'),
      { y: -6, x: g.x < 700 ? 8 : -4, duration: 0.3 },
      1.0 + i * 0.05
    )
    tl.to(p(g.part, 'face'), { opacity: 0, duration: 0.15 }, 1.7 + i * 0.05)
    tl.to(p(g.part, 'face-alt'), { opacity: 1, duration: 0.15 }, 1.7 + i * 0.05)
  })
}
</script>
