<!--
  Freud, The Interpretation of Dreams — a Vienna bedroom, 1899. A bearded man in a nightcap sleeps
  under an eiderdown; a dream cloud rises over him with Freud's own rebus from Chapter VI: a house
  with a rowing boat sitting on its roof, and a man in a frock coat running across the meadow with
  no head (his hat hovers over the empty collar). As a picture it is nonsense, and he frowns at it.
  Then the dream-work is read as script: the images lift out of the landscape, the landscape fades,
  and they settle into one left-to-right line of picture-writing on a parchment strip. A reading
  light sweeps along it sign by sign, and the sleeper smiles. Manifest content, latent thoughts.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="night" wall="green-4" curtain="cloth-b" parlor-window="right" />

    <!-- a wardrobe, a rug, and a night table with a candle -->
    <rect x="40" y="250" width="210" height="512" rx="6" :fill="c('wood-3')" />
    <rect x="52" y="266" width="86" height="470" rx="4" :fill="c('wood-2')" />
    <rect x="152" y="266" width="86" height="470" rx="4" :fill="c('wood-2')" />
    <circle cx="128" cy="500" r="6" :fill="c('gold')" />
    <circle cx="162" cy="500" r="6" :fill="c('gold')" />
    <rect x="30" y="240" width="230" height="22" rx="4" :fill="c('wood')" />
    <ellipse cx="1260" cy="806" rx="380" ry="34" :fill="c('cloth-a')" opacity="0.55" />
    <rect x="876" y="598" width="112" height="12" rx="3" :fill="c('wood')" />
    <rect x="886" y="610" width="10" height="150" :fill="c('wood')" />
    <rect x="968" y="610" width="10" height="150" :fill="c('wood')" />
    <rect x="890" y="622" width="84" height="64" rx="4" :fill="c('wood-2')" />
    <circle cx="932" cy="654" r="4" :fill="c('gold')" />
    <Candle part="candle" :x="932" :y="598" :h="58" :scale="0.9" />

    <!-- the bed: a tall Victorian bedstead, headboard (left) much higher than the footboard -->
    <rect x="1040" y="640" width="494" height="40" rx="6" :fill="c('wood')" />
    <path d="M 1060 660 L 1514 660" :stroke="c('ink')" stroke-width="3" opacity="0.15" />
    <rect x="1054" y="612" width="470" height="40" rx="16" :fill="c('cloth-c')" />
    <!-- headboard -->
    <path d="M 1016 760 L 1016 478 Q 1016 452 1040 452 Q 1064 452 1064 478 L 1064 760 Z" :fill="c('wood-3')" />
    <circle cx="1040" cy="446" r="13" :fill="c('wood-3')" />
    <rect x="1026" y="490" width="28" height="118" rx="10" :fill="c('ink')" opacity="0.14" />
    <rect x="1010" y="740" width="60" height="20" rx="4" :fill="c('wood')" />
    <!-- pillow -->
    <path
      d="M 1056 600 C 1050 564 1084 554 1128 556 C 1178 554 1212 564 1212 596 C 1214 622 1184 628 1130 628 C 1082 628 1058 624 1056 600 Z"
      :fill="c('highlight')"
    />
    <path d="M 1066 614 C 1100 622 1170 622 1204 610" fill="none" :stroke="c('ink')" stroke-width="4" opacity="0.08" />

    <!-- the sleeper: nightshirt collar, head on the pillow, then the eiderdown over him -->
    <path d="M 1136 596 Q 1146 574 1172 570 L 1178 616 L 1138 618 Z" :fill="c('cloth-c')" />
    <KitPlace part="s-head" :x="1106" :y="574" :scale="1.1" :rotate="-58">
      <!-- drawn as an upright profile facing right; rotate(-58) lays it back on the plump pillow, face up, chin toward his chest -->
      <path d="M -26 -14 Q -36 12 -20 30 L -8 24 Q -18 10 -14 -6 Z" :fill="c('hair')" />
      <circle r="30" :fill="c('skin')" />
      <path d="M 27 -10 C 35 -6 41 3 31 8 Z" :fill="c('skin')" />
      <ellipse cx="-3" cy="4" rx="6" ry="9" :fill="c('skin-2')" />
      <!-- trimmed beard and moustache, 1899 -->
      <path d="M -6 8 Q -4 32 14 37 Q 30 39 34 24 L 27 23 Q 18 27 10 21 Q 4 15 3 8 Z" :fill="c('hair')" />
      <path d="M 20 11 Q 29 8 35 13 Q 31 18 22 16 Z" :fill="c('hair')" />
      <ellipse data-part="cheek" cx="13" cy="9" rx="7" ry="5" :fill="c('pink')" style="opacity: 0" />
      <path data-part="eye-calm" d="M 9 -4 Q 16 1 23 -4" fill="none" :stroke="c('ink')" stroke-width="3.5" stroke-linecap="round" />
      <path
        data-part="eye-happy"
        d="M 9 -2 Q 16 -7 23 -2"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3.5"
        stroke-linecap="round"
        style="opacity: 0"
      />
      <g data-part="brow" data-pivot>
        <path d="M 7 -14 Q 15 -18 24 -14" fill="none" :stroke="c('hair')" stroke-width="4.5" stroke-linecap="round" />
      </g>
      <path data-part="mouth" d="M 24 20 L 31 20" fill="none" :stroke="c('ink')" stroke-width="3" stroke-linecap="round" />
      <path
        data-part="smile"
        d="M 21 18 Q 26 24 33 18"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        stroke-linecap="round"
        style="opacity: 0"
      />
      <!-- the nightcap: snug over the crown, its long tail flopped back onto the pillow, a tassel -->
      <path d="M -22 -26 C -44 -36 -62 -26 -64 0 L -54 4 C -52 -14 -40 -20 -24 -14 Z" :fill="c('cloth-a')" />
      <circle cx="-60" cy="6" r="8" :fill="c('highlight')" />
      <path d="M 22 -22 C 14 -40 -4 -42 -16 -38 C -32 -32 -38 -14 -32 6 L -24 10 C -14 -10 2 -20 22 -22 Z" :fill="c('cloth-a')" />
      <path d="M 22 -22 C 2 -20 -14 -10 -24 10" fill="none" :stroke="c('highlight')" stroke-width="6" stroke-linecap="round" />
    </KitPlace>

    <g data-part="quilt">
      <!-- eiderdown: soft contour over shoulder, chest, hip, knees and feet, hanging over the side -->
      <path
        d="M 1160 612 C 1162 590 1176 568 1200 562 C 1226 554 1262 552 1292 558 C 1324 564 1344 570 1372 572 C 1400 574 1414 556 1438 556 C 1460 556 1468 570 1480 570 C 1492 570 1494 540 1508 538 C 1520 538 1526 560 1527 590 L 1530 668 C 1420 680 1270 678 1150 668 Z"
        :fill="c('cloth-b')"
      />
      <!-- the breathing chest: same cloth, bobs a few px above the static contour -->
      <path
        data-part="chest"
        d="M 1196 590 C 1206 568 1236 552 1270 553 C 1300 554 1320 562 1340 572 L 1340 620 L 1196 620 Z"
        :fill="c('cloth-b')"
      />
      <path d="M 1150 640 C 1260 650 1420 650 1528 638" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.14" />
      <g :fill="c('highlight')" opacity="0.3">
        <circle v-for="(d, i) in tufts" :key="i" :cx="d.x" :cy="d.y" r="3" />
      </g>
      <!-- the sheet turned down over the top of the eiderdown -->
      <path d="M 1160 612 C 1162 596 1168 582 1180 572 L 1178 670 L 1150 668 Z" :fill="c('highlight')" />
      <path d="M 1180 572 L 1178 670" :stroke="c('ink')" stroke-width="3" opacity="0.14" />
    </g>
    <!-- his arm in the nightshirt sleeve, lying out over the cover -->
    <g data-part="arm-s">
      <path d="M 1188 574 Q 1222 594 1252 596 Q 1278 594 1298 574" fill="none" :stroke="c('cloth-c')" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 1204 592 Q 1230 604 1256 604" fill="none" :stroke="c('ink')" stroke-width="3" stroke-linecap="round" opacity="0.14" />
      <path d="M 1292 568 L 1304 580" :stroke="c('highlight')" stroke-width="8" stroke-linecap="round" />
      <ellipse cx="1310" cy="566" rx="12" ry="9" :fill="c('skin')" transform="rotate(-30 1310 566)" />
      <ellipse cx="1302" cy="560" rx="5" ry="4" :fill="c('skin')" />
    </g>
    <!-- footboard, in front of the quilt's end -->
    <path d="M 1514 760 L 1514 592 Q 1514 578 1530 578 Q 1546 578 1546 592 L 1546 760 Z" :fill="c('wood-3')" />
    <circle cx="1530" cy="572" r="11" :fill="c('wood-3')" />
    <rect x="1508" y="740" width="44" height="20" rx="4" :fill="c('wood')" />

    <!-- the dream: small bubbles rise from his head, then the cloud -->
    <circle data-part="bub-0" cx="1116" cy="500" r="9" :fill="c('highlight')" />
    <circle data-part="bub-1" cx="1074" cy="470" r="14" :fill="c('highlight')" />
    <circle data-part="bub-2" cx="1020" cy="440" r="20" :fill="c('highlight')" />

    <KitPlace part="dream" :x="590" :y="268">
      <circle v-for="(s, i) in scallops" :key="i" :cx="s.x" :cy="s.y" :r="s.r" :fill="c('highlight')" />
      <ellipse rx="340" ry="172" :fill="c('highlight')" />
      <clipPath :id="paneId"><ellipse rx="320" ry="154" /></clipPath>
      <g :clip-path="`url(#${paneId})`">
        <!-- the dream landscape (fades away once the dream is read as script) -->
        <g data-part="landscape">
          <rect x="-330" y="-160" width="660" height="320" :fill="c('sky-2')" />
          <path d="M -330 46 Q -220 4 -90 34 Q 60 66 200 24 Q 270 6 330 20 L 330 170 L -330 170 Z" :fill="c('green')" opacity="0.55" />
          <path d="M -330 74 Q 0 56 330 74 L 330 170 L -330 170 Z" :fill="c('green-3')" />
          <path
            d="M -250 104 l 6 -12 l 6 12 M -40 122 l 6 -12 l 6 12 M 60 100 l 6 -12 l 6 12 M 230 112 l 6 -12 l 6 12"
            fill="none"
            :stroke="c('green-5')"
            stroke-width="4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>

        <!-- the parchment strip the signs settle onto; unrolls from the left (its anchor) -->
        <KitPlace part="strip" :x="-270" :y="-6">
          <rect y="-75" width="540" height="150" rx="12" :fill="c('paper')" />
          <rect y="-75" width="540" height="10" rx="5" :fill="c('paper-2')" />
          <rect y="65" width="540" height="10" rx="5" :fill="c('paper-2')" />
          <clipPath :id="stripId"><rect y="-65" width="540" height="130" /></clipPath>
          <g :clip-path="`url(#${stripId})`">
            <rect data-part="sweep" x="-60" y="-65" width="100" height="130" rx="46" :fill="c('glow')" />
          </g>
          <path data-part="rule" d="M 24 60 L 516 60" pathLength="1" fill="none" :stroke="c('period')" stroke-width="5" stroke-linecap="round" />
        </KitPlace>
        <!-- word dividers, like the points in a line of hieroglyphs -->
        <circle data-part="sep-0" cx="-100" cy="-8" r="7" :fill="c('paper-ink')" />
        <circle data-part="sep-1" cx="100" cy="-8" r="7" :fill="c('paper-ink')" />

        <!-- the house (anchor: bottom centre) with its low hipped roof -->
        <KitPlace part="house" :x="-170" :y="84">
          <rect x="-56" y="-72" width="112" height="72" :fill="c('cloth-c')" />
          <path d="M -70 -70 L -36 -104 L 36 -104 L 70 -70 Z" :fill="c('brick')" />
          <path d="M -70 -70 L 70 -70" :stroke="c('brick-2')" stroke-width="6" stroke-linecap="round" />
          <rect x="-11" y="-38" width="22" height="38" rx="3" :fill="c('wood-2')" />
          <rect x="-44" y="-56" width="22" height="20" rx="2" :fill="c('glow')" />
          <rect x="22" y="-56" width="22" height="20" rx="2" :fill="c('glow')" />
          <path d="M -33 -56 L -33 -36 M 33 -56 L 33 -36" :stroke="c('cloth-c')" stroke-width="3" />
        </KitPlace>

        <!-- the rowing boat (anchor: keel), sitting on the roof's ridge -->
        <KitPlace part="boat" :x="-170" :y="-51">
          <path d="M -40 -40 L 34 -18" :stroke="c('wood-2')" stroke-width="5" stroke-linecap="round" />
          <ellipse cx="-44" cy="-41" rx="10" ry="4" :fill="c('wood-2')" transform="rotate(16 -44 -41)" />
          <path d="M -54 -32 Q -10 -24 58 -36 Q 50 -8 28 0 L -30 0 Q -50 -8 -54 -32 Z" :fill="c('wood-3')" />
          <path d="M -54 -32 Q -10 -24 58 -36 L 56 -29 Q -10 -18 -53 -26 Z" :fill="c('cloth-a')" />
          <path d="M -30 -10 Q 0 -6 34 -10" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.18" />
        </KitPlace>

        <!-- the running man (anchor: feet), facing left toward the house: an 1890s frock coat, no head -->
        <KitPlace part="runner" :x="150" :y="86" flip>
          <g data-part="stride">
            <g transform="rotate(12)">
              <g transform="translate(0 -52)">
                <g data-part="leg-b" data-pivot>
                  <path d="M 0 0 L 0 44" :stroke="c('ink')" stroke-width="13" stroke-linecap="round" opacity="0.8" />
                  <ellipse cx="7" cy="49" rx="11" ry="6" :fill="c('ink')" />
                </g>
              </g>
              <g transform="translate(4 -96)">
                <g data-part="arm-b" data-pivot>
                  <path d="M 0 0 L 0 34" :stroke="c('brick-2')" stroke-width="11" stroke-linecap="round" />
                  <circle cy="40" r="6" :fill="c('skin-2')" />
                </g>
              </g>
              <!-- coat, with tails flying out behind -->
              <path d="M -12 -62 L -44 -32 L -16 -40 Z" :fill="c('brick-2')" />
              <path
                d="M -15 -104 Q 4 -112 23 -104 L 19 -78 Q 14 -66 18 -54 L 27 -33 L -19 -30 Q -14 -48 -12 -64 Q -19 -84 -15 -104 Z"
                :fill="c('cloth-a')"
              />
              <path d="M -12 -62 Q 3 -58 17 -58" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.2" />
              <path d="M 6 -104 L 21 -103 L 15 -82 Z" :fill="c('highlight')" />
              <path d="M 11 -103 L 17 -102 L 15 -93 Z" :fill="c('ink')" />
              <circle cx="15" cy="-72" r="2.5" :fill="c('gold')" />
              <!-- the collar, simply empty -->
              <ellipse cx="5" cy="-106" rx="13" ry="5" :fill="c('highlight')" />
              <ellipse cx="5" cy="-106" rx="8" ry="2.4" :fill="c('ink')" opacity="0.45" />
              <g transform="translate(0 -52)">
                <g data-part="leg-f" data-pivot>
                  <path d="M 0 0 L 0 44" :stroke="c('ink')" stroke-width="13" stroke-linecap="round" />
                  <ellipse cx="7" cy="49" rx="11" ry="6" :fill="c('ink')" />
                </g>
              </g>
              <g transform="translate(4 -96)">
                <g data-part="arm-f" data-pivot>
                  <path d="M 0 0 L 0 34" :stroke="c('brick-2')" stroke-width="14" stroke-linecap="round" />
                  <path d="M 0 0 L 0 34" :stroke="c('cloth-a')" stroke-width="8" stroke-linecap="round" />
                  <circle cy="40" r="6" :fill="c('skin')" />
                </g>
              </g>
              <!-- his bowler, hovering just where the head should be -->
              <KitPlace part="hat" :x="4" :y="-132">
                <ellipse rx="18" ry="4.5" :fill="c('ink')" />
                <path d="M -12 0 Q -12 -21 0 -21 Q 12 -21 12 0 Z" :fill="c('ink')" />
                <rect x="-12" y="-6" width="24" height="4" :fill="c('cloth-a')" />
              </KitPlace>
            </g>
          </g>
        </KitPlace>
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
import { Backdrop, Candle, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const uid = useId()
const paneId = `cp-dreams-pane-${uid}`
const stripId = `cp-dreams-strip-${uid}`

/** the cloud's scalloped rim */
const scallops = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return { x: Math.round(Math.cos(a) * 330), y: Math.round(Math.sin(a) * 164), r: 56 + (i % 3) * 7 }
})

/** the eiderdown's tufted stitching, along the hanging side */
const tufts = Array.from({ length: 6 }, (_, i) => ({ x: 1240 + i * 50, y: 618 + (i % 2) * 22 }))

function build({ tl, p, establish, flicker, bob }: SceneApi) {
  establish()
  flicker(p('candle', 'flame'), 0)

  // he breathes: the chest rises and falls under the eiderdown, the arm with it
  bob(p('chest'), 0.2, undefined, 3, 1.6)
  bob(p('arm-s'), 0.2, undefined, 2, 1.6)

  // initial states
  tl.set(`${p('bub-0')}, ${p('bub-1')}, ${p('bub-2')}`, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, 0)
  tl.set(p('dream'), { x: 900, y: 430, scale: 0.08, opacity: 0 }, 0)
  // the picture is drawn at 1.3× (the row shrinks it back down)
  tl.set(p('house'), { y: 108, scale: 1.3, opacity: 0 }, 0)
  tl.set(p('boat'), { y: -290, scale: 1.3 }, 0)
  tl.set(p('runner'), { x: 460, scale: 1.3 }, 0)
  tl.set(p('strip'), { scaleX: 0, opacity: 0 }, 0)
  tl.set(`${p('sep-0')}, ${p('sep-1')}`, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, 0)
  tl.set(p('sweep'), { opacity: 0 }, 0)
  tl.set(p('runner', 'leg-f'), { rotation: -36 }, 0)
  tl.set(p('runner', 'leg-b'), { rotation: 36 }, 0)
  tl.set(p('runner', 'arm-f'), { rotation: 55 }, 0)
  tl.set(p('runner', 'arm-b'), { rotation: -55 }, 0)

  // 0 – 0.45: the bubbles rise from his head, the cloud swells out of them
  ;[0, 1, 2].forEach((i) =>
    tl.to(p(`bub-${i}`), { opacity: 1, scale: 1, duration: 0.22, ease: 'back.out(1.6)' }, 0.06 + i * 0.07)
  )
  tl.to(p('dream'), { x: 590, y: 268, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.2)' }, 0.12)

  // 0.4 – 1.3: the absurd picture. The house rises on the meadow...
  tl.to(p('house'), { y: 84, opacity: 1, duration: 0.3, ease: 'back.out(1.6)' }, 0.42)
  // ...a rowing boat drops out of the sky onto its roof and settles as if it belonged there
  tl.to(p('boat'), { y: -51, duration: 0.3, ease: 'power2.in' }, 0.62)
  tl.to(p('boat'), { scaleY: 1.07, scaleX: 1.4, duration: 0.07, ease: 'power1.out' }, 0.92)
  tl.to(p('boat'), { scaleY: 1.3, scaleX: 1.3, duration: 0.22, ease: 'back.out(3)' }, 0.99)
  tl.to(p('house'), { scaleY: 1.24, duration: 0.07, yoyo: true, repeat: 1, ease: 'power1.out' }, 0.92)
  // ...and a man with no head dashes in across the meadow, his hat bobbing over the empty collar
  tl.to(p('runner'), { x: 172, duration: 0.42, ease: 'power2.out' }, 0.82)
  tl.to(p('runner'), { x: 150, duration: 0.26, ease: 'sine.inOut' }, 1.24)
  tl.fromTo(p('runner', 'leg-f'), { rotation: -36 }, { rotation: 36, duration: 0.13, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.82)
  tl.fromTo(p('runner', 'leg-b'), { rotation: 36 }, { rotation: -36, duration: 0.13, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.82)
  tl.fromTo(p('runner', 'arm-f'), { rotation: 55 }, { rotation: -55, duration: 0.13, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.82)
  tl.fromTo(p('runner', 'arm-b'), { rotation: -55 }, { rotation: 55, duration: 0.13, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.82)
  tl.fromTo(p('runner', 'stride'), { y: 0 }, { y: -5, duration: 0.065, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0.82)
  tl.fromTo(p('runner', 'hat'), { y: -132 }, { y: -140, duration: 0.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.82)

  // the sleeper's brow twitches at the nonsense: once at the boat, again at the headless man
  tl.to(p('brow'), { y: -4, rotation: -10, duration: 0.1, ease: 'power2.out' }, 0.94)
  tl.to(p('brow'), { y: 0, rotation: 0, duration: 0.16, ease: 'power1.inOut' }, 1.06)
  tl.to(p('brow'), { y: -4, rotation: 8, duration: 0.1, ease: 'power2.out' }, 1.16)
  tl.to(p('brow'), { y: -2, rotation: 4, duration: 0.2, ease: 'power1.inOut' }, 1.28)

  // 1.3 – 2.1: the dream-work read as script. The boat lifts off the roof...
  tl.to(p('boat'), { y: -78, duration: 0.18, ease: 'power2.out' }, 1.26)
  // ...the landscape fades, and each image shrinks into its place in one line of picture-writing
  tl.to(p('landscape'), { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 1.38)
  tl.to(p('house'), { x: -180, y: 44, scale: 1, duration: 0.6, ease: 'power2.inOut' }, 1.36)
  tl.to(p('boat'), { x: 0, y: 22, scale: 1.35, duration: 0.6, ease: 'power2.inOut' }, 1.44)
  tl.to(p('runner'), { x: 180, y: 46, scale: 0.74, duration: 0.6, ease: 'power2.inOut' }, 1.5)
  tl.to(p('strip'), { scaleX: 1, opacity: 1, duration: 0.45, ease: 'power2.inOut' }, 1.58)
  tl.to(`${p('sep-0')}, ${p('sep-1')}`, { opacity: 1, scale: 1, duration: 0.2, stagger: 0.06, ease: 'back.out(2)' }, 1.92)
  tl.to(p('brow'), { y: 0, rotation: 0, duration: 0.3, ease: 'power1.inOut' }, 1.7)

  // 2.1 – 2.6: a reading light runs along the line, sign by sign, and he smiles
  tl.to(p('sweep'), { opacity: 0.5, duration: 0.1, ease: 'power1.out' }, 2.08)
  tl.fromTo(p('sweep'), { x: -60 }, { x: 540, duration: 0.48, ease: 'power1.inOut' }, 2.08)
  tl.to(p('sweep'), { opacity: 0, duration: 0.1, ease: 'power1.in' }, 2.48)
  tl.set(p('rule'), { opacity: 1 }, 0)
  tl.fromTo(p('rule'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.48, ease: 'power1.inOut', autoRound: false }, 2.08)
  tl.to(p('house'), { scale: 1.1, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, 2.14)
  tl.to(p('boat'), { scale: 1.48, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, 2.28)
  tl.to(p('runner'), { scale: 0.82, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' }, 2.42)
  tl.to(p('mouth'), { opacity: 0, duration: 0.2, ease: 'power1.inOut' }, 2.24)
  tl.to(p('smile'), { opacity: 1, duration: 0.2, ease: 'power1.inOut' }, 2.24)
  tl.to(p('eye-calm'), { opacity: 0, duration: 0.2, ease: 'power1.inOut' }, 2.24)
  tl.to(p('eye-happy'), { opacity: 1, duration: 0.2, ease: 'power1.inOut' }, 2.24)
  tl.to(p('cheek'), { opacity: 0.5, duration: 0.3, ease: 'power1.inOut' }, 2.24)
  tl.to(p('s-head'), { rotation: 4, duration: 0.32, ease: 'sine.inOut' }, 2.24)
}
</script>
