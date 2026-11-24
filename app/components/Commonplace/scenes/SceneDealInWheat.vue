<!--
  A Deal in Wheat (Norris) — two halves of one deal. Left: the Chicago Board of Trade, where the
  speculators roar in the pit as the price line on the board climbs and climbs. Right: a snowy
  night outside a bakery's free bread line; with each jump in the price a loaf is gone, until
  Sam Lewiston, the ruined farmer, reaches the window and there is nothing left. He turns away.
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
      <rect x="110" y="120" width="580" height="340" :fill="c('wood-2')" />
      <rect x="126" y="136" width="548" height="308" :fill="c('green-4')" />
      <path
        d="M 150 420 L 650 420 M 150 360 L 650 360 M 150 300 L 650 300 M 150 240 L 650 240 M 150 180 L 650 180"
        :stroke="c('highlight')"
        stroke-width="2"
        opacity="0.2"
      />
      <path
        data-part="price"
        pathLength="1"
        d="M 160 412 L 240 396 L 300 404 L 380 350 L 440 362 L 520 280 L 580 230 L 650 160"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="9"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <Figure
        v-for="t in traders"
        :key="t.part"
        :part="t.part"
        :x="t.x"
        :y="810"
        :scale="0.8"
        body="coat"
        :robe="t.robe"
        trim="ink"
        legs="ink"
        hat="bowler"
        :beard="t.beard"
        hair-color="hair"
        :look="t.look"
        :arm-r="-150"
        :arm-l="150"
        mood="alarmed"
      />
    </g>

    <!-- the street outside the bakery, at night in the snow -->
    <g clip-path="url(#wheat-right)">
      <Backdrop variant="city" time="night" :celestial="[1460, 120]" />
      <!-- the bakery's lit window, the loaves on the sill, the baker behind -->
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
      <Particles
        part="snow"
        kind="snow"
        :x="800"
        :count="40"
        :width="800"
        :seed="6"
      />
      <!-- the man at the head of the line, and Lewiston behind him -->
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
      <Figure
        part="lewiston"
        :x="1320"
        :y="820"
        :scale="0.72"
        body="coat"
        robe="wood-2"
        trim="wood-2"
        legs="stone-2"
        hat="cap"
        hat-color="stone-2"
        beard
        beard-color="stone-2"
        hair-color="hair"
        :look="-0.6"
        mood="neutral"
        mood-to="sad"
      />
    </g>

    <!-- the panel divider -->
    <rect x="796" y="0" width="8" height="900" :fill="c('ink')" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  Particles,
  SceneStage,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const traders = [
  { part: 't1', x: 170, robe: 'ink', look: 0.4, beard: true },
  { part: 't2', x: 400, robe: 'stone-2', look: -0.2, beard: false },
  { part: 't3', x: 630, robe: 'wood-2', look: -0.5, beard: true },
]

function build({ tl, p, establish, draw, fall, turn, blink }: SceneApi) {
  establish()
  fall(p('snow'), 0, undefined, 6)

  // the pit roars; the price line climbs
  draw(p('price'), 0.25, 1.5)
  traders.forEach((t, i) => {
    tl.fromTo(
      p(t.part, 'arm-r'),
      { rotation: -150 },
      {
        rotation: -175,
        duration: 0.18,
        yoyo: true,
        repeat: 7,
        ease: 'sine.inOut',
      },
      0.2 + i * 0.07
    )
    tl.fromTo(
      p(t.part, 'arm-l'),
      { rotation: 150 },
      {
        rotation: 172,
        duration: 0.2,
        yoyo: true,
        repeat: 6,
        ease: 'sine.inOut',
      },
      0.25 + i * 0.07
    )
    tl.to(
      p(t.part, 'pose'),
      { y: -10, duration: 0.15, yoyo: true, repeat: 5 },
      0.3 + i * 0.1
    )
  })

  // the man at the window gets a loaf and goes
  turn(p('baker', 'arm-r'), 0.45, -60, 0.2)
  tl.set(p('loaf-0'), { opacity: 0 }, 0.6)
  tl.set(p('first', 'his-loaf'), { opacity: 1 }, 0.6)
  turn(p('baker', 'arm-r'), 0.7, 0, 0.2)
  tl.to(
    p('first'),
    { x: 860, opacity: 0, duration: 0.6, ease: 'power1.in' },
    0.75
  )

  // with each jump in the price another loaf is gone
  tl.to(
    p('loaf-1'),
    { scale: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.2 },
    1.05
  )
  tl.to(
    p('loaf-2'),
    { scale: 0, opacity: 0, transformOrigin: '50% 100%', duration: 0.2 },
    1.45
  )

  // Lewiston reaches the window: nothing left
  tl.to(p('lewiston'), { x: 1120, duration: 0.6, ease: 'power1.inOut' }, 0.95)
  blink('lewiston', 1.6)
  tl.to(
    p('baker', 'head'),
    { rotation: 10, duration: 0.12, yoyo: true, repeat: 3 },
    1.65
  )
  tl.to(p('lewiston', 'face'), { opacity: 0, duration: 0.15 }, 1.85)
  tl.to(p('lewiston', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.85)
  tl.to(p('lewiston', 'head'), { rotation: 12, duration: 0.3 }, 1.9)

  // and turns away into the snow
  tl.to(p('lewiston'), { x: 1400, duration: 0.6, ease: 'power1.in' }, 2.1)
}
</script>
