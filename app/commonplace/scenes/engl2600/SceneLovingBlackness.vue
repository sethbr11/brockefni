<!--
  Loving Blackness as Political Resistance (bell hooks) — a bright 1990s American living room. A girl
  watches television; the ads show nobody who looks like her. She clicks it off, turns to the wall
  mirror, and her reflection smiles back at her; then the empty frames over the sofa fill with
  family photographs. (The girl in the glass is the same Figure, part "girl", flipped, so every
  move is mirrored.)
-->
<template>
  <SceneStage :build="build">
    <!-- warm walls, a sunlit wedge, carpet -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <path d="M 0 0 L 520 0 L 880 720 L 0 720 Z" :fill="c('glow')" opacity="0.18" />
    <rect y="700" width="1600" height="200" :fill="c('wood-3')" />
    <rect y="692" width="1600" height="14" :fill="c('highlight')" />
    <ellipse cx="760" cy="790" rx="560" ry="70" :fill="c('cloth-a')" opacity="0.55" />
    <ellipse cx="760" cy="790" rx="500" ry="52" fill="none" :stroke="c('gold')" stroke-width="6" opacity="0.6" />

    <!-- the TV cabinet, the set, the VCR -->
    <rect x="110" y="520" width="320" height="190" rx="6" :fill="c('wood-2')" />
    <rect x="130" y="610" width="280" height="84" rx="4" :fill="c('wood')" />
    <rect x="160" y="540" width="220" height="44" rx="4" :fill="c('ink')" />
    <rect x="300" y="556" width="56" height="10" rx="3" :fill="c('metal-2')" />
    <circle cx="180" cy="562" r="4" :fill="c('green-2')" />
    <rect x="140" y="318" width="260" height="202" rx="22" :fill="c('stone-2')" />
    <rect x="140" y="318" width="260" height="202" rx="22" :fill="c('ink')" opacity="0.25" />
    <rect x="160" y="336" width="180" height="166" rx="26" :fill="c('ink')" />
    <clipPath id="loving-screen"><rect x="168" y="344" width="164" height="150" rx="22" /></clipPath>
    <g clip-path="url(#loving-screen)">
      <g data-part="picture" transform="translate(250 419)">
        <g data-part="picture-in" data-pivot>
          <!-- ad 1: a pale woman with yellow hair shows off a bottle -->
          <g data-part="ad-1">
            <rect x="-90" y="-80" width="180" height="160" :fill="c('pink')" />
            <path d="M -60 80 C -60 30 -30 14 -8 14 C 14 14 44 30 44 80 Z" :fill="c('highlight')" />
            <path d="M -48 -10 C -50 -60 30 -60 28 -10 L 30 30 L -50 30 Z" :fill="c('gold')" />
            <circle cx="-10" cy="-14" r="30" :fill="c('skin')" />
            <path d="M -40 -22 C -36 -54 16 -54 20 -22 C 4 -34 -24 -34 -40 -22 Z" :fill="c('gold')" />
            <circle cx="-20" cy="-16" r="3" :fill="c('ink')" />
            <circle cx="0" cy="-16" r="3" :fill="c('ink')" />
            <path d="M -20 -2 Q -10 6 0 -2" fill="none" :stroke="c('ink')" stroke-width="3" />
            <rect x="46" y="-20" width="26" height="56" rx="8" :fill="c('cloth-b')" />
            <rect x="52" y="-32" width="14" height="14" :fill="c('highlight')" />
          </g>
          <!-- ad 2: a pale, fair-haired family -->
          <g data-part="ad-2" opacity="0">
            <rect x="-90" y="-80" width="180" height="160" :fill="c('sky')" />
            <rect x="-90" y="40" width="180" height="40" :fill="c('green-2')" />
            <g v-for="(f, i) in AD_FAMILY" :key="i" :transform="`translate(${f[0]} ${f[1]}) scale(${f[2]})`">
              <path d="M -26 70 C -26 36 -14 26 0 26 C 14 26 26 36 26 70 Z" :fill="c(f[3])" />
              <circle cx="0" cy="0" r="20" :fill="c('skin')" />
              <path d="M -21 -2 C -20 -28 20 -28 21 -2 C 10 -12 -10 -12 -21 -2 Z" :fill="c('gold')" />
              <path d="M -7 7 Q 0 12 7 7" fill="none" :stroke="c('ink')" stroke-width="2.5" />
            </g>
          </g>
          <rect x="-90" y="-80" width="180" height="160" :fill="c('highlight')" opacity="0.08" />
        </g>
      </g>
      <rect data-part="off-line" x="168" y="417" width="164" height="4" :fill="c('highlight')" opacity="0" />
    </g>
    <path d="M 178 350 Q 200 344 214 352" fill="none" :stroke="c('highlight')" stroke-width="5" opacity="0.35" />
    <circle cx="370" cy="372" r="11" :fill="c('stone')" />
    <circle cx="370" cy="406" r="11" :fill="c('stone')" />
    <g :fill="c('ink')" opacity="0.5">
      <rect x="356" y="440" width="28" height="4" />
      <rect x="356" y="452" width="28" height="4" />
      <rect x="356" y="464" width="28" height="4" />
    </g>
    <!-- a plant on the cabinet -->
    <path d="M 404 520 L 412 470 L 448 470 L 456 520 Z" :fill="c('brick')" />
    <g :fill="c('green-2')">
      <ellipse cx="420" cy="440" rx="14" ry="36" transform="rotate(-20 420 440)" />
      <ellipse cx="444" cy="436" rx="14" ry="38" transform="rotate(18 444 436)" />
      <ellipse cx="432" cy="424" rx="12" ry="40" />
    </g>

    <!-- the sofa with its crocheted throw, under the frames -->
    <rect x="1090" y="470" width="440" height="150" rx="40" :fill="c('cloth-b')" />
    <rect x="1070" y="560" width="480" height="110" rx="30" :fill="c('cloth-b')" />
    <rect x="1070" y="560" width="480" height="110" rx="30" :fill="c('ink')" opacity="0.15" />
    <rect x="1050" y="520" width="70" height="170" rx="30" :fill="c('cloth-b')" />
    <rect x="1500" y="520" width="70" height="170" rx="30" :fill="c('cloth-b')" />
    <path d="M 1350 480 L 1450 480 L 1460 610 L 1340 610 Z" :fill="c('gold')" />
    <path d="M 1350 510 L 1455 510 M 1346 545 L 1458 545 M 1343 580 L 1459 580" :stroke="c('cloth-a')" stroke-width="8" />
    <rect x="1080" y="670" width="16" height="30" :fill="c('wood-2')" />
    <rect x="1524" y="670" width="16" height="30" :fill="c('wood-2')" />

    <!-- the frames: empty at first, then the family -->
    <g v-for="(f, i) in FRAMES" :key="`fr${i}`">
      <rect :x="f.x - 12" :y="f.y - 12" :width="f.w + 24" :height="f.h + 24" rx="4" :fill="c(f.frame)" />
      <rect :x="f.x" :y="f.y" :width="f.w" :height="f.h" :fill="c('paper-2')" />
      <clipPath :id="`loving-photo-${i}`"><rect :x="f.x" :y="f.y" :width="f.w" :height="f.h" /></clipPath>
      <g :data-part="`photo-${i}`" opacity="0" :clip-path="`url(#loving-photo-${i})`">
        <rect :x="f.x" :y="f.y" :width="f.w" :height="f.h" :fill="c(f.bg)" />
        <g v-for="(m, j) in f.people" :key="j" :transform="`translate(${f.x + m[0]} ${f.y + m[1]}) scale(${m[2]})`">
          <path d="M -30 80 C -30 40 -16 28 0 28 C 16 28 30 40 30 80 Z" :fill="c(m[5])" />
          <circle cx="0" cy="0" r="22" :fill="c(m[3])" />
          <path d="M -23 -2 C -24 -32 24 -32 23 -2 C 14 -16 -14 -16 -23 -2 Z" :fill="c(m[4])" />
          <circle cx="-7" cy="0" r="2.5" :fill="c('ink')" />
          <circle cx="7" cy="0" r="2.5" :fill="c('ink')" />
          <path d="M -7 9 Q 0 15 7 9" fill="none" :stroke="c('ink')" stroke-width="2.5" />
        </g>
      </g>
    </g>

    <!-- the wall mirror; the girl in it -->
    <Mirror part="glass-wall" kind="wall" :x="930" :y="450" frame="wood-3">
      <rect x="-110" y="-140" width="220" height="280" :fill="c('paper')" opacity="0.7" />
      <rect x="40" y="-140" width="70" height="280" :fill="c('glow')" opacity="0.25" />
      <Figure v-bind="GIRL" part="girl" :x="14" :y="290" :scale="1.45" flip />
    </Mirror>

    <!-- the girl, remote in hand -->
    <Figure v-bind="GIRL" part="girl" :x="640" :y="738" :scale="1.45">
      <template #hand-l>
        <g transform="rotate(180)">
          <rect x="-9" y="-6" width="18" height="44" rx="5" :fill="c('ink')" />
          <circle cx="0" cy="30" r="3.5" :fill="c('red')" />
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, Mirror, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const GIRL = {
  age: 'child',
  body: 'dress',
  robe: 'cloth-d',
  skirt: 'cloth-b',
  skin: 'skin-3',
  skin2: 'skin-3-shade',
  legs: 'skin-3',
  hair: 'long',
  hairColor: 'ink',
  look: -0.8,
  armL: 70,
  mood: 'neutral',
  moodTo: 'happy',
} as const

/** the family in the TV ad: [x, y, scale, shirt] */
const AD_FAMILY: [number, number, number, string][] = [
  [-46, -20, 1, 'cloth-b'],
  [10, -26, 1.05, 'cloth-a'],
  [56, 4, 0.75, 'green-3'],
]

type Person = [number, number, number, string, string, string]
/** each frame on the wall, and the people in its photograph: [x, y, scale, skin, hair, clothes] */
const FRAMES: { x: number; y: number; w: number; h: number; frame: string; bg: string; people: Person[] }[] = [
  {
    x: 1110, y: 150, w: 120, h: 150, frame: 'gold-2', bg: 'sky',
    people: [[40, 64, 0.9, 'skin-4', 'metal', 'cloth-c'], [84, 68, 0.85, 'skin-3', 'metal', 'cloth-d']],
  },
  {
    x: 1272, y: 130, w: 150, h: 110, frame: 'wood-2', bg: 'cloth-c',
    people: [[38, 50, 0.7, 'skin-3', 'ink', 'cloth-b'], [76, 46, 0.75, 'skin-4', 'ink', 'cloth-a'], [114, 62, 0.55, 'skin-3', 'ink', 'gold']],
  },
  {
    x: 1462, y: 160, w: 100, h: 130, frame: 'gold-2', bg: 'green-2',
    people: [[50, 60, 0.95, 'skin-4', 'ink', 'highlight']],
  },
  {
    x: 1150, y: 340, w: 130, h: 90, frame: 'wood-2', bg: 'pink',
    people: [[44, 40, 0.6, 'skin-4', 'ink', 'cloth-b'], [86, 44, 0.55, 'skin-3', 'ink', 'red']],
  },
  {
    x: 1322, y: 290, w: 100, h: 120, frame: 'gold-2', bg: 'cloth-b',
    people: [[50, 56, 0.85, 'skin-3', 'hair', 'gold']],
  },
  {
    x: 1462, y: 340, w: 100, h: 90, frame: 'wood-2', bg: 'glow',
    people: [[50, 44, 0.65, 'skin-4', 'ink', 'cloth-a']],
  },
]

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()
  tl.set([p('girl', 'eyes'), p('girl', 'face'), p('girl', 'face-alt')].join(', '), { x: 0 }, 0)
  blink('girl', 0.3)

  // the ads: one pale, fair-haired picture after another
  tl.set(p('ad-1'), { opacity: 0 }, 0.5)
  tl.set(p('ad-2'), { opacity: 1 }, 0.5)
  tl.fromTo(p('picture-in'), { scale: 1.08 }, { scale: 1, duration: 0.4, ease: 'power1.out' }, 0.5)

  // click: off. The picture collapses to a line and goes out
  turn(p('girl', 'arm-l'), 0.9, 80, 0.08)
  turn(p('girl', 'arm-l'), 0.98, 70, 0.1)
  tl.to(p('picture-in'), { scaleY: 0.02, duration: 0.1, ease: 'power2.in' }, 1.0)
  tl.set(p('off-line'), { opacity: 1 }, 1.08)
  tl.set(p('picture'), { opacity: 0 }, 1.1)
  tl.to(p('off-line'), { scaleX: 0, transformOrigin: '50% 50%', opacity: 0, duration: 0.14 }, 1.1)

  // she turns to the mirror, and the girl there looks back
  turn(p('girl', 'arm-l'), 1.2, 0, 0.25)
  tl.to(
    [p('girl', 'eyes'), p('girl', 'face'), p('girl', 'face-alt')].join(', '),
    { x: 16, duration: 0.2 },
    1.25
  )
  tl.fromTo(
    p('glass-wall', 'sheen'),
    { x: -160 },
    { x: 60, duration: 0.5, ease: 'power2.inOut' },
    1.3
  )
  // …and they smile at each other
  tl.to(p('girl', 'face'), { opacity: 0, duration: 0.15 }, 1.5)
  tl.to(p('girl', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.5)
  tl.to(p('girl', 'head'), { rotation: 5, duration: 0.25 }, 1.55)

  // the empty frames fill with the family
  FRAMES.forEach((_, i) => {
    const at = 1.7 + i * 0.12
    tl.to(p(`photo-${i}`), { opacity: 1, duration: 0.25 }, at)
    tl.from(p(`photo-${i}`), { y: 8, duration: 0.3, ease: 'back.out(2)' }, at)
  })
}
</script>
