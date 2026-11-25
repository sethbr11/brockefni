<!--
  Showalter, "Dr. Jekyll's Closet" (1990) — the fin-de-siècle bachelor's double life as a house
  with two faces. Jekyll's respectable house fronts the square (railings, plane tree, gas lamp, a
  panelled door); round the back, the windowless laboratory block thrusts its blind, discoloured
  gable onto the by-street, with the blistered, knockerless door. Utterson and Enfield stroll up the
  by-street on their Sunday walk and Enfield points his cane at the door. Then the front walls
  fall away: hall, old dissecting theatre, the stair to the cabinet — and both doors open into the
  same house, joined by one thread of light. Men only, as in the novella.
-->
<template>
  <SceneStage :build="build">
    <!-- sky: day / night -->
    <rect class="cp-day" width="1600" height="620" :fill="c('sky')" />
    <rect class="cp-night" width="1600" height="620" :fill="c('night')" />
    <Celestial :x="1460" :y="130" :scale="0.7" />
    <!-- far London roofs and chimneys -->
    <path
      d="M 0 600 L 0 330 L 60 330 L 60 300 L 76 300 L 76 330 L 180 330 L 220 290 L 260 330 L 300 330 L 300 600 Z M 1240 600 L 1240 300 L 1290 300 L 1290 270 L 1306 270 L 1306 300 L 1400 300 L 1440 260 L 1480 300 L 1520 300 L 1520 280 L 1536 280 L 1536 300 L 1600 300 L 1600 600 Z"
      :fill="c('stone-2')"
      opacity="0.55"
    />

    <!-- the square: plane tree behind iron railings, a gas lamp -->
    <g class="cp-day"><Tree kind="round" :x="130" :y="590" :scale="0.95" /></g>
    <g class="cp-night">
      <Tree kind="round" :x="130" :y="590" :scale="0.95" leaves="green-4" trunk="wood-2" />
    </g>
    <g :stroke="c('ink')" stroke-width="6">
      <path d="M 0 530 L 300 530 M 0 586 L 300 586" />
      <path v-for="i in 15" :key="i" :d="`M ${i * 20 - 10} 520 L ${i * 20 - 10} 600`" />
    </g>
    <g class="cp-day"><Lamp :x="300" :y="640" :scale="0.62" :on="false" /></g>
    <g class="cp-night"><Lamp part="gas" :x="300" :y="640" :scale="0.62" /></g>

    <!-- ===== interiors (revealed by the cutaway) ===== -->
    <!-- the house: hall below, drawing room above -->
    <rect x="330" y="160" width="440" height="440" :fill="c('paper-2')" />
    <rect x="330" y="352" width="440" height="16" :fill="c('wood-2')" />
    <rect x="330" y="586" width="440" height="14" :fill="c('stone')" />
    <path
      d="M 380 600 L 380 586 M 450 600 L 450 586 M 520 600 L 520 586 M 600 600 L 600 586 M 680 600 L 680 586"
      :stroke="c('ink')"
      stroke-width="2"
      opacity="0.3"
    />
    <!-- the hall fire -->
    <rect x="358" y="478" width="96" height="12" :fill="c('stone-2')" />
    <rect x="366" y="490" width="80" height="96" :fill="c('stone-2')" />
    <rect x="382" y="512" width="48" height="74" :fill="c('ink')" />
    <Fire part="hall-fire" :x="406" :y="586" :scale="0.3" />
    <!-- costly cabinets of oak -->
    <rect x="652" y="470" width="92" height="116" :fill="c('wood')" />
    <rect x="660" y="480" width="34" height="96" :fill="c('wood-2')" opacity="0.6" />
    <rect x="702" y="480" width="34" height="96" :fill="c('wood-2')" opacity="0.6" />
    <!-- upstairs: books and a picture -->
    <rect x="360" y="236" width="96" height="116" :fill="c('wood-2')" />
    <g v-for="(b, i) in books" :key="i">
      <rect :x="368 + i * 11" y="250" width="9" height="40" :fill="c(b)" />
      <rect :x="368 + i * 11" y="300" width="9" height="40" :fill="c(books[(i + 3) % books.length])" />
    </g>
    <rect x="580" y="220" width="90" height="70" :fill="c('gold-2')" />
    <rect x="588" y="228" width="74" height="54" :fill="c('green-4')" />
    <rect x="640" y="316" width="70" height="36" :fill="c('wood')" />
    <Lamp kind="table" :x="676" :y="316" :scale="0.6" />

    <!-- the old dissecting theatre: crates and chemical apparatus under the cupola -->
    <rect x="770" y="400" width="480" height="200" :fill="c('stone-3')" />
    <rect x="770" y="586" width="480" height="14" :fill="c('stone-2')" />
    <path d="M 790 410 L 850 410 L 830 400 L 810 400 Z" :fill="c('highlight')" opacity="0.5" />
    <g>
      <rect x="782" y="530" width="60" height="56" :fill="c('wood-3')" />
      <rect x="800" y="490" width="44" height="40" :fill="c('wood')" />
      <path d="M 782 558 L 842 558 M 800 510 L 844 510" :stroke="c('wood-2')" stroke-width="4" />
      <rect x="1140" y="536" width="70" height="50" :fill="c('wood-3')" />
      <path d="M 1140 560 L 1210 560" :stroke="c('wood-2')" stroke-width="4" />
      <!-- bench of apparatus -->
      <rect x="880" y="540" width="110" height="10" :fill="c('wood-2')" />
      <rect x="888" y="550" width="8" height="36" :fill="c('wood-2')" />
      <rect x="974" y="550" width="8" height="36" :fill="c('wood-2')" />
      <circle cx="910" cy="526" r="12" :fill="c('metal')" />
      <rect x="906" y="504" width="8" height="12" :fill="c('metal')" />
      <rect x="936" y="512" width="12" height="28" rx="3" :fill="c('green-3')" opacity="0.8" />
      <rect x="958" y="518" width="12" height="22" rx="3" :fill="c('red')" opacity="0.8" />
    </g>
    <!-- the stair up to the red baize door of the cabinet -->
    <path
      d="M 1100 586 L 1100 570 L 1120 570 L 1120 550 L 1140 550 L 1140 530 L 1160 530 L 1160 510 L 1180 510 L 1180 490 L 1200 490 L 1200 470 L 1220 470 L 1220 450 L 1240 450 L 1240 430 L 1250 430 L 1250 586 Z"
      :fill="c('wood')"
    />
    <rect x="1212" y="300" width="34" height="92" :fill="c('red')" />
    <!-- the cabinet above: green walls, fire, business table, lamp, cheval glass -->
    <rect x="870" y="200" width="380" height="192" :fill="c('green-4')" />
    <rect x="870" y="392" width="380" height="16" :fill="c('wood-2')" />
    <rect x="886" y="296" width="70" height="10" :fill="c('stone')" />
    <rect x="892" y="306" width="58" height="86" :fill="c('stone-2')" />
    <rect x="904" y="330" width="34" height="62" :fill="c('ink')" />
    <Fire part="cab-fire" :x="921" :y="392" :scale="0.22" />
    <rect x="990" y="334" width="110" height="10" :fill="c('wood')" />
    <rect x="996" y="344" width="8" height="48" :fill="c('wood')" />
    <rect x="1086" y="344" width="8" height="48" :fill="c('wood')" />
    <Lamp part="cab-lamp" kind="table" :x="1012" :y="334" :scale="0.55" />
    <Mirror kind="cheval" :x="1150" :y="392" :scale="0.4" />

    <!-- ===== the facades (fall away in the cutaway) ===== -->
    <g data-part="front-face">
      <rect x="330" y="160" width="440" height="440" :fill="c('brick')" />
      <path
        d="M 330 200 L 770 200 M 330 260 L 770 260 M 330 320 L 770 320 M 330 380 L 770 380 M 330 440 L 770 440 M 330 500 L 770 500 M 330 560 L 770 560"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.12"
      />
      <rect x="330" y="352" width="440" height="14" :fill="c('stone')" />
      <g v-for="w in houseWindows" :key="`${w[0]}-${w[1]}`">
        <rect :x="w[0] - 6" :y="w[1] - 6" width="82" height="122" :fill="c('stone-3')" />
        <rect class="cp-day" :x="w[0]" :y="w[1]" width="70" height="110" :fill="c('sky-2')" />
        <rect class="cp-night" :x="w[0]" :y="w[1]" width="70" height="110" :fill="c('glow')" opacity="0.85" />
        <path
          :d="`M ${w[0] + 35} ${w[1]} L ${w[0] + 35} ${w[1] + 110} M ${w[0]} ${w[1] + 55} L ${w[0] + 70} ${w[1] + 55}`"
          :stroke="c('stone-3')"
          stroke-width="5"
        />
      </g>
      <!-- fanlight over the front door -->
      <path d="M 480 372 A 65 46 0 0 1 610 372 Z" :fill="c('stone-3')" />
      <path class="cp-day" d="M 490 372 A 55 36 0 0 1 600 372 Z" :fill="c('sky-2')" />
      <path class="cp-night" d="M 490 372 A 55 36 0 0 1 600 372 Z" :fill="c('glow')" />
    </g>
    <g data-part="back-face">
      <!-- the court wall, the theatre's cupola behind it -->
      <rect x="770" y="400" width="100" height="200" :fill="c('stone-2')" />
      <!-- the blind block: a door below, a discoloured forehead above, no window -->
      <rect x="870" y="200" width="380" height="400" :fill="c('stone-2')" />
      <path
        d="M 900 240 C 960 220 1010 260 990 300 C 960 330 900 300 900 240 Z M 1120 230 C 1180 220 1220 270 1190 310 C 1150 330 1110 290 1120 230 Z M 1000 330 C 1060 320 1100 360 1070 380 C 1030 400 990 370 1000 330 Z M 800 450 C 830 440 860 470 846 500 C 820 516 790 490 800 450 Z"
        :fill="c('stone-3')"
        opacity="0.35"
      />
      <path
        d="M 920 300 L 940 360 L 930 400 M 1210 360 L 1196 420 L 1214 480"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.18"
      />
    </g>

    <!-- outlines, roofs and chimneys stay: the shell of one property -->
    <g>
      <rect x="320" y="140" width="460" height="22" :fill="c('stone')" />
      <rect x="370" y="80" width="56" height="62" :fill="c('brick-2')" />
      <rect x="660" y="80" width="56" height="62" :fill="c('brick-2')" />
      <rect x="364" y="72" width="68" height="12" :fill="c('stone-2')" />
      <rect x="654" y="72" width="68" height="12" :fill="c('stone-2')" />
      <path d="M 780 400 L 860 400 L 860 392 L 780 392 Z" :fill="c('stone')" />
      <path d="M 790 392 A 30 26 0 0 1 850 392 Z" :fill="c('metal-2')" />
      <path d="M 860 204 L 1060 140 L 1260 204 Z" :fill="c('stone')" />
      <path
        d="M 330 160 L 330 600 M 770 160 L 770 600 M 870 204 L 870 600 M 1250 204 L 1250 600 M 770 400 L 870 400"
        :stroke="c('ink')"
        stroke-width="4"
        opacity="0.3"
      />
    </g>

    <!-- the two doors -->
    <Door
      part="front-door"
      kind="panel"
      color="green-4"
      frame="stone-3"
      :x="545"
      :y="600"
      :scale="0.6"
    />
    <Door
      part="back-door"
      kind="blistered"
      hinge="right"
      :x="1060"
      :y="600"
      :scale="0.6"
    />
    <!-- one passage of light from the front door to the back -->
    <Threads
      part="passage"
      :points="[
        [545, 500],
        [640, 560],
        [800, 572],
        [960, 566],
        [1060, 500],
      ]"
      :bend="0.18"
      :width="6"
    />

    <!-- pavement and the street -->
    <rect y="600" width="1600" height="44" :fill="c('stone')" />
    <path
      v-for="x in 16"
      :key="x"
      :d="`M ${x * 100 - 30} 600 L ${x * 100 - 46} 644`"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.15"
    />
    <rect y="644" width="1600" height="256" :fill="c('stone-2')" />
    <g :fill="c('ink')" opacity="0.1">
      <ellipse
        v-for="(k, i) in cobbles"
        :key="i"
        :cx="k[0]"
        :cy="k[1]"
        rx="22"
        ry="8"
      />
    </g>

    <!-- Mr Utterson and Mr Enfield on their Sunday walk -->
    <Figure
      part="enfield"
      :x="1720"
      :y="640"
      :scale="0.6"
      body="coat"
      robe="stone-2"
      legs="ink"
      trim="cloth-a"
      hat="top-hat"
      hat-color="ink"
      hair-color="hair"
      :look="-0.7"
      mood="neutral"
    >
      <template #hand-l>
        <path d="M 0 -16 L 0 92" :stroke="c('wood-2')" stroke-width="9" stroke-linecap="round" />
        <circle cx="0" cy="-18" r="8" :fill="c('gold')" />
      </template>
    </Figure>
    <Figure
      part="utterson"
      :x="1850"
      :y="640"
      :scale="0.62"
      body="coat"
      robe="wood-2"
      legs="stone-2"
      trim="ink"
      hat="top-hat"
      hat-color="ink"
      hair-color="stone-2"
      :look="-0.7"
      mood="stern"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Celestial,
  Door,
  Figure,
  Fire,
  Lamp,
  Mirror,
  SceneStage,
  Threads,
  Tree,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const houseWindows = [
  [365, 214],
  [510, 214],
  [655, 214],
  [365, 430],
  [655, 430],
]
const books = ['cloth-a', 'green-2', 'gold-2', 'cloth-b', 'wood-3', 'cloth-d', 'green-4', 'red']
const cobbles = Array.from({ length: 36 }, (_, i) => [
  (i % 12) * 140 + ((Math.floor(i / 12) % 2) * 70) + 30,
  690 + Math.floor(i / 12) * 60,
])

function build({ tl, p, establish, flicker, bob, draw, blink }: SceneApi) {
  establish()
  flicker(p('gas', 'halo'), 0)
  flicker(p('hall-fire', 'flame'), 0)
  flicker(p('cab-fire', 'flame'), 0)

  // up the by-street on their Sunday walk
  tl.to(p('enfield'), { x: 1230, duration: 1.1, ease: 'power1.out' }, 0.1)
  tl.to(p('utterson'), { x: 1370, duration: 1.15, ease: 'power1.out' }, 0.1)
  bob(p('enfield', 'pose'), 0.1, 1.0, 4, 0.3)
  bob(p('utterson', 'pose'), 0.1, 1.05, 4, 0.32)

  // Enfield lifts his cane at the blistered door
  tl.to(p('enfield', 'arm-l'), { rotation: 72, duration: 0.3, ease: 'back.out(2)' }, 1.15)
  tl.to(p('utterson', 'eyes'), { x: -8, duration: 0.2 }, 1.25)
  blink('utterson', 1.5)

  // the walls fall away: one house behind both faces
  tl.to(p('front-face'), { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 1.55)
  tl.to(p('back-face'), { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 1.55)

  // both doors open, and one passage of light runs through from the front to the back
  const open = { scaleX: 0.15, duration: 0.35, ease: 'power2.out' }
  tl.to(p('front-door', 'leaf'), open, 1.95)
  tl.to(p('back-door', 'leaf'), open, 2.0)
  tl.to(p('front-door', 'light'), { opacity: 0.9, duration: 0.3 }, 1.95)
  tl.to(p('back-door', 'light'), { opacity: 0.9, duration: 0.3 }, 2.0)
  ;[0, 1, 2, 3].forEach((i) =>
    draw(p('passage', `thread-${i}`), 2.05 + i * 0.12, 0.16)
  )
  tl.to(p('enfield', 'arm-l'), { rotation: 10, duration: 0.3 }, 2.2)
}
</script>
