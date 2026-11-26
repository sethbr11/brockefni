<!--
  Gilbert & Gubar, "Infection in the Sentence" (The Madwoman in the Attic) — a 19th-century woman
  writer at her desk under a salon wall of male authors' portraits. The portraits lean in and stare;
  her pen hesitates over the blank sheet. She takes down the one small portrait of a woman writer
  and props it on her desk: the great portraits dim and swing back, and her pen starts to move.
  The anxiety of authorship, and the need for a female precursor.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parlor" time="day" wall="green-4" parlor-window="none" />

    <!-- the wall of great men -->
    <g transform="translate(30 6) scale(0.85)">
    <KitPlace
      v-for="(f, i) in frames"
      :key="i"
      :part="`portrait-${i}`"
      :x="f.x"
      :y="f.y"
    >
      <path
        :d="`M ${-f.w / 3} 22 L 0 0 L ${f.w / 3} 22`"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.45"
      />
      <circle r="5" :fill="c('gold-2')" />
      <rect
        :x="-f.w / 2 - 14"
        y="20"
        :width="f.w + 28"
        :height="f.h + 28"
        rx="4"
        :fill="c('gold-2')"
      />
      <rect
        :x="-f.w / 2 - 6"
        y="28"
        :width="f.w + 12"
        :height="f.h + 12"
        :fill="c('gold')"
      />
      <clipPath :id="`ins-canvas-${i}`">
        <rect :x="-f.w / 2" y="34" :width="f.w" :height="f.h" />
      </clipPath>
      <g :clip-path="`url(#ins-canvas-${i})`">
        <rect :x="-f.w / 2" y="34" :width="f.w" :height="f.h" :fill="c(f.bg)" />
        <Figure
          :part="`author-${i}`"
          :x="0"
          :y="34 + f.h * 0.4 + 262 * f.s"
          :scale="f.s"
          body="coat"
          :robe="f.coat"
          trim="ink"
          legs="ink"
          :hair="f.hair"
          :hair-color="f.hc"
          :beard="f.beard"
          :beard-color="f.hc"
          :arms="false"
          mood="stern"
        />
        <rect
          :x="-f.w / 2"
          y="34"
          :width="f.w"
          :height="f.h"
          :fill="c('ink')"
          opacity="0"
          class="ins-dim"
        />
      </g>
    </KitPlace>
    </g>

    <!-- her corner, drawn large: scaled about the right edge of the floor line -->
    <g transform="translate(1600 800) scale(1.4) translate(-1600 -800)">
    <!-- the one small portrait of a woman writer -->
    <KitPlace part="precursor" :x="1232" :y="490">
      <g data-part="precursor-halo" opacity="0">
        <circle r="78" :fill="c('glow')" opacity="0.3" />
        <circle r="62" :fill="c('glow')" opacity="0.35" />
      </g>
      <!-- the little easel back it stands on, once it is on the desk -->
      <path
        data-part="precursor-strut"
        d="M 8 20 L 28 54"
        :stroke="c('wood-3')"
        stroke-width="5"
        opacity="0"
      />
      <ellipse rx="42" ry="54" :fill="c('gold-2')" />
      <ellipse rx="36" ry="48" :fill="c('gold')" />
      <clipPath id="ins-precursor">
        <ellipse rx="31" ry="43" />
      </clipPath>
      <g clip-path="url(#ins-precursor)">
        <ellipse rx="31" ry="43" :fill="c('pink')" />
        <Figure
          :x="0"
          :y="78"
          :scale="0.32"
          robe="cloth-d"
          hair="long"
          hair-color="hair"
          :arms="false"
          mood="happy"
        />
      </g>
    </KitPlace>

    <!-- her chair back, behind her -->
    <rect x="1262" y="560" width="14" height="150" rx="5" :fill="c('wood')" />
    <rect x="1384" y="560" width="14" height="150" rx="5" :fill="c('wood')" />
    <rect x="1262" y="556" width="136" height="18" rx="8" :fill="c('wood')" />

    <!-- the writer -->
    <Figure
      part="writer"
      :x="1330"
      :y="800"
      :scale="0.9"
      robe="cloth-b"
      hair="long"
      hair-color="hair"
      :arm-r="-62"
      :look="0.5"
      :tilt="5"
      mood="sad"
      mood-to="happy"
    >
      <template #hand-r>
        <!-- held upright over the sheet: cancel the arm's angle, nib just below the fist -->
        <g transform="rotate(62)"><Quill :y="22" :rotate="-20" :scale="0.45" /></g>
      </template>
    </Figure>

    <!-- her writing desk -->
    <g>
      <path d="M 1150 668 L 1520 668 L 1534 700 L 1136 700 Z" :fill="c('wood-2')" />
      <rect x="1136" y="700" width="398" height="44" :fill="c('wood')" />
      <rect x="1136" y="700" width="398" height="44" :fill="c('ink')" opacity="0.12" />
      <rect x="1290" y="712" width="90" height="20" rx="4" :fill="c('wood-2')" />
      <circle cx="1335" cy="722" r="4" :fill="c('gold')" />
      <rect x="1146" y="744" width="16" height="74" :fill="c('wood')" />
      <rect x="1508" y="744" width="16" height="74" :fill="c('wood')" />
      <rect x="1146" y="744" width="16" height="74" :fill="c('ink')" opacity="0.12" />
      <rect x="1508" y="744" width="16" height="74" :fill="c('ink')" opacity="0.12" />
    </g>
    <!-- the sheet, the inkwell, books, the lamp -->
    <path d="M 1392 674 L 1484 674 L 1494 694 L 1384 694 Z" :fill="c('paper')" />
    <g fill="none" :stroke="c('paper-ink')" stroke-width="2.4" stroke-linecap="round">
      <path
        v-for="(d, i) in script"
        :key="i"
        :data-part="`line-${i}`"
        :d="d"
        pathLength="1"
      />
    </g>
    <g transform="translate(1366 684)">
      <path d="M -12 0 L -9 -16 L 9 -16 L 12 0 Z" :fill="c('ink')" />
      <rect x="-5" y="-20" width="10" height="5" :fill="c('ink')" />
    </g>
    <Lamp kind="table" :x="1506" :y="684" :scale="0.6" :on="false" />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  Lamp,  Quill,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** salon hang: nail position, canvas size, sitter */
const frames = [
  { x: 210, y: 46, w: 170, h: 220, s: 0.8, coat: 'ink', hair: 'short', hc: 'hair', beard: true, bg: 'stone-2' },
  { x: 450, y: 34, w: 190, h: 240, s: 0.88, coat: 'cloth-a', hair: 'bald', hc: 'stone', beard: 'long', bg: 'wood-3' },
  { x: 690, y: 46, w: 170, h: 220, s: 0.8, coat: 'ink', hair: 'short', hc: 'wood-3', beard: false, bg: 'stone' },
  { x: 930, y: 34, w: 190, h: 240, s: 0.88, coat: 'cloth-b', hair: 'short', hc: 'stone-3', beard: 'long', bg: 'stone-2' },
  { x: 330, y: 318, w: 150, h: 180, s: 0.7, coat: 'green-3', hair: 'short', hc: 'hair', beard: false, bg: 'wood-3' },
  { x: 570, y: 318, w: 150, h: 180, s: 0.7, coat: 'ink', hair: 'bald', hc: 'stone-3', beard: true, bg: 'stone' },
  { x: 810, y: 318, w: 150, h: 180, s: 0.7, coat: 'cloth-d', hair: 'short', hc: 'hair', beard: true, bg: 'stone-2' },
  { x: 1050, y: 318, w: 150, h: 180, s: 0.7, coat: 'ink', hair: 'short', hc: 'wood-3', beard: 'long', bg: 'wood-3' },
] as const

/** her handwriting: squiggles, never letters */
const script = [
  'M 1398 679 q 4 -3 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0',
  'M 1396 684 q 4 -3 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0',
  'M 1394 689 q 4 -3 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0',
]

function build({ tl, p, establish, turn, blink }: SceneApi) {
  script.forEach((_, i) =>
    tl.set(p(`line-${i}`), { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
  )
  establish()

  // the great men lean in and stare down at her
  frames.forEach((f, i) => {
    const at = 0.2 + i * 0.04
    tl.to(
      p(`portrait-${i}`),
      { rotation: -7, scale: 1.06, duration: 0.5, ease: 'power2.out' },
      at
    )
    tl.to(p(`author-${i}`, 'eyes'), { x: 8, y: 3, duration: 0.3 }, at + 0.1)
  })

  // her pen hovers and hesitates
  tl.to(
    p('writer', 'arm-r'),
    { rotation: -66, duration: 0.1, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0.35
  )
  tl.to(p('writer', 'head'), { rotation: -4, duration: 0.3 }, 0.5)
  tl.to(p('writer', 'eyes'), { x: -8, y: -6, duration: 0.25 }, 0.55)

  // she reaches up and takes down the small portrait of a woman writer…
  turn(p('writer', 'arm-l'), 0.85, 160, 0.35, 'power2.out')
  tl.to(p('writer', 'pose'), { rotation: -4, duration: 0.35 }, 0.85)
  tl.to(
    p('precursor'),
    { x: 1208, y: 616, duration: 0.45, ease: 'power2.inOut' },
    1.2
  )
  turn(p('writer', 'arm-l'), 1.2, 62, 0.45, 'power2.inOut')
  tl.to(p('writer', 'pose'), { rotation: 0, duration: 0.4 }, 1.25)
  tl.to(p('writer', 'eyes'), { x: -6, y: 6, duration: 0.25 }, 1.2)
  // …and props it on her desk, where it glows
  tl.set(p('precursor-strut'), { opacity: 1 }, 1.62)
  tl.to(p('precursor'), { scale: 1.04, y: 612, duration: 0.25, ease: 'back.out(2)' }, 1.62)
  tl.to(p('precursor-halo'), { opacity: 1, duration: 0.35 }, 1.62)
  turn(p('writer', 'arm-l'), 1.7, 8, 0.3)

  // the great portraits dim and swing back to the wall
  frames.forEach((_, i) => {
    const at = 1.7 + i * 0.03
    tl.to(
      p(`portrait-${i}`),
      { rotation: 0, scale: 1, duration: 0.45, ease: 'power2.inOut' },
      at
    )
    tl.to(`${p(`portrait-${i}`)} .ins-dim`, { opacity: 0.45, duration: 0.4 }, at)
    tl.to(p(`author-${i}`, 'eyes'), { x: 0, y: 0, duration: 0.3 }, at)
  })

  // and her pen starts to move
  tl.to(p('writer', 'face'), { opacity: 0, duration: 0.15 }, 1.8)
  tl.to(p('writer', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.8)
  tl.to(p('writer', 'eyes'), { x: 6, y: 8, duration: 0.2 }, 1.85)
  tl.to(p('writer', 'head'), { rotation: 4, duration: 0.3 }, 1.85)
  blink('writer', 1.75)
  tl.to(
    p('writer', 'arm-r'),
    { rotation: -56, duration: 0.09, yoyo: true, repeat: 7, ease: 'sine.inOut' },
    1.95
  )
  script.forEach((_, i) =>
    tl.to(
      p(`line-${i}`),
      { strokeDashoffset: 0, duration: 0.3, ease: 'none' },
      1.95 + i * 0.25
    )
  )
}
</script>
