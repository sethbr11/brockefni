<!--
  The Altar — George Herbert's pattern poem on a single parchment page: all sixteen
  inked lines write themselves out in the silhouette of a classical altar (wide top,
  narrow column, wide base), an engraved altar outline traces around the verse, and
  a glowing heart rises atop it ("Made of a heart, and cemented with tears").
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="parchment" />

    <!-- stone/gold altar silhouette framing the shaped verse -->
    <g data-part="altar-body">
      <path :d="ALTAR_PATH" :fill="c('gold')" opacity="0.12" />
    </g>
    <path
      data-part="altar-frame"
      :d="ALTAR_PATH"
      pathLength="1"
      fill="none"
      :stroke="c('period')"
      stroke-width="5"
      stroke-linejoin="round"
      opacity="0.75"
    />

    <!-- the sixteen inked lines of verse, word by word, forming the altar -->
    <KitPlace part="poem" :x="800" :y="POEM_Y">
      <g
        fill="none"
        :stroke="c('paper-ink')"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.86"
      >
        <g
          v-for="(ln, i) in lines"
          :key="i"
          data-part="line"
          :transform="`translate(0 ${(i - 7.5) * LINE_STEP})`"
        >
          <path
            v-for="(w, j) in ln"
            :key="j"
            data-part="word"
            :d="`M ${w[0]} 0 L ${w[1]} 0`"
            pathLength="1"
          />
        </g>
      </g>
    </KitPlace>

    <!-- warm spark where the heart rests upon the altar -->
    <g data-part="spark" data-pivot :transform="`translate(800 ${HEART_Y})`">
      <circle r="105" :fill="c('glow')" opacity="0.32" />
      <circle r="52" :fill="c('glow')" opacity="0.52" />
      <circle r="20" :fill="c('highlight')" />
    </g>

    <KitPlace part="heart" :x="800" :y="HEART_Y" :scale="0.78">
      <circle data-part="aura" r="130" :fill="c('glow')" opacity="0.34" />
      <circle r="86" :fill="c('glow')" opacity="0.4" />
      <path
        d="M 0 52 C -100 -20 -62 -90 0 -44 C 62 -90 100 -20 0 52 Z"
        :fill="c('cloth-a')"
      />
      <path
        d="M -40 -30 C -30 -50 -14 -48 -8 -38"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.7"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, KitPlace, SceneStage, c, type SceneApi } from '../kit'
import { rng } from '../kit/util'

defineProps<{ period: string; title: string; initial?: string }>()

const POEM_Y = 490
const LINE_STEP = 30
const HEART_Y = 188
const GAP = 12

// 16 lines top -> bottom: wide mensa (1-2), cornice (3-4), narrow shaft (5-12), plinth (13-14), wide base (15-16)
const LINE_W = [
  460, 440, 320, 320, 150, 140, 145, 145, 155, 150, 155, 150, 320, 320, 450,
  460,
]

// Engraved classical altar outline hugging the 16 lines
const ALTAR_PATH =
  'M 538 242 L 1062 242 L 1062 308 L 986 308 L 986 368 L 902 368 ' +
  'L 902 612 L 986 612 L 986 672 L 1062 672 L 1062 738 L 538 738 ' +
  'L 538 672 L 614 672 L 614 612 L 698 612 L 698 368 L 614 368 ' +
  'L 614 308 L 538 308 Z'

function lineWords(width: number, seed: number) {
  const r = rng(seed)
  const out: [number, number][] = []
  let x = -width / 2
  while (x < width / 2 - 1) {
    let len = 22 + r() * 44
    if (x + len > width / 2 - 20) len = width / 2 - x
    out.push([x, x + len])
    x += len + GAP
  }
  return out
}

const lines = LINE_W.map((w, i) => lineWords(w, 19 + i * 7))

function build({ tl, p, establish, bob }: SceneApi) {
  const words = p('poem', 'word')
  tl.set(words, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }, 0)
  tl.set(p('altar-frame'), { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
  tl.set(p('altar-body'), { opacity: 0 }, 0)
  tl.set(p('spark'), { scale: 0, opacity: 0 }, 0)
  tl.set(p('heart'), { y: HEART_Y + 46, scale: 0, opacity: 0 }, 0)

  establish()

  // the sixteen lines write themselves top to bottom, forming the altar silhouette
  tl.to(
    words,
    {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 0.07,
      stagger: 0.015,
      ease: 'none',
    },
    0.2
  )

  // the engraved altar border traces itself around the shaped verse
  tl.to(
    p('altar-frame'),
    { strokeDashoffset: 0, duration: 0.85, ease: 'power2.inOut' },
    1.1
  )
  tl.to(
    p('altar-body'),
    { opacity: 1, duration: 0.45, ease: 'power1.out' },
    1.55
  )

  // a warm spark blooms above the altar…
  tl.to(
    p('spark'),
    { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(2.4)' },
    1.75
  )
  tl.to(
    p('spark'),
    { scale: 1.75, opacity: 0, duration: 0.4, ease: 'power2.out' },
    2.03
  )

  // …and the heart rises into place upon it
  tl.to(
    p('heart'),
    {
      y: HEART_Y,
      scale: 0.78,
      opacity: 1,
      duration: 0.6,
      ease: 'back.out(2.0)',
    },
    1.9
  )
  tl.to(
    p('heart', 'aura'),
    {
      scale: 1.22,
      duration: 0.35,
      yoyo: true,
      repeat: 1,
      ease: 'sine.inOut',
    },
    2.45
  )
  bob(p('heart'), 2.5, undefined, 4, 1.8)
}
</script>
