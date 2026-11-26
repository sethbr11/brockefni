<!--
  Strange Case of Dr Jekyll and Mr Hyde (Stevenson, 1886) — Jekyll's cabinet above the old
  laboratory, by lamplight: the barred window on the court, the glass press, the business table,
  the fire on the hearth and the cheval glass. He holds the graduated glass while the draught turns
  from red to dark purple to a watery green (Lanyon's account), and drinks. In the cheval glass his
  reflection shrinks into the smaller, hunched Hyde while Jekyll's own outline wavers.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="night"
      wall="green-4"
      parlor-window="left"
    >
      <template #view>
        <!-- the window on the court is barred with iron -->
        <rect x="260" y="170" width="260" height="300" :fill="c('night')" />
        <path
          d="M 212 400 L 212 260 L 330 200 L 330 470 Z"
          :fill="c('ink')"
          opacity="0.35"
        />
        <path
          d="M 292 170 L 292 470 M 357 170 L 357 470 M 422 170 L 422 470 M 487 170 L 487 470"
          :stroke="c('metal-2')"
          stroke-width="7"
        />
      </template>
    </Backdrop>
    <!-- lamplight dims the room -->
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.18" />

    <!-- the glass press: shelves of bottles behind glazed doors -->
    <g>
      <rect x="590" y="292" width="210" height="468" :fill="c('wood-2')" />
      <rect x="578" y="280" width="234" height="22" rx="3" :fill="c('wood')" />
      <rect x="606" y="312" width="86" height="300" :fill="c('ink')" opacity="0.55" />
      <rect x="698" y="312" width="86" height="300" :fill="c('ink')" opacity="0.55" />
      <g v-for="(row, r) in pressRows" :key="r">
        <rect
          x="606"
          :y="row.y"
          width="178"
          height="6"
          :fill="c('wood')"
        />
        <g v-for="(b, i) in row.bottles" :key="i">
          <rect
            :x="b.x"
            :y="row.y - b.h"
            width="16"
            :height="b.h"
            rx="4"
            :fill="c(b.c)"
            opacity="0.85"
          />
          <rect
            :x="b.x + 5"
            :y="row.y - b.h - 8"
            width="6"
            height="10"
            :fill="c(b.c)"
            opacity="0.85"
          />
        </g>
      </g>
      <path
        d="M 606 312 L 640 312 L 606 360 Z M 698 312 L 730 312 L 698 356 Z"
        :fill="c('highlight')"
        opacity="0.18"
      />
      <path
        d="M 692 312 L 692 612 M 784 312 L 784 612"
        :stroke="c('wood')"
        stroke-width="6"
      />
      <rect x="606" y="630" width="178" height="110" rx="4" :fill="c('ink')" opacity="0.2" />
    </g>

    <!-- the business table: lamp, papers, the phial and the paper of salt -->
    <Table :x="700" :y="790" :width="360" :cloth="false" />
    <Lamp part="lamp" kind="table" :x="590" :y="652" />
    <g>
      <rect x="640" y="636" width="70" height="14" rx="2" :fill="c('paper')" transform="rotate(-6 675 643)" />
      <rect x="652" y="628" width="64" height="12" rx="2" :fill="c('paper-2')" transform="rotate(4 684 634)" />
      <!-- the phial of blood-red liquor -->
      <rect x="760" y="600" width="22" height="50" rx="7" :fill="c('red')" />
      <rect x="765" y="586" width="12" height="16" rx="2" :fill="c('metal')" />
      <rect x="764" y="606" width="5" height="34" rx="2" :fill="c('highlight')" opacity="0.35" />
      <!-- a folded paper of white crystalline salt -->
      <path d="M 800 650 L 852 650 L 840 634 L 812 634 Z" :fill="c('paper')" />
      <path d="M 814 636 C 822 626 832 626 838 636 Z" :fill="c('highlight')" />
    </g>

    <!-- the hearth: a good fire glowing on it -->
    <g>
      <rect x="20" y="500" width="236" height="24" rx="3" :fill="c('stone')" />
      <rect x="30" y="524" width="216" height="236" :fill="c('stone-2')" />
      <path d="M 68 760 L 68 610 Q 138 570 208 610 L 208 760 Z" :fill="c('ink')" />
      <Fire part="hearth" :x="138" :y="756" :scale="0.62" />
      <rect x="20" y="752" width="236" height="18" :fill="c('stone')" />
    </g>

    <!--
      the tall cheval glass, swung low between its uprights so the glass reaches nearly to the
      floorboards: the reflections stand on the reflected floor (feet at y 735, a little above the
      glass's foot, being farther off) in front of the reflected wainscot of the opposite wall
    -->
    <g>
      <g :fill="c('wood')">
        <path d="M 1138 774 L 1202 774 L 1196 758 L 1150 758 Z" />
        <path d="M 1494 774 L 1430 774 L 1436 758 L 1482 758 Z" />
        <rect x="1166" y="338" width="16" height="426" rx="4" />
        <rect x="1450" y="338" width="16" height="426" rx="4" />
        <circle cx="1174" cy="332" r="12" />
        <circle cx="1458" cy="332" r="12" />
        <rect x="1178" y="520" width="22" height="12" rx="3" />
        <rect x="1432" y="520" width="22" height="12" rx="3" />
        <path :d="GLASS_FRAME" />
      </g>
      <path d="M 1166 338 L 1174 338 L 1174 764 L 1166 764 Z M 1458 338 L 1466 338 L 1466 764 L 1458 764 Z" :fill="c('ink')" opacity="0.14" />
      <path :d="GLASS_FRAME" fill="none" :stroke="c('ink')" stroke-width="4" opacity="0.2" />
      <path :d="GLASS" :fill="c('metal')" />
      <defs>
        <clipPath :id="glassClip"><path :d="GLASS" /></clipPath>
      </defs>
      <g :clip-path="`url(#${glassClip})`">
        <!-- the reflected room: green wall, wainscot, floorboards, lamplight -->
        <rect x="1210" y="300" width="212" height="460" :fill="c('green-4')" opacity="0.55" />
        <rect x="1210" y="540" width="212" height="160" :fill="c('wood')" opacity="0.5" />
        <rect
          v-for="x in [1196, 1290, 1384]"
          :key="x"
          :x="x"
          y="556"
          width="80"
          height="124"
          rx="5"
          :fill="c('ink')"
          opacity="0.08"
        />
        <rect x="1210" y="533" width="212" height="9" :fill="c('wood-3')" opacity="0.6" />
        <rect x="1210" y="700" width="212" height="60" :fill="c('wood-2')" opacity="0.75" />
        <rect x="1210" y="694" width="212" height="9" :fill="c('wood-3')" opacity="0.6" />
        <path d="M 1210 718 L 1422 718 M 1210 740 L 1422 740" :stroke="c('ink')" stroke-width="3" opacity="0.15" />
        <circle cx="1240" cy="560" r="80" :fill="c('glow')" opacity="0.16" />
        <ellipse cx="1320" cy="737" rx="56" ry="8" :fill="c('ink')" opacity="0.2" />
      <Figure
        part="mirror-jekyll"
        :x="1320"
        :y="735"
        :scale="0.95"
        flip
        v-bind="jekyllDress"
        :arm-r="-60"
        :look="0.8"
        mood="neutral"
      >
        <template #hand-r>
          <g data-part="cup" data-pivot transform="rotate(60)">
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" :fill="c('highlight')" opacity="0.35" />
            <rect data-part="liq-red" x="-12" y="-30" width="24" height="50" :fill="c('red')" />
            <rect data-part="liq-purple" x="-12" y="-30" width="24" height="50" :fill="c('cloth-d')" opacity="0" />
            <rect data-part="liq-green" x="-12" y="-30" width="24" height="50" :fill="c('green-3')" opacity="0" />
          </g>
        </template>
      </Figure>
      <!--
        Hyde: "pale and dwarfish", younger, with "an impression of deformity without any nameable
        malformation". A head too large for the slight body, sunk forward between hunched, uneven
        shoulders; a low heavy brow under a low fringe, a crooked, displeasing half-grin, sallow
        pallor; one long arm lost in its sleeve, the other lifting the lean, corded, knuckly,
        dusky, hair-shaded hand. All in Jekyll's black frock coat, far too big: the shoulders fallen
        down the arms, the hem at his shins, the trouser legs bunched over the shoes.
        Hyde units: feet at 0, head top at about -264 (Jekyll's figure is ~320).
      -->
      <KitPlace part="mirror-hyde" :x="1320" :y="735" :scale="0.665">
        <g transform="rotate(-3)">
          <!-- bowed legs, the trousers rucked and rolled at the ankles over shoes too long for him -->
          <g :fill="c('stone-2')">
            <path d="M -40 -86 L -10 -86 L -14 -44 Q -16 -30 -14 -18 L -44 -18 Q -48 -36 -44 -56 Z" />
            <path d="M 10 -86 L 40 -86 Q 46 -56 44 -36 L 44 -18 L 14 -18 Q 16 -30 14 -44 Z" />
          </g>
          <g :fill="c('ink')">
            <path d="M -70 0 C -70 -12 -56 -14 -44 -14 L -14 -14 Q -8 -8 -8 0 Z" />
            <path d="M 66 0 C 66 -12 54 -14 42 -14 L 14 -14 Q 8 -8 8 0 Z" />
          </g>
          <g :fill="c('stone-2')">
            <path d="M -54 -6 Q -58 -20 -50 -30 Q -30 -38 -10 -30 Q -4 -18 -8 -6 Q -30 -1 -54 -6 Z" />
            <path d="M 52 -8 Q 56 -22 48 -32 Q 30 -38 10 -30 Q 4 -18 8 -6 Q 30 -2 52 -8 Z" />
          </g>
          <path
            d="M -52 -10 Q -30 -4 -9 -10 L -9 -18 Q -30 -12 -52 -18 Z M 50 -12 Q 30 -6 9 -10 L 9 -18 Q 30 -14 50 -20 Z"
            :fill="c('stone')"
            opacity="0.55"
          />
          <path
            d="M -48 -24 Q -30 -30 -12 -24 M 46 -26 Q 30 -30 12 -24 M -30 -18 L -26 -28 M 30 -18 L 28 -28"
            fill="none"
            :stroke="c('ink')"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.3"
          />

          <!-- the long arm, the hand lost inside the sleeve -->
          <path
            d="M 44 -170 C 64 -168 74 -158 76 -140 L 90 -58 Q 92 -44 78 -44 L 62 -44 Q 52 -44 52 -56 L 48 -146 Z"
            :fill="c('ink')"
          />

          <!-- Jekyll's frock coat, hanging off him: shoulders high and uneven, hem at the shins -->
          <path
            d="M -42 -192 C -62 -190 -74 -176 -78 -154 L -88 -48 Q -90 -34 -76 -34 L 70 -40 Q 84 -40 82 -54 L 70 -138 C 66 -160 58 -172 40 -176 L 20 -180 L -20 -186 Z"
            :fill="c('ink')"
          />
          <g
            fill="none"
            :stroke="c('highlight')"
            stroke-width="3"
            stroke-linecap="round"
            opacity="0.13"
          >
            <!-- drapes, the shoulder seams fallen down the arms, the front buttoned awry -->
            <path d="M -60 -140 Q -66 -96 -72 -42 M 46 -128 Q 54 -86 60 -46 M -24 -112 Q -28 -80 -32 -38" />
            <path d="M -64 -178 Q -74 -166 -78 -150 M 54 -150 Q 68 -146 82 -150 M 62 -100 Q 72 -96 84 -100 M 60 -72 Q 72 -68 88 -74" />
            <path d="M 4 -128 Q 2 -84 -2 -38" />
          </g>
          <path d="M -22 -184 L 4 -128 L 24 -176 Z" :fill="c('highlight')" />
          <path d="M -4 -180 L 9 -177 L 6 -150 L 0 -141 L -4 -153 Z" :fill="c('ink')" transform="rotate(9 2 -160)" />
          <path
            d="M -28 -186 L 4 -128 L -14 -154 L -36 -170 Z M 26 -176 L 4 -128 L 16 -150 L 38 -162 Z"
            :fill="c('ink')"
            :stroke="c('highlight')"
            stroke-width="2"
            stroke-opacity="0.15"
          />
          <circle
            v-for="b in [[12, -116], [7, -94], [13, -70]]"
            :key="b[1]"
            :cx="b[0]"
            :cy="b[1]"
            r="3.5"
            :fill="c('highlight')"
            opacity="0.2"
          />

          <!-- the raised arm: upper arm, then the forearm lifting the hand (pivot at the elbow) -->
          <path
            d="M -58 -176 L -102 -114"
            :stroke="c('ink')"
            stroke-width="34"
            stroke-linecap="round"
          />
          <g transform="translate(-102 -114) rotate(8)">
            <g data-part="hyde-forearm" data-pivot>
              <rect x="-18" y="-50" width="36" height="66" rx="18" :fill="c('ink')" />
              <!-- the cuff, much too wide, slipping back off the wrist -->
              <path d="M -18 -38 L 18 -38 L 27 -60 L -27 -60 Z" :fill="c('ink')" />
              <path d="M -27 -60 L 27 -60" :stroke="c('highlight')" stroke-width="2.5" opacity="0.2" />
              <rect x="-13" y="-67" width="26" height="9" rx="2" :fill="c('highlight')" opacity="0.9" />
              <g transform="translate(0 -70) scale(1.1)">
                <rect x="-9" y="-8" width="18" height="12" rx="3" :fill="c('skin-2')" />
                <!-- lean, corded, knuckly, of a dusky pallor -->
                <path :d="hydeHand.back" :fill="c('skin-2')" />
                <path
                  :d="hydeHand.fingers"
                  fill="none"
                  :stroke="c('skin-2')"
                  stroke-width="8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle
                  v-for="(k, i) in hydeHand.knuckles"
                  :key="i"
                  :cx="k[0]"
                  :cy="k[1]"
                  :r="k[2]"
                  :fill="c('skin-2')"
                />
                <g :fill="c('stone-2')" opacity="0.3">
                  <path :d="hydeHand.back" />
                  <circle
                    v-for="(k, i) in hydeHand.knuckles"
                    :key="i"
                    :cx="k[0]"
                    :cy="k[1]"
                    :r="k[2]"
                  />
                </g>
                <path
                  :d="hydeHand.fingers"
                  fill="none"
                  :stroke="c('stone-2')"
                  stroke-width="8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  opacity="0.3"
                />
                <!-- corded tendons, knuckle creases -->
                <path
                  :d="hydeHand.cords"
                  fill="none"
                  :stroke="c('ink')"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  opacity="0.25"
                />
                <!-- "thickly shaded with a swart growth of hair" -->
                <path
                  :d="hydeHand.hair"
                  fill="none"
                  :stroke="c('ink')"
                  stroke-width="2"
                  stroke-linecap="round"
                  opacity="0.45"
                />
              </g>
            </g>
          </g>

          <!-- the head, too large, sunk forward into the collar (pivot under the chin) -->
          <g transform="translate(4 -150) rotate(-4)">
            <g data-part="hyde-head" data-pivot>
              <!-- sallow pallor: skin, whitened, with a faint green-yellow cast -->
              <g
                v-for="layer in hydeSkin"
                :key="layer.role"
                :fill="c(layer.role)"
                :opacity="layer.opacity"
              >
                <ellipse cx="-49" cy="-52" rx="9" ry="14" />
                <ellipse cx="50" cy="-44" rx="9" ry="13" />
                <path :d="HYDE_HEAD" />
              </g>
              <!-- jaw in shadow, a coarse heavy chin -->
              <path
                d="M -48 -26 C -40 -2 -18 6 2 6 C 22 6 42 0 50 -16 C 36 -6 20 -2 2 -2 C -18 -2 -36 -10 -48 -26 Z"
                :fill="c('ink')"
                opacity="0.1"
              />
              <path d="M 30 -104 A 58 58 0 0 1 30 4 A 70 70 0 0 0 30 -104 Z" :fill="c('ink')" opacity="0.08" />
              <!-- lank hair, the fringe low on a low forehead -->
              <path
                d="M -48 -60 C -53 -100 -28 -114 2 -114 C 34 -114 55 -100 50 -62 L 47 -70 L 44 -62 L 36 -76 L 24 -68 L 12 -80 L 0 -71 L -12 -80 L -24 -70 L -36 -78 L -44 -64 Z"
                :fill="c('ink')"
              />
              <!-- deep-set eyes under a heavy, beetling brow -->
              <path d="M -38 -56 Q 0 -52 40 -58 Q 36 -45 20 -43 Q 2 -48 -16 -42 Q -34 -44 -38 -56 Z" :fill="c('ink')" opacity="0.14" />
              <!-- lean, hollow cheeks under the cheekbones -->
              <path d="M -44 -36 Q -38 -20 -30 -12 M 46 -38 Q 44 -24 38 -16" fill="none" :stroke="c('ink')" stroke-width="7" stroke-linecap="round" opacity="0.08" />
              <circle cx="-16" cy="-46" r="5" :fill="c('ink')" />
              <circle cx="18" cy="-48" r="4.5" :fill="c('ink')" />
              <g
                fill="none"
                :stroke="c('ink')"
                stroke-linecap="round"
              >
                <path d="M -40 -58 Q -20 -64 -5 -53 M 5 -54 Q 22 -66 42 -60" stroke-width="10" />
                <path d="M -22 -51 L -10 -50" stroke-width="3" />
                <!-- broad, flattish nose -->
                <path d="M 2 -38 Q 0 -31 -7 -27 Q 2 -22 12 -27" stroke-width="4" opacity="0.4" />
                <!-- the displeasing smile: thin, crooked, one corner hitched up -->
                <path d="M -16 -6 Q -8 -10 4 -10 Q 15 -12 22 -22" stroke-width="5" />
                <path d="M -6 0 Q 3 1 10 -3" stroke-width="4" opacity="0.2" />
                <path d="M 30 -28 Q 34 -19 29 -11 M -28 -26 Q -27 -17 -23 -12" stroke-width="3" opacity="0.28" />
              </g>
            </g>
          </g>
        </g>
      </KitPlace>
        <!-- the glass over the reflection: a faint tint, glints, depth at the edge -->
        <path :d="GLASS" :fill="c('metal')" opacity="0.1" />
        <path d="M 1172 752 L 1264 312 L 1304 312 L 1212 752 Z" :fill="c('highlight')" opacity="0.2" />
        <path d="M 1250 752 L 1330 312 L 1346 312 L 1266 752 Z" :fill="c('highlight')" opacity="0.12" />
        <path :d="GLASS" fill="none" :stroke="c('ink')" stroke-width="10" opacity="0.16" />
      </g>
    </g>

    <!-- Jekyll -->
    <KitPlace part="jekyll-wrap" :x="930" :y="800" :scale="1.2">
      <Figure
        part="jekyll"
        v-bind="jekyllDress"
        :arm-r="-60"
        :look="0.4"
        mood="neutral"
        :mood-to="['alarmed']"
      >
        <template #hand-r>
          <g data-part="cup" data-pivot transform="rotate(60)">
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" :fill="c('highlight')" opacity="0.4" />
            <g data-part="liquid" data-pivot>
              <rect data-part="liq-red" x="-12" y="-30" width="24" height="50" :fill="c('red')" />
              <rect data-part="liq-purple" x="-12" y="-30" width="24" height="50" :fill="c('cloth-d')" opacity="0" />
              <rect data-part="liq-green" x="-12" y="-30" width="24" height="50" :fill="c('green-3')" opacity="0" />
            </g>
            <path d="M -15 -62 L 15 -62 L 12 22 L -12 22 Z" fill="none" :stroke="c('highlight')" stroke-width="3" opacity="0.7" />
            <path d="M -6 -50 L -5 10" :stroke="c('highlight')" stroke-width="3" opacity="0.5" />
            <!-- small fumes of vapour -->
            <path
              data-part="fume"
              d="M 0 -66 C -14 -84 12 -96 -2 -116 C -12 -128 6 -140 0 -152"
              fill="none"
              :stroke="c('highlight')"
              stroke-width="5"
              stroke-linecap="round"
              opacity="0"
            />
          </g>
        </template>
      </Figure>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
// prettier-ignore
import {
  Backdrop,  Figure,  Fire,  KitPlace,  Lamp,  SceneStage,  Table,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the cheval glass: frame and arched glass (stage coordinates), its foot just above the floor */
const GLASS_FRAME =
  'M 1196 766 L 1196 416 A 120 120 0 0 1 1436 416 L 1436 766 Z'
const GLASS = 'M 1212 752 L 1212 416 A 104 104 0 0 1 1420 416 L 1420 752 Z'
const glassClip = `jh-glass-${useId()}`

/** large, well-made, smooth-faced man of fifty, in a black frock coat */
const jekyllDress = {
  body: 'coat' as const,
  robe: 'ink',
  legs: 'stone-2',
  trim: 'ink',
  hair: 'short' as const,
  hairColor: 'hair',
}

/** Hyde's head: a low, flat crown over broad cheekbones and a heavy, jutting jaw (neck at 0, 0) */
const HYDE_HEAD =
  'M -44 -70 C -46 -98 -26 -108 0 -108 C 28 -108 48 -98 46 -70 C 48 -56 55 -44 55 -26 C 54 -6 34 7 4 8 C -26 7 -51 -6 -53 -26 C -53 -44 -46 -56 -44 -70 Z'

/** pallor: his skin, whitened, with a faint sallow cast */
const hydeSkin = [
  { role: 'skin', opacity: 1 },
  { role: 'highlight', opacity: 0.3 },
  { role: 'green-3', opacity: 0.1 },
]

/** Hyde's hand, back toward us, wrist at 0, 0, fingers up (-y), half curled */
const hydeHand = (() => {
  const knuckles = [
    [-12, -28, 5.5],
    [-4, -30, 5.5],
    [4, -30, 5.5],
    [12, -28, 5],
    [-15, -43, 4.5],
    [-5, -48, 4.5],
    [6, -46, 4.5],
    [16, -40, 4],
    [-23, -18, 4.5],
  ]
  // short dark strokes, thickest on the back of the hand and the wrist
  const hair = [
    [-10, -4],
    [-3, -6],
    [4, -4],
    [9, -8],
    [-7, -12],
    [0, -14],
    [7, -15],
    [-12, -17],
    [-4, -21],
    [3, -22],
    [10, -20],
    [-6, 3],
    [2, 4],
    [-12, -37],
    [-4, -40],
    [5, -39],
  ].map(([x, y], i) => `M ${x} ${y} ${['l 2.5 -3.5', 'l -1 -4', 'l 3.5 -2', 'l 1 -4'][i % 4]}`)
  return {
    back: 'M -14 2 C -18 -8 -19 -20 -17 -29 L 17 -30 C 19 -20 17 -6 12 2 Z',
    fingers:
      'M -12 -27 L -15 -43 L -10 -51 M -4 -29 L -5 -48 L -1 -57 M 4 -29 L 6 -46 L 9 -54 M 12 -27 L 16 -40 L 16 -48 M -14 -6 L -23 -18 L -20 -29',
    knuckles,
    cords:
      'M -8 -2 L -12 -25 M -2 -2 L -4 -27 M 4 -2 L 4 -27 M 9 -2 L 12 -25 ' +
      knuckles
        .slice(0, 4)
        .map(([x, y]) => `M ${x - 3} ${y + 1} Q ${x} ${y - 1.5} ${x + 3} ${y + 1}`)
        .join(' '),
    hair: hair.join(' '),
  }
})()

const pressRows = [
  {
    y: 410,
    bottles: [
      { x: 616, h: 44, c: 'green-2' },
      { x: 640, h: 56, c: 'metal' },
      { x: 664, h: 38, c: 'gold-2' },
      { x: 712, h: 50, c: 'metal' },
      { x: 738, h: 40, c: 'cloth-b' },
      { x: 760, h: 54, c: 'stone' },
    ],
  },
  {
    y: 510,
    bottles: [
      { x: 620, h: 50, c: 'metal' },
      { x: 646, h: 40, c: 'wood-3' },
      { x: 708, h: 46, c: 'green-4' },
      { x: 732, h: 58, c: 'metal' },
      { x: 758, h: 42, c: 'gold' },
    ],
  },
  {
    y: 604,
    bottles: [
      { x: 616, h: 42, c: 'stone' },
      { x: 642, h: 54, c: 'metal-2' },
      { x: 668, h: 40, c: 'cloth-b' },
      { x: 716, h: 48, c: 'metal' },
      { x: 744, h: 36, c: 'green-2' },
    ],
  },
]

function build({ tl, p, establish, flicker, blink }: SceneApi) {
  establish()
  flicker(p('lamp', 'halo'), 0)
  flicker(p('hearth', 'flame'), 0)
  tl.set(p('mirror-hyde'), { opacity: 0, scale: 1.3 }, 0)
  tl.set(p('hyde-forearm'), { rotation: 150 }, 0)

  // he studies the glass: the draught brightens from red to dark purple…
  tl.to(p('jekyll', 'eyes'), { y: 6, duration: 0.2 }, 0.2)
  tl.to(p('fume'), { opacity: 0.5, y: -10, duration: 0.5 }, 0.4)
  tl.to(p('liq-purple'), { opacity: 1, duration: 0.18 }, 0.55)
  // …which fades again, more slowly, to a watery green
  tl.to(p('liq-green'), { opacity: 1, duration: 0.45 }, 0.9)
  tl.to(p('fume'), { opacity: 0, y: -30, duration: 0.4 }, 1.0)
  blink('jekyll', 1.15)

  // and drinks
  const arm = { rotation: -152, duration: 0.3, ease: 'power2.inOut' }
  const cup = { rotation: 30, duration: 0.3, ease: 'power2.inOut' }
  tl.to(p('jekyll', 'arm-r'), arm, 1.3)
  tl.to(p('jekyll', 'cup'), cup, 1.3)
  tl.to(p('mirror-jekyll', 'arm-r'), arm, 1.3)
  tl.to(p('mirror-jekyll', 'cup'), cup, 1.3)
  tl.to(p('jekyll', 'head'), { rotation: 16, duration: 0.3 }, 1.3)
  tl.to(p('jekyll', 'liquid'), { opacity: 0, duration: 0.25 }, 1.5)
  tl.to(p('mirror-jekyll', 'liq-green'), { opacity: 0, duration: 0.25 }, 1.5)
  const down = { rotation: -15, duration: 0.25, ease: 'power2.in' }
  tl.to(p('jekyll', 'arm-r'), down, 1.7)
  tl.to(p('jekyll', 'cup'), { rotation: 15, duration: 0.25 }, 1.7)
  tl.to(p('mirror-jekyll', 'arm-r'), down, 1.7)
  tl.to(p('mirror-jekyll', 'cup'), { rotation: 15, duration: 0.25 }, 1.7)
  tl.to(p('jekyll', 'head'), { rotation: 0, duration: 0.25 }, 1.7)

  // his own outline wavers…
  tl.to(
    p('jekyll-wrap'),
    {
      skewX: 3,
      duration: 0.09,
      yoyo: true,
      repeat: 7,
      ease: 'sine.inOut',
    },
    1.85
  )
  tl.to(
    p('jekyll'),
    { opacity: 0.7, duration: 0.09, yoyo: true, repeat: 5 },
    1.9
  )
  tl.to(p('jekyll', 'face'), { opacity: 0, duration: 0.12 }, 1.9)
  tl.to(p('jekyll', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.9)
  tl.to(p('jekyll', 'arm-l'), { rotation: 35, duration: 0.25 }, 1.9)
  tl.to(p('jekyll', 'eyes'), { x: 10, y: 0, duration: 0.2 }, 2.1)

  // …while in the glass he shrinks into Hyde
  tl.to(
    p('mirror-jekyll'),
    { scale: 0.62, opacity: 0, duration: 0.55, ease: 'power2.in' },
    1.95
  )
  tl.to(
    p('mirror-hyde'),
    { scale: 1, opacity: 1, duration: 0.55, ease: 'power2.out' },
    2.0
  )
  // he lifts the hand to look at it, and cocks his head with that displeasing smile
  tl.to(
    p('hyde-forearm'),
    { rotation: 0, duration: 0.4, ease: 'back.out(1.6)' },
    2.15
  )
  tl.to(p('hyde-head'), { rotation: -6, duration: 0.3, ease: 'power2.out' }, 2.3)
}
</script>
