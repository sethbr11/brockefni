<!--
  The Uncanny (Freud) — his own anecdote. He sits alone in a wagon-lit compartment at night, a rug
  over his knees, when a jolt of the train swings back the door of the little washroom, and an
  elderly gentleman in a dressing gown and travelling cap seems to come in. Freud jumps up to put
  him right, then sees it is his own reflection in the mirror on the open door, and does not much
  like what he sees. (The reflection is the same Figure, part "freud", so it mirrors every move.)
-->
<template>
  <SceneStage :build="build">
    <!-- panelled walls of the compartment -->
    <rect width="1600" height="900" :fill="c('wood')" />
    <rect width="1600" height="64" :fill="c('wood-2')" />
    <rect y="60" width="1600" height="10" :fill="c('gold-2')" />
    <g :fill="c('wood-2')" opacity="0.35">
      <rect x="40" y="110" width="60" height="420" rx="6" />
      <rect x="930" y="110" width="80" height="420" rx="6" />
      <rect x="1310" y="110" width="250" height="250" rx="6" />
      <rect x="1310" y="400" width="250" height="300" rx="6" />
    </g>
    <g :stroke="c('wood-3')" stroke-width="3" fill="none" opacity="0.6">
      <rect x="1330" y="130" width="210" height="210" rx="4" />
      <rect x="1330" y="420" width="210" height="260" rx="4" />
      <path d="M 1435 150 L 1520 235 L 1435 320 L 1350 235 Z" />
    </g>

    <!-- the window, black night, telegraph poles and the odd light flying past -->
    <rect x="150" y="160" width="440" height="330" rx="26" :fill="c('wood-2')" />
    <clipPath id="uncanny-window">
      <rect x="170" y="180" width="400" height="290" rx="18" />
    </clipPath>
    <g clip-path="url(#uncanny-window)">
      <rect x="170" y="180" width="400" height="290" :fill="c('night')" />
      <circle cx="480" cy="232" r="16" :fill="c('moon')" />
      <path
        d="M 170 420 C 260 390 360 410 440 386 C 500 370 540 392 570 384 L 570 470 L 170 470 Z"
        :fill="c('night-2')"
      />
      <!-- the drift group slides left on a seamless loop (rotated so its +y runs leftward) -->
      <g data-part="scenery" transform="translate(600 0) rotate(90)">
        <g data-part="drift">
          <g v-for="k in 4" :key="k" :transform="`translate(0 ${(k - 1) * 300})`">
            <!-- a telegraph pole, its wire sagging to the next -->
            <rect x="200" y="-6" width="290" height="12" :fill="c('ink')" />
            <rect x="200" y="-30" width="12" height="60" :fill="c('ink')" />
            <path
              d="M 212 -30 Q 230 120 212 270"
              fill="none"
              :stroke="c('ink')"
              stroke-width="3"
            />
            <circle cx="400" cy="150" r="5" :fill="c('glow')" />
          </g>
        </g>
      </g>
      <!-- half-drawn blind -->
      <rect x="170" y="180" width="400" height="70" :fill="c('cloth-c')" />
      <rect x="170" y="246" width="400" height="8" :fill="c('wood-3')" />
      <rect x="362" y="254" width="16" height="16" rx="4" :fill="c('wood-3')" />
    </g>

    <!-- luggage rack: brass rods and netting, a valise on it -->
    <rect x="300" y="64" width="190" height="64" rx="8" :fill="c('wood-2')" />
    <rect x="300" y="84" width="190" height="8" :fill="c('gold-2')" />
    <rect x="380" y="70" width="30" height="12" rx="4" :fill="c('gold-2')" />
    <path
      d="M 110 132 L 890 132 M 110 112 L 890 112"
      :stroke="c('gold')"
      stroke-width="6"
      stroke-linecap="round"
    />
    <path
      v-for="x in 14"
      :key="x"
      :d="`M ${100 + x * 54} 112 L ${100 + x * 54} 132`"
      :stroke="c('gold')"
      stroke-width="3"
    />
    <Lamp part="ceiling" kind="hanging" :x="760" :y="64" :scale="0.6" shade="gold-2" />

    <!-- the berth, made up: pillow and blanket -->
    <rect x="100" y="600" width="820" height="64" rx="14" :fill="c('cloth-b')" />
    <rect x="100" y="600" width="820" height="18" rx="9" :fill="c('highlight')" opacity="0.3" />
    <ellipse cx="190" cy="592" rx="84" ry="30" :fill="c('highlight')" />
    <rect x="96" y="660" width="828" height="100" :fill="c('wood-2')" />
    <rect x="120" y="680" width="380" height="60" rx="6" :fill="c('wood')" opacity="0.6" />
    <rect x="520" y="680" width="380" height="60" rx="6" :fill="c('wood')" opacity="0.6" />

    <!-- carpet -->
    <rect y="760" width="1600" height="140" :fill="c('cloth-a')" />
    <rect y="760" width="1600" height="140" :fill="c('ink')" opacity="0.3" />
    <rect y="756" width="1600" height="10" :fill="c('wood-2')" />

    <!-- an overcoat on its hook -->
    <circle cx="1435" cy="390" r="9" :fill="c('gold')" />
    <path
      d="M 1435 392 C 1395 400 1386 430 1384 470 L 1374 640 L 1496 640 L 1486 470 C 1484 430 1475 400 1435 392 Z"
      :fill="c('stone-2')"
    />
    <path d="M 1435 396 L 1420 470 L 1435 640" :stroke="c('ink')" stroke-width="3" fill="none" opacity="0.3" />

    <!-- the washroom: doorway casing, and the tiled closet beyond -->
    <rect x="1036" y="270" width="248" height="490" :fill="c('wood-2')" />
    <rect x="1060" y="290" width="200" height="470" :fill="c('stone-3')" />
    <g :stroke="c('stone')" stroke-width="3">
      <path
        v-for="k in 11"
        :key="`h${k}`"
        :d="`M 1060 ${290 + k * 40} L 1260 ${290 + k * 40}`"
      />
      <path
        v-for="k in 4"
        :key="`v${k}`"
        :d="`M ${1060 + k * 40} 290 L ${1060 + k * 40} 760`"
      />
    </g>
    <path d="M 1110 540 L 1230 540 L 1214 590 L 1126 590 Z" :fill="c('highlight')" />
    <rect x="1166" y="590" width="12" height="170" :fill="c('metal-2')" />
    <path d="M 1166 540 L 1166 516 L 1186 516" fill="none" :stroke="c('metal-2')" stroke-width="8" />
    <rect x="1240" y="430" width="16" height="90" :fill="c('highlight')" />

    <!-- the washroom door, hinged on its left; a mirror on its inner face -->
    <g transform="translate(1060 760)">
      <g data-part="leaf" data-pivot>
        <g data-part="leaf-out">
          <rect x="0" y="-470" width="200" height="470" :fill="c('wood-2')" />
          <rect x="24" y="-440" width="152" height="190" rx="6" :fill="c('wood')" />
          <rect x="24" y="-220" width="152" height="190" rx="6" :fill="c('wood')" />
          <path
            d="M 100 -420 L 156 -345 L 100 -270 L 44 -345 Z"
            :fill="c('wood-3')"
            opacity="0.5"
          />
          <circle cx="178" cy="-235" r="11" :fill="c('gold')" />
        </g>
        <g data-part="leaf-in" opacity="0">
          <rect x="0" y="-470" width="200" height="470" :fill="c('wood-3')" />
          <rect x="0" y="-470" width="200" height="470" :fill="c('ink')" opacity="0.15" />
          <rect x="24" y="-150" width="152" height="120" rx="6" :fill="c('wood')" opacity="0.5" />
          <circle cx="178" cy="-235" r="11" :fill="c('gold')" />
          <!-- the inner face is seen through the leaf's own flip (scaleX -1), so the reflection
               inside it is drawn unflipped and comes out mirrored -->
          <Mirror kind="wall" :x="100" :y="-310" :scale="0.8" frame="gold-2">
            <rect x="-110" y="-140" width="220" height="280" :fill="c('wood')" opacity="0.55" />
            <rect x="-110" y="60" width="220" height="80" :fill="c('cloth-b')" opacity="0.6" />
            <g data-part="refl-pos">
              <Figure v-bind="FREUD" part="freud" :x="-6" :y="376" :scale="1.2" />
            </g>
          </Mirror>
        </g>
      </g>
    </g>

    <!-- Freud, seated on the berth, his travelling rug over his knees -->
    <g data-part="freud-pos">
      <Figure v-bind="FREUD" part="freud" :x="600" :y="830" :scale="1.2" />
    </g>
    <g data-part="rug">
      <path
        d="M 514 690 C 560 676 640 676 686 690 L 702 836 C 640 850 560 850 498 836 Z"
        :fill="c('green-3')"
      />
      <path
        d="M 506 750 L 694 750 M 502 796 L 698 796 M 566 684 L 558 846 M 634 684 L 642 846"
        :stroke="c('cloth-a')"
        stroke-width="10"
        opacity="0.75"
      />
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, Lamp, Mirror, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the elderly gentleman: dressing gown, travelling cap, grey beard (both Freud and his image) */
const FREUD = {
  body: 'robe',
  robe: 'cloth-d',
  hat: 'cap',
  hatColor: 'stone-2',
  hairColor: 'metal',
  beard: true,
  beardColor: 'metal',
  look: 0.6,
  mood: 'neutral',
  moodTo: ['alarmed', 'sad'],
} as const

function build({ tl, p, establish, fall, sway, shake, turn, blink }: SceneApi) {
  establish()
  fall(p('scenery'), 0, undefined, 0.9, 300)
  sway(p('ceiling'), 0, undefined, 3, 0.8)
  blink('freud', 0.3)

  // a jolt of the train swings the washroom door back toward him
  shake(0.55, 7, 0.3)
  tl.to(p('leaf'), { scaleX: 0, duration: 0.14, ease: 'power1.in' }, 0.6)
  tl.set(p('leaf-out'), { opacity: 0 }, 0.74)
  tl.set(p('leaf-in'), { opacity: 1 }, 0.74)
  tl.to(p('leaf'), { scaleX: -1, duration: 0.3, ease: 'power2.out' }, 0.74)
  tl.to(
    p('leaf'),
    { scaleX: -0.93, duration: 0.08, yoyo: true, repeat: 1, ease: 'sine.out' },
    1.04
  )

  // a stranger! — he starts, and jumps up to set him right (the rug slides to the floor)
  tl.to(p('freud', 'face'), { opacity: 0, duration: 0.08 }, 1.08)
  tl.to(p('freud', 'face-alt'), { opacity: 1, duration: 0.08 }, 1.08)
  tl.to(p('freud', 'eyes'), { x: 4, duration: 0.1 }, 1.08)
  tl.to(p('freud-pos'), { y: -62, duration: 0.25, ease: 'back.out(2)' }, 1.16)
  tl.to(p('refl-pos'), { y: -62, duration: 0.25, ease: 'back.out(2)' }, 1.16)
  turn(p('freud', 'arm-r'), 1.16, -75, 0.22, 'back.out(1.6)')
  tl.to(
    p('rug'),
    { y: 24, scaleY: 0.45, transformOrigin: '50% 100%', duration: 0.25, ease: 'power2.in' },
    1.18
  )

  // …and it is himself. The hand drops, goes to the beard; he does not like the look of him
  turn(p('freud', 'arm-r'), 1.62, 0, 0.18)
  tl.to(
    p('freud', 'arm-r'),
    { rotation: 116, scaleY: 0.6, duration: 0.25, ease: 'power2.out' },
    1.82
  )
  tl.to(p('freud', 'face-alt'), { opacity: 0, duration: 0.15 }, 1.85)
  tl.to(p('freud', 'face-alt-2'), { opacity: 1, duration: 0.15 }, 1.85)
  tl.to(p('freud', 'head'), { rotation: -6, duration: 0.2 }, 2.05)
  tl.to(p('freud', 'head'), { rotation: 4, duration: 0.2 }, 2.25)
  tl.to(p('freud', 'head'), { rotation: -2, duration: 0.2 }, 2.45)
}
</script>
