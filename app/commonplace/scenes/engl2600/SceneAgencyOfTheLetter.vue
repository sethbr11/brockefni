<!--
  Lacan, The Agency of the Letter — his metonymy example, "thirty sails". Only sails show above the
  horizon: thirty small white triangles on an empty sea. They come on, growing as they near, and
  under each sail a hull comes up out of the water: thirty ships. The part stood in for the whole.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1290, 190]" />

    <KitPlace v-for="s in ships" :key="s.i" :part="`ship-${s.i}`" :x="s.x0" :y="541">
      <g data-part="hull" :opacity="0">
        <path
          d="M -70 -22 L 74 -22 C 68 -4 52 8 30 8 L -40 8 C -58 8 -68 -6 -70 -22 Z"
          :fill="c(s.hull)"
        />
        <path d="M -70 -22 L 74 -22 L 73 -16 L -69 -16 Z" :fill="c('ink')" opacity="0.2" />
      </g>
      <rect x="-3" y="-182" width="6" height="162" :fill="c('wood-2')" />
      <path d="M 6 -176 C 14 -130 40 -76 62 -30 L 6 -30 Z" :fill="c('highlight')" />
      <path d="M 6 -176 C 14 -130 40 -76 62 -30 L 40 -30 C 36 -80 20 -130 6 -176 Z" :fill="c('ink')" opacity="0.1" />
      <path d="M -6 -150 C -20 -110 -40 -70 -58 -30 L -6 -30 Z" :fill="c('paper')" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const hulls = ['wood', 'wood-2', 'cloth-a', 'wood-3', 'cloth-b']
/** three ranks of ships: far (12), middle (10), near (8) */
const ranks = [
  { n: 12, y: 562, s: 0.42, x: [120, 1480] },
  { n: 10, y: 592, s: 0.62, x: [90, 1510] },
  { n: 8, y: 622, s: 0.82, x: [150, 1450] },
]
let k = 0
const ships = ranks.flatMap((r, ri) =>
  Array.from({ length: r.n }, (_, j) => {
    const i = k++
    const x1 = r.x[0] + ((r.x[1] - r.x[0]) * (j + 0.5)) / r.n + (((i * 37) % 23) - 11)
    return {
      i,
      rank: ri,
      x0: 800 + (x1 - 800) * 0.34,
      x1,
      y1: r.y + (((i * 13) % 9) - 4),
      s1: r.s * (0.92 + ((i * 7) % 5) * 0.04),
      hull: hulls[i % hulls.length],
    }
  })
)

function build({ tl, p, establish }: SceneApi) {
  establish()
  for (const s of ships) {
    tl.set(p(`ship-${s.i}`), { scale: 0.18 }, 0)
    const at = 0.3 + s.rank * 0.18 + (s.i % 4) * 0.07
    // the sail comes on and grows
    tl.to(
      p(`ship-${s.i}`),
      { x: s.x1, y: s.y1, scale: s.s1, duration: 1.55, ease: 'power2.out' },
      at
    )
    // the hull rises out of the sea beneath it
    tl.to(p(`ship-${s.i}`, 'hull'), { opacity: 1, duration: 0.4, ease: 'power1.out' }, at + 0.95)
  }
}
</script>
