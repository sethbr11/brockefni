<!--
  Showalter, "Dr. Jekyll's Closet" (Sexual Anarchy, 1990): the fin-de-siècle bachelor's double
  life, and the gentlemen's code of silence that kept it. A quiet London by-street at lamplighting:
  neat shuttered shops, and the sinister two-storey block that thrusts its blind, discoloured gable
  onto the street, with a blistered door that has neither bell nor knocker. Mr Enfield and Mr
  Utterson (lean, long, sober) stroll up; Enfield points his cane at the door and tells his story,
  and a small hunched shadow slips in at it. The camera pulls back: the grubby back door belongs to
  the same property as a handsome, lamplit house on the square (Dr Jekyll's), and one passage of
  light runs from the back door to the front. The two men look at each other and, instead of
  speaking, shake hands on "a bargain never to refer to this again"; Utterson tips his hat. Blinds
  come down window by window along the by-street, the passage goes out, and the gentlemen walk on
  together, backs to the door. The front glows; the back is dark. Men only, as in the novella.
-->
<template>
  <SceneStage :build="build">
    <!-- sky: dusk by day, night in dark mode -->
    <g class="cp-day">
      <rect width="1600" height="660" :fill="c('sky')" />
      <rect y="220" width="1600" height="440" :fill="c('glow')" opacity="0.2" />
      <rect y="360" width="1600" height="300" :fill="c('glow-2')" opacity="0.16" />
      <rect y="470" width="1600" height="190" :fill="c('glow-2')" opacity="0.14" />
    </g>
    <g class="cp-night">
      <rect width="1600" height="660" :fill="c('night')" />
      <circle
        v-for="(s, i) in stars"
        :key="i"
        :cx="s[0]"
        :cy="s[1]"
        :r="s[2]"
        :fill="c('star')"
      />
    </g>
    <g class="cp-night"><Celestial time="night" :x="735" :y="120" :scale="0.55" /></g>

    <!-- far London roofs and chimneys -->
    <path :d="SKYLINE" :fill="c('stone-2')" opacity="0.5" />

    <!-- ===== the square: plane tree behind iron railings, a gas lamp ===== -->
    <g class="cp-day"><Tree kind="round" :x="95" :y="640" :scale="0.85" /></g>
    <g class="cp-night">
      <Tree kind="round" :x="95" :y="640" :scale="0.85" leaves="green-4" trunk="wood-2" />
    </g>
    <g :stroke="c('ink')" stroke-width="5">
      <path d="M 0 598 L 206 598 M 0 640 L 206 640" />
      <path v-for="i in 11" :key="i" :d="`M ${i * 19 - 12} 586 L ${i * 19 - 12} 650`" />
    </g>
    <g :fill="c('ink')">
      <circle v-for="i in 11" :key="i" :cx="i * 19 - 12" cy="584" r="4" />
    </g>
    <Lamp part="sq-lamp" :x="180" :y="668" :scale="0.62" />

    <!-- ===== Dr Jekyll's house on the square ===== -->
    <g>
      <!-- roof and chimneys -->
      <rect x="222" y="100" width="406" height="30" :fill="c('metal-2')" />
      <g v-for="cx in [250, 600]" :key="cx">
        <rect :x="cx - 22" y="62" width="44" height="44" :fill="c('brick-2')" />
        <rect :x="cx - 28" y="56" width="56" height="10" :fill="c('stone-2')" />
        <rect :x="cx - 14" y="44" width="10" height="14" :fill="c('brick')" />
        <rect :x="cx + 4" y="44" width="10" height="14" :fill="c('brick')" />
      </g>
      <!-- stucco front, cornice, rusticated ground floor -->
      <rect x="210" y="128" width="430" height="522" :fill="c('stone-3')" />
      <rect x="202" y="124" width="446" height="18" :fill="c('stone')" />
      <rect x="210" y="372" width="430" height="10" :fill="c('stone')" />
      <path
        d="M 210 420 L 640 420 M 210 470 L 640 470 M 210 520 L 640 520 M 210 570 L 640 570 M 210 620 L 640 620"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.1"
      />
      <rect x="610" y="128" width="30" height="522" :fill="c('ink')" opacity="0.06" />

      <!-- lamplit windows -->
      <g data-part="front-lights">
        <g v-for="w in HOUSE_WINDOWS" :key="`${w[0]}-${w[1]}`">
          <rect :x="w[0] - 7" :y="w[1] - 7" :width="w[2] + 14" :height="w[3] + 12" :fill="c('stone')" />
          <rect :x="w[0]" :y="w[1]" :width="w[2]" :height="w[3]" :fill="c('glow')" opacity="0.9" />
          <rect :x="w[0]" :y="w[1] + w[3] * 0.45" :width="w[2]" :height="w[3] * 0.55" :fill="c('glow-2')" opacity="0.25" />
          <path
            :d="`M ${w[0] + w[2] / 2} ${w[1]} L ${w[0] + w[2] / 2} ${w[1] + w[3]} M ${w[0]} ${w[1] + w[3] / 2} L ${w[0] + w[2]} ${w[1] + w[3] / 2}`"
            :stroke="c('stone')"
            stroke-width="4"
          />
          <!-- drapes looped back at the sides -->
          <path
            :d="`M ${w[0]} ${w[1]} L ${w[0] + 14} ${w[1]} Q ${w[0] + 6} ${w[1] + w[3] * 0.5} ${w[0] + 12} ${w[1] + w[3]} L ${w[0]} ${w[1] + w[3]} Z M ${w[0] + w[2]} ${w[1]} L ${w[0] + w[2] - 14} ${w[1]} Q ${w[0] + w[2] - 6} ${w[1] + w[3] * 0.5} ${w[0] + w[2] - 12} ${w[1] + w[3]} L ${w[0] + w[2]} ${w[1] + w[3]} Z`"
            :fill="c('cloth-a')"
            opacity="0.8"
          />
          <rect :x="w[0] - 10" :y="w[1] + w[3] + 3" :width="w[2] + 20" height="7" :fill="c('stone')" />
        </g>
        <!-- the fan-light over the door -->
        <path d="M 371 420 A 54 38 0 0 1 479 420 Z" :fill="c('stone')" />
        <path d="M 381 420 A 44 29 0 0 1 469 420 Z" :fill="c('glow')" />
        <path
          d="M 425 420 L 425 391 M 425 420 L 396 400 M 425 420 L 454 400"
          :stroke="c('stone')"
          stroke-width="3"
        />
      </g>

      <!-- the portico: columns, entablature, pediment -->
      <g :fill="c('highlight')">
        <rect x="337" y="386" width="18" height="264" />
        <rect x="495" y="386" width="18" height="264" />
      </g>
      <rect x="337" y="386" width="7" height="264" :fill="c('ink')" opacity="0.06" />
      <rect x="495" y="386" width="7" height="264" :fill="c('ink')" opacity="0.06" />
      <rect x="326" y="370" width="198" height="16" :fill="c('highlight')" />
      <path d="M 320 370 L 425 344 L 530 370 Z" :fill="c('highlight')" />
      <path d="M 320 370 L 530 370" :stroke="c('ink')" stroke-width="2" opacity="0.15" />

      <!-- area railings before the basement -->
      <g :stroke="c('ink')" stroke-width="3">
        <path d="M 214 614 L 326 614 M 524 614 L 636 614" />
        <path
          v-for="x in AREA_RAILS"
          :key="x"
          :d="`M ${x} 606 L ${x} 650`"
        />
      </g>
    </g>
    <!-- the front door: green, panelled, with a polished brass knocker -->
    <Door part="front-door" kind="panel" color="green-4" frame="stone" :x="425" :y="650" :scale="0.55" />
    <g>
      <rect x="417" y="508" width="16" height="22" rx="4" :fill="c('gold-2')" />
      <circle cx="425" cy="530" r="9" fill="none" :stroke="c('gold')" stroke-width="4" />
      <circle cx="421" cy="512" r="2.5" :fill="c('highlight')" opacity="0.7" />
    </g>
    <rect x="362" y="648" width="126" height="10" :fill="c('stone')" />

    <!-- ===== the court between: the old dissecting theatre and its cupola ===== -->
    <g>
      <rect x="650" y="450" width="166" height="200" :fill="c('stone')" />
      <rect x="644" y="440" width="178" height="12" :fill="c('stone-2')" />
      <path d="M 690 440 A 42 38 0 0 1 774 440 Z" :fill="c('metal-2')" />
      <path
        d="M 732 440 L 732 402 M 704 440 Q 708 414 732 402 M 760 440 Q 756 414 732 402"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="2"
        opacity="0.3"
      />
      <rect x="726" y="390" width="12" height="14" :fill="c('metal-2')" />
      <!-- the court wall -->
      <rect x="640" y="556" width="182" height="94" :fill="c('stone-2')" />
      <rect x="636" y="548" width="190" height="10" :fill="c('stone')" />
    </g>

    <!-- ===== the sinister block: a blind gable on the by-street ===== -->
    <g>
      <path d="M 820 650 L 820 330 L 945 236 L 1070 330 L 1070 650 Z" :fill="c('stone-2')" />
      <!-- the blind forehead of discoloured wall -->
      <path :d="BLOTCHES" :fill="c('stone-3')" opacity="0.28" />
      <path :d="STREAKS" fill="none" :stroke="c('ink')" stroke-width="5" stroke-linecap="round" opacity="0.12" />
      <path d="M 820 330 L 945 236 L 1070 330" fill="none" :stroke="c('ink')" stroke-width="6" opacity="0.25" />
      <path d="M 820 380 L 1070 380" :stroke="c('ink')" stroke-width="3" opacity="0.12" />
      <rect x="1048" y="330" width="22" height="320" :fill="c('ink')" opacity="0.1" />
      <!-- the recess, the step -->
      <rect x="866" y="394" width="148" height="258" :fill="c('ink')" opacity="0.28" />
    </g>
    <Door part="back-door" kind="blistered" :x="940" :y="652" :scale="0.6" />

    <!-- ===== the by-street: neat shops shuttered for Sunday, and the houses above ===== -->
    <g>
      <!-- house A: brick -->
      <rect x="1084" y="160" width="40" height="44" :fill="c('brick-2')" />
      <rect x="1270" y="160" width="40" height="44" :fill="c('brick-2')" />
      <rect x="1070" y="206" width="260" height="444" :fill="c('brick')" />
      <rect x="1066" y="198" width="268" height="14" :fill="c('stone-3')" />
      <path
        d="M 1070 260 L 1330 260 M 1070 340 L 1330 340 M 1070 420 L 1330 420"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.08"
      />
      <!-- house B: painted stucco -->
      <rect x="1360" y="140" width="40" height="44" :fill="c('brick-2')" />
      <rect x="1540" y="140" width="40" height="44" :fill="c('brick-2')" />
      <rect x="1330" y="186" width="270" height="464" :fill="c('stone-3')" />
      <rect x="1326" y="178" width="280" height="14" :fill="c('stone')" />
      <rect x="1330" y="186" width="10" height="464" :fill="c('ink')" opacity="0.08" />

      <!-- windows (each gets a blind) -->
      <g v-for="(w, i) in STREET_WINDOWS" :key="i">
        <rect :x="w.x - 6" :y="w.y - 6" :width="w.w + 12" :height="w.h + 10" :fill="c(w.frame)" />
        <rect :data-part="`pane-${i}`" :x="w.x" :y="w.y" :width="w.w" :height="w.h" :fill="c('glow')" opacity="0.85" />
        <path
          :d="`M ${w.x + w.w / 2} ${w.y} L ${w.x + w.w / 2} ${w.y + w.h} M ${w.x} ${w.y + w.h / 2} L ${w.x + w.w} ${w.y + w.h / 2}`"
          :stroke="c(w.frame)"
          stroke-width="4"
        />
        <g :data-part="`blind-${i}`">
          <rect :x="w.x" :y="w.y" :width="w.w" :height="w.h" :fill="c('stone-2')" />
          <rect :x="w.x" :y="w.y + w.h - 6" :width="w.w" height="6" :fill="c('ink')" opacity="0.35" />
        </g>
        <rect :x="w.x - 9" :y="w.y + w.h + 2" :width="w.w + 18" height="6" :fill="c(w.frame)" />
      </g>

      <!-- house A: a shop front, shutters up for Sunday, brasses polished -->
      <rect x="1086" y="490" width="228" height="22" :fill="c('green-4')" />
      <rect x="1094" y="512" width="212" height="138" :fill="c('wood')" />
      <path
        v-for="k in 8"
        :key="`a${k}`"
        :d="`M ${1094 + k * 23.5} 512 L ${1094 + k * 23.5} 650`"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.18"
      />
      <path d="M 1094 580 L 1306 580" :stroke="c('ink')" stroke-width="3" opacity="0.2" />
      <circle cx="1200" cy="590" r="5" :fill="c('gold')" />
      <!-- house B: a shop and its street door -->
      <rect x="1346" y="490" width="152" height="22" :fill="c('cloth-b')" />
      <rect x="1354" y="512" width="136" height="138" :fill="c('wood')" />
      <path
        v-for="k in 5"
        :key="`b${k}`"
        :d="`M ${1354 + k * 22.7} 512 L ${1354 + k * 22.7} 650`"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.18"
      />
      <path d="M 1354 580 L 1490 580" :stroke="c('ink')" stroke-width="3" opacity="0.2" />
      <rect x="1514" y="500" width="64" height="150" :fill="c('stone')" />
      <rect x="1522" y="508" width="48" height="142" :fill="c('cloth-b')" />
      <circle cx="1560" cy="582" r="4.5" :fill="c('gold')" />
      <rect x="1538" y="540" width="16" height="5" rx="2" :fill="c('gold')" />
    </g>

    <!-- the back of the property goes dark as the ranks close -->
    <path data-part="back-dark" :d="BACK_SHADE" :fill="c('ink')" opacity="0" />

    <!-- one passage, from the back door through to the front -->
    <Threads
      part="passage"
      :points="[
        [940, 560],
        [862, 606],
        [732, 616],
        [568, 606],
        [425, 560],
      ]"
      :bend="0.14"
      :width="5"
    />

    <!-- pavement and the street -->
    <rect y="650" width="1600" height="42" :fill="c('stone')" />
    <path
      v-for="x in 16"
      :key="x"
      :d="`M ${x * 100 - 30} 650 L ${x * 100 - 44} 692`"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.14"
    />
    <rect y="690" width="1600" height="6" :fill="c('ink')" opacity="0.18" />
    <rect y="696" width="1600" height="204" :fill="c('stone-2')" />
    <g :fill="c('ink')" opacity="0.1">
      <ellipse v-for="(k, i) in COBBLES" :key="i" :cx="k[0]" :cy="k[1]" rx="22" ry="8" />
    </g>
    <Lamp part="st-lamp" :x="1586" :y="684" :scale="0.6" />

    <!-- the shadow at the door: small, hunched, ghostlike -->
    <KitPlace part="hyde" :x="1036" :y="650" :scale="0.85">
      <g :fill="c('ink')" :stroke="c('highlight')" stroke-width="3" stroke-opacity="0.22" paint-order="stroke">
        <path d="M -24 -2 L -20 -48 L -8 -48 L -10 -2 Z M 6 -2 L 8 -48 L 20 -48 L 22 -2 Z" />
        <path d="M -38 0 Q -38 -9 -22 -9 L -8 -9 L -8 0 Z M 2 0 L 2 -9 L 18 -9 Q 28 -8 26 0 Z" />
        <path d="M -36 -38 C -46 -72 -46 -106 -32 -126 C -18 -144 14 -148 30 -130 C 42 -112 42 -72 36 -38 Z" />
        <circle cx="-32" cy="-134" r="21" />
        <path d="M -54 -146 L -10 -146 L -14 -152 L -18 -172 L -46 -172 L -50 -152 Z" />
      </g>
      <path
        d="M -22 -116 L -46 -70"
        :stroke="c('ink')"
        stroke-width="16"
        stroke-linecap="round"
      />
    </KitPlace>

    <!-- Mr Enfield: younger, a man about town, telling the story of the door -->
    <Figure
      part="enfield"
      :x="1480"
      :y="680"
      :scale="0.72"
      body="coat"
      robe="cloth-b"
      legs="stone"
      trim="cloth-a"
      hat="top-hat"
      hat-color="ink"
      hair-color="hair"
      mood="neutral"
      mood-to="alarmed"
    >
      <template #hand-l>
        <path d="M 0 -14 L 0 94" :stroke="c('wood-2')" stroke-width="9" stroke-linecap="round" />
        <circle cx="0" cy="-16" r="9" :fill="c('gold')" />
      </template>
    </Figure>
    <SoundRings
      part="tale"
      :x="1104"
      :y="514"
      :rings="3"
      :radius="20"
      :gap="0.8"
      :direction="-72"
      :spread="90"
      :width="5"
    />

    <!-- Mr Utterson: lean, long, sober, "never lighted by a smile"; his own hat so he can tip it -->
    <KitPlace part="utterson" :x="1700" :y="680" :scale="0.76">
      <Figure
        body="coat"
        robe="ink"
        legs="stone-2"
        trim="ink"
        hair-color="stone"
        mood="stern"
      >
        <template #hand-r>
          <path d="M 0 -14 L 0 94" :stroke="c('ink')" stroke-width="9" stroke-linecap="round" />
          <circle cx="0" cy="-16" r="8" :fill="c('metal')" />
        </template>
      </Figure>
      <g transform="translate(0 -312)">
        <g data-part="u-hat" data-pivot>
          <path
            d="M -42 0 L -36 -84 Q -36 -92 -28 -92 L 28 -92 Q 36 -92 36 -84 L 42 0 Z"
            :fill="c('ink')"
          />
          <rect x="-42" y="-24" width="84" height="16" :fill="c('metal-2')" opacity="0.45" />
          <ellipse cx="0" cy="0" rx="88" ry="15" :fill="c('ink')" />
        </g>
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Celestial,  Door,  Figure,  KitPlace,  Lamp,  SceneStage,  SoundRings,
  Threads,  Tree,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const SKYLINE =
  'M 0 650 L 0 330 L 70 330 L 70 296 L 88 296 L 88 330 L 170 330 L 210 290 L 250 330 L 300 330 ' +
  'L 300 300 L 600 300 L 600 330 L 660 330 L 660 300 L 676 300 L 676 330 L 720 330 L 760 296 ' +
  'L 800 330 L 860 330 L 860 300 L 1300 300 L 1300 280 L 1600 280 L 1600 650 Z'

/** Jekyll's front windows: [x, y, w, h] */
const HOUSE_WINDOWS = [
  [250, 165, 70, 62],
  [390, 165, 70, 62],
  [530, 165, 70, 62],
  [250, 246, 70, 90],
  [390, 246, 70, 90],
  [530, 246, 70, 90],
  [250, 452, 70, 132],
  [530, 452, 70, 132],
]
const AREA_RAILS = [
  ...Array.from({ length: 8 }, (_, i) => 222 + i * 14),
  ...Array.from({ length: 8 }, (_, i) => 532 + i * 14),
]

/** by-street windows, nearest the door first (the blinds come down in this order) */
const STREET_WINDOWS = [
  { x: 1100, y: 360, w: 56, h: 86, frame: 'stone-3' },
  { x: 1100, y: 244, w: 56, h: 70, frame: 'stone-3' },
  { x: 1172, y: 360, w: 56, h: 86, frame: 'stone-3' },
  { x: 1172, y: 244, w: 56, h: 70, frame: 'stone-3' },
  { x: 1244, y: 360, w: 56, h: 86, frame: 'stone-3' },
  { x: 1244, y: 244, w: 56, h: 70, frame: 'stone-3' },
  { x: 1362, y: 360, w: 56, h: 86, frame: 'stone' },
  { x: 1362, y: 226, w: 56, h: 76, frame: 'stone' },
  { x: 1440, y: 360, w: 56, h: 86, frame: 'stone' },
  { x: 1440, y: 226, w: 56, h: 76, frame: 'stone' },
  { x: 1518, y: 360, w: 56, h: 86, frame: 'stone' },
  { x: 1518, y: 226, w: 56, h: 76, frame: 'stone' },
]

const BLOTCHES =
  'M 880 300 C 920 280 960 300 950 330 C 930 356 884 340 880 300 Z ' +
  'M 990 296 C 1030 290 1056 320 1036 348 C 1010 364 980 330 990 296 Z ' +
  'M 846 420 C 866 410 884 440 870 470 C 852 486 836 456 846 420 Z ' +
  'M 1024 430 C 1050 424 1064 460 1046 488 C 1026 500 1010 466 1024 430 Z ' +
  'M 930 352 C 960 346 980 366 966 384 C 948 396 924 380 930 352 Z'
const STREAKS =
  'M 870 334 L 874 420 M 1000 330 L 1004 392 M 1036 340 L 1030 460 M 900 268 L 902 300'
/** the back building and the by-street houses, for the closing dark */
const BACK_SHADE =
  'M 820 650 L 820 330 L 945 236 L 1070 330 L 1070 206 L 1330 206 L 1330 186 L 1600 186 L 1600 650 Z'

const COBBLES = Array.from({ length: 36 }, (_, i) => [
  (i % 12) * 140 + (Math.floor(i / 12) % 2) * 70 + 30,
  740 + Math.floor(i / 12) * 56,
])
const stars = [
  [90, 60, 2.5],
  [260, 30, 2],
  [480, 70, 2.5],
  [880, 50, 2],
  [1010, 110, 2.5],
  [1180, 60, 2],
  [1420, 90, 2.5],
  [1530, 40, 2],
]

function build(api: SceneApi) {
  const { tl, p, flicker, bob, sway, blink, ripple, draw, zoom } = api

  // open close on the by-street (the square and the house are off to the left)
  tl.set(p('camera'), { scale: 2, x: 0, y: 280 }, 0)
  flicker(p('sq-lamp', 'halo'), 0)
  flicker(p('st-lamp', 'halo'), 0)
  tl.set(p('hyde'), { opacity: 0 }, 0)
  STREET_WINDOWS.forEach((_, i) =>
    tl.set(p(`blind-${i}`), { scaleY: 0, transformOrigin: '50% 0%' }, 0)
  )
  tl.set(p('front-lights'), { opacity: 0.55 }, 0)

  // 0–0.85: the Sunday walk up the by-street
  tl.to(p('enfield'), { x: 1150, duration: 0.85, ease: 'power1.out' }, 0)
  tl.to(p('utterson'), { x: 1362, duration: 0.9, ease: 'power1.out' }, 0)
  bob(p('enfield', 'pose'), 0, 0.8, 4, 0.3)
  bob(p('utterson', 'pose'), 0, 0.84, 4, 0.33)
  sway(p('enfield', 'arm-l'), 0, 0.8, 10, 0.6)
  sway(p('utterson', 'arm-r'), 0, 0.84, 10, 0.66)

  // 0.85–1.6: Enfield points his cane at the door and tells the story
  tl.to(p('enfield', 'eyes'), { x: -8, duration: 0.15 }, 0.82)
  tl.to(p('enfield', 'arm-l'), { rotation: 80, duration: 0.28, ease: 'back.out(1.8)' }, 0.86)
  tl.to(p('utterson', 'eyes'), { x: -8, duration: 0.2 }, 0.95)
  ripple(p('tale'), 0.98, { stagger: 0.16, dur: 0.5, grow: 2.2, step: 0.6, peak: 0.85 })

  // …and a small hunched shadow flickers at the door, slips inside, and is gone
  tl.to(p('hyde'), { opacity: 0.85, duration: 0.08, ease: 'none' }, 1.04)
  tl.to(p('hyde'), { opacity: 0.45, duration: 0.05, yoyo: true, repeat: 1 }, 1.13)
  tl.to(p('back-door', 'leaf'), { scaleX: 0.32, duration: 0.14, ease: 'power2.out' }, 1.1)
  tl.to(p('hyde'), { x: 950, scaleX: 0.7, duration: 0.26, ease: 'power2.in' }, 1.2)
  tl.to(p('hyde'), { opacity: 0, duration: 0.14, ease: 'power1.in' }, 1.32)
  tl.to(p('back-door', 'leaf'), { scaleX: 1, duration: 0.14, ease: 'power3.in' }, 1.42)
  blink('utterson', 1.5)
  tl.to(p('enfield', 'arm-l'), { rotation: 6, duration: 0.3, ease: 'power2.inOut' }, 1.55)

  // 1.6–2.45: pull back: the back door belongs to the handsome house on the square
  zoom(1.6, 1, 0.85, { x: 1600, y: 620 })
  tl.to(p('front-lights'), { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, 1.95)
  ;[0, 1, 2, 3].forEach((i) =>
    draw(p('passage', `thread-${i}`), 2.0 + i * 0.1, 0.13)
  )

  // 2.45–3.05: the camera leans in on the two gentlemen
  zoom(2.45, 1.4, 0.6, { x: 1560, y: 560 })

  // 2.45: they look at each other: they both know whose door it is
  tl.to(p('enfield', 'eyes'), { x: 9, duration: 0.12 }, 2.45)
  tl.to(p('enfield', 'face'), { opacity: 0, duration: 0.12 }, 2.45)
  tl.to(p('enfield', 'face-alt'), { opacity: 1, duration: 0.12 }, 2.45)
  blink('utterson', 2.52)

  // 2.65–3.15: and instead of speaking, a firm handshake on the bargain
  tl.to(p('enfield', 'arm-r'), { rotation: -63.8, duration: 0.2, ease: 'power2.out' }, 2.65)
  tl.to(p('utterson', 'arm-l'), { rotation: 58.8, duration: 0.2, ease: 'power2.out' }, 2.65)
  tl.to(p('enfield', 'face-alt'), { opacity: 0, duration: 0.15 }, 2.78)
  tl.to(p('enfield', 'face'), { opacity: 1, duration: 0.15 }, 2.78)
  const pump = { duration: 0.075, yoyo: true, repeat: 3, ease: 'sine.inOut' }
  tl.to(p('enfield', 'arm-r'), { rotation: -57.8, ...pump }, 2.86)
  tl.to(p('utterson', 'arm-l'), { rotation: 52.8, ...pump }, 2.86)

  // the ranks close: blinds come down one after another, the passage goes out
  STREET_WINDOWS.forEach((_, i) => {
    const at = 2.8 + i * 0.045
    tl.to(p(`blind-${i}`), { scaleY: 1, duration: 0.18, ease: 'power2.in' }, at)
    tl.to(p(`pane-${i}`), { opacity: 0.2, duration: 0.18 }, at + 0.06)
  })
  tl.to(p('passage'), { opacity: 0, duration: 0.35, ease: 'power1.in' }, 2.9)
  tl.to(p('back-dark'), { opacity: 0.3, duration: 0.5, ease: 'power1.inOut' }, 3.0)
  tl.to(p('st-lamp', 'light'), { opacity: 0.35, duration: 0.3 }, 3.1)
  tl.to(p('st-lamp', 'halo'), { opacity: 0.25, duration: 0.3 }, 3.1)

  // 3.16–3.62: release; Enfield nods, Utterson tips his hat
  tl.to(p('enfield', 'arm-r'), { rotation: 0, duration: 0.25, ease: 'power2.inOut' }, 3.17)
  tl.to(p('enfield', 'head'), { y: '+=7', duration: 0.1, yoyo: true, repeat: 1 }, 3.2)
  tl.to(p('utterson', 'arm-l'), { rotation: 165, duration: 0.2, ease: 'power2.inOut' }, 3.17)
  tl.to(p('utterson', 'u-hat'), { y: -20, rotation: 16, duration: 0.1, ease: 'power2.out' }, 3.33)
  tl.to(p('utterson', 'u-hat'), { y: 0, rotation: 0, duration: 0.12, ease: 'power2.in' }, 3.47)
  tl.to(p('utterson', 'arm-l'), { rotation: 0, duration: 0.2, ease: 'power2.inOut' }, 3.5)

  // 3.6–4.15: they walk on together, backs to the door; the camera draws back to both faces of the house
  zoom(3.55, 1, 0.6, { x: 1560, y: 560 })
  tl.to(p('enfield', 'eyes'), { x: 8, duration: 0.12 }, 3.55)
  tl.to(p('utterson', 'eyes'), { x: 8, duration: 0.12 }, 3.55)
  tl.to(p('enfield'), { x: 1290, duration: 0.5, ease: 'power1.inOut' }, 3.6)
  tl.to(p('utterson'), { x: 1502, duration: 0.5, ease: 'power1.inOut' }, 3.6)
  bob(p('enfield', 'pose'), 3.6, 0.45, 4, 0.3)
  bob(p('utterson', 'pose'), 3.6, 0.45, 4, 0.33)
  sway(p('enfield', 'arm-l'), 3.6, 0.45, 10, 0.6)
  sway(p('utterson', 'arm-r'), 3.6, 0.5, 10, 0.66)
}
</script>
