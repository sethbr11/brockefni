<!--
  Moi, "I am not a woman writer" — a writer in a 2000s study, and two people each holding up a
  big picture frame to her: one frames a gown, the other a quill, as if she has to step into
  one or the other. She looks from one to the other, then walks out between them to the front,
  quill in hand, still entirely herself.
-->
<template>
  <SceneStage :build="build">
    <!-- the room: plain wall, shelves, a window, a desk with a laptop and a lamp -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <rect y="0" width="1600" height="900" :fill="c('ink')" opacity="0.04" />
    <rect y="760" width="1600" height="140" :fill="c('wood')" />
    <rect y="752" width="1600" height="14" :fill="c('paper-2')" />
    <rect y="766" width="1600" height="134" :fill="c('wood-3')" opacity="0.5" />

    <!-- window -->
    <rect x="660" y="120" width="280" height="360" :fill="c('wood-3')" />
    <rect x="674" y="134" width="252" height="332" :fill="c('sky')" />
    <path d="M 674 340 C 740 310 820 336 926 316 L 926 466 L 674 466 Z" :fill="c('far')" />
    <path d="M 800 134 L 800 466 M 674 300 L 926 300" :stroke="c('wood-3')" stroke-width="8" />

    <!-- bookshelves either side of the window -->
    <g v-for="sx in [70, 1240]" :key="sx">
      <rect :x="sx" y="130" width="290" height="620" :fill="c('wood-2')" />
      <rect :x="sx + 12" y="142" width="266" height="596" :fill="c('wood-3')" />
      <g v-for="r in 4" :key="r">
        <rect :x="sx + 12" :y="142 + r * 148 - 12" width="266" height="12" :fill="c('wood-2')" />
        <rect
          v-for="(b, i) in books(sx + r)"
          :key="i"
          :x="b.x + sx + 18"
          :y="142 + r * 148 - 12 - b.h"
          :width="b.w"
          :height="b.h"
          :fill="c(b.col)"
        />
      </g>
      <rect :x="sx + 12" y="142" width="266" height="12" :fill="c('wood-2')" />
    </g>

    <!-- desk, laptop, lamp, a mug -->
    <rect x="1000" y="600" width="230" height="16" :fill="c('wood-2')" />
    <rect x="1010" y="616" width="14" height="136" :fill="c('wood-2')" />
    <rect x="1206" y="616" width="14" height="136" :fill="c('wood-2')" />
    <path d="M 1050 600 L 1070 556 L 1150 556 L 1166 600 Z" :fill="c('metal')" />
    <rect x="1058" y="562" width="100" height="34" :fill="c('sky-2')" />
    <Lamp kind="table" :x="1190" :y="600" :scale="1.1" />
    <rect x="1020" y="580" width="24" height="20" rx="3" :fill="c('cloth-a')" />

    <!-- the two who hold the frames up -->
    <g data-part="holder-l-wrap">
      <Figure
        part="holder-l"
        :x="360"
        :y="768"
        body="suit"
        robe="metal-2"
        legs="metal-2"
        trim="cloth-b"
        hair="short"
        hair-color="hair"
        :arm-r="-50"
        mood="neutral"
      />
    </g>
    <Figure
      part="holder-r"
      :x="1240"
      :y="768"
      body="dress"
      robe="cloth-d"
      skirt="cloth-d"
      skin="skin-3"
      skin2="skin-3-shade"
      hair="long"
      hair-color="ink"
      :arm-l="50"
      mood="neutral"
    />

    <!-- gown frame (left) -->
    <KitPlace part="frame-l" :x="570" :y="756">
      <rect x="-130" y="-470" width="260" height="470" :fill="c('gold-2')" />
      <rect x="-114" y="-454" width="228" height="438" :fill="c('paper-2')" />
      <!-- a long gown on a form -->
      <path d="M 0 -380 L 0 -346" :stroke="c('wood-2')" stroke-width="8" />
      <path
        d="M -34 -340 C -30 -352 -12 -358 0 -358 C 12 -358 30 -352 34 -340 L 26 -270 L -26 -270 Z"
        :fill="c('cloth-d')"
      />
      <path
        d="M -26 -272 L 26 -272 C 56 -190 96 -90 104 -34 L -104 -34 C -96 -90 -56 -190 -26 -272 Z"
        :fill="c('cloth-d')"
      />
      <path d="M -28 -276 L 28 -276 L 26 -262 L -26 -262 Z" :fill="c('gold')" />
      <path d="M 10 -270 C 36 -190 70 -100 84 -34 L 104 -34 C 96 -90 56 -190 26 -272 Z" :fill="c('ink')" opacity="0.14" />
      <rect x="-118" y="0" width="22" height="10" :fill="c('wood-2')" />
      <rect x="96" y="0" width="22" height="10" :fill="c('wood-2')" />
    </KitPlace>

    <!-- quill frame (right) -->
    <KitPlace part="frame-r" :x="1030" :y="756">
      <rect x="-130" y="-470" width="260" height="470" :fill="c('gold-2')" />
      <rect x="-114" y="-454" width="228" height="438" :fill="c('paper-2')" />
      <Quill :x="-56" :y="-60" :scale="1.0" />
      <rect x="-118" y="0" width="22" height="10" :fill="c('wood-2')" />
      <rect x="96" y="0" width="22" height="10" :fill="c('wood-2')" />
    </KitPlace>

    <!-- the writer, between the frames -->
    <Figure
      part="writer"
      :x="800"
      :y="740"
      :scale="0.86"
      body="dress"
      robe="cloth-b"
      skirt="cloth-c"
      skin="skin-2"
      skin2="skin-2"
      hair="long"
      hair-color="hair"
      :look="0"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <Quill part="held-quill" :x="0" :y="0" :scale="0.6" :rotate="-14" />
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, Lamp, Quill, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const cols = ['cloth-a', 'cloth-b', 'green-3', 'gold', 'cloth-d', 'cloth-c', 'brick']
function books(seed: number) {
  const out: { x: number; w: number; h: number; col: string }[] = []
  let x = 0
  let n = seed * 7
  while (x < 236) {
    n = (n * 31 + 17) % 97
    const w = 16 + (n % 3) * 6
    out.push({ x, w, h: 82 + (n % 5) * 8, col: cols[n % cols.length] })
    x += w + 2
  }
  return out
}

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()
  tl.set(p('writer', 'hand-r'), { opacity: 1 }, 0)
  tl.set(p('held-quill'), { opacity: 0, scale: 0.4 }, 0)

  // the frames are brought up to her, each from its side
  tl.from(p('frame-l'), { x: 330, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.25)
  tl.from(p('frame-r'), { x: 1270, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.25)

  // she looks from one to the other
  tl.to(p('writer', 'eyes'), { x: -8, duration: 0.2 }, 0.85)
  turn(p('writer', 'head'), 0.85, -8, 0.25)
  tl.to(p('writer', 'eyes'), { x: 8, duration: 0.2 }, 1.3)
  turn(p('writer', 'head'), 1.3, 8, 0.25)
  tl.to(p('writer', 'eyes'), { x: 0, duration: 0.15 }, 1.75)
  turn(p('writer', 'head'), 1.75, 0, 0.2)

  // she steps out between them, to the front, quill in hand
  tl.to(p('writer'), { y: 772, scale: 1.18, duration: 0.7, ease: 'power2.inOut' }, 1.75)
  tl.to(p('writer', 'pose'), { y: -12, duration: 0.17, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 1.75)
  tl.to(p('held-quill'), { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, 2.1)
  turn(p('writer', 'arm-r'), 2.1, -40, 0.35, 'back.out(1.6)')
  tl.to(p('writer', 'face'), { opacity: 0, duration: 0.15 }, 2.2)
  tl.to(p('writer', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.2)
  blink('writer', 2.5)
}
</script>
