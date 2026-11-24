<!--
  Kitchenette Building (Brooks) — a one-room Chicago kitchenette, 1940s, "grayed in, and gray".
  A woman at the hot plate stops stirring and looks up: a dream rises over her, white and violet,
  but the onion fumes and fried-potato smoke curl up around it until it wobbles and pops. She turns
  back to the pan, and to the shared bathroom door down the hall, hoping for lukewarm water.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="night"
      wall="paper-2"
      curtain="stone-2"
      parlor-window="left"
    />
    <!-- stains and peeling on the walls -->
    <g :fill="c('wood-3')" opacity="0.25">
      <ellipse cx="760" cy="200" rx="60" ry="30" />
      <ellipse cx="1400" cy="420" rx="40" ry="70" />
    </g>
    <!-- a line of washing strung across the room -->
    <path
      d="M 0 120 Q 800 170 1600 120"
      fill="none"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.5"
    />
    <g
      v-for="(w, i) in washing"
      :key="i"
      :transform="`translate(${w[0]} ${w[1]})`"
    >
      <path
        :d="
          w[2] === 's'
            ? 'M -30 0 L 30 0 L 36 70 L -36 70 Z'
            : 'M -18 0 L 18 0 L 16 60 L -16 60 Z'
        "
        :fill="c(w[3])"
      />
    </g>

    <!-- the shared bathroom, down the hall: its door -->
    <rect x="1240" y="400" width="150" height="360" :fill="c('wood-2')" />
    <rect x="1254" y="414" width="122" height="150" :fill="c('wood')" />
    <circle cx="1366" cy="600" r="7" :fill="c('gold-2')" />

    <!-- the hot plate on its little table, the pan, the garbage can -->
    <rect x="840" y="640" width="260" height="20" :fill="c('wood-3')" />
    <path
      d="M 860 660 L 860 760 M 1080 660 L 1080 760"
      :stroke="c('wood-2')"
      stroke-width="14"
    />
    <rect x="890" y="620" width="120" height="22" rx="4" :fill="c('ink')" />
    <Tools part="pan" kind="skillet" :x="960" :y="620" :scale="0.8" />
    <g transform="translate(1160 760)">
      <path d="M -40 0 L 40 0 L 46 -110 L -46 -110 Z" :fill="c('metal-2')" />
      <ellipse cx="0" cy="-112" rx="50" ry="10" :fill="c('metal')" />
    </g>

    <!-- the woman at the stove -->
    <Figure
      part="woman"
      :x="760"
      :y="810"
      :scale="0.86"
      robe="cloth-b"
      trim="cloth-c"
      hair="long"
      hair-color="ink"
      skin="skin-3"
      skin2="skin-3-shade"
      :look="0.6"
      :arm-r="-30"
      mood="neutral"
      :mood-to="['happy', 'sad']"
    />

    <!-- fumes from the pan -->
    <g
      data-part="fumes"
      fill="none"
      :stroke="c('stone-2')"
      stroke-width="10"
      stroke-linecap="round"
      opacity="0"
    >
      <path
        pathLength="1"
        d="M 940 590 C 900 540 980 500 930 440 C 890 400 940 360 900 320"
      />
      <path
        pathLength="1"
        d="M 990 590 C 1030 540 950 500 1000 440 C 1040 390 980 350 1010 300"
      />
      <path
        pathLength="1"
        d="M 965 600 C 940 520 1000 480 960 400 C 930 340 980 300 950 260"
      />
    </g>

    <!-- the dream -->
    <g data-part="dream" transform="translate(760 360)">
      <circle r="84" :fill="c('cloth-d')" opacity="0.25" />
      <circle r="68" :fill="c('highlight')" />
      <circle r="68" fill="none" :stroke="c('cloth-d')" stroke-width="6" />
      <!-- what she dreams of: a little house of her own, a garden, the sun -->
      <circle cx="26" cy="-26" r="12" :fill="c('gold')" />
      <path
        d="M -38 24 L -38 -2 L -16 -22 L 6 -2 L 6 24 Z"
        :fill="c('cloth-d')"
        opacity="0.8"
      />
      <rect x="-22" y="6" width="10" height="18" :fill="c('highlight')" />
      <path
        d="M -50 26 L 50 26"
        :stroke="c('green')"
        stroke-width="6"
        stroke-linecap="round"
      />
      <circle cx="22" cy="18" r="6" :fill="c('cloth-a')" />
      <circle cx="36" cy="20" r="5" :fill="c('cloth-a')" />
    </g>
    <!-- the thought trail from her head up to it -->
    <g
      data-part="trail"
      :fill="c('highlight')"
      :stroke="c('cloth-d')"
      stroke-width="3"
    >
      <circle cx="748" cy="540" r="9" />
      <circle cx="752" cy="500" r="13" />
      <circle cx="756" cy="452" r="18" />
    </g>
    <Burst part="pop" :x="790" :y="330" :scale="0.4" color="cloth-d" />

    <!-- the gray of it all -->
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.14" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Burst,
  Figure,
  SceneStage,
  Tools,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, y, shirt|towel, colour] hung on the line */
const washing: [number, number, string, string][] = [
  [620, 140, 's', 'cloth-c'],
  [740, 146, 't', 'highlight'],
  [980, 146, 's', 'cloth-a'],
  [1100, 140, 't', 'cloth-b'],
]

function build({ tl, p, establish, pop, turn, draw }: SceneApi) {
  tl.set(`${p('dream')}, ${p('pop')}, ${p('trail')} circle`, { opacity: 0 }, 0)
  establish()
  tl.to(
    p('pan', 'smoke'),
    { y: -16, opacity: 0.6, duration: 0.5, yoyo: true, repeat: 3 },
    0
  )

  // she stirs the pan…
  tl.to(
    p('woman', 'arm-r'),
    { rotation: -45, duration: 0.15, yoyo: true, repeat: 3 },
    0.1
  )

  // …stops, looks up, and a dream rises over her
  tl.to(p('woman', 'head'), { rotation: -8, duration: 0.3 }, 0.55)
  tl.to(p('woman', 'eyes'), { y: -10, duration: 0.25 }, 0.55)
  tl.to(p('woman', 'face'), { opacity: 0, duration: 0.15 }, 0.6)
  tl.to(p('woman', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.6)
  tl.to(
    `${p('trail')} circle`,
    { opacity: 1, duration: 0.08, stagger: 0.1 },
    0.6
  )
  tl.set(p('dream'), { opacity: 1 }, 0.85)
  tl.from(
    p('dream'),
    { scale: 0.2, duration: 0.4, ease: 'back.out(1.8)' },
    0.85
  )

  // the onion fumes and fried-potato smoke curl up around it
  tl.set(p('fumes'), { opacity: 0.75 }, 1.0)
  draw(`${p('fumes')} path`, 1.0, 0.7)
  tl.to(p('fumes'), { x: -170, duration: 0.7, ease: 'power1.inOut' }, 1.0)

  // it wobbles, and pops
  tl.to(
    p('dream'),
    { scaleX: 1.12, scaleY: 0.9, duration: 0.08, yoyo: true, repeat: 3 },
    1.5
  )
  tl.set(p('dream'), { opacity: 0 }, 1.82)
  tl.to(
    `${p('trail')} circle`,
    { opacity: 0, duration: 0.1, stagger: -0.06 },
    1.82
  )
  tl.set(p('pop'), { opacity: 1 }, 1.82)
  pop(p('pop'), 1.82, 0.2)
  tl.to(p('pop'), { opacity: 0, duration: 0.25 }, 2.0)
  tl.to(p('fumes'), { opacity: 0, duration: 0.4 }, 1.9)

  // back to the pan — and an eye on the bathroom door, hoping for lukewarm water
  tl.to(p('woman', 'face-alt'), { opacity: 0, duration: 0.15 }, 1.9)
  tl.to(p('woman', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 1.9)
  tl.to(p('woman', 'head'), { rotation: 6, duration: 0.3 }, 2.0)
  tl.to(p('woman', 'eyes'), { y: 0, x: 12, duration: 0.25 }, 2.0)
  turn(p('woman', 'arm-r'), 2.0, -40, 0.25)
}
</script>
