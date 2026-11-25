<!--
  Said, Culture and Imperialism — Mansfield Park, c. 1810. In the drawing room Fanny pours the tea
  and Lady Bertram drops in a lump of sugar. Then the view through the tall sash window travels:
  the English park gives way to the open sea and a merchantman, then to the cane fields and a
  stone sugar mill on Antigua (Sir Thomas's estate). A glowing line runs from the cane back across
  the room into the teacup: the plantation behind the English novel. Landscape and objects only
  in the colonial part: no figures in the fields.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" parlor-window="none" />

    <!-- the tall sash window -->
    <rect x="96" y="96" width="568" height="428" :fill="c('wood-3')" />
    <clipPath id="said-glass">
      <rect x="120" y="120" width="520" height="380" />
    </clipPath>
    <g clip-path="url(#said-glass)">
      <rect x="120" y="120" width="520" height="380" :fill="c('sky')" />
      <g data-part="pano">
        <!-- England: the park, rolling down to the shore -->
        <path
          d="M 100 330 C 200 300 300 320 400 300 C 500 284 600 310 700 326 L 700 520 L 100 520 Z"
          :fill="c('far')"
        />
        <Tree kind="round" :x="250" :y="392" :scale="0.36" />
        <Tree kind="round" :x="330" :y="384" :scale="0.28" />
        <path
          d="M 100 400 C 240 368 380 382 500 396 C 580 404 640 420 690 448 L 690 520 L 100 520 Z"
          :fill="c('mid')"
        />
        <Tree kind="round" :x="520" :y="420" :scale="0.52" />
        <path
          d="M 100 450 C 220 430 340 444 440 460 C 520 472 580 490 620 520 L 100 520 Z"
          :fill="c('near')"
        />

        <!-- the Atlantic -->
        <path
          d="M 660 330 L 1300 330 L 1300 520 L 700 520 C 690 470 676 420 660 330 Z"
          :fill="c('water')"
        />
        <path
          d="M 740 372 q 20 -10 40 0 M 860 420 q 24 -12 48 0 M 1010 360 q 20 -10 40 0 M 1090 460 q 24 -12 48 0 M 800 480 q 24 -12 48 0 M 1180 400 q 20 -10 40 0"
          fill="none"
          :stroke="c('foam')"
          stroke-width="5"
          stroke-linecap="round"
          opacity="0.7"
        />
        <!-- a three-masted merchantman under square sail -->
        <g data-part="merchantman" transform="translate(900 412)">
          <path
            d="M -100 -40 L 104 -40 C 100 -16 80 0 60 0 L -76 0 C -92 -10 -100 -24 -100 -40 Z"
            :fill="c('wood-2')"
          />
          <rect x="-100" y="-46" width="204" height="8" :fill="c('wood')" />
          <path
            d="M -60 -46 L -60 -170 M 4 -46 L 4 -196 M 64 -46 L 64 -160 M 104 -42 L 150 -96"
            :stroke="c('wood-2')"
            stroke-width="5"
            stroke-linecap="round"
          />
          <g :fill="c('highlight')">
            <path
              d="M -88 -150 L -32 -150 C -28 -128 -28 -110 -32 -90 L -88 -90 C -92 -110 -92 -128 -88 -150 Z"
            />
            <path
              d="M -82 -86 L -38 -86 C -34 -74 -34 -62 -38 -52 L -82 -52 C -86 -62 -86 -74 -82 -86 Z"
            />
            <path
              d="M -28 -182 L 36 -182 C 40 -156 40 -134 36 -112 L -28 -112 C -32 -134 -32 -156 -28 -182 Z"
            />
            <path
              d="M -32 -106 L 40 -106 C 44 -88 44 -70 40 -54 L -32 -54 C -36 -70 -36 -88 -32 -106 Z"
            />
            <path
              d="M 40 -146 L 88 -146 C 92 -126 92 -110 88 -94 L 40 -94 C 36 -110 36 -126 40 -146 Z"
            />
            <path d="M 106 -48 L 146 -92 L 120 -48 Z" />
          </g>
        </g>

        <!-- Antigua: green hills, cane fields and a stone sugar mill -->
        <path
          d="M 1150 334 C 1220 316 1300 284 1420 310 C 1500 260 1600 250 1720 300 L 1720 520 L 1270 520 C 1230 460 1200 380 1150 334 Z"
          :fill="c('green-5')"
        />
        <path
          d="M 1200 410 C 1280 396 1400 400 1500 392 C 1600 386 1680 396 1720 400 L 1720 520 L 1262 520 C 1240 480 1222 440 1200 410 Z"
          :fill="c('green-3')"
        />
        <!-- the mill tower with its four lattice sails -->
        <g transform="translate(1520 404)">
          <path d="M -34 0 L -24 -110 L 24 -110 L 34 0 Z" :fill="c('stone')" />
          <path d="M 8 0 L 12 -110 L 24 -110 L 34 0 Z" :fill="c('ink')" opacity="0.12" />
          <path d="M -12 0 L -12 -30 C -12 -40 12 -40 12 -30 L 12 0 Z" :fill="c('ink')" opacity="0.5" />
          <path d="M -28 -110 C -24 -134 24 -134 28 -110 Z" :fill="c('wood-2')" />
          <g transform="translate(0 -112)" :stroke="c('wood-2')" stroke-width="4">
            <path d="M -70 -70 L 70 70 M -70 70 L 70 -70" />
            <g
              v-for="a in [45, 135, 225, 315]"
              :key="a"
              :transform="`rotate(${a})`"
              fill="none"
              stroke-width="2.5"
            >
              <rect x="10" y="-12" width="86" height="12" />
              <path d="M 32 -12 L 32 0 M 54 -12 L 54 0 M 76 -12 L 76 0" />
            </g>
          </g>
        </g>
        <!-- rows of ripe cane -->
        <g stroke-linecap="round" fill="none">
          <path
            v-for="(d, i) in cane"
            :key="i"
            :d="d.path"
            :stroke="c(d.tone)"
            stroke-width="5"
          />
        </g>
      </g>
    </g>
    <!-- six-over-six glazing bars and the meeting rail -->
    <path
      d="M 293 120 L 293 500 M 467 120 L 467 500 M 120 247 L 640 247 M 120 373 L 640 373"
      :stroke="c('highlight')"
      stroke-width="7"
    />
    <rect x="120" y="304" width="520" height="14" :fill="c('highlight')" />
    <rect x="80" y="516" width="600" height="18" rx="4" :fill="c('wood-2')" />
    <!-- curtains -->
    <path
      d="M 60 70 L 150 70 C 130 200 160 360 128 548 L 60 548 Z"
      :fill="c('cloth-b')"
    />
    <path
      d="M 700 70 L 610 70 C 630 200 600 360 632 548 L 700 548 Z"
      :fill="c('cloth-b')"
    />
    <path
      d="M 86 76 C 82 220 96 380 84 540 M 676 76 C 680 220 666 380 678 540"
      :stroke="c('ink')"
      stroke-width="8"
      opacity="0.15"
      fill="none"
    />
    <rect x="44" y="60" width="672" height="16" rx="8" :fill="c('gold-2')" />

    <!-- the chimneypiece -->
    <rect x="712" y="510" width="236" height="250" :fill="c('stone-3')" />
    <rect x="696" y="496" width="268" height="20" rx="3" :fill="c('stone')" />
    <path d="M 756 760 L 756 610 C 756 570 904 570 904 610 L 904 760 Z" :fill="c('ink')" />
    <Fire part="hearth" :x="830" :y="756" :scale="0.6" />
    <Candle :x="740" :y="496" :scale="0.6" />
    <Candle :x="920" :y="496" :scale="0.6" />

    <!-- Fanny and Lady Bertram behind the tea table -->
    <Figure
      part="fanny"
      :x="1060"
      :y="760"
      robe="pink"
      trim="highlight"
      hair="long"
      hair-color="hair"
      :look="0.6"
      :arm-r="-55"
      mood="neutral"
    >
      <template #hand-r>
        <!-- the teapot: upright once the arm is raised to -110 (pot rotation counters the arm) -->
        <g transform="rotate(110)">
          <g data-part="pot" data-pivot transform="rotate(-55)">
            <path
              d="M 4 -18 C 30 -24 30 18 4 14"
              fill="none"
              :stroke="c('metal-2')"
              stroke-width="7"
            />
            <path
              d="M 24 -14 C 26 -30 74 -30 76 -14 L 80 16 C 78 30 22 30 20 16 Z"
              :fill="c('metal')"
            />
            <path d="M 76 4 C 92 0 96 -12 106 -24 L 110 -20 C 102 -4 96 12 78 16 Z" :fill="c('metal')" />
            <path d="M 40 -27 C 42 -38 58 -38 60 -27 Z" :fill="c('metal-2')" />
            <path d="M 22 4 L 80 4" :stroke="c('metal-2')" stroke-width="3" />
          </g>
        </g>
      </template>
    </Figure>
    <Figure
      part="lady"
      :x="1466"
      :y="760"
      robe="cloth-d"
      trim="gold"
      hair="long"
      hair-color="wood-2"
      :look="-0.6"
      mood="neutral"
    >
      <template #hand-l>
        <!-- sugar tongs hanging straight down once the arm is raised to 100 -->
        <g transform="rotate(-100)">
          <path
            d="M -3 -8 L -6 26 M 3 -8 L 6 26"
            :stroke="c('metal-2')"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <rect data-part="lump" x="-8" y="24" width="16" height="14" rx="2" :fill="c('highlight')" :stroke="c('stone-2')" stroke-width="1.5" />
        </g>
      </template>
    </Figure>
    <Table :x="1250" :y="760" :width="600" cloth="highlight" :items="false" />
    <!-- tea things: sugar bowl, cup and saucer -->
    <g transform="translate(1440 620)">
      <path d="M -30 0 C -32 -24 32 -24 30 0 C 26 10 -26 10 -30 0 Z" :fill="c('highlight')" :stroke="c('cloth-b')" stroke-width="3" />
      <rect x="-14" y="-14" width="12" height="10" rx="2" :fill="c('highlight')" :stroke="c('stone-2')" stroke-width="1.5" />
      <rect x="2" y="-16" width="12" height="10" rx="2" :fill="c('highlight')" :stroke="c('stone-2')" stroke-width="1.5" />
    </g>
    <g data-part="cup" transform="translate(1312 620)">
      <ellipse cx="0" cy="2" rx="42" ry="8" :fill="c('highlight')" :stroke="c('cloth-b')" stroke-width="3" />
      <path d="M 24 -24 C 42 -24 42 -6 22 -6" fill="none" :stroke="c('highlight')" stroke-width="6" />
      <path d="M -26 -30 L 26 -30 C 24 -6 16 0 0 0 C -16 0 -24 -6 -26 -30 Z" :fill="c('highlight')" :stroke="c('cloth-b')" stroke-width="3" />
      <ellipse data-part="tea" cx="0" cy="-27" rx="23" ry="4.5" :fill="c('wood-2')" />
      <ellipse data-part="splash" cx="0" cy="-27" rx="12" ry="3" fill="none" :stroke="c('highlight')" stroke-width="3" opacity="0" />
    </g>
    <!-- the pour -->
    <path
      data-part="stream"
      d="M 1319 556 C 1318 570 1317 582 1316 594"
      fill="none"
      :stroke="c('wood-2')"
      stroke-width="6"
      stroke-linecap="round"
      pathLength="1"
    />

    <!-- the sugar's route, from the cane back to the cup -->
    <Threads
      part="route"
      :points="[
        [470, 450],
        [930, 330],
        [1312, 586],
      ]"
      mode="chain"
      :bend="0.14"
      color="gold"
      :width="8"
      glow
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Candle,
  Figure,
  Fire,
  SceneStage,
  Table,
  Threads,
  Tree,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** rows of cane in the Antigua stretch of the panorama: tall stalks with arching leaves */
const cane = (() => {
  const out: { path: string; tone: string }[] = []
  let s = 7
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  for (let row = 0; row < 4; row++) {
    const base = 450 + row * 22
    const h = 70 + row * 10
    for (let x = 1236 + row * 8; x < 1720; x += 16 + rnd() * 6) {
      const top = base - h - rnd() * 16
      const lean = (rnd() - 0.5) * 10
      const tone = row % 2 ? 'green-5' : 'green'
      out.push({
        path: `M ${x} ${base} Q ${x + lean / 2} ${(base + top) / 2} ${x + lean} ${top}`,
        tone,
      })
      out.push({
        path: `M ${x + lean * 0.7} ${top + 20} q ${-18 - rnd() * 8} ${-6} ${-26} ${18} M ${x + lean * 0.8} ${top + 12} q ${18 + rnd() * 8} ${-8} ${28} ${16}`,
        tone: 'green-3',
      })
    }
  }
  return out
})()

function build({ tl, p, establish, turn, draw, flicker, blink }: SceneApi) {
  establish()
  flicker(p('hearth', 'flame'), 0)
  tl.set(p('tea'), { opacity: 0 }, 0)
  tl.set(p('stream'), { opacity: 0 }, 0)

  // Fanny pours the tea
  turn(p('fanny', 'arm-r'), 0.1, -110, 0.32, 'power2.out')
  tl.to(p('fanny', 'pot'), { rotation: 0, duration: 0.32, ease: 'power2.out' }, 0.1)
  tl.to(p('fanny', 'pot'), { rotation: 20, duration: 0.14, ease: 'power2.inOut' }, 0.42)
  tl.set(p('stream'), { opacity: 1 }, 0.52)
  draw(p('stream'), 0.52, 0.12)
  tl.to(p('tea'), { opacity: 1, duration: 0.2 }, 0.6)
  tl.to(p('stream'), { opacity: 0, duration: 0.08 }, 0.8)
  tl.to(p('fanny', 'pot'), { rotation: 0, duration: 0.16 }, 0.78)
  turn(p('fanny', 'arm-r'), 0.9, -55, 0.3, 'power2.inOut')
  tl.to(p('fanny', 'pot'), { rotation: -55, duration: 0.3, ease: 'power2.inOut' }, 0.9)

  // Lady Bertram drops in the sugar
  turn(p('lady', 'arm-l'), 0.62, 100, 0.3, 'power2.out')
  tl.to(p('lady', 'lump'), { y: 18, duration: 0.14, ease: 'power2.in' }, 0.98)
  tl.set(p('lady', 'lump'), { opacity: 0 }, 1.12)
  tl.fromTo(
    p('splash'),
    { opacity: 1, scale: 0.4, transformOrigin: '50% 50%' },
    { opacity: 0, scale: 1.8, duration: 0.35 },
    1.12
  )
  turn(p('lady', 'arm-l'), 1.18, 0, 0.3, 'power2.inOut')
  blink('lady', 1.4)

  // the view through the window travels: park, ocean, a ship, Antigua's cane fields
  tl.to(p('fanny', 'eyes'), { x: -10, duration: 0.3 }, 1.0)
  tl.to(p('pano'), { x: -1040, duration: 1.15, ease: 'power2.inOut' }, 1.05)
  tl.to(p('merchantman'), { x: '+=60', duration: 1.1, ease: 'none' }, 1.05)

  // and the sugar's route draws itself back from the cane into the cup
  draw(p('route', 'thread-0'), 2.0, 0.32)
  draw(p('route', 'thread-1'), 2.28, 0.32)
  tl.to(p('fanny', 'eyes'), { x: 0, duration: 0.25 }, 2.3)
}
</script>
