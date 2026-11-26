<!--
  The Mirror Stage (Lacan) — a mid-century French flat. An infant in a trotte-bébé (a baby walker),
  limbs flailing out of step, faces a cheval glass with its mother standing behind. The flailing
  stops: in the glass the little body is whole. The baby turns to the adult behind for a look of
  confirmation, turns back to the image, and beams, arms up. The baby and mother in the glass are
  the same Figures (parts "baby", "mother"), flipped, so every move is mirrored exactly.
-->
<template>
  <SceneStage :build="build">
    <!-- the salon: cream walls with moulded panels, a cornice, herringbone parquet -->
    <rect width="1600" height="900" :fill="c('cloth-c')" />
    <rect width="1600" height="40" :fill="c('highlight')" />
    <rect y="40" width="1600" height="10" :fill="c('stone')" />
    <g fill="none" :stroke="c('highlight')" stroke-width="6" opacity="0.8">
      <rect x="520" y="110" width="330" height="330" rx="4" />
      <rect x="1290" y="110" width="250" height="330" rx="4" />
      <rect x="40" y="110" width="70" height="330" rx="4" />
    </g>
    <g fill="none" :stroke="c('stone')" stroke-width="3" opacity="0.6">
      <rect x="526" y="116" width="318" height="318" rx="3" />
      <rect x="1296" y="116" width="238" height="318" rx="3" />
    </g>
    <rect y="500" width="1600" height="12" :fill="c('highlight')" />
    <rect y="690" width="1600" height="210" :fill="c('wood-3')" />
    <g fill="none" :stroke="c('wood')" stroke-width="3" opacity="0.5">
      <path v-for="(d, i) in PARQUET" :key="i" :d="d" />
    </g>
    <rect y="682" width="1600" height="14" :fill="c('highlight')" />

    <!-- tall French window onto the balcony and the roofs of the city -->
    <rect x="140" y="80" width="300" height="612" :fill="c('highlight')" />
    <clipPath id="mirror-stage-window">
      <rect x="156" y="96" width="268" height="586" />
    </clipPath>
    <g clip-path="url(#mirror-stage-window)">
      <rect x="156" y="96" width="268" height="586" :fill="c('sky')" />
      <!-- facades opposite: cream stone, slate mansards, chimney pots -->
      <rect x="140" y="330" width="300" height="360" :fill="c('stone-3')" />
      <path d="M 140 330 L 160 270 L 440 270 L 440 330 Z" :fill="c('metal-2')" />
      <g :fill="c('brick')">
        <rect x="200" y="236" width="20" height="40" />
        <rect x="226" y="246" width="16" height="30" />
        <rect x="350" y="230" width="22" height="46" />
      </g>
      <g :fill="c('metal-2')">
        <rect x="186" y="286" width="28" height="30" rx="12" />
        <rect x="282" y="286" width="28" height="30" rx="12" />
        <rect x="378" y="286" width="28" height="30" rx="12" />
      </g>
      <g :fill="c('stone-2')">
        <rect x="180" y="360" width="40" height="70" />
        <rect x="276" y="360" width="40" height="70" />
        <rect x="372" y="360" width="40" height="70" />
      </g>
      <!-- the balcony railing outside -->
      <rect x="140" y="540" width="300" height="10" :fill="c('ink')" />
      <path
        v-for="k in 13"
        :key="k"
        :d="`M ${140 + k * 22} 550 L ${140 + k * 22} 690`"
        :stroke="c('ink')"
        stroke-width="4"
      />
      <path d="M 140 620 L 440 620" :stroke="c('ink')" stroke-width="5" />
    </g>
    <path
      d="M 290 96 L 290 682 M 156 250 L 424 250 M 156 420 L 424 420 M 156 560 L 424 560"
      :stroke="c('highlight')"
      stroke-width="10"
    />
    <circle cx="282" cy="440" r="7" :fill="c('gold')" />
    <!-- curtains -->
    <path d="M 100 70 L 176 70 C 166 300 188 500 160 700 L 100 700 Z" :fill="c('cloth-b')" />
    <path d="M 480 70 L 404 70 C 414 300 392 500 420 700 L 480 700 Z" :fill="c('cloth-b')" />
    <rect x="88" y="62" width="404" height="14" rx="7" :fill="c('gold-2')" />

    <!-- a sideboard with the wireless on it -->
    <rect x="1290" y="560" width="250" height="16" :fill="c('wood-2')" />
    <rect x="1300" y="576" width="230" height="96" :fill="c('wood')" />
    <rect x="1314" y="590" width="96" height="70" rx="4" :fill="c('wood-2')" opacity="0.5" />
    <rect x="1420" y="590" width="96" height="70" rx="4" :fill="c('wood-2')" opacity="0.5" />
    <path d="M 1310 672 L 1300 690 M 1520 672 L 1530 690" :stroke="c('wood-2')" stroke-width="10" />
    <rect x="1330" y="470" width="150" height="92" rx="14" :fill="c('wood-2')" />
    <rect x="1344" y="484" width="70" height="64" rx="8" :fill="c('cloth-c')" />
    <g :stroke="c('wood')" stroke-width="3">
      <path d="M 1350 498 L 1408 498 M 1350 510 L 1408 510 M 1350 522 L 1408 522 M 1350 534 L 1408 534" />
    </g>
    <rect x="1424" y="490" width="44" height="22" rx="4" :fill="c('gold')" />
    <circle cx="1434" cy="534" r="8" :fill="c('cloth-c')" />
    <circle cx="1458" cy="534" r="8" :fill="c('cloth-c')" />

    <!-- the cheval glass: baby and mother in it, flipped -->
    <Mirror part="glass-stand" kind="cheval" :x="1090" :y="700" :scale="1.15">
      <rect x="-100" y="-440" width="200" height="440" :fill="c('cloth-c')" opacity="0.7" />
      <rect x="-100" y="-260" width="200" height="8" :fill="c('highlight')" opacity="0.8" />
      <g transform="translate(46 -12)">
        <Figure v-bind="MOTHER" part="mother" :scale="0.84" flip />
      </g>
      <g transform="translate(-30 0) scale(1.1)">
        <path v-for="(a, i) in WALKER_BACK" :key="`b${i}`" v-bind="a" />
        <Figure v-bind="BABY" part="baby" flip />
        <path v-for="(a, i) in WALKER_FRONT" :key="`f${i}`" v-bind="a" />
        <circle v-for="(w, i) in CASTORS" :key="`w${i}`" v-bind="w" />
      </g>
    </Mirror>

    <!-- the mother, standing behind -->
    <Figure v-bind="MOTHER" part="mother" :x="610" :y="676" :scale="1.12" />

    <!-- the infant in its walker -->
    <g transform="translate(760 700) scale(1.5)">
      <path v-for="(a, i) in WALKER_BACK" :key="`b${i}`" v-bind="a" />
    </g>
    <Figure v-bind="BABY" part="baby" :x="760" :y="700" :scale="1.5" />
    <g transform="translate(760 700) scale(1.5)">
      <path v-for="(a, i) in WALKER_FRONT" :key="`f${i}`" v-bind="a" />
      <circle v-for="(w, i) in CASTORS" :key="`w${i}`" v-bind="w" />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, Mirror, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const BABY = {
  age: 'infant',
  body: 'tunic',
  robe: 'sky',
  legs: 'skin',
  hair: 'bald',
  look: 0.5,
  mood: 'neutral',
  moodTo: 'happy',
} as const
const MOTHER = {
  body: 'dress',
  robe: 'cloth-a',
  skirt: 'cloth-a',
  trim: 'ink',
  hair: 'long',
  hairColor: 'hair',
  look: 0.3,
  armR: -18,
  mood: 'neutral',
  moodTo: 'happy',
} as const

/**
 * The trotte-bébé, in the baby's own units (anchor between its feet, floor at y 0): a padded
 * tray ring at the waist (y -62), a cloth seat slung from it with the legs dangling through,
 * four struts splaying down to a floor ring on castors. Far halves go behind the baby…
 */
const TOP = { y: -62, rx: 56, ry: 13 }
const BASE = { y: -6, rx: 80, ry: 17 }
const D = Math.SQRT1_2
const at = (r: { y: number; rx: number; ry: number }, sx: number, sy: number) =>
  `${fmtN(sx * r.rx * D)} ${fmtN(r.y + sy * r.ry * D)}`
function fmtN(n: number) {
  return +n.toFixed(1)
}
const arc = (r: { y: number; rx: number; ry: number }, near: boolean) =>
  `M ${-r.rx} ${r.y} A ${r.rx} ${r.ry} 0 0 ${near ? 0 : 1} ${r.rx} ${r.y}`
const strut = (sx: number, sy: number) => `M ${at(TOP, sx, sy)} L ${at(BASE, sx, sy)}`
const LINE = { fill: 'none', 'stroke-linecap': 'round' } as const
const WALKER_BACK = [
  { d: arc(BASE, false), ...LINE, stroke: c('wood-2'), 'stroke-width': 7 },
  { d: strut(-1, -1), ...LINE, stroke: c('wood-2'), 'stroke-width': 6 },
  { d: strut(1, -1), ...LINE, stroke: c('wood-2'), 'stroke-width': 6 },
  { d: arc(TOP, false), ...LINE, stroke: c('wood-2'), 'stroke-width': 12 },
]
/** …the seat, near struts, near halves of both rings (padded rim + highlight) go in front */
const WALKER_FRONT = [
  {
    d: `M ${-TOP.rx + 8} ${TOP.y + 4} Q -30 -30 0 -30 Q 30 -30 ${TOP.rx - 8} ${TOP.y + 4} Z`,
    fill: c('cloth-d'),
    stroke: c('wood-2'),
    'stroke-width': 2,
  },
  { d: 'M -20 -33 Q 0 -27 20 -33', ...LINE, stroke: c('ink'), 'stroke-width': 1.5, opacity: 0.25 },
  { d: arc(BASE, true), ...LINE, stroke: c('wood-3'), 'stroke-width': 7 },
  { d: strut(-1, 1), ...LINE, stroke: c('wood-3'), 'stroke-width': 6 },
  { d: strut(1, 1), ...LINE, stroke: c('wood-3'), 'stroke-width': 6 },
  { d: arc(TOP, true), ...LINE, stroke: c('wood-2'), 'stroke-width': 12 },
  { d: arc({ ...TOP, y: TOP.y - 2 }, true), ...LINE, stroke: c('wood-3'), 'stroke-width': 4 },
]
/** four castors under the floor ring, at the struts' feet */
const CASTORS = [-1, 1].flatMap((sy) =>
  [-1, 1].map((sx) => ({
    cx: fmtN(sx * BASE.rx * D),
    cy: fmtN(BASE.y + sy * BASE.ry * D + 4),
    r: sy > 0 ? 4.5 : 4,
    fill: c('metal-2'),
    stroke: c('ink'),
    'stroke-width': 1.5,
  }))
)

/** herringbone parquet lines */
const PARQUET = Array.from({ length: 24 }, (_, i) => {
  const x = i * 70 - 20
  return `M ${x} 696 L ${x + 35} 740 L ${x} 784 L ${x + 35} 828 L ${x} 872 L ${x + 35} 900`
})

function build({ tl, p, establish, turn, blink, zoom }: SceneApi) {
  establish()
  zoom(1.0, 1.14, 1.4, { x: 900, y: 420 })
  blink('mother', 0.4)

  // the limbs flail out of step: two arms on two rhythms, the head wobbling
  tl.to(
    p('baby', 'arm-l'),
    {
      keyframes: [
        { rotation: 130, duration: 0.16 },
        { rotation: 40, duration: 0.14 },
        { rotation: 160, duration: 0.18 },
        { rotation: 70, duration: 0.14 },
        { rotation: 140, duration: 0.16 },
        { rotation: 30, duration: 0.18 },
      ],
      ease: 'power1.inOut',
    },
    0.1
  )
  tl.to(
    p('baby', 'arm-r'),
    {
      keyframes: [
        { rotation: -60, duration: 0.12 },
        { rotation: -150, duration: 0.2 },
        { rotation: -50, duration: 0.14 },
        { rotation: -170, duration: 0.18 },
        { rotation: -80, duration: 0.16 },
        { rotation: -30, duration: 0.16 },
      ],
      ease: 'power1.inOut',
    },
    0.1
  )
  tl.to(
    p('baby', 'head'),
    {
      keyframes: [
        { rotation: 8, duration: 0.2 },
        { rotation: -7, duration: 0.24 },
        { rotation: 6, duration: 0.22 },
        { rotation: 0, duration: 0.2 },
      ],
      ease: 'sine.inOut',
    },
    0.1
  )

  // …and stop: in the glass the little body is whole. The light runs across it
  turn(p('baby', 'arm-l'), 1.08, 22, 0.2)
  turn(p('baby', 'arm-r'), 1.08, -22, 0.2)
  tl.to(p('baby', 'eyes'), { x: 5, duration: 0.15 }, 1.08)
  tl.fromTo(
    p('glass-stand', 'sheen'),
    { x: -200 },
    { x: 120, duration: 0.5, ease: 'power2.inOut' },
    1.12
  )

  // a look back to the adult behind, who smiles and nods
  tl.to(p('baby', 'head'), { rotation: -12, duration: 0.2 }, 1.45)
  tl.to(p('baby', 'eyes'), { x: -7, y: -3, duration: 0.15 }, 1.45)
  tl.to(p('mother', 'face'), { opacity: 0, duration: 0.15 }, 1.55)
  tl.to(p('mother', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.55)
  tl.to(
    p('mother', 'head'),
    { rotation: 6, duration: 0.14, yoyo: true, repeat: 1, ease: 'sine.inOut' },
    1.6
  )

  // back to the image — and the baby beams, arms up
  tl.to(p('baby', 'head'), { rotation: 0, duration: 0.2 }, 1.95)
  tl.to(p('baby', 'eyes'), { x: 5, y: 0, duration: 0.15 }, 1.95)
  tl.to(p('baby', 'face'), { opacity: 0, duration: 0.12 }, 2.05)
  tl.to(p('baby', 'face-alt'), { opacity: 1, duration: 0.12 }, 2.05)
  turn(p('baby', 'arm-l'), 2.05, 150, 0.3, 'back.out(1.8)')
  turn(p('baby', 'arm-r'), 2.05, -150, 0.3, 'back.out(1.8)')
  tl.to(
    p('baby', 'pose'),
    { y: -8, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    2.1
  )
}
</script>
