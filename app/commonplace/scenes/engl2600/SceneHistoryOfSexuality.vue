<!--
  Foucault, The History of Sexuality, Vol. 1 — the "repressive hypothesis" overturned: far from
  being silenced, talk was multiplied. A 19th-century confessional booth. A penitent's whisper
  (sound rings, no words) goes into the grille; out of the booth comes a sheet of paper. Copies
  pass to a doctor, a schoolmaster and a clerk, and the archive rises until it towers over the
  little booth. Strictly non-explicit; no readable writing anywhere.
-->
<template>
  <SceneStage :build="build">
    <!-- the church wall and flagged floor -->
    <rect width="1600" height="900" :fill="c('stone-3')" />
    <rect y="560" width="1600" height="150" :fill="c('stone')" opacity="0.5" />
    <path
      d="M 0 560 L 1600 560"
      :stroke="c('stone-2')"
      stroke-width="10"
    />
    <g :stroke="c('stone-2')" stroke-width="3" opacity="0.4">
      <path v-for="x in 16" :key="`w${x}`" :d="`M ${x * 100} 0 L ${x * 100} 560`" />
    </g>
    <rect y="700" width="1600" height="200" :fill="c('stone-2')" />
    <path
      d="M 0 780 L 1600 780 M 180 700 L 90 900 M 560 700 L 520 900 M 960 700 L 980 900 M 1340 700 L 1440 900"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.15"
    />

    <!-- the archive: pigeonholes of case-files, rising from the floor -->
    <KitPlace part="archive-r" :x="800" :y="700">
      <rect x="0" y="-620" width="780" height="620" :fill="c('wood-3')" />
      <g v-for="(cell, i) in holesR" :key="i">
        <rect :x="cell.x" :y="cell.y" width="58" height="48" :fill="c('ink')" opacity="0.8" />
        <rect
          :x="cell.x + 4"
          :y="cell.y + 48 - cell.h"
          :width="50"
          :height="cell.h"
          :fill="c(cell.col)"
        />
      </g>
    </KitPlace>
    <KitPlace part="archive-l" :x="20" :y="700">
      <rect x="0" y="-500" width="210" height="500" :fill="c('wood-3')" />
      <g v-for="(cell, i) in holesL" :key="i">
        <rect :x="cell.x" :y="cell.y" width="58" height="48" :fill="c('ink')" opacity="0.8" />
        <rect
          :x="cell.x + 4"
          :y="cell.y + 48 - cell.h"
          :width="50"
          :height="cell.h"
          :fill="c(cell.col)"
        />
      </g>
    </KitPlace>

    <!-- the hanging lamp over the booth -->
    <Lamp part="church-lamp" kind="hanging" :x="555" :y="0" :scale="0.8" />

    <!-- the confessional: penitent's wing (left), priest's compartment, empty wing (right) -->
    <rect x="322" y="690" width="466" height="14" :fill="c('wood-3')" />
    <rect x="330" y="350" width="450" height="342" :fill="c('wood-2')" />
    <rect x="322" y="338" width="466" height="18" :fill="c('wood-3')" />
    <rect x="450" y="290" width="212" height="402" :fill="c('wood')" />
    <path d="M 440 292 L 556 190 L 672 292 Z" :fill="c('wood-3')" />
    <path d="M 462 286 L 556 204 L 650 286 Z" :fill="c('wood')" />
    <path
      d="M 556 190 L 556 140 M 534 160 L 578 160"
      :stroke="c('gold')"
      stroke-width="8"
      stroke-linecap="round"
    />
    <!-- carved panels on the wings -->
    <rect x="344" y="372" width="96" height="300" :fill="c('wood')" opacity="0.7" />
    <rect x="672" y="372" width="96" height="300" :fill="c('wood')" opacity="0.7" />
    <!-- priest's door: a curtained opening with a slit -->
    <path
      d="M 478 340 L 634 340 L 634 670 L 478 670 Z"
      :fill="c('ink')"
    />
    <path
      d="M 478 340 L 634 340 L 634 372 C 600 392 560 360 530 392 C 506 410 490 396 478 404 Z"
      :fill="c('cloth-d')"
    />
    <path
      d="M 478 340 L 634 340 L 634 670 L 478 670 Z"
      :fill="c('cloth-d')"
      opacity="0.88"
    />
    <path
      d="M 500 340 L 500 670 M 526 340 L 526 670 M 552 340 L 552 670 M 578 340 L 578 670 M 604 340 L 604 670"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.2"
    />
    <path d="M 478 340 L 478 670 M 634 340 L 634 670" :stroke="c('gold-2')" stroke-width="6" />
    <rect x="534" y="508" width="44" height="8" rx="4" :fill="c('ink')" />
    <!-- the grille in the penitent's wing -->
    <rect x="366" y="438" width="54" height="76" rx="26" :fill="c('ink')" />
    <path
      d="M 366 462 L 420 462 M 366 488 L 420 488 M 384 438 L 384 514 M 402 438 L 402 514"
      :stroke="c('gold-2')"
      stroke-width="4"
    />
    <rect x="366" y="438" width="54" height="76" rx="26" fill="none" :stroke="c('wood-3')" stroke-width="8" />
    <!-- the empty wing's curtain -->
    <rect x="684" y="400" width="72" height="272" :fill="c('cloth-d')" opacity="0.9" />
    <path d="M 700 400 L 700 672 M 720 400 L 720 672 M 740 400 L 740 672" :stroke="c('ink')" stroke-width="3" opacity="0.2" />

    <!-- the penitent, a grown man in a plain coat, at the grille -->
    <Figure
      part="penitent"
      :x="262"
      :y="700"
      :scale="0.74"
      body="coat"
      robe="cloth-d"
      legs="wood-3"
      shirt="highlight"
      trim="ink"
      hair="short"
      hair-color="hair"
      :look="0.8"
      mood="sad"
      :tilt="6"
    />
    <SoundRings
      part="whisper"
      :x="330"
      :y="496"
      :rings="3"
      :radius="26"
      :gap="0.6"
      :spread="70"
      :direction="90"
      color="gold"
      :width="6"
    />

    <!-- the doctor, the schoolmaster and the clerk -->
    <Figure
      part="doctor"
      :x="900"
      :y="716"
      :scale="0.78"
      body="coat"
      robe="ink"
      legs="ink"
      shirt="highlight"
      trim="stone-2"
      hat="top-hat"
      hat-color="ink"
      hair-color="stone-2"
      beard
      beard-color="stone-2"
      :look="-0.5"
      mood="neutral"
    >
      <template #hand-r>
        <Tools kind="handbag" :scale="0.9" />
      </template>
      <template #hand-l>
        <g data-part="held-doctor" style="opacity: 0" transform="rotate(-55)">
          <rect x="-32" y="-74" width="64" height="84" :fill="c('paper')" :stroke="c('wood-3')" stroke-width="3" />
          <path :d="squiggle" transform="translate(0 -32) scale(1.05)" fill="none" :stroke="c('paper-ink')" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        </g>
      </template>
    </Figure>
    <Figure
      part="master"
      :x="1050"
      :y="716"
      :scale="0.78"
      body="coat"
      robe="cloth-c"
      legs="wood-3"
      shirt="highlight"
      trim="ink"
      cape="ink"
      hair-color="hair"
      :look="-0.5"
      mood="stern"
    >
      <template #hand-l>
        <g data-part="held-master" style="opacity: 0" transform="rotate(-55)">
          <rect x="-32" y="-74" width="64" height="84" :fill="c('paper')" :stroke="c('wood-3')" stroke-width="3" />
          <path :d="squiggle" transform="translate(0 -32) scale(1.05)" fill="none" :stroke="c('paper-ink')" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        </g>
      </template>
    </Figure>
    <Figure
      part="clerk"
      :x="1200"
      :y="716"
      :scale="0.78"
      body="coat"
      robe="cloth-b"
      legs="ink"
      shirt="highlight"
      trim="cloth-a"
      hat="bowler"
      hat-color="ink"
      hair-color="hair"
      :look="-0.5"
      mood="neutral"
    >
      <template #hand-l>
        <g data-part="held-clerk" style="opacity: 0" transform="rotate(-55)">
          <rect x="-32" y="-74" width="64" height="84" :fill="c('paper')" :stroke="c('wood-3')" stroke-width="3" />
          <path :d="squiggle" transform="translate(0 -32) scale(1.05)" fill="none" :stroke="c('paper-ink')" stroke-width="3" stroke-linecap="round" opacity="0.7" />
        </g>
      </template>
    </Figure>

    <!-- the sheet: squiggles only -->
    <KitPlace part="sheet" :x="555" :y="440">
      <rect x="-30" y="-40" width="60" height="80" :fill="c('paper')" :stroke="c('wood-3')" stroke-width="3" />
      <path
        :d="squiggle"
        fill="none"
        :stroke="c('paper-ink')"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.7"
      />
    </KitPlace>
    <KitPlace v-for="i in 3" :key="i" :part="`copy-${i}`" :x="555" :y="440">
      <rect x="-30" y="-40" width="60" height="80" :fill="c('paper')" :stroke="c('wood-3')" stroke-width="3" />
      <path
        :d="squiggle"
        fill="none"
        :stroke="c('paper-ink')"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.7"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, Lamp, SceneStage, SoundRings, Tools, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

// wavy lines standing in for handwriting (never letters)
const squiggle = [-26, -14, -2, 10, 22, 34]
  .map((y, i) => `M -20 ${y} q 5 -7 10 0 t 10 0 t 10 0 ${i % 2 ? 't 5 0' : ''}`)
  .join(' ')

/** where each man's held page sits on stage once his arm is raised (centre, stage units) */
const HELD: Record<string, [number, number]> = {
  doctor: [792, 588],
  master: [942, 588],
  clerk: [1092, 588],
}
const HELD_SCALE = 0.83
const cols = ['paper', 'paper-2', 'cloth-c', 'paper', 'gold-2', 'paper-2']
function holes(cols_: number, rows: number) {
  const out: { x: number; y: number; h: number; col: string }[] = []
  for (let r = 0; r < rows; r++)
    for (let k = 0; k < cols_; k++) {
      const s = (r * 7 + k * 13) % 11
      out.push({
        x: 12 + k * 64,
        y: -rows * 54 + r * 54 + 2,
        h: 26 + (s % 4) * 6,
        col: cols[(r + k * 3) % cols.length],
      })
    }
  return out
}
const holesR = holes(12, 11)
const holesL = holes(3, 9)

function build({ tl, p, establish, turn, flicker, ripple, blink }: SceneApi) {
  establish()
  flicker(p('church-lamp', 'halo'), 0)
  tl.set(p('sheet'), { opacity: 0, scale: 0.3 }, 0)
  tl.set([p('copy-1'), p('copy-2'), p('copy-3')], { opacity: 0, scale: 0.3 }, 0)
  tl.set([p('archive-r'), p('archive-l')], { scaleY: 0.02 }, 0)

  // the penitent leans to the grille and whispers
  turn(p('penitent', 'pose'), 0.3, 7, 0.4, 'power2.out')
  ripple(p('whisper'), 0.6, { stagger: 0.14, dur: 0.6, grow: 2.2, step: 0.4 })

  // out comes a sheet of paper, rising from the priest's slit
  tl.to(p('sheet'), { opacity: 1, scale: 1, y: 370, duration: 0.45, ease: 'back.out(1.6)' }, 1.0)
  turn(p('penitent', 'pose'), 1.2, 0, 0.4, 'power2.inOut')

  // copies go to the doctor, the schoolmaster and the clerk
  ;[
    ['copy-1', 'doctor', 0],
    ['copy-2', 'master', 0.14],
    ['copy-3', 'clerk', 0.28],
  ].forEach(([part, who, d]) => {
    const t = 1.5 + (d as number)
    const [hx, hy] = HELD[who as string]
    tl.set(p(part as string), { opacity: 1, scale: 1, x: 555, y: 370 }, t)
    tl.to(p(part as string), { x: hx, duration: 0.65, ease: 'power1.inOut' }, t)
    tl.to(p(part as string), { y: 300, duration: 0.3, ease: 'sine.out' }, t)
    tl.to(p(part as string), { y: hy, scale: HELD_SCALE, duration: 0.35, ease: 'sine.in' }, t + 0.3)
    turn(p(who as string, 'arm-l'), t + 0.4, 55, 0.25, 'back.out(2)')
    // the flying copy lands in his raised hand and becomes the page he holds
    tl.set(p(part as string), { opacity: 0 }, t + 0.66)
    tl.set(p(`held-${who}`), { opacity: 1 }, t + 0.66)
  })
  tl.to(p('sheet'), { opacity: 0, duration: 0.2 }, 1.9)

  // the archive rises to tower over the booth
  tl.to(p('archive-r'), { scaleY: 1, duration: 0.7, ease: 'power2.out' }, 2.0)
  tl.to(p('archive-l'), { scaleY: 1, duration: 0.6, ease: 'power2.out' }, 2.15)
  blink('clerk', 2.3)
}
</script>
