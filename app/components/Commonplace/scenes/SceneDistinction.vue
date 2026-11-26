<!--
  Bourdieu, Distinction (1979). A photography exhibition, France, 1960s. Two photographs hang
  side by side at the same height: a glowing sunset over the sea (in a warm wooden frame) and a
  stark black-and-white close-up of a cabbage (thin black frame, wide white mat) — two of the
  subjects Bourdieu's survey asked about ("would this make a beautiful photograph?").
  Two visitors, drawn with the same skin and the same warmth; class shows only in their clothes:
    · a factory worker (blue work jacket, flat cap, rolled newspaper) stops at the sunset and lights
      up — hands clasped, a happy sigh in its warm light. He glances at the cabbage, scratches under
      his cap and shrugs: what's that for? (the popular aesthetic)
    · a professor (tweed with elbow patches, scarf, glasses, a slim book in his pocket) glances at the sunset and
      rolls his eyes (cliché), goes to the cabbage, steps back and frames it with his fingers, rapt.
      (the "pure gaze")
  Taste classifies, and it classifies the classifier: at each one's moment of judgement a frame
  drops round him — plain wood for the worker, a thin gallery frame for the professor — and a
  spotlight comes on. Both now hang on the wall as exhibits, at the same height as the photos,
  each beside the picture he chose. A gallery-goer (seen from behind) steps up and studies all
  four as one exhibit; the two framed men glance at each other across the wall, sheepish.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <clipPath :id="clipSun">
        <rect x="90" :y="FY - 145" width="290" height="290" />
      </clipPath>
      <clipPath :id="clipCab">
        <rect :x="CABX - 119" :y="FY - 119" width="238" height="238" />
      </clipPath>
    </defs>

    <!-- ===== the gallery: a clean white wall, parquet floor ===== -->
    <rect width="1600" height="900" :fill="c('snow')" />
    <rect y="762" width="1600" height="12" :fill="c('stone-3')" />
    <rect y="774" width="1600" height="126" :fill="c('wood')" />
    <path
      v-for="k in 9"
      :key="`fl${k}`"
      :d="`M 0 ${774 + k * 14} L 1600 ${774 + k * 14}`"
      :stroke="c('wood-2')"
      :stroke-width="2 + k * 0.4"
      opacity="0.3"
    />
    <path
      v-for="k in 21"
      :key="`fv${k}`"
      :d="`M ${(k - 1) * 80 + (k % 2) * 40} 774 L ${(k - 1) * 80 + (k % 2) * 40 - (800 - (k - 1) * 80) * 0.3} 900`"
      :stroke="c('wood-2')"
      stroke-width="2"
      opacity="0.22"
    />

    <!-- spotlight cones from the track lights (the two for the visitors switch on later) -->
    <path
      v-for="x in [SUNX, CABX]"
      :key="`cone${x}`"
      :d="cone(x)"
      :fill="c('glow')"
      opacity="0.13"
    />
    <path data-part="cone-w" :d="cone(WX)" :fill="c('glow')" fill-opacity="0.15" style="opacity: 0" />
    <path data-part="cone-p" :d="cone(PX)" :fill="c('glow')" fill-opacity="0.15" style="opacity: 0" />

    <!-- ===== the sunset photograph (left), warm wooden frame ===== -->
    <g>
      <path
        v-for="dx in [-110, 110]"
        :key="`sw${dx}`"
        :d="`M ${SUNX + dx} ${FY - 165} L ${SUNX + dx} 110`"
        :stroke="c('metal-2')"
        stroke-width="2"
      />
      <g :clip-path="`url(#${clipSun})`">
        <rect x="90" :y="FY - 145" width="290" height="290" :fill="c('glow-2')" />
        <rect x="90" :y="FY - 145" width="290" height="62" :fill="c('cloth-d')" opacity="0.8" />
        <path
          :d="`M 90 ${FY - 90} C 150 ${FY - 100} 220 ${FY - 76} 290 ${FY - 88} C 330 ${FY - 94} 360 ${FY - 84} 380 ${FY - 88} L 380 ${FY - 36} L 90 ${FY - 36} Z`"
          :fill="c('pink')"
          opacity="0.85"
        />
        <rect x="90" :y="FY - 10" width="290" height="58" :fill="c('glow')" opacity="0.9" />
        <!-- streaks of cloud -->
        <rect x="112" :y="FY - 66" width="118" height="9" rx="4.5" :fill="c('glow')" opacity="0.8" />
        <rect x="246" :y="FY - 30" width="112" height="8" rx="4" :fill="c('pink')" />
        <rect x="150" :y="FY - 112" width="150" height="9" rx="4.5" :fill="c('pink')" opacity="0.7" />
        <!-- the sun, sinking -->
        <circle data-part="sun-halo" :cx="SUNX" :cy="HZ" r="84" :fill="c('glow')" opacity="0.75" />
        <circle :cx="SUNX" :cy="HZ" r="50" :fill="c('sun')" />
        <circle :cx="SUNX" :cy="HZ" r="32" :fill="c('highlight')" opacity="0.45" />
        <!-- the sea, with the sun's path of light -->
        <rect x="90" :y="HZ" width="290" :height="FY + 145 - HZ" :fill="c('night-2')" />
        <rect
          v-for="(r, i) in glitter"
          :key="`gl${i}`"
          :x="SUNX - r.w / 2 + r.dx"
          :y="HZ + r.y"
          :width="r.w"
          height="5"
          rx="2.5"
          :fill="c(i % 2 ? 'glow' : 'sun')"
        />
        <!-- a little sailing boat on the horizon, two gulls -->
        <path :d="`M 316 ${HZ - 2} L 352 ${HZ - 2} L 346 ${HZ + 6} L 322 ${HZ + 6} Z M 334 ${HZ - 4} L 334 ${HZ - 44} L 350 ${HZ - 6} Z`" :fill="c('ink')" />
        <path
          :d="`M 130 ${FY - 120} q 9 -9 18 0 q 9 -9 18 0 M 178 ${FY - 98} q 7 -7 14 0 q 7 -7 14 0`"
          fill="none"
          :stroke="c('ink')"
          stroke-width="3.5"
          stroke-linecap="round"
        />
      </g>
      <path :d="ring(SUNX, FY, 165, 165, 145, 145)" :fill="c('wood')" fill-rule="evenodd" />
      <path :d="`M ${SUNX - 165} ${FY - 165} H ${SUNX + 165} L ${SUNX + 145} ${FY - 145} H ${SUNX - 145} V ${FY + 145} L ${SUNX - 165} ${FY + 165} Z`" :fill="c('wood-3')" opacity="0.7" />
      <rect :x="SUNX - 145" :y="FY - 145" width="290" height="290" fill="none" :stroke="c('wood-2')" stroke-width="4" />
    </g>

    <!-- ===== the cabbage photograph (right), thin black frame, wide white mat ===== -->
    <g>
      <path
        v-for="dx in [-110, 110]"
        :key="`cw${dx}`"
        :d="`M ${CABX + dx} ${FY - 165} L ${CABX + dx} 110`"
        :stroke="c('metal-2')"
        stroke-width="2"
      />
      <path :d="ring(CABX, FY, 165, 165, 119, 119)" :fill="c('highlight')" fill-rule="evenodd" />
      <path :d="ring(CABX, FY, 165, 165, 158, 158)" :fill="c('ink')" fill-rule="evenodd" />
      <g :clip-path="`url(#${clipCab})`">
        <rect :x="CABX - 119" :y="FY - 119" width="238" height="238" :fill="c('ink')" />
        <circle :cx="CABX - 20" :cy="FY - 24" r="150" :fill="c('metal-2')" opacity="0.35" />
        <g :transform="`translate(${CABX + 4} ${FY + 6})`">
          <!-- outer leaves -->
          <g v-for="a in outerLeaves" :key="`ol${a}`" :transform="`rotate(${a})`">
            <path :d="LEAF" :fill="c('metal-2')" :stroke="c('ink')" stroke-width="2.5" />
            <path :d="VEINS" fill="none" :stroke="c('snow-2')" stroke-width="2.4" stroke-linecap="round" opacity="0.75" />
            <path d="M 0 -4 L 0 -98" :stroke="c('snow')" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />
          </g>
          <!-- inner leaves -->
          <g v-for="a in innerLeaves" :key="`il${a}`" :transform="`rotate(${a}) scale(0.66)`">
            <path :d="LEAF" :fill="c('metal')" :stroke="c('ink')" stroke-width="3" />
            <path :d="VEINS" fill="none" :stroke="c('highlight')" stroke-width="2.6" stroke-linecap="round" opacity="0.7" />
          </g>
          <!-- the tight heart -->
          <circle r="34" :fill="c('snow-2')" :stroke="c('ink')" stroke-width="2.5" />
          <path
            d="M -30 8 C -22 -24 22 -24 30 8 M -22 -6 C -10 -28 14 -28 24 -8 M -14 -16 C -4 -30 10 -28 16 -18 M -26 16 C -10 30 14 30 28 14"
            fill="none"
            :stroke="c('metal-2')"
            stroke-width="3"
            stroke-linecap="round"
          />
          <path d="M -24 -14 A 30 30 0 0 1 4 -31" fill="none" :stroke="c('highlight')" stroke-width="4" stroke-linecap="round" />
        </g>
      </g>
      <rect :x="CABX - 119" :y="FY - 119" width="238" height="238" fill="none" :stroke="c('stone-3')" stroke-width="2" />
    </g>

    <!-- ===== portrait backings: appear inside each frame as it lands ===== -->
    <g data-part="w-back">
      <rect :x="WX - 110" :y="FY - 145" width="220" height="290" :fill="c('glow')" />
      <rect :x="WX - 110" :y="FY + 50" width="220" height="95" :fill="c('glow-2')" />
      <circle :cx="WX" :cy="FY + 30" r="82" :fill="c('sun')" />
    </g>
    <g data-part="p-back">
      <rect :x="PX - 104" :y="FY - 141" width="208" height="282" :fill="c('metal')" />
      <circle :cx="PX" :cy="FY - 10" r="92" :fill="c('snow-2')" opacity="0.8" />
    </g>

    <!-- ===== the worker: blue work jacket, flat cap, rolled newspaper, moustache ===== -->
    <KitPlace part="worker" :x="WX" :y="FLOOR" :scale="S">
      <Figure
        body="suit"
        robe="cloth-b"
        legs="cloth-b"
        shirt="cloth-c"
        trim="cloth-c"
        hat="cap"
        hat-color="wood-2"
        hair="short"
        hair-color="hair"
        mood="neutral"
        :mood-to="['happy', 'sad', 'alarmed']"
      >
        <template #hand-r>
          <g transform="rotate(-8)">
            <rect x="-9" y="-80" width="18" height="84" rx="8" :fill="c('paper')" />
            <path d="M -8 -62 H 8 M -8 -50 H 8 M -8 -38 H 8" :stroke="c('paper-ink')" stroke-width="2" opacity="0.35" />
            <ellipse cx="0" cy="-80" rx="9" ry="4" :fill="c('paper-2')" />
          </g>
        </template>
      </Figure>
      <!-- things that ride on his face, turned with the head -->
      <KitPlace part="worker-hx" :y="-200">
        <!-- the peak of the flat cap -->
        <path d="M -50 -100 Q 8 -84 70 -102 L 74 -92 Q 8 -70 -52 -90 Z" :fill="c('wood-2')" />
        <path d="M -52 -92 Q 8 -74 74 -94 L 74 -92 Q 8 -70 -52 -90 Z" :fill="c('ink')" opacity="0.3" />
        <path d="M -24 -38 C -16 -48 -4 -46 0 -41 C 4 -46 16 -48 24 -38 C 14 -36 6 -36 0 -38 C -6 -36 -14 -36 -24 -38 Z" :fill="c('hair')" />
        <g data-part="w-blush" style="opacity: 0">
          <ellipse cx="-38" cy="-34" rx="11" ry="7" :fill="c('pink')" opacity="0.6" />
          <ellipse cx="38" cy="-34" rx="11" ry="7" :fill="c('pink')" opacity="0.6" />
        </g>
      </KitPlace>
    </KitPlace>

    <!-- ===== the professor: tweed with elbow patches, scarf, glasses, a slim book in his pocket ===== -->
    <KitPlace part="prof" :x="PX" :y="FLOOR" :scale="S">
      <Figure
        body="suit"
        robe="wood-3"
        legs="stone-2"
        shirt="highlight"
        trim="green-4"
        hair="short"
        hair-color="stone-2"
        :arms="false"
        mood="neutral"
        :mood-to="['cool', 'happy', 'alarmed']"
      />
      <!-- scarf: wrapped once, both ends hanging -->
      <path d="M -34 -206 Q 0 -190 34 -206 L 36 -190 Q 0 -172 -36 -190 Z" :fill="c('cloth-a')" />
      <path d="M -26 -192 L -12 -190 L -10 -128 L -28 -130 Z" :fill="c('cloth-a')" />
      <path d="M -28 -136 L -10 -134 M -28 -130 L -10 -128" :stroke="c('ink')" stroke-width="2" opacity="0.25" />
      <path d="M -34 -200 Q 0 -186 34 -200" fill="none" :stroke="c('ink')" stroke-width="2" opacity="0.2" />
      <KitPlace part="prof-hx" :y="-200">
        <g fill="none" :stroke="c('ink')" stroke-width="4">
          <circle cx="-20" cy="-60" r="15" />
          <circle cx="20" cy="-60" r="15" />
          <path d="M -5 -62 Q 0 -66 5 -62 M -35 -62 L -58 -66 M 35 -62 L 58 -66" />
        </g>
        <g data-part="p-blush" style="opacity: 0">
          <ellipse cx="-38" cy="-34" rx="11" ry="7" :fill="c('pink')" opacity="0.6" />
          <ellipse cx="38" cy="-34" rx="11" ry="7" :fill="c('pink')" opacity="0.6" />
        </g>
      </KitPlace>
      <!-- a slim book in his jacket pocket -->
      <rect x="18" y="-178" width="26" height="44" rx="2" :fill="c('green-4')" transform="rotate(-6 31 -150)" />
      <rect x="18" y="-168" width="26" height="5" :fill="c('gold')" transform="rotate(-6 31 -150)" />
      <rect x="10" y="-142" width="44" height="14" rx="2" :fill="c('wood-3')" />
      <rect x="10" y="-142" width="44" height="14" rx="2" :fill="c('ink')" opacity="0.18" />
      <!-- the imagined picture between his fingers -->
      <rect
        data-part="vf-box"
        :x="VF_BOX[0]"
        :y="VF_BOX[1]"
        :width="VF_BOX[2]"
        :height="VF_BOX[3]"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        stroke-dasharray="7 6"
        stroke-opacity="0.75"
        style="opacity: 0"
      />
      <!-- his arms bend at the elbow (upper arm 52 + forearm 48, like a kit arm) so he can frame a picture -->
      <g transform="translate(-56 -190)">
        <g data-part="arm-l" data-pivot>
          <rect x="-16" y="-14" width="32" height="76" rx="16" :fill="c('wood-3')" />
          <rect x="-16" y="-14" width="32" height="76" rx="16" :fill="c('ink')" opacity="0.1" />
          <g data-part="fore-l" data-pivot transform="translate(0 52)">
            <rect x="-16" y="-12" width="32" height="56" rx="16" :fill="c('wood-3')" />
            <rect x="-16" y="-12" width="32" height="56" rx="16" :fill="c('ink')" opacity="0.1" />
            <g transform="translate(0 48)">
              <!-- finger-and-thumb corner of the viewfinder (counter-rotated to the raised pose) -->
              <g data-part="vf-l" :transform="`rotate(${-(VF.l[0] + VF.l[1])})`" style="opacity: 0">
                <path d="M 0 -30 L 0 0 L 30 0" fill="none" :stroke="c('ink')" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M 0 -30 L 0 0 L 30 0" fill="none" :stroke="c('skin')" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
              </g>
            </g>
            <circle cy="48" r="16" :fill="c('skin')" />
          </g>
        </g>
      </g>
      <g transform="translate(56 -190)">
        <g data-part="arm-r" data-pivot>
          <rect x="-16" y="-14" width="32" height="76" rx="16" :fill="c('wood-3')" />
          <rect x="-16" y="-14" width="32" height="76" rx="16" :fill="c('ink')" opacity="0.18" />
          <g data-part="fore-r" data-pivot transform="translate(0 52)">
            <rect x="-16" y="-12" width="32" height="56" rx="16" :fill="c('wood-3')" />
            <rect x="-16" y="-12" width="32" height="56" rx="16" :fill="c('ink')" opacity="0.18" />
            <ellipse cx="0" cy="4" rx="11" ry="15" :fill="c('wood-2')" />
            <g transform="translate(0 48)">
              <g data-part="vf-r" :transform="`rotate(${-(VF.r[0] + VF.r[1])})`" style="opacity: 0">
                <path d="M 0 30 L 0 0 L -30 0" fill="none" :stroke="c('ink')" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M 0 30 L 0 0 L -30 0" fill="none" :stroke="c('skin')" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
              </g>
            </g>
            <circle cy="48" r="16" :fill="c('skin')" />
          </g>
        </g>
      </g>
    </KitPlace>

    <!-- the warm light of the sunset falling on the worker -->
    <g data-part="beam" style="opacity: 0">
      <path :d="`M 380 ${FY - 110} L ${WX + 40} ${FY - 60} L ${WX + 50} ${FY + 120} L 380 ${FY + 120} Z`" :fill="c('glow')" opacity="0.24" />
      <path :d="`M 380 ${FY - 70} L ${WX + 20} ${FY - 30} L ${WX + 20} ${FY + 60} L 380 ${FY + 70} Z`" :fill="c('glow')" opacity="0.22" />
    </g>

    <!-- sparkles of delight, one set each -->
    <KitPlace v-for="(s, i) in sparksW" :key="`spw${i}`" part="spark-w" :x="s[0]" :y="s[1]" :scale="s[2]">
      <path :d="STAR" :fill="c('gold')" />
    </KitPlace>
    <KitPlace v-for="(s, i) in sparksP" :key="`spp${i}`" part="spark-p" :x="s[0]" :y="s[1]" :scale="s[2]">
      <path :d="STAR" :fill="c('gold')" />
    </KitPlace>

    <!-- ===== the frames that drop round them ===== -->
    <!-- plain wooden frame (worker) -->
    <KitPlace part="frame-w" :x="WX" :y="FY">
      <path d="M -90 -165 L -90 -1300 M 90 -165 L 90 -1300" :stroke="c('metal-2')" stroke-width="2" />
      <path :d="ring(0, 0, 130, 165, 110, 145)" :fill="c('wood')" fill-rule="evenodd" />
      <path d="M -130 -165 H 130 L 110 -145 H -110 V 145 L -130 165 Z" :fill="c('wood-3')" opacity="0.7" />
      <rect x="-110" y="-145" width="220" height="290" fill="none" :stroke="c('wood-2')" stroke-width="4" />
    </KitPlace>
    <!-- thin gallery frame with a white mat (professor) -->
    <KitPlace part="frame-p" :x="PX" :y="FY">
      <path d="M -90 -165 L -90 -1300 M 90 -165 L 90 -1300" :stroke="c('metal-2')" stroke-width="2" />
      <path :d="ring(0, 0, 130, 165, 104, 141)" :fill="c('highlight')" fill-rule="evenodd" />
      <path :d="ring(0, 0, 130, 165, 124, 159)" :fill="c('ink')" fill-rule="evenodd" />
      <rect x="-104" y="-141" width="208" height="282" fill="none" :stroke="c('stone-3')" stroke-width="2" />
    </KitPlace>

    <!-- ===== ceiling, picture rail, track lights ===== -->
    <rect width="1600" height="104" :fill="c('stone-3')" />
    <rect y="104" width="1600" height="10" :fill="c('metal-2')" />
    <g v-for="x in [SUNX, WX, PX, CABX]" :key="`lamp${x}`">
      <rect :x="x - 5" y="112" width="10" height="16" :fill="c('ink')" />
      <path :d="`M ${x - 16} 126 L ${x + 16} 126 L ${x + 11} 146 L ${x - 11} 146 Z`" :fill="c('ink')" />
    </g>

    <!-- ===== a gallery-goer, seen from behind, steps up to look ===== -->
    <KitPlace part="visitor">
      <path d="M 650 900 C 652 760 690 660 760 646 L 840 646 C 910 660 948 760 950 900 Z" :fill="c('green-4')" />
      <path d="M 760 646 L 800 676 L 840 646 Z" :fill="c('ink')" opacity="0.2" />
      <path d="M 800 676 L 800 900" :stroke="c('ink')" stroke-width="3" opacity="0.15" />
      <KitPlace part="v-head" :x="800" :y="648">
        <rect x="-18" y="-50" width="36" height="52" rx="10" :fill="c('skin-2')" />
        <circle cx="-62" cy="-82" r="11" :fill="c('skin')" />
        <circle cx="62" cy="-82" r="11" :fill="c('skin')" />
        <circle cx="0" cy="-92" r="62" :fill="c('autumn-2')" />
        <path d="M -56 -70 Q 0 -40 56 -70" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.15" />
        <circle cx="0" cy="-150" r="26" :fill="c('autumn-2')" />
        <circle cx="0" cy="-150" r="26" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.18" />
      </KitPlace>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/* layout: four pictures in a row, all centred at the same height FY (y 250–580) */
const FY = 415
const SUNX = 235
const WX = 575
const PX = 1025
const CABX = 1365
/** horizon in the sunset photo */
const HZ = FY + 50
const FLOOR = 800
const S = 1.45
/** professor: first stop (by the sunset) and close to the cabbage */
const PX0 = 870
const PX1 = 1110
/** viewfinder pose: [shoulder, elbow] rotations per arm; the hands land at (2, -226) and (82, -286) */
const VF = { l: [-77, -94], r: [-159, -12] }
/** the rectangle the two hands frame (figure units): x, y, w, h */
const VF_BOX = [2, -286, 80, 60]

const uid = useId()
const clipSun = `cp-dist-sun-${uid}`
const clipCab = `cp-dist-cab-${uid}`

/** a rectangular frame ring centred on (x, y) */
function ring(x: number, y: number, w: number, h: number, iw: number, ih: number) {
  return `M ${x - w} ${y - h} H ${x + w} V ${y + h} H ${x - w} Z M ${x - iw} ${y - ih} H ${x + iw} V ${y + ih} H ${x - iw} Z`
}
/** light cone from a track light down the wall */
function cone(x: number) {
  return `M ${x - 11} 146 L ${x + 11} 146 L ${x + 185} 610 L ${x - 185} 610 Z`
}

const glitter = [
  { y: 8, w: 90, dx: 0 },
  { y: 20, w: 64, dx: -6 },
  { y: 33, w: 74, dx: 4 },
  { y: 47, w: 48, dx: -2 },
  { y: 62, w: 58, dx: 6 },
  { y: 78, w: 36, dx: -4 },
]

const LEAF =
  'M 0 0 C -40 -18 -58 -64 -40 -92 C -26 -112 -8 -104 0 -112 C 8 -104 26 -112 40 -92 C 58 -64 40 -18 0 0 Z'
const VEINS =
  'M 0 -26 L -24 -46 M 0 -26 L 24 -46 M 0 -50 L -30 -72 M 0 -50 L 30 -72 M 0 -74 L -22 -94 M 0 -74 L 22 -94'
const outerLeaves = [12, 63, 114, 165, 216, 267, 318]
const innerLeaves = [40, 100, 160, 220, 280, 340]

const STAR =
  'M 0 -16 C 2 -5 5 -2 16 0 C 5 2 2 5 0 16 C -2 5 -5 2 -16 0 C -5 -2 -2 -5 0 -16 Z'
const sparksW = [
  [482, 318, 1.2],
  [672, 300, 1],
  [700, 380, 0.75],
]
const sparksP = [
  [928, 318, 1.1],
  [1004, 280, 0.8],
  [1118, 300, 1.2],
]

function build({ tl, p, establish, turn, blink, shake }: SceneApi) {
  establish()

  /** expression crossfade */
  const face = (who: string, from: string, to: string, at: number) => {
    tl.to(p(who, from), { opacity: 0, duration: 0.1 }, at)
    tl.to(p(who, to), { opacity: 1, duration: 0.1 }, at)
  }
  /** turn the head and what rides on it (moustache / glasses / blush) together */
  const head = (who: string, at: number, rot: number, dur = 0.18) => {
    turn(p(who, 'head'), at, rot, dur)
    turn(p(`${who}-hx`), at, rot, dur)
  }
  const eyes = (who: string, at: number, x: number, y = 0, dur = 0.14) =>
    tl.to(p(who, 'eyes'), { x, y, duration: dur, ease: 'power2.out' }, at)
  /** walking: a few steps' bob of the whole figure */
  const walk = (who: string, at: number, dur: number, n = 6) =>
    tl.to(p(who), { y: FLOOR - 9, duration: dur / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut' }, at)

  /* ---- 0 – 0.8: both walk in, from opposite sides ---- */
  tl.from(p('worker'), { x: -200, duration: 0.7, ease: 'power1.out' }, 0)
  walk('worker', 0, 0.7)
  tl.set(p('prof'), { x: 1800 }, 0)
  tl.to(p('prof'), { x: PX0, duration: 0.7, ease: 'power1.out' }, 0.1)
  walk('prof', 0.1, 0.7)

  /* ---- 0.6 – 2.2: the worker's judgement ---- */
  // the sunset: he lights up, clasps his hands, sighs happily in its warm light
  head('worker', 0.62, -6)
  eyes('worker', 0.62, -8)
  face('worker', 'face', 'face-alt', 0.72)
  tl.to(p('beam'), { opacity: 1, duration: 0.25 }, 0.74)
  tl.to(p('sun-halo'), { scale: 1.12, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.74)
  turn(p('worker', 'arm-l'), 0.8, -75, 0.22, 'back.out(1.6)')
  turn(p('worker', 'arm-r'), 0.8, 75, 0.22, 'back.out(1.6)')
  tl.from(p('spark-w'), { scale: 0, opacity: 0, duration: 0.26, stagger: 0.07, ease: 'back.out(2.4)' }, 0.88)
  tl.to(p('worker', 'eyes'), { scaleY: 0.12, duration: 0.08 }, 0.98)
  head('worker', 0.98, -11, 0.2)
  tl.to(p('worker', 'eyes'), { scaleY: 1, duration: 0.08 }, 1.26)
  tl.to(p('spark-w'), { opacity: 0, duration: 0.18 }, 1.24)
  tl.to(p('beam'), { opacity: 0, duration: 0.25 }, 1.32)
  // the cabbage: a glance, a puzzled tilt, a scratch under the cap, a shrug
  turn(p('worker', 'arm-l'), 1.32, 0, 0.18)
  turn(p('worker', 'arm-r'), 1.32, 0, 0.18)
  head('worker', 1.36, 6)
  eyes('worker', 1.36, 9)
  face('worker', 'face-alt', 'face-alt-2', 1.5)
  head('worker', 1.5, 13, 0.2)
  turn(p('worker', 'arm-r'), 1.52, -174, 0.16, 'power2.out')
  tl.to(
    p('worker', 'arm-r'),
    {
      keyframes: [
        { rotation: -166, duration: 0.05 },
        { rotation: -178, duration: 0.05 },
        { rotation: -166, duration: 0.05 },
        { rotation: -176, duration: 0.05 },
      ],
      ease: 'sine.inOut',
    },
    1.7
  )
  turn(p('worker', 'arm-l'), 1.96, 38, 0.16, 'back.out(1.6)')
  turn(p('worker', 'arm-r'), 1.96, -38, 0.16, 'back.out(1.6)')
  head('worker', 1.96, 8, 0.16)
  eyes('worker', 1.96, 0, -3)
  // and back to his sunset, fondly
  turn(p('worker', 'arm-l'), 2.16, 0, 0.14)
  turn(p('worker', 'arm-r'), 2.16, 0, 0.14)
  face('worker', 'face-alt-2', 'face-alt', 2.14)
  head('worker', 2.14, -5, 0.14)
  eyes('worker', 2.14, -8)

  /* ---- 0.9 – 2.4: the professor's judgement (overlapping, mirrored) ---- */
  // the sunset: a glance, an eye-roll, chin up, he turns away
  head('prof', 0.95, -5, 0.16)
  eyes('prof', 0.95, -9)
  face('prof', 'face', 'face-alt', 1.1)
  tl.to(
    p('prof', 'eyes'),
    {
      keyframes: [
        { x: -5, y: -7, duration: 0.07 },
        { x: 5, y: -8, duration: 0.09 },
        { x: 9, y: -2, duration: 0.07 },
      ],
      ease: 'sine.inOut',
    },
    1.12
  )
  head('prof', 1.3, 9, 0.16)
  tl.to(p('prof'), { x: PX1, duration: 0.36, ease: 'power1.inOut' }, 1.4)
  walk('prof', 1.4, 0.36, 4)
  // the cabbage: rapt; he steps back and frames it with his fingers
  face('prof', 'face-alt', 'face-alt-2', 1.74)
  head('prof', 1.72, 3)
  eyes('prof', 1.72, 9, 0)
  tl.to(p('prof'), { x: PX, duration: 0.2, ease: 'power2.out' }, 1.8)
  turn(p('prof', 'arm-l'), 1.92, VF.l[0]!, 0.2, 'power2.out')
  turn(p('prof', 'fore-l'), 1.92, VF.l[1]!, 0.2, 'power2.out')
  turn(p('prof', 'arm-r'), 1.92, VF.r[0]!, 0.2, 'power2.out')
  turn(p('prof', 'fore-r'), 1.92, VF.r[1]!, 0.2, 'power2.out')
  tl.to([p('prof', 'vf-l'), p('prof', 'vf-r'), p('prof', 'vf-box')], { opacity: 1, duration: 0.08 }, 2.06)
  head('prof', 2.0, 8, 0.16)
  tl.to(
    [p('prof', 'head'), p('prof-hx')],
    {
      keyframes: [
        { rotation: 13, duration: 0.07 },
        { rotation: 6, duration: 0.07 },
        { rotation: 11, duration: 0.07 },
        { rotation: 8, duration: 0.06 },
      ],
      ease: 'sine.inOut',
    },
    2.16
  )
  tl.from(p('spark-p'), { scale: 0, opacity: 0, duration: 0.26, stagger: 0.07, ease: 'back.out(2.4)' }, 2.14)
  tl.to(p('spark-p'), { opacity: 0, duration: 0.16 }, 2.48)

  /* ---- 2.2 – 3.0: taste classifies the classifier — a frame drops round each ---- */
  const frameDrop = (who: 'w' | 'p', at: number) => {
    tl.from(p(`frame-${who}`), { y: -420, duration: 0.24, ease: 'power2.in' }, at)
    tl.to(p(`frame-${who}`), { y: FY - 10, duration: 0.06, yoyo: true, repeat: 1, ease: 'power1.out' }, at + 0.24)
    tl.from(p(`${who}-back`), { scaleY: 0, transformOrigin: '50% 0%', duration: 0.06, ease: 'none' }, at + 0.18)
    tl.to(p(`cone-${who}`), { opacity: 1, duration: 0.15 }, at + 0.24)
    shake(at + 0.24, 4, 0.16)
  }
  frameDrop('w', 2.2)
  face('worker', 'face-alt', 'face-alt-3', 2.44)
  head('worker', 2.44, 0, 0.12)
  eyes('worker', 2.44, 0, -7, 0.1)
  turn(p('worker', 'arm-l'), 2.44, 16, 0.1)
  turn(p('worker', 'arm-r'), 2.44, -16, 0.1)
  turn(p('worker', 'arm-l'), 2.7, 0, 0.18)
  turn(p('worker', 'arm-r'), 2.7, 0, 0.18)

  frameDrop('p', 2.44)
  tl.to([p('prof', 'vf-l'), p('prof', 'vf-r'), p('prof', 'vf-box')], { opacity: 0, duration: 0.05 }, 2.68)
  turn(p('prof', 'fore-l'), 2.68, 0, 0.16)
  turn(p('prof', 'fore-r'), 2.68, 0, 0.16)
  turn(p('prof', 'arm-l'), 2.68, 14, 0.16, 'back.out(1.4)')
  turn(p('prof', 'arm-r'), 2.68, -14, 0.16, 'back.out(1.4)')
  turn(p('prof', 'arm-l'), 2.9, 0, 0.16)
  turn(p('prof', 'arm-r'), 2.9, 0, 0.16)
  face('prof', 'face-alt-2', 'face-alt-3', 2.68)
  head('prof', 2.68, 0, 0.12)
  eyes('prof', 2.68, 0, -7, 0.1)
  blink('worker', 2.95)
  blink('prof', 3.05)

  /* ---- 3.1 – 4.2: someone steps up to study the exhibit; the two exchange a sheepish look ---- */
  tl.from(p('visitor'), { y: 440, duration: 0.42, ease: 'power2.out' }, 3.1)
  head('worker', 3.3, 6, 0.2)
  eyes('worker', 3.3, 9, 0, 0.18)
  head('prof', 3.34, -6, 0.2)
  eyes('prof', 3.34, -9, 0, 0.18)
  tl.to(p('v-head'), { rotation: -12, x: 788, duration: 0.2, ease: 'power2.inOut' }, 3.58)
  face('worker', 'face-alt-3', 'face-alt', 3.64)
  face('prof', 'face-alt-3', 'face-alt-2', 3.68)
  tl.to([p('w-blush'), p('p-blush')], { opacity: 1, duration: 0.2 }, 3.66)
  tl.to(p('v-head'), { rotation: 12, x: 812, duration: 0.24, ease: 'power2.inOut' }, 3.84)
  tl.to(p('v-head'), { rotation: 4, x: 804, duration: 0.14, ease: 'power2.inOut' }, 4.08)
  blink('worker', 3.95)
}
</script>
