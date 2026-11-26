<!--
  Sedgwick, Epistemology of the Closet — "coming out" is never done once. A person opens a door and
  steps into the light, only to find another closed door ahead; they open that and step on, and
  another waits beyond. Each opening is a fresh step. Timeless modern interior, gentle and hopeful.
  The doors are siblings (not nested) so each leaf can be tweened by its own part name; the halls
  behind them are clipped to the doorway in stage coordinates.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <clipPath id="closet-clip-1"><rect :x="d1.x - 90 * d1.s" :y="d1.y - 380 * d1.s" :width="180 * d1.s" :height="380 * d1.s" /></clipPath>
      <clipPath id="closet-clip-2"><rect :x="d2.x - 90 * d2.s" :y="d2.y - 380 * d2.s" :width="180 * d2.s" :height="380 * d2.s" /></clipPath>
    </defs>

    <!-- the room: calm wall, skirting, floorboards -->
    <rect width="1600" height="900" :fill="c('paper-2')" />
    <rect y="0" width="1600" height="640" :fill="c('paper-2')" />
    <rect y="610" width="1600" height="30" :fill="c('paper')" />
    <rect y="636" width="1600" height="264" :fill="c('wood-2')" />
    <g :stroke="c('wood-3')" stroke-width="3" opacity="0.5">
      <path d="M 0 700 L 1600 700 M 0 770 L 1600 770 M 0 850 L 1600 850" />
      <path d="M 300 636 L 270 700 M 900 700 L 880 770 M 500 700 L 470 770 M 1200 636 L 1210 700 M 1450 700 L 1470 770 M 700 770 L 680 850" />
    </g>
    <ellipse cx="800" cy="720" rx="460" ry="70" :fill="c('cloth-c')" opacity="0.4" />

    <!-- left: framed pictures (colour fields) over a bench -->
    <g>
      <rect x="150" y="190" width="150" height="200" :fill="c('gold-2')" />
      <rect x="162" y="202" width="126" height="176" :fill="c('cloth-a')" opacity="0.85" />
      <circle cx="225" cy="270" r="40" :fill="c('gold')" />
      <rect x="330" y="240" width="120" height="120" :fill="c('wood-3')" />
      <rect x="340" y="250" width="100" height="100" :fill="c('green-4')" />
      <path d="M 340 350 L 390 290 L 440 350 Z" :fill="c('green-2')" />
      <rect x="140" y="560" width="300" height="20" rx="6" :fill="c('wood')" />
      <rect x="160" y="580" width="14" height="60" :fill="c('wood-3')" />
      <rect x="406" y="580" width="14" height="60" :fill="c('wood-3')" />
      <rect x="150" y="534" width="280" height="28" rx="12" :fill="c('cloth-d')" />
    </g>
    <!-- right: a console table with a lamp, a plant -->
    <Table :x="1130" :y="640" :width="200" cloth="" :items="false" />
    <Lamp kind="table" :x="1090" :y="510" :scale="0.8" />
    <g>
      <rect x="1100" y="250" width="180" height="130" :fill="c('wood-3')" />
      <rect x="1110" y="260" width="160" height="110" :fill="c('sky-2')" />
      <path d="M 1110 370 L 1170 310 L 1210 345 L 1240 320 L 1270 370 Z" :fill="c('green-3')" />
      <circle cx="1228" cy="290" r="14" :fill="c('sun')" />
    </g>
    <Tree kind="round" :x="1430" :y="650" :scale="0.38" />
    <rect x="1396" y="630" width="68" height="46" :fill="c('brick-2')" />
    <rect x="1388" y="622" width="84" height="14" :fill="c('brick')" />

    <!-- door 1 (the first one), then what lies behind it -->
    <Door
      part="d1"
      kind="panel"
      color="cloth-b"
      frame="wood"
      :x="d1.x"
      :y="d1.y"
      :scale="d1.s"
    />
    <g clip-path="url(#closet-clip-1)">
      <g data-part="hall-1">
        <rect :x="d1.x - 90 * d1.s" :y="d1.y - 380 * d1.s" :width="180 * d1.s" :height="380 * d1.s" :fill="c('glow-2')" />
        <rect :x="d1.x - 90 * d1.s" :y="d1.y - 22" :width="180 * d1.s" height="22" :fill="c('wood')" />
        <Door
          part="d2"
          kind="panel"
          color="cloth-d"
          frame="wood-2"
          :x="d2.x"
          :y="d2.y"
          :scale="d2.s"
        />
      </g>
    </g>
    <g clip-path="url(#closet-clip-2)">
      <g data-part="hall-2">
        <rect :x="d2.x - 90 * d2.s" :y="d2.y - 380 * d2.s" :width="180 * d2.s" :height="380 * d2.s" :fill="c('glow')" />
        <rect :x="d2.x - 90 * d2.s" :y="d2.y - 14" :width="180 * d2.s" height="14" :fill="c('wood-2')" />
        <Door
          part="d3"
          kind="panel"
          color="green-4"
          frame="wood-3"
          :x="d3.x"
          :y="d3.y"
          :scale="d3.s"
        />
      </g>
    </g>

    <!-- the person: modern, open-collared, hair short; plain and unremarkable -->
    <Figure
      part="person"
      :x="360"
      :y="652"
      :scale="1.2"
      body="suit"
      robe="cloth-c"
      legs="ink"
      shirt="highlight"
      trim="highlight"
      hair="short"
      hair-color="hair"
      skin="skin-3"
      skin2="skin-3-shade"
      :look="0.6"
      mood="neutral"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Door, Figure, Lamp, SceneStage, Table, Tree, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const d1 = { x: 800, y: 640, s: 1.4 }
const d2 = { x: 828, y: 620, s: 0.7 }
const d3 = { x: 856, y: 610, s: 0.385 }

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()
  tl.set([p('hall-1'), p('hall-2')], { opacity: 0 }, 0)

  const walk = (to: { x: number; y: number; scale: number }, at: number, dur: number) => {
    tl.to(p('person'), { ...to, duration: dur, ease: 'power1.inOut' }, at)
    tl.to(p('person', 'pose'), { y: -9, duration: dur / 4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at)
  }

  // up to the first door
  walk({ x: 560, y: 652, scale: 1.2 }, 0.1, 0.55)

  // opens it: light fills the hall behind
  turn(p('person', 'arm-r'), 0.7, -70, 0.2, 'power2.out')
  tl.to(p('d1', 'leaf'), { scaleX: 0.15, duration: 0.35, ease: 'power2.out' }, 0.8)
  tl.to(p('hall-1'), { opacity: 1, duration: 0.3 }, 0.85)
  turn(p('person', 'arm-r'), 1.0, 0, 0.25)

  // steps in -- and the next door is closed
  walk({ x: 735, y: 636, scale: 0.85 }, 1.1, 0.45)
  tl.to(p('person', 'eyes'), { x: 6, duration: 0.2 }, 1.45)
  turn(p('person', 'arm-r'), 1.55, -70, 0.2, 'power2.out')
  tl.to(p('d2', 'leaf'), { scaleX: 0.15, duration: 0.3, ease: 'power2.out' }, 1.65)
  tl.to(p('hall-2'), { opacity: 1, duration: 0.3 }, 1.7)
  turn(p('person', 'arm-r'), 1.85, 0, 0.25)

  // a fresh step, and another door ahead
  walk({ x: 782, y: 622, scale: 0.5 }, 1.9, 0.4)
  tl.to(p('person', 'face'), { opacity: 0, duration: 0.15 }, 2.15)
  tl.to(p('person', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.15)
  blink('person', 2.4)
}
</script>
