<!--
  Cixous, "The Laugh of the Medusa" — in a Greek colonnade a man creeps toward a marble bust of
  Medusa, eyes averted, watching her only in the polished bronze of his shield. Then he lowers the
  shield and looks at her straight on: nothing turns to stone. She laughs, and her snakes uncurl
  into flowing white ribbons of ink. "You only have to look at the Medusa straight on to see her.
  And she's not deadly. She's beautiful and she's laughing."
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[865, 240]" />

    <!-- the colonnade: stylobate, columns, architrave -->
    <rect x="0" y="690" width="1600" height="210" :fill="c('stone-2')" />
    <rect x="0" y="690" width="1600" height="14" :fill="c('stone')" />
    <path
      d="M 0 760 L 1600 760 M 0 840 L 1600 840"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.1"
    />
    <g v-for="x in columns" :key="x" :transform="`translate(${x} 0)`">
      <rect x="-46" y="672" width="92" height="20" :fill="c('stone')" />
      <rect x="-36" y="150" width="72" height="524" :fill="c('stone-3')" />
      <path
        d="M -18 150 L -18 672 M 0 150 L 0 672 M 18 150 L 18 672"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.1"
      />
      <rect x="-36" y="150" width="20" height="524" :fill="c('ink')" opacity="0.06" />
      <rect x="-50" y="132" width="100" height="20" :fill="c('stone')" />
    </g>
    <rect x="0" y="80" width="1600" height="56" :fill="c('stone-3')" />
    <rect x="0" y="122" width="1600" height="14" :fill="c('stone')" />
    <rect x="0" y="0" width="1600" height="82" :fill="c('stone')" />
    <rect x="0" y="0" width="1600" height="82" :fill="c('ink')" opacity="0.08" />

    <!-- the pedestal -->
    <rect x="1170" y="760" width="180" height="26" :fill="c('stone')" />
    <rect x="1200" y="508" width="120" height="254" :fill="c('stone-3')" />
    <rect x="1200" y="508" width="26" height="254" :fill="c('ink')" opacity="0.07" />
    <rect x="1176" y="492" width="168" height="20" :fill="c('stone')" />

    <!-- Medusa: a draped marble bust -->
    <clipPath id="lom-bust"><rect x="1100" y="200" width="320" height="276" /></clipPath>
    <g clip-path="url(#lom-bust)">
      <Figure
        part="medusa"
        :x="1260"
        :y="600"
        :scale="0.9"
        skin="stone-3"
        skin2="stone-2"
        robe="stone-2"
        hair="long"
        hair-color="stone"
        :arms="false"
        :look="-0.5"
        mood="neutral"
        mood-to="happy"
      />
      <!-- the drape over one shoulder -->
      <path
        d="M 1206 432 C 1240 450 1290 470 1330 476 L 1300 476 C 1262 468 1226 452 1206 440 Z"
        :fill="c('stone-3')"
      />
      <path
        d="M 1300 426 C 1290 446 1282 462 1276 476"
        fill="none"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.15"
      />
    </g>
    <rect x="1196" y="472" width="128" height="22" rx="8" :fill="c('stone')" />

    <!-- her locks: snakes that become ribbons (pivot at the neck, so they turn with her head) -->
    <KitPlace part="locks" :x="1260" :y="420">
      <g
        v-for="(r, i) in ribbons"
        :key="`r${i}`"
        :data-part="`ribbon-${i}`"
        data-pivot
        :transform="`translate(${r.x} ${r.y})`"
        fill="none"
        stroke-linecap="round"
      >
        <path :d="r.d" pathLength="1" :stroke="c('ink')" stroke-width="16" opacity="0.18" />
        <path :d="r.d" pathLength="1" :stroke="c('highlight')" stroke-width="11" />
      </g>
      <g
        v-for="(s, i) in snakes"
        :key="`s${i}`"
        :data-part="`snake-${i}`"
        data-pivot
        :transform="`translate(${s.x} ${s.y})`"
      >
        <path
          :d="s.d"
          fill="none"
          :stroke="c('green-3')"
          stroke-width="12"
          stroke-linecap="round"
        />
        <g :transform="`translate(${s.hx} ${s.hy}) rotate(${s.ha})`">
          <ellipse rx="13" ry="9" :fill="c('green-3')" />
          <circle cx="5" cy="-3" r="2.5" :fill="c('ink')" />
        </g>
      </g>
      <SoundRings
        part="laugh"
        :x="-40"
        :y="-30"
        :direction="-90"
        :spread="90"
        :rings="3"
        :radius="26"
        :width="6"
      />
    </KitPlace>

    <!-- the man, creeping in, eyes on his shield -->
    <Figure
      part="man"
      :x="230"
      :y="790"
      :scale="0.95"
      body="tunic"
      robe="cloth-a"
      trim="cloth-c"
      legs="skin"
      belt="wood-2"
      hair="short"
      hair-color="hair"
      :arm-l="100"
      :arm-r="-20"
      :look="-1"
      :tilt="-8"
      mood="stern"
      :mood-to="['alarmed', 'happy']"
    >
      <template #held-l>
        <g transform="rotate(-100)">
          <Mirror kind="shield" :scale="0.72">
            <!-- what he sees: her face in the bronze -->
            <g transform="translate(0 30) scale(-0.6 0.6)">
              <Figure
                :x="0"
                :y="180"
                :scale="0.9"
                skin="stone-3"
                skin2="stone-2"
                robe="stone-2"
                hair="long"
                hair-color="stone"
                :arms="false"
                mood="neutral"
              />
              <g v-for="(s, i) in snakes" :key="i" :transform="`translate(${s.x} ${s.y})`">
                <path
                  :d="s.d"
                  fill="none"
                  :stroke="c('green-3')"
                  stroke-width="9"
                  stroke-linecap="round"
                />
              </g>
            </g>
          </Mirror>
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  KitPlace,
  Mirror,
  SceneStage,
  SoundRings,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const columns = [90, 400, 710, 1020, 1520]

const r1 = (v: number) => Math.round(v * 10) / 10
/** roots round the crown of her head (locks space: origin at the neck, head centre at 0, -56) */
const angles = [-105, -72, -42, -14, 14, 42, 72, 105]
const roots = angles.map((a) => {
  const rad = (a * Math.PI) / 180
  const d = [Math.sin(rad), -Math.cos(rad)] as const
  const n = [-d[1], d[0]] as const
  return { x: r1(d[0] * 48), y: r1(-56 + d[1] * 48), d, n }
})
/** friendly snakes: a short S-curl ending in a round head */
const snakes = roots.map(({ x, y, d, n }, i) => {
  const s = i % 2 ? 1 : -1
  const P = (a: number, b: number) =>
    `${r1(d[0] * a + n[0] * b * s)} ${r1(d[1] * a + n[1] * b * s)}`
  const tip = [d[0] * 68 + n[0] * 8 * s, d[1] * 68 + n[1] * 8 * s]
  return {
    x,
    y,
    d: `M 0 0 C ${P(22, 22)} ${P(40, -22)} ${P(68, 8)}`,
    hx: r1(tip[0]!),
    hy: r1(tip[1]!),
    ha: r1((Math.atan2(d[1], d[0]) * 180) / Math.PI),
  }
})
/** the same roots, uncurled into long flowing ribbons */
const ribbons = roots.map(({ x, y, d, n }, i) => {
  const s = i % 2 ? 1 : -1
  const P = (a: number, b: number) =>
    `${r1(d[0] * a + n[0] * b * s)} ${r1(d[1] * a + n[1] * b * s)}`
  const L = 170 + (i % 3) * 40
  return {
    x,
    y,
    d: `M 0 0 C ${P(L * 0.25, 34)} ${P(L * 0.45, -34)} ${P(L * 0.6, 0)} S ${P(L * 0.9, 30)} ${P(L, 6)}`,
  }
})

function build({ tl, p, establish, turn, blink, bob, sway, ripple }: SceneApi) {
  ribbons.forEach((_, i) =>
    tl.set(`${p(`ribbon-${i}`)} path`, { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
  )
  tl.set(p('man', 'pose'), { rotation: 7 }, 0)
  establish()
  snakes.forEach((_, i) =>
    sway(p(`snake-${i}`), 0, 1.8, 6, 0.9 + (i % 3) * 0.15)
  )

  // he creeps sideways toward her, watching her only in the shield
  tl.to(p('man'), { x: 700, duration: 1.2, ease: 'power1.inOut' }, 0.1)
  bob(p('man', 'pose'), 0.1, 1.2, 5, 0.3)
  blink('medusa', 0.6)

  // he stops, lowers the shield and turns to look straight at her
  tl.to(p('man', 'pose'), { rotation: 0, duration: 0.3 }, 1.35)
  turn(p('man', 'arm-l'), 1.4, 20, 0.35, 'power2.inOut')
  tl.to(p('man', 'head'), { rotation: 10, duration: 0.3 }, 1.4)
  tl.to(p('man', 'eyes'), { x: 22, duration: 0.25 }, 1.45)
  tl.to(p('man', 'face'), { opacity: 0, duration: 0.12 }, 1.45)
  tl.to(p('man', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.45)
  tl.to(p('medusa', 'eyes'), { x: -8, duration: 0.2 }, 1.55)

  // nothing turns to stone — she laughs
  tl.to(p('medusa', 'face'), { opacity: 0, duration: 0.12 }, 1.75)
  tl.to(p('medusa', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.75)
  tl.to(
    [p('medusa', 'head'), p('locks')].join(', '),
    { rotation: -5, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    1.8
  )
  ripple(p('laugh'), 1.8, { stagger: 0.12, dur: 0.5, grow: 2 })

  // and her snakes uncurl into flowing white ribbons
  snakes.forEach((_, i) => {
    const at = 1.9 + Math.abs(i - 3.5) * 0.03
    tl.to(p(`snake-${i}`), { opacity: 0, scale: 0.6, duration: 0.25 }, at)
    tl.to(
      `${p(`ribbon-${i}`)} path`,
      { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' },
      at
    )
    sway(p(`ribbon-${i}`), 2.5, undefined, 4, 1.1 + (i % 3) * 0.2)
  })

  // he smiles back
  tl.to(p('man', 'face-alt'), { opacity: 0, duration: 0.15 }, 2.1)
  tl.to(p('man', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 2.1)
}
</script>
