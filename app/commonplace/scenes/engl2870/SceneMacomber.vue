<!--
  The Short Happy Life of Francis Macomber (Hemingway) — the East African plain, the 1930s. The
  wounded lion rises out of the tall grass and roars; Macomber bolts and cowers behind the
  safari car while the white hunter Wilson stands his ground and fires. From the car, Margot
  turns and looks at her husband.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="savanna" time="day" :celestial="[1380, 150]" />

    <!-- the lion, crouched in the grass -->
    <Cat
      part="lion"
      pose="rig"
      :x="1340"
      :y="770"
      :scale="1.55"
      flip
      color="gold"
      mane="wood"
    />
    <g
      data-part="roar"
      :stroke="c('ink')"
      stroke-width="6"
      fill="none"
      stroke-linecap="round"
    >
      <path d="M 1190 570 C 1170 595 1170 625 1190 650" />
      <path d="M 1160 552 C 1132 590 1132 630 1160 668" />
      <path d="M 1130 534 C 1094 585 1094 635 1130 686" />
    </g>
    <!-- tall grass in front of him -->
    <path :d="tallGrass" :fill="c('gold-2')" />
    <path :d="tallGrass" :fill="c('gold')" transform="translate(-18 14)" />

    <!-- the safari car, Margot in it -->
    <Figure
      part="margot"
      :x="300"
      :y="740"
      :scale="0.62"
      robe="cloth-c"
      trim="cloth-c"
      hair="long"
      hair-color="hair"
      :look="0.6"
      mood="neutral"
      mood-to="stern"
    />
    <g>
      <path
        d="M 130 548 L 130 650 M 300 548 L 300 650 M 440 548 L 440 650"
        :stroke="c('ink')"
        stroke-width="7"
      />
      <rect
        x="116"
        y="528"
        width="340"
        height="24"
        rx="4"
        :fill="c('cloth-c')"
      />
      <rect
        x="110"
        y="640"
        width="340"
        height="104"
        rx="8"
        :fill="c('green-4')"
      />
      <path
        d="M 450 670 L 540 676 L 548 744 L 450 744 Z"
        :fill="c('green-4')"
      />
      <path
        d="M 454 690 L 540 692"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.4"
      />
      <rect x="90" y="660" width="24" height="70" rx="10" :fill="c('ink')" />
      <circle cx="190" cy="760" r="42" :fill="c('ink')" />
      <circle cx="190" cy="760" r="16" :fill="c('stone-2')" />
      <circle cx="476" cy="760" r="42" :fill="c('ink')" />
      <circle cx="476" cy="760" r="16" :fill="c('stone-2')" />
    </g>

    <!-- Macomber, who runs (drawn over the car: he flees past it to cower at its tail) -->
    <Figure
      part="macomber"
      :x="640"
      :y="820"
      :scale="0.82"
      body="coat"
      robe="wood-3"
      shirt="cloth-c"
      trim="wood-3"
      legs="wood-3"
      hat="brim"
      hat-color="wood-3"
      hair-color="hair"
      :look="0.7"
      mood="neutral"
      mood-to="alarmed"
    >
      <template #hand-r>
        <g data-part="his-gun"
          ><Tools kind="rifle" :scale="0.8" :rotate="24"
        /></g>
      </template>
    </Figure>

    <!-- Wilson, who stands -->
    <Figure
      part="wilson"
      :x="1010"
      :y="820"
      :scale="0.84"
      body="coat"
      robe="green-5"
      shirt="cloth-c"
      trim="green-5"
      legs="wood-3"
      hat="brim"
      hat-color="wood-2"
      skin2="skin-2"
      hair-color="cloth-a"
      :look="0.8"
      mood="stern"
    >
      <template #hand-r>
        <g data-part="rest"
          ><Tools kind="rifle" :scale="0.85" :rotate="24"
        /></g>
        <g data-part="aim" opacity="0">
          <Tools kind="rifle" :scale="0.85" :rotate="180" />
          <g data-part="muzzle" :fill="c('highlight')" opacity="0">
            <circle cx="0" cy="186" r="18" />
            <circle cx="10" cy="210" r="22" />
          </g>
        </g>
      </template>
    </Figure>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Cat,  Figure,  SceneStage,  Tools,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const tallGrass = (() => {
  let d = 'M 900 830'
  for (let x = 900, i = 0; x < 1620; x += 22, i++) {
    const h = 90 + ((i * 47) % 60)
    d += ` L ${x + 11} ${800 - h} L ${x + 22} ${800 - h * 0.5}`
  }
  return d + ' L 1620 900 L 900 900 Z'
})()

function build({ tl, p, establish, shake, blink, turn, pop }: SceneApi) {
  tl.set(p('lion'), { y: 920 }, 0)
  tl.set(`${p('roar')} path`, { opacity: 0 }, 0)
  establish()

  // the lion heaves up out of the grass and roars
  tl.to(p('lion'), { y: 770, duration: 0.35, ease: 'power2.out' }, 0.3)
  tl.to(
    p('lion', 'head'),
    { rotation: -14, duration: 0.15, yoyo: true, repeat: 3 },
    0.6
  )
  tl.to(`${p('roar')} path`, { opacity: 1, duration: 0.05, stagger: 0.06 }, 0.6)
  tl.to(`${p('roar')} path`, { opacity: 0, duration: 0.2, stagger: 0.06 }, 0.95)
  shake(0.62, 9, 0.3)

  // Macomber panics and bolts for the car
  tl.to(p('macomber', 'face'), { opacity: 0, duration: 0.1 }, 0.7)
  tl.to(p('macomber', 'face-alt'), { opacity: 1, duration: 0.1 }, 0.7)
  tl.to(
    p('macomber', 'his-gun'),
    { y: 80, rotation: 70, opacity: 0, duration: 0.3 },
    0.8
  )
  tl.to(p('macomber'), { x: 170, duration: 0.7, ease: 'power2.in' }, 0.85)
  // six strides: an even yoyo count, so he lands back on his feet
  tl.to(
    p('macomber', 'pose'),
    { y: -14, duration: 0.1, yoyo: true, repeat: 5 },
    0.85
  )
  // and cowers by the car: hunched away from the lion, head ducked, hands up over it
  tl.to(
    p('macomber', 'pose'),
    { rotation: -8, duration: 0.2, ease: 'power2.out' },
    1.5
  )
  tl.to(p('macomber', 'head'), { y: 10, rotation: -6, duration: 0.2 }, 1.5)
  turn(p('macomber', 'arm-r'), 1.5, -190, 0.2, 'power2.out')
  turn(p('macomber', 'arm-l'), 1.5, 190, 0.2, 'power2.out')
  tl.to(
    p('macomber', 'eyes'),
    { scaleY: 0.2, transformOrigin: '50% 50%', duration: 0.12 },
    1.55
  )

  // Wilson stands his ground, aims, and fires
  blink('wilson', 0.75)
  tl.set(p('wilson', 'rest'), { opacity: 0 }, 1.0)
  tl.set(p('wilson', 'aim'), { opacity: 1 }, 1.0)
  turn(p('wilson', 'arm-r'), 1.0, -78, 0.2, 'power2.out')
  tl.to(p('wilson', 'muzzle'), { opacity: 0.95, duration: 0.05 }, 1.35)
  pop(p('wilson', 'muzzle'), 1.35, 0.2)
  tl.to(p('wilson', 'muzzle'), { opacity: 0, duration: 0.4 }, 1.5)
  turn(p('wilson', 'arm-r'), 1.35, -88, 0.06)
  turn(p('wilson', 'arm-r'), 1.42, -78, 0.15)
  shake(1.36, 6, 0.2)

  // the lion goes down in the grass
  tl.to(
    p('lion'),
    { y: 960, rotation: 6, duration: 0.45, ease: 'power2.in' },
    1.45
  )

  // Wilson lowers the rifle and glances back at Macomber
  turn(p('wilson', 'arm-r'), 2.0, -30, 0.35, 'power2.inOut')
  tl.to(p('wilson', 'eyes'), { x: -14, duration: 0.2 }, 2.25)

  // Margot turns and looks at her husband, cowering by the car
  tl.to(p('margot', 'eyes'), { x: -8, y: 6, duration: 0.2 }, 1.9)
  tl.to(p('margot', 'head'), { rotation: -8, duration: 0.3 }, 1.9)
  tl.to(p('margot', 'face'), { opacity: 0, duration: 0.15 }, 2.2)
  tl.to(p('margot', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.2)
  blink('margot', 2.45)
}
</script>
