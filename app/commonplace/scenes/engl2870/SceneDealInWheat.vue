<!--
  A Deal in Wheat (Norris) — two halves of one deal. Left: the Chicago Board of Trade, the wheat
  pit packed with shouting, signalling traders as the price line on the board climbs. Right: a
  snowy night at a bakery window. As the price of wheat rises, so does the price of bread: the man
  ahead pays his coin and gets a loaf, but by the time Sam Lewiston, the ruined farmer, reaches the
  window it costs more than he has. He turns out his empty pockets and goes away with nothing.
-->
<template>
  <SceneStage :build="build">
    <clipPath id="wheat-left"><rect width="797" height="900" /></clipPath>
    <clipPath id="wheat-right"
      ><rect x="803" width="797" height="900"
    /></clipPath>

    <!-- the pit -->
    <g clip-path="url(#wheat-left)">
      <Backdrop
        variant="parlor"
        time="day"
        wall="stone-3"
        parlor-window="none"
      />
      <!-- the price board -->
      <rect x="150" y="70" width="500" height="250" :fill="c('wood-2')" />
      <rect x="164" y="84" width="472" height="222" :fill="c('green-4')" />
      <path
        d="M 190 280 L 610 280 M 190 230 L 610 230 M 190 180 L 610 180 M 190 130 L 610 130"
        :stroke="c('highlight')"
        stroke-width="2"
        opacity="0.2"
      />
      <path
        data-part="price"
        pathLength="1"
        d="M 196 274 L 260 262 L 310 268 L 370 226 L 420 236 L 480 172 L 530 138 L 604 100"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- the stepped sides of the pit -->
      <path d="M 0 620 L 797 620 L 797 900 L 0 900 Z" :fill="c('wood')" />
      <path
        d="M 0 700 L 797 700 M 0 790 L 797 790"
        :stroke="c('wood-2')"
        stroke-width="10"
      />
      <!-- the crowd of traders, three rows deep -->
      <Figure
        v-for="t in traders"
        :key="t.part"
        :part="t.part"
        :x="t.x"
        :y="t.y"
        :scale="t.s"
        body="coat"
        :robe="t.robe"
        trim="ink"
        legs="ink"
        :hat="t.hat"
        :hat-color="t.robe"
        :beard="t.beard"
        hair-color="hair"
        :look="t.look"
        :arm-r="t.armR"
        :arm-l="t.armL"
        mood="alarmed"
      />
      <!-- what they're shouting -->
      <g
        v-for="(b, i) in shouts"
        :key="i"
        :data-part="`shout-${i}`"
        :transform="`translate(${b.x} ${b.y})`"
      >
        <path
          d="M -46 -30 L 46 -30 Q 56 -30 56 -20 L 56 14 Q 56 24 46 24 L -4 24 L -18 42 L -16 24 L -46 24 Q -56 24 -56 14 L -56 -20 Q -56 -30 -46 -30 Z"
          :fill="c('highlight')"
          :stroke="c('ink')"
          stroke-width="4"
        />
        <text
          x="0"
          y="10"
          text-anchor="middle"
          class="cp-serif"
          font-size="36"
          font-weight="800"
          :fill="c(b.up ? 'green-2' : 'ink')"
        >
          {{ b.text }}
        </text>
      </g>
    </g>

    <!-- the street outside the bakery, at night in the snow -->
    <g clip-path="url(#wheat-right)">
      <Backdrop variant="city" time="night" :celestial="[1460, 120]" />
      <rect x="990" y="520" width="260" height="190" :fill="c('wood-2')" />
      <rect
        x="1004"
        y="534"
        width="232"
        height="164"
        :fill="c('glow')"
        opacity="0.85"
      />
      <Figure
        part="baker"
        :x="1120"
        :y="760"
        :scale="0.6"
        robe="highlight"
        trim="highlight"
        hat="cap"
        hat-color="highlight"
        hair-color="hair"
        :look="0.2"
      />
      <rect x="980" y="694" width="280" height="20" :fill="c('wood-3')" />
      <g
        v-for="(x, i) in [1040, 1100, 1160]"
        :key="i"
        :data-part="`loaf-${i}`"
        :transform="`translate(${x} 694)`"
      >
        <path d="M -28 0 C -28 -26 28 -26 28 0 Z" :fill="c('gold-2')" />
        <path
          d="M -12 -14 L -4 -20 M 4 -12 L 12 -18"
          :stroke="c('wood-2')"
          stroke-width="3"
        />
      </g>
      <!-- the price of a loaf, going up -->
      <g transform="translate(1120 470)">
        <path
          d="M -70 -36 L 70 -36 Q 80 -36 80 -26 L 80 18 Q 80 28 70 28 L 10 28 L 0 48 L -10 28 L -70 28 Q -80 28 -80 18 L -80 -26 Q -80 -36 -70 -36 Z"
          :fill="c('highlight')"
          :stroke="c('ink')"
          stroke-width="4"
        />
        <text
          v-for="(t, i) in ['$', '$$', '$$$']"
          :key="t"
          :data-part="`price-${i}`"
          x="0"
          y="12"
          text-anchor="middle"
          class="cp-serif"
          font-size="40"
          font-weight="800"
          :fill="c(i === 2 ? 'red' : 'ink')"
          :opacity="i ? 0 : 1"
        >
          {{ t }}
        </text>
      </g>
      <Particles
        part="snow"
        kind="snow"
        :x="800"
        :count="40"
        :width="800"
        :seed="6"
      />
      <!-- the man ahead pays his coin and gets his loaf -->
      <Figure
        part="first"
        :x="1090"
        :y="820"
        :scale="0.7"
        body="coat"
        robe="stone-2"
        trim="stone-2"
        legs="wood-2"
        hat="bowler"
        hat-color="stone-2"
        :look="0.2"
      >
        <template #hand-l>
          <g data-part="his-loaf" opacity="0">
            <path d="M -24 20 C -24 0 24 0 24 20 Z" :fill="c('gold-2')" />
          </g>
        </template>
      </Figure>
      <circle
        data-part="coin"
        cx="1080"
        cy="700"
        r="9"
        :fill="c('gold')"
        opacity="0"
      />
      <!-- Sam Lewiston -->
      <Figure
        part="lewiston"
        :x="1320"
        :y="820"
        :scale="0.72"
        body="coat"
        robe="wood-2"
        trim="wood-2"
        legs="ink"
        hat="cap"
        hat-color="stone-2"
        beard
        beard-color="stone-2"
        hair-color="hair"
        :look="-0.6"
        mood="neutral"
        mood-to="sad"
      />
      <!-- his pockets, turned out -->
      <g data-part="pockets" :fill="c('cloth-c')" opacity="0">
        <path d="M 1072 712 l 14 0 l -3 24 l -8 0 Z" />
        <path d="M 1154 712 l 14 0 l -3 24 l -8 0 Z" />
      </g>
    </g>

    <!-- the panel divider -->
    <rect x="796" y="0" width="8" height="900" :fill="c('ink')" />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  Particles,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const ROBES = ['ink', 'stone-2', 'wood-2', 'metal-2']
const HATS = ['bowler', 'top-hat', 'bowler', 'none'] as const
/** three rows of traders packed onto the pit steps */
const traders = [
  ...[60, 180, 300, 420, 540, 660, 760].map((x, i) => ({
    x,
    y: 650,
    s: 0.42,
    i,
  })),
  ...[110, 250, 390, 530, 680].map((x, i) => ({
    x,
    y: 740,
    s: 0.52,
    i: i + 7,
  })),
  ...[60, 230, 420, 610, 770].map((x, i) => ({
    x,
    y: 850,
    s: 0.64,
    i: i + 12,
  })),
].map((t) => ({
  part: `t${t.i}`,
  x: t.x,
  y: t.y,
  s: t.s,
  robe: ROBES[t.i % 4]!,
  hat: HATS[(t.i * 3) % 4]!,
  beard: t.i % 3 === 0,
  look: ((t.i * 7) % 5) / 2.5 - 0.8,
  armR: -110 - ((t.i * 37) % 70),
  armL: t.i % 2 ? 120 + ((t.i * 23) % 50) : 20,
}))
const shouts = [
  { x: 150, y: 470, text: '$', up: false },
  { x: 420, y: 440, text: '↑', up: true },
  { x: 650, y: 480, text: '$$', up: false },
  { x: 290, y: 560, text: '$', up: false },
  { x: 560, y: 540, text: '↑', up: true },
]

function build({ tl, p, establish, draw, fall, turn, blink }: SceneApi) {
  establish()
  fall(p('snow'), 0, undefined, 6)
  tl.set(
    [
      ...shouts.map((_, i) => p(`shout-${i}`)),
      p('his-loaf'),
      p('coin'),
      p('pockets'),
    ].join(', '),
    { opacity: 0 },
    0
  )

  // the pit roars; arms wave; the price line climbs
  draw(p('price'), 0.2, 1.6)
  traders.forEach((t, i) => {
    tl.fromTo(
      p(t.part, 'arm-r'),
      { rotation: t.armR },
      {
        rotation: t.armR - 25,
        duration: 0.16 + (i % 3) * 0.03,
        yoyo: true,
        repeat: 7,
        ease: 'sine.inOut',
      },
      (i % 5) * 0.06
    )
    tl.to(
      p(t.part, 'pose'),
      { y: -8, duration: 0.14, yoyo: true, repeat: 5 },
      0.1 + (i % 4) * 0.08
    )
  })
  shouts.forEach((_, i) => {
    const at = 0.3 + i * 0.28
    tl.to(p(`shout-${i}`), { opacity: 1, duration: 0.05 }, at)
    tl.from(
      p(`shout-${i}`),
      {
        scale: 0,
        transformOrigin: '50% 100%',
        duration: 0.2,
        ease: 'back.out(2.5)',
      },
      at
    )
    tl.to(p(`shout-${i}`), { opacity: 0, duration: 0.2 }, at + 0.6)
  })

  // the man ahead pays a coin and gets his loaf
  tl.set(p('coin'), { opacity: 1 }, 0.35)
  tl.to(p('coin'), { x: 40, y: -30, duration: 0.25 }, 0.35)
  tl.set(p('coin'), { opacity: 0 }, 0.6)
  turn(p('baker', 'arm-r'), 0.5, -60, 0.2)
  tl.set(p('loaf-0'), { opacity: 0 }, 0.68)
  tl.set(p('his-loaf'), { opacity: 1 }, 0.68)
  turn(p('baker', 'arm-r'), 0.75, 0, 0.2)
  tl.to(p('first'), { x: 660, duration: 0.7, ease: 'power1.in' }, 0.8)

  // and the price of a loaf climbs with the wheat
  tl.to(p('price-0'), { opacity: 0, duration: 0.1 }, 0.95)
  tl.to(p('price-1'), { opacity: 1, duration: 0.1 }, 0.95)
  tl.to(p('price-1'), { opacity: 0, duration: 0.1 }, 1.4)
  tl.to(p('price-2'), { opacity: 1, duration: 0.1 }, 1.4)

  // Lewiston reaches the window: turns out his pockets — empty
  tl.to(p('lewiston'), { x: 1120, duration: 0.55, ease: 'power1.inOut' }, 0.95)
  blink('lewiston', 1.55)
  turn(p('lewiston', 'arm-l'), 1.6, 45, 0.2)
  turn(p('lewiston', 'arm-r'), 1.6, -45, 0.2)
  tl.to(p('pockets'), { opacity: 1, duration: 0.1 }, 1.65)
  tl.to(
    p('baker', 'head'),
    { rotation: 10, duration: 0.12, yoyo: true, repeat: 3 },
    1.7
  )
  tl.to(p('lewiston', 'face'), { opacity: 0, duration: 0.15 }, 1.85)
  tl.to(p('lewiston', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.85)
  tl.to(p('lewiston', 'head'), { rotation: 12, duration: 0.3 }, 1.9)

  // and goes away into the snow with nothing
  turn(p('lewiston', 'arm-l'), 2.05, 0, 0.2)
  turn(p('lewiston', 'arm-r'), 2.05, 0, 0.2)
  tl.to(p('pockets'), { opacity: 0, duration: 0.1 }, 2.05)
  tl.to(p('lewiston'), { x: 1420, duration: 0.6, ease: 'power1.in' }, 2.1)
}
</script>
