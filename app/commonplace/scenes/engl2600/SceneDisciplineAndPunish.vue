<!--
  Foucault, Discipline and Punish — Bentham's Panopticon seen from above, as in Reveley's 1791
  plan: a ring of backlit cells, a small silhouette in each, round a central tower. The tower's
  lantern goes dark, yet the inmates straighten up anyway: discipline internalised. Then the
  picture pulls back and the same ring is a schoolroom and a factory floor: the carceral
  continuum. No words, no violence.
-->
<template>
  <SceneStage :build="build">
    <!-- the plan sheet -->
    <rect width="1600" height="900" :fill="c('night')" />
    <g :stroke="c('night-2')" stroke-width="2" opacity="0.7">
      <path v-for="x in 15" :key="`gx${x}`" :d="`M ${x * 100} 0 L ${x * 100} 900`" />
      <path v-for="y in 8" :key="`gy${y}`" :d="`M 0 ${y * 100} L 1600 ${y * 100}`" />
    </g>

    <KitPlace
      v-for="r in rings"
      :key="r.part"
      :part="r.part"
      :x="r.x"
      :y="r.y"
      :scale="r.scale"
    >
      <!-- outer wall, cell floors, partitions -->
      <circle r="272" :fill="c('stone')" />
      <path
        v-for="(cell, i) in cells"
        :key="i"
        :d="cell.d"
        :fill="floor(r.kind)"
        :opacity="r.kind === 'prison' ? 0.92 : 1"
      />
      <!-- the bright backlit windows in the outer wall -->
      <template v-if="r.kind === 'prison'">
        <path
          v-for="(cell, i) in cells"
          :key="`w${i}`"
          :d="cell.window"
          :stroke="c('glow-2')"
          stroke-width="9"
          stroke-linecap="round"
          fill="none"
        />
      </template>
      <path
        v-for="(cell, i) in cells"
        :key="`l${i}`"
        :d="cell.wall"
        :stroke="c('stone-2')"
        stroke-width="8"
      />
      <circle r="250" fill="none" :stroke="c('stone-2')" stroke-width="8" />
      <!-- the inspection gallery, and the tower -->
      <circle r="104" :fill="c('stone-3')" />
      <circle r="104" fill="none" :stroke="c('stone-2')" stroke-width="8" />
      <circle r="82" :fill="c('stone-2')" />
      <circle r="52" :fill="c('ink')" />
      <circle
        :data-part="`lantern-${r.part}`"
        r="46"
        :fill="c('glow')"
      />
      <path
        v-for="a in [0, 90]"
        :key="a"
        :d="`M -46 0 L 46 0`"
        :transform="`rotate(${a})`"
        :stroke="c('stone-2')"
        stroke-width="5"
      />

      <!-- what fills the cells -->
      <template v-if="r.kind === 'prison'">
        <KitPlace
          v-for="(cell, i) in cells"
          :key="`p${i}`"
          :part="`in-${i}`"
          :x="cell.px"
          :y="cell.py"
          :rotate="cell.face"
        >
          <ellipse cx="0" cy="3" rx="18" ry="9" :fill="c('ink')" />
          <circle cx="0" cy="0" r="9" :fill="c('ink')" />
        </KitPlace>
      </template>
      <template v-else>
        <g v-for="(cell, i) in cells" :key="`s${i}`">
          <!-- a desk or a loom bench, facing the centre -->
          <g :transform="`translate(${cell.dx} ${cell.dy}) rotate(${cell.face})`">
            <rect
              x="-30"
              y="-11"
              width="60"
              height="22"
              rx="3"
              :fill="r.kind === 'school' ? c('wood-2') : c('metal-2')"
            />
            <circle
              v-if="r.kind === 'factory'"
              cx="0"
              cy="0"
              r="8"
              :fill="c('gold')"
            />
            <rect
              v-else
              x="-14"
              y="-5"
              width="28"
              height="10"
              :fill="c('paper-2')"
            />
          </g>
          <g :transform="`translate(${cell.px} ${cell.py}) rotate(${cell.face})`">
            <ellipse cx="0" cy="3" rx="18" ry="9" :fill="c('ink')" />
            <circle cx="0" cy="0" r="9" :fill="c('ink')" />
          </g>
        </g>
      </template>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const N = 16
const rad = (d: number) => (d * Math.PI) / 180
const pt = (r: number, a: number) =>
  `${(r * Math.cos(rad(a))).toFixed(1)} ${(r * Math.sin(rad(a))).toFixed(1)}`

const cells = Array.from({ length: N }, (_, i) => {
  const a0 = i * (360 / N) - 90 + 1.2
  const a1 = (i + 1) * (360 / N) - 90 - 1.2
  const am = (a0 + a1) / 2
  const R1 = 106
  const R2 = 250
  return {
    d: `M ${pt(R1, a0)} L ${pt(R2, a0)} A ${R2} ${R2} 0 0 1 ${pt(R2, a1)} L ${pt(R1, a1)} A ${R1} ${R1} 0 0 0 ${pt(R1, a0)} Z`,
    wall: `M ${pt(R1, a0 - 1.2)} L ${pt(R2, a0 - 1.2)}`,
    window: `M ${pt(R2 - 10, a0 + 3)} A ${R2 - 10} ${R2 - 10} 0 0 1 ${pt(R2 - 10, a1 - 3)}`,
    px: +(190 * Math.cos(rad(am))).toFixed(1),
    py: +(190 * Math.sin(rad(am))).toFixed(1),
    dx: +(160 * Math.cos(rad(am))).toFixed(1),
    dy: +(160 * Math.sin(rad(am))).toFixed(1),
    // local "up" (-y) points at the tower
    face: +(am - 90).toFixed(1),
  }
})

const rings = [
  { part: 'ring-a', kind: 'prison', x: 800, y: 308, scale: 1 },
  { part: 'ring-b', kind: 'school', x: 310, y: 330, scale: 1 },
  { part: 'ring-c', kind: 'factory', x: 1290, y: 330, scale: 1 },
]

const floor = (kind: string) =>
  kind === 'prison' ? c('glow') : kind === 'school' ? c('wood') : c('stone-3')

function build({ tl, p, establish }: SceneApi) {
  establish()
  // the other two rings wait off-stage in the design; they appear with the pull-back
  tl.set([p('ring-b'), p('ring-c')], { opacity: 0, scale: 0.3 }, 0)

  // inmates start slouched: turned this way and that, a little smaller
  const slouch = cells.map((_, i) => (i % 2 ? 1 : -1) * (28 + ((i * 17) % 25)))
  cells.forEach((_, i) => {
    tl.set(p(`in-${i}`), { rotation: slouch[i], scale: 0.82 }, 0)
    tl.to(
      p(`in-${i}`),
      { rotation: slouch[i] * 0.7, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 },
      0.05 + (i % 4) * 0.06
    )
  })

  // the tower's lantern goes dark
  tl.to(p('lantern-ring-a'), { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.75)

  // ...and the inmates straighten anyway, every face to the tower
  tl.to(
    cells.map((_, i) => p(`in-${i}`)),
    { rotation: 0, scale: 1.05, duration: 0.4, ease: 'back.out(1.8)', stagger: 0.035 },
    1.15
  )

  // pull back: the same ring is a schoolroom and a factory floor
  tl.to(p('ring-a'), { scale: 0.72, y: 330, duration: 0.6, ease: 'power2.inOut' }, 1.85)
  tl.to(p('lantern-ring-b'), { opacity: 0, duration: 0.01 }, 0)
  tl.to(p('lantern-ring-c'), { opacity: 0, duration: 0.01 }, 0)
  tl.to(p('ring-b'), { opacity: 1, scale: 0.55, duration: 0.5, ease: 'back.out(1.5)' }, 2.1)
  tl.to(p('ring-c'), { opacity: 1, scale: 0.55, duration: 0.5, ease: 'back.out(1.5)' }, 2.2)
}
</script>
