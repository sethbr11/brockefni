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

    <!-- the woman at the stove, stirring -->
    <Figure
      part="woman"
      :x="830"
      :y="810"
      :scale="0.86"
      robe="cloth-b"
      trim="cloth-c"
      hair="long"
      hair-color="ink"
      skin="skin-3"
      skin2="skin-3-shade"
      :look="0.5"
      :arm-r="-58"
      mood="neutral"
      :mood-to="['happy', 'sad']"
    >
      <template #hand-r>
        <g transform="rotate(42)">
          <path
            d="M 0 0 L 0 -70"
            :stroke="c('wood-3')"
            stroke-width="6"
            stroke-linecap="round"
          />
          <ellipse cx="0" cy="-76" rx="8" ry="12" :fill="c('wood-3')" />
        </g>
      </template>
    </Figure>

    <!-- onion fumes and fried-potato smoke -->
    <g
      data-part="fumes"
      fill="none"
      :stroke="c('stone-2')"
      stroke-width="12"
      stroke-linecap="round"
      opacity="0"
    >
      <path v-for="(d, i) in FUMES" :key="i" pathLength="1" :d="d" />
    </g>

    <!-- the thought trail from her head up to the dream -->
    <g data-part="trail">
      <circle
        v-for="(t, i) in TRAIL"
        :key="i"
        :cx="t[0]"
        :cy="t[1]"
        :r="t[2]"
        :fill="c('highlight')"
        :stroke="c('cloth-d')"
        stroke-width="4"
      />
    </g>

    <!-- the dream: a thought-cloud, white and violet, holding a house of her own -->
    <g data-part="dream" transform="translate(720 300)">
      <g data-part="cloud">
        <circle
          v-for="(b, i) in PUFFS"
          :key="`o${i}`"
          :cx="b[0]"
          :cy="b[1]"
          :r="b[2] + 5"
          :fill="c('cloth-d')"
        />
        <circle
          v-for="(b, i) in PUFFS"
          :key="`i${i}`"
          :cx="b[0]"
          :cy="b[1]"
          :r="b[2]"
          :fill="c('highlight')"
        />
      </g>
      <clipPath id="kitchenette-dream"><ellipse rx="104" ry="68" /></clipPath>
      <g clip-path="url(#kitchenette-dream)">
        <ellipse rx="104" ry="68" :fill="c('sky')" />
        <circle
          data-part="dream-sun"
          cx="58"
          cy="-34"
          r="13"
          :fill="c('gold')"
        />
        <path
          d="M -110 26 C -50 14 40 18 110 24 L 110 70 L -110 70 Z"
          :fill="c('green')"
        />
        <g data-part="house">
          <!-- a little tree by the house -->
          <rect x="-72" y="0" width="7" height="24" :fill="c('wood-2')" />
          <circle cx="-68" cy="-6" r="16" :fill="c('green-2')" />
          <!-- the house: white walls, a violet roof, chimney, door, lit window -->
          <rect x="18" y="-34" width="9" height="16" :fill="c('brick')" />
          <rect x="-34" y="-12" width="60" height="40" :fill="c('paper')" />
          <path d="M -42 -10 L -4 -42 L 34 -10 Z" :fill="c('cloth-d')" />
          <rect x="-24" y="6" width="13" height="22" rx="2" :fill="c('wood')" />
          <rect x="2" y="0" width="14" height="13" :fill="c('glow')" />
          <path
            d="M 9 0 L 9 13 M 2 6.5 L 16 6.5"
            :stroke="c('paper')"
            stroke-width="2"
          />
        </g>
        <!-- picket fence and flowers -->
        <g data-part="fence" :fill="c('paper')">
          <rect
            v-for="x in PICKETS"
            :key="x"
            :x="x"
            y="24"
            width="5"
            height="14"
          />
          <rect x="-104" y="30" width="208" height="3" />
        </g>
        <g :fill="c('cloth-a')">
          <circle cx="42" cy="22" r="4" />
          <circle cx="54" cy="24" r="4" />
          <circle cx="-48" cy="22" r="4" />
        </g>
        <!-- the smoke graying it out -->
        <ellipse
          data-part="gray"
          rx="104"
          ry="68"
          :fill="c('stone-2')"
          opacity="0"
        />
      </g>
    </g>
    <Burst part="pop" :x="720" :y="300" :scale="0.7" color="cloth-d" />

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
/** the thought-cloud's puffs [cx, cy, r], around the dream's centre */
const PUFFS: [number, number, number][] = [
  [0, 0, 82],
  [-92, 6, 52],
  [-52, -50, 54],
  [10, -64, 56],
  [70, -44, 52],
  [104, 10, 46],
  [58, 52, 50],
  [-6, 62, 50],
  [-66, 50, 46],
]
/** bubbles rising from her head to the cloud */
const TRAIL: [number, number, number][] = [
  [800, 520, 9],
  [784, 484, 13],
  [764, 440, 18],
]
const PICKETS = Array.from({ length: 21 }, (_, i) => -104 + i * 10)
const FUMES = [
  'M 940 600 C 900 550 980 500 920 450 C 870 410 900 360 840 330',
  'M 985 600 C 1020 550 950 510 990 460 C 1020 420 960 380 900 360',
  'M 962 606 C 935 540 1000 490 950 420 C 910 370 920 320 860 290',
]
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
    {
      rotation: -66,
      duration: 0.14,
      yoyo: true,
      repeat: 3,
      ease: 'sine.inOut',
    },
    0.05
  )

  // …stops, looks up, and a dream rises over her
  tl.to(p('woman', 'head'), { rotation: -8, duration: 0.3 }, 0.6)
  tl.to(p('woman', 'eyes'), { x: -6, y: -10, duration: 0.25 }, 0.6)
  tl.to(p('woman', 'face'), { opacity: 0, duration: 0.15 }, 0.66)
  tl.to(p('woman', 'face-alt'), { opacity: 1, duration: 0.15 }, 0.66)
  tl.fromTo(
    `${p('trail')} circle`,
    { opacity: 0, scale: 0, transformOrigin: '50% 50%' },
    {
      opacity: 1,
      scale: 1,
      duration: 0.14,
      stagger: 0.08,
      ease: 'back.out(2.5)',
    },
    0.62
  )
  tl.set(p('dream'), { opacity: 1 }, 0.86)
  tl.from(
    p('dream'),
    { scale: 0.25, duration: 0.35, ease: 'back.out(1.6)' },
    0.86
  )
  tl.from(p('house'), { y: 50, duration: 0.3, ease: 'back.out(1.4)' }, 1.0)
  tl.from(p('fence'), { y: 24, duration: 0.25, ease: 'power2.out' }, 1.1)
  tl.from(p('dream-sun'), { y: 30, duration: 0.3, ease: 'power2.out' }, 1.05)

  // the fumes curl up from the pan toward it, and gray it over
  tl.set(p('fumes'), { opacity: 0.7 }, 1.15)
  draw(`${p('fumes')} path`, 1.15, 0.55)
  tl.to(p('gray'), { opacity: 0.8, duration: 0.4, ease: 'power1.in' }, 1.3)
  tl.to(
    p('dream'),
    {
      scaleX: 1.06,
      scaleY: 0.94,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
    },
    1.64
  )

  // and it pops
  tl.set(p('dream'), { opacity: 0 }, 1.86)
  tl.to(
    `${p('trail')} circle`,
    { opacity: 0, scale: 0, duration: 0.12, stagger: -0.05 },
    1.86
  )
  tl.set(p('pop'), { opacity: 1 }, 1.86)
  pop(p('pop'), 1.86, 0.2)
  tl.to(p('pop'), { opacity: 0, duration: 0.25 }, 2.04)
  tl.to(p('fumes'), { opacity: 0, duration: 0.4 }, 1.9)

  // back to the pan — and an eye on the bathroom door, hoping for lukewarm water
  tl.to(p('woman', 'face-alt'), { opacity: 0, duration: 0.15 }, 1.94)
  tl.to(p('woman', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 1.94)
  tl.to(p('woman', 'head'), { rotation: 4, duration: 0.3 }, 2.04)
  tl.to(p('woman', 'eyes'), { y: 0, x: 14, duration: 0.25 }, 2.04)
  turn(p('woman', 'arm-r'), 2.1, -64, 0.2)
  turn(p('woman', 'arm-r'), 2.3, -58, 0.2)
}
</script>
