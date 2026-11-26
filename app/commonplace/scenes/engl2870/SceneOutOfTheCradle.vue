<!--
  Out of the Cradle Endlessly Rocking — Paumanok (Long Island), a moonlit shore. A boy watches two
  mockingbirds on their nest of eggs in the briers. One night the she-bird is gone, flown off over
  the water; the he-bird, left alone, sings out over the sea for her. The boy listens, and the sea
  answers, a wave washing up the sand to his feet: the low word "death" that makes him a poet.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="night" :celestial="[1180, 170]" />

    <!-- the beach: a curving shoreline, wet sand along the water's edge -->
    <path :d="`${SHORE} L 1600 900 L 0 900 Z`" :fill="c('paper-2')" />
    <path
      :d="`${SHORE} L 1600 900 L 0 900 Z`"
      :fill="c('ink')"
      opacity="0.45"
    />
    <path :d="wetSand" :fill="c('ink')" opacity="0.28" />

    <!-- the wash of a wave, in the sea's own colour: it slides out from under the shoreline onto
         the sand, foam leading, and draws back (clipped to the beach so it never covers the sea) -->
    <clipPath id="cradle-beach">
      <path :d="`${SHORE} L 1600 900 L 0 900 Z`" />
    </clipPath>
    <g clip-path="url(#cradle-beach)">
      <g data-part="wave">
        <path :d="wash" :fill="c('night-2')" />
        <path :d="wash" :fill="c('ink')" opacity="0.2" />
        <path :d="wash" :fill="c('water-2')" opacity="0.18" />
        <path
          :d="REACH"
          fill="none"
          :stroke="c('foam')"
          stroke-width="10"
          stroke-linecap="round"
          opacity="0.9"
        />
      </g>
    </g>

    <!-- surf lapping at the water's edge -->
    <path
      data-part="surf"
      :d="SHORE"
      fill="none"
      :stroke="c('foam')"
      stroke-width="6"
      stroke-linecap="round"
      opacity="0.55"
    />

    <!-- the briers, rooted on a low dune up the beach from the tide, with the nest on top -->
    <g transform="translate(-30 92)">
      <ellipse cx="330" cy="740" rx="230" ry="34" :fill="c('paper-2')" />
      <ellipse
        cx="330"
        cy="740"
        rx="230"
        ry="34"
        :fill="c('ink')"
        opacity="0.4"
      />
      <path
        d="M 180 690 L 150 640 M 200 670 L 176 652 M 470 690 L 506 646 M 455 676 L 482 664 M 300 560 L 290 520 M 380 556 L 396 516"
        :stroke="c('green-4')"
        stroke-width="5"
        stroke-linecap="round"
      />
      <g :fill="c('green-4')">
        <circle cx="250" cy="640" r="80" />
        <circle cx="340" cy="610" r="90" />
        <circle cx="420" cy="660" r="70" />
      </g>
      <g :fill="c('ink')" opacity="0.3">
        <circle cx="250" cy="640" r="80" />
        <circle cx="340" cy="610" r="90" />
        <circle cx="420" cy="660" r="70" />
      </g>
      <Bird
        part="he-bird"
        :x="262"
        :y="534"
        :scale="1.7"
        color="stone-2"
        breast="paper"
      />
      <Bird
        part="she-bird"
        :x="412"
        :y="532"
        :scale="1.6"
        flip
        color="stone-2"
        breast="paper"
      />

      <!-- the nest in the briers, with its eggs -->
      <g :fill="c('green-3')">
        <ellipse cx="322" cy="528" rx="9" ry="12" />
        <ellipse cx="340" cy="526" rx="9" ry="12" />
        <ellipse cx="357" cy="529" rx="9" ry="12" />
      </g>
      <path
        d="M 286 530 Q 338 566 392 530 L 386 546 Q 338 576 292 546 Z"
        :fill="c('wood-2')"
      />
      <path
        d="M 296 538 Q 338 560 382 538"
        fill="none"
        :stroke="c('wood-3')"
        stroke-width="3"
      />

      <Note
        v-for="i in 5"
        :key="i"
        :part="`note-${i}`"
        :x="300"
        :y="470"
        :scale="1.05"
        color="star"
      />
    </g>

    <!-- the boy, barefoot on the sand (right of the title card, which would hide him mid-stage) -->
    <Figure
      part="boy"
      :x="1320"
      :y="800"
      :scale="0.62"
      body="coat"
      robe="cloth-c"
      shirt="highlight"
      trim="cloth-c"
      legs="cloth-b"
      :look="-0.8"
      mood="neutral"
      mood-to="sad"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import Note from '../kit/props/Note.vue'
import { Backdrop, Bird, Figure, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the water's edge (the sea backdrop's surface ends at y 540; the beach starts here) */
const SHORE = 'M 0 702 C 300 694 520 712 800 716 C 1080 720 1300 704 1600 708'
/** how far up the sand the wave reaches: deepest at the boy's feet (x ≈ 1320) */
const REACH =
  'M 0 736 C 300 740 600 744 900 752 C 1100 758 1180 796 1320 798 C 1440 800 1520 770 1600 760'
/** a band of darker wet sand just below the shoreline */
const wetSand =
  SHORE + ' L 1600 736 C 1300 732 1080 750 800 746 C 520 742 300 724 0 730 Z'
/** the body of the wash, from well up the beach down to its reach */
const wash =
  'M 0 600 L 1600 600 L 1600 760 C 1520 770 1440 800 1320 798 C 1180 796 1100 758 900 752 C 600 744 300 740 0 736 Z'

function build({ tl, p, establish, bob, blink }: SceneApi) {
  const notes = [1, 2, 3, 4, 5].map((i) => p(`note-${i}`))
  tl.set(notes, { opacity: 0 }, 0)
  // the wash starts tucked up under the shoreline (hidden by the clip)
  tl.set(p('wave'), { y: -110 }, 0)
  establish()
  bob(p('waves-2'), 0, undefined, 4, 1.4)
  bob(p('surf'), 0, undefined, 3, 1.0)

  // two together on the nest, the boy watching them from the sand
  tl.to(
    p('he-bird', 'head'),
    { rotation: 14, duration: 0.2, yoyo: true, repeat: 1 },
    0.15
  )
  tl.to(
    p('she-bird', 'head'),
    { rotation: 14, duration: 0.2, yoyo: true, repeat: 1 },
    0.25
  )
  blink('boy', 0.4)

  // then one night she is gone: she turns and flies off over the water
  tl.to(
    p('she-bird'),
    { scaleX: -1, duration: 0.12, ease: 'power1.inOut' },
    0.6
  )
  tl.fromTo(
    `${p('she-bird')} [data-part^="wing-"]`,
    { scaleY: 1 },
    { scaleY: -1.6, duration: 0.09, yoyo: true, repeat: 9, ease: 'sine.inOut' },
    0.7
  )
  tl.to(
    p('she-bird'),
    {
      x: 1000,
      y: 230,
      scaleX: -0.35,
      scaleY: 0.35,
      duration: 0.9,
      ease: 'power1.in',
    },
    0.72
  )
  tl.to(p('she-bird'), { opacity: 0, duration: 0.3 }, 1.35)
  tl.to(p('he-bird', 'head'), { rotation: -12, duration: 0.25 }, 0.85)

  // the he-bird, left alone, sings out over the sea for her
  tl.to(p('he-bird', 'head'), { rotation: -32, duration: 0.2 }, 1.2)
  tl.to(
    p('he-bird', 'head'),
    {
      rotation: -22,
      duration: 0.12,
      yoyo: true,
      repeat: 5,
      ease: 'sine.inOut',
    },
    1.4
  )
  notes.forEach((n, i) => {
    const at = 1.2 + i * 0.16
    tl.to(n, { opacity: 1, duration: 0.1 }, at)
    tl.to(
      n,
      {
        x: `+=${260 + i * 70}`,
        y: `-=${150 + i * 25}`,
        rotation: 15,
        duration: 0.95,
        ease: 'sine.out',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.65)
  })

  // and the sea answers: a wave breaks and washes up the sand to the boy's feet, then draws back
  tl.to(p('wave'), { y: 0, duration: 0.8, ease: 'power2.out' }, 1.3)
  tl.to(p('wave'), { y: -70, duration: 0.5, ease: 'power1.in' }, 2.15)

  // the boy turns from the bird to the sea
  tl.to(p('boy', 'eyes'), { x: 10, duration: 0.3 }, 1.75)
  tl.to(p('boy', 'head'), { rotation: 8, duration: 0.4 }, 1.75)
  tl.to(p('boy', 'face'), { opacity: 0, duration: 0.2 }, 2.0)
  tl.to(p('boy', 'face-alt'), { opacity: 1, duration: 0.2 }, 2.0)
}
</script>
