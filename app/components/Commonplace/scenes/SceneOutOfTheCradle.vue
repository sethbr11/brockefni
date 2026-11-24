<!--
  Out of the Cradle Endlessly Rocking — Paumanok (Long Island), a moonlit shore. Two mockingbirds
  share a nest in the briers; one night the she-bird is gone, flown off into the dark. The he-bird
  sings to the moon for her while a barefoot boy on the sand listens, and the sea rolls in to his
  feet, whispering its own low word.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="night" :celestial="[1180, 170]" />

    <!-- the beach -->
    <path
      d="M 0 700 C 300 680 700 700 1000 690 C 1250 682 1450 700 1600 694 L 1600 900 L 0 900 Z"
      :fill="c('paper-2')"
    />
    <path
      d="M 0 700 C 300 680 700 700 1000 690 C 1250 682 1450 700 1600 694 L 1600 900 L 0 900 Z"
      :fill="c('ink')"
      opacity="0.45"
    />
    <!-- a wave sliding up the sand -->
    <path
      data-part="wave"
      d="M 1600 700 C 1400 704 1250 720 1100 716 C 1000 714 950 730 900 744 C 1000 760 1300 740 1600 760 Z"
      :fill="c('foam')"
      opacity="0.7"
    />

    <!-- the briers and the nest -->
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
    <ellipse cx="335" cy="540" rx="46" ry="16" :fill="c('wood-2')" />
    <Bird
      part="he-bird"
      :x="310"
      :y="532"
      :scale="1.15"
      color="stone-2"
      breast="paper"
    />
    <Bird
      part="she-bird"
      :x="362"
      :y="530"
      :scale="1.1"
      flip
      color="stone-2"
      breast="paper"
    />

    <Note
      v-for="i in 3"
      :key="i"
      :part="`note-${i}`"
      :x="330"
      :y="470"
      :scale="0.8"
      color="star"
    />

    <!-- the boy, barefoot on the sand -->
    <Figure
      part="boy"
      :x="900"
      :y="790"
      :scale="0.55"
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
import Note from './kit/props/Note.vue'
import { Backdrop, Bird, Figure, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, blink }: SceneApi) {
  const notes = [1, 2, 3].map((i) => p(`note-${i}`))
  tl.set(notes, { opacity: 0 }, 0)
  tl.set(p('wave'), { x: 700 }, 0)
  establish()
  bob(p('waves-2'), 0, undefined, 4, 1.4)

  // two together, heads close
  tl.to(
    p('he-bird', 'head'),
    { rotation: 14, duration: 0.2, yoyo: true, repeat: 1 },
    0.2
  )
  tl.to(
    p('she-bird', 'head'),
    { rotation: 14, duration: 0.2, yoyo: true, repeat: 1 },
    0.3
  )

  // and then she is gone: she turns, spreads her wings and flies off over the water
  tl.to(
    p('she-bird'),
    { scaleX: -1, duration: 0.12, ease: 'power1.inOut' },
    0.65
  )
  tl.fromTo(
    `${p('she-bird')} [data-part^="wing-"]`,
    { scaleY: 1 },
    { scaleY: -1.6, duration: 0.09, yoyo: true, repeat: 9, ease: 'sine.inOut' },
    0.75
  )
  tl.to(
    p('she-bird'),
    {
      x: 900,
      y: 220,
      scaleX: -0.35,
      scaleY: 0.35,
      duration: 0.9,
      ease: 'power1.in',
    },
    0.78
  )
  tl.to(p('she-bird'), { opacity: 0, duration: 0.3 }, 1.4)

  // he sings to the moon for her
  tl.to(p('he-bird', 'head'), { rotation: -30, duration: 0.2 }, 1.2)
  notes.forEach((n, i) => {
    const at = 1.25 + i * 0.22
    tl.to(n, { opacity: 1, duration: 0.1 }, at)
    tl.to(
      n,
      {
        x: `+=${180 + i * 40}`,
        y: `-=${200 + i * 30}`,
        rotation: 15,
        duration: 1.0,
        ease: 'sine.out',
      },
      at
    )
    tl.to(n, { opacity: 0, duration: 0.3 }, at + 0.7)
  })

  // the sea slides up the sand to the boy's feet and draws back
  tl.to(p('wave'), { x: 0, duration: 0.9, ease: 'power2.out' }, 1.1)
  tl.to(
    p('wave'),
    { x: 300, opacity: 0.4, duration: 0.6, ease: 'power1.in' },
    2.0
  )

  // the boy listens: to the bird, then to the sea
  blink('boy', 0.9)
  tl.to(p('boy', 'eyes'), { x: 10, duration: 0.3 }, 1.6)
  tl.to(p('boy', 'head'), { rotation: 8, duration: 0.4 }, 1.6)
  tl.to(p('boy', 'face'), { opacity: 0, duration: 0.2 }, 1.9)
  tl.to(p('boy', 'face-alt'), { opacity: 1, duration: 0.2 }, 1.9)
}
</script>
