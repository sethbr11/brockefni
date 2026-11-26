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
      parlor-window="none"
    />

    <!-- the one window, sized to the room: an alley wall and the moon outside -->
    <rect x="175" y="245" width="230" height="280" :fill="c('wood-3')" />
    <rect x="190" y="260" width="200" height="250" :fill="c('night')" />
    <circle cx="350" cy="300" r="18" :fill="c('moon')" />
    <circle cx="232" cy="290" r="2.5" :fill="c('star')" />
    <rect x="190" y="340" width="112" height="170" :fill="c('brick-2')" />
    <rect x="216" y="380" width="30" height="40" :fill="c('glow')" />
    <rect x="262" y="450" width="30" height="40" :fill="c('night-2')" />
    <path
      d="M 290 260 L 290 510 M 190 385 L 390 385"
      :stroke="c('wood-3')"
      stroke-width="9"
    />
    <path
      d="M 158 238 L 212 238 C 204 320 218 420 198 532 L 158 532 Z M 422 238 L 368 238 C 376 320 362 420 382 532 L 422 532 Z"
      :fill="c('stone-2')"
    />
    <rect x="148" y="230" width="284" height="12" rx="6" :fill="c('wood-2')" />
    <rect x="165" y="520" width="250" height="14" :fill="c('wood-3')" />

    <!-- a line of washing strung across the room -->
    <path
      d="M 0 70 Q 800 120 1600 70"
      fill="none"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.5"
    />
    <g
      v-for="(w, i) in washing"
      :key="i"
      :transform="`translate(${w[0]} ${w[1]}) scale(1.4)`"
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

    <!-- the iron bed under the window: one room for everything -->
    <g :fill="c('metal-2')">
      <rect x="30" y="580" width="14" height="212" rx="5" />
      <rect x="416" y="630" width="12" height="162" rx="5" />
      <rect x="30" y="600" width="60" height="8" />
    </g>
    <rect x="40" y="660" width="384" height="44" rx="8" :fill="c('cloth-c')" />
    <ellipse cx="96" cy="656" rx="44" ry="16" :fill="c('highlight')" />
    <path d="M 150 650 L 424 650 L 430 716 L 150 716 Z" :fill="c('cloth-a')" />
    <rect x="40" y="704" width="384" height="10" :fill="c('metal-2')" />

    <!-- the shared bathroom, down the hall: its door -->
    <rect x="1186" y="266" width="218" height="494" :fill="c('wood-3')" />
    <rect x="1200" y="280" width="190" height="480" :fill="c('wood-2')" />
    <rect x="1222" y="304" width="146" height="180" rx="4" :fill="c('wood')" />
    <rect x="1222" y="520" width="146" height="200" rx="4" :fill="c('wood')" />
    <circle cx="1220" cy="510" r="9" :fill="c('gold-2')" />

    <!-- the little table with the hot plate on it, and the garbage can -->
    <path
      d="M 698 696 L 698 790 M 942 696 L 942 790"
      :stroke="c('wood-2')"
      stroke-width="14"
    />
    <rect x="698" y="746" width="244" height="8" :fill="c('wood-2')" />
    <rect x="880" y="712" width="40" height="34" rx="4" :fill="c('metal-2')" />
    <rect x="680" y="680" width="280" height="16" :fill="c('wood-3')" />
    <rect x="715" y="660" width="130" height="20" rx="4" :fill="c('ink')" />
    <rect x="726" y="680" width="10" height="4" :fill="c('ink')" />
    <rect x="824" y="680" width="10" height="4" :fill="c('ink')" />
    <g transform="translate(1080 786)">
      <path d="M -46 0 L 46 0 L 52 -140 L -52 -140 Z" :fill="c('metal-2')" />
      <path
        d="M -40 -40 L 40 -40 M -44 -94 L 44 -94"
        :stroke="c('metal')"
        stroke-width="4"
      />
      <ellipse cx="0" cy="-142" rx="57" ry="11" :fill="c('metal')" />
      <rect
        x="-12"
        y="-158"
        width="24"
        height="10"
        rx="4"
        :fill="c('metal-2')"
      />
    </g>

    <!-- the frying pan on the hot plate: onions and potatoes in it -->
    <g data-part="pan">
      <path
        d="M 842 634 L 950 626"
        :stroke="c('ink')"
        stroke-width="12"
        stroke-linecap="round"
      />
      <path d="M 714 630 L 846 630 L 836 658 L 724 658 Z" :fill="c('ink')" />
      <ellipse cx="780" cy="630" rx="66" ry="14" :fill="c('metal-2')" />
      <g :fill="c('gold-2')">
        <circle cx="752" cy="628" r="6" />
        <circle cx="808" cy="632" r="6" />
        <circle cx="790" cy="624" r="5" />
      </g>
      <g :fill="c('paper')">
        <circle cx="768" cy="634" r="4" />
        <circle cx="822" cy="626" r="4" />
      </g>
      <g transform="translate(780 610)">
        <g data-part="smoke" data-pivot>
          <circle cx="-20" cy="-20" r="22" :fill="c('stone-2')" opacity="0.5" />
          <circle cx="16" cy="-50" r="30" :fill="c('stone-2')" opacity="0.4" />
          <circle cx="-8" cy="-96" r="36" :fill="c('stone-2')" opacity="0.3" />
        </g>
      </g>
    </g>

    <!-- the woman at the hot plate, stirring -->
    <Figure
      part="woman"
      :x="560"
      :y="800"
      :scale="1.25"
      robe="cloth-b"
      trim="cloth-c"
      hair="long"
      hair-color="ink"
      skin="skin-3"
      skin2="skin-3-shade"
      :look="0.5"
      :arm-r="-80"
      mood="neutral"
      :mood-to="['happy', 'sad']"
    >
      <template #hand-r>
        <!-- a wooden spoon, gripped near its end, its bowl down in the pan -->
        <g data-part="spoon" data-pivot transform="rotate(-130)">
          <path
            d="M 0 10 L 0 -38"
            :stroke="c('wood-3')"
            stroke-width="5"
            stroke-linecap="round"
          />
          <ellipse cx="0" cy="-44" rx="6" ry="9" :fill="c('wood-3')" />
        </g>
      </template>
    </Figure>
    <!-- the pan's front wall, in front of the spoon's bowl -->
    <path
      d="M 714 630 A 66 14 0 0 0 846 630 L 836 658 L 724 658 Z"
      :fill="c('ink')"
    />

    <!-- onion fumes and fried-potato smoke -->
    <g
      data-part="fumes"
      fill="none"
      :stroke="c('stone-2')"
      stroke-width="14"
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
    <g data-part="dream" transform="translate(810 240)">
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
    <Burst part="pop" :x="810" :y="240" :scale="0.75" color="cloth-d" />

    <!-- the gray of it all -->
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.14" />
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Burst, Figure, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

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
  [638, 384, 9],
  [664, 362, 13],
  [694, 338, 18],
]
const PICKETS = Array.from({ length: 21 }, (_, i) => -104 + i * 10)
const FUMES = [
  'M 758 618 C 728 570 798 520 758 470 C 724 430 758 392 732 356',
  'M 806 618 C 840 570 776 530 816 480 C 846 440 802 404 792 360',
  'M 782 622 C 760 560 820 510 780 444 C 750 394 788 362 762 336',
]
/** [x, y, shirt|towel, colour] hung on the line */
const washing: [number, number, string, string][] = [
  [110, 77, 's', 'cloth-c'],
  [250, 84, 't', 'highlight'],
  [390, 89, 's', 'green-2'],
  [1130, 91, 't', 'highlight'],
  [1270, 86, 's', 'cloth-a'],
  [1420, 80, 't', 'cloth-b'],
]

function build({ tl, p, establish, pop, turn, draw }: SceneApi) {
  tl.set(`${p('dream')}, ${p('pop')}, ${p('trail')} circle`, { opacity: 0 }, 0)
  establish()
  tl.to(
    p('pan', 'smoke'),
    { y: -16, opacity: 0.6, duration: 0.5, yoyo: true, repeat: 3 },
    0
  )

  // she stirs the pan: the spoon sweeps round in it while her arm rocks with it
  tl.to(
    p('woman', 'spoon'),
    {
      keyframes: [
        { rotation: -144, duration: 0.13 },
        { rotation: -116, duration: 0.13 },
        { rotation: -144, duration: 0.13 },
        { rotation: -116, duration: 0.13 },
        { rotation: -130, duration: 0.1 },
      ],
      ease: 'sine.inOut',
    },
    0.05
  )
  tl.to(
    p('woman', 'arm-r'),
    {
      keyframes: [
        { rotation: -76, duration: 0.13 },
        { rotation: -82, duration: 0.13 },
        { rotation: -76, duration: 0.13 },
        { rotation: -82, duration: 0.13 },
        { rotation: -80, duration: 0.1 },
      ],
      ease: 'sine.inOut',
    },
    0.05
  )

  // …stops, looks up, and a dream rises over her
  tl.to(p('woman', 'head'), { rotation: 6, duration: 0.3 }, 0.6)
  tl.to(p('woman', 'eyes'), { x: 2, y: -10, duration: 0.25 }, 0.6)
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
  turn(p('woman', 'arm-r'), 2.1, -76, 0.2)
  turn(p('woman', 'arm-r'), 2.3, -80, 0.2)
  turn(p('woman', 'spoon'), 2.1, -140, 0.2)
  turn(p('woman', 'spoon'), 2.3, -130, 0.2)
}
</script>
