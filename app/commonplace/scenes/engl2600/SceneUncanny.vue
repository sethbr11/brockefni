<!--
  The Uncanny (Freud) — his own footnote. Alone in a wagon-lit compartment at night, in dressing
  gown and travelling cap, he is looking out at the dark when a jolt swings open the washroom door
  and an elderly gentleman seems to step in out of the dark. Freud whirls round and steps up to put
  him out; the stranger does exactly the same. Then the swinging lamp catches a gilt frame: it is a
  full-length mirror on the inside of the door, and the old man is himself. He turns away, not
  liking the look of him — and the man in the glass turns a fraction late, his eyes still on Freud.

  Staging: the glass is drawn on the door's inner face, inside the leaf's own flip (scaleX < 0), so
  the reflection (part "double", same costume as "freud") comes out mirrored. Until the reveal the
  glass, its border and the washroom behind are all the same dark, with no frame, so the open leaf
  reads as part of the doorway and the reflection reads as a man standing in it. The door's late
  swing (and the reflection's own slide) make him seem to step forward into the room.
-->
<template>
  <SceneStage :build="build">
    <defs>
      <!-- side-light on the man in the glass: deep shadow on the hinge side -->
      <linearGradient id="uncanny-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" :stop-color="c('ink')" stop-opacity="0.95" />
        <stop offset="0.5" :stop-color="c('ink')" stop-opacity="0.6" />
        <stop offset="1" :stop-color="c('ink')" stop-opacity="0" />
      </linearGradient>
      <!-- the cap's shadow over his eyes -->
      <radialGradient id="uncanny-brow">
        <stop offset="0" :stop-color="c('ink')" stop-opacity="0.62" />
        <stop offset="0.55" :stop-color="c('ink')" stop-opacity="0.42" />
        <stop offset="1" :stop-color="c('ink')" stop-opacity="0" />
      </radialGradient>
      <!-- the lamp's warm pool on the panelling -->
      <radialGradient id="uncanny-pool">
        <stop offset="0" :stop-color="c('glow')" stop-opacity="0.35" />
        <stop offset="1" :stop-color="c('glow')" stop-opacity="0" />
      </radialGradient>
      <clipPath id="uncanny-window">
        <rect x="120" y="180" width="320" height="290" rx="18" />
      </clipPath>
      <clipPath id="uncanny-doorway">
        <rect x="1120" y="240" width="300" height="522" />
      </clipPath>
    </defs>

    <g data-part="carriage">
      <!-- panelled walls of the compartment -->
      <rect x="-40" y="-40" width="1680" height="980" :fill="c('wood')" />
      <rect x="-40" y="-40" width="1680" height="104" :fill="c('wood-2')" />
      <rect x="-40" y="60" width="1680" height="10" :fill="c('gold-2')" />
      <g :fill="c('wood-2')" opacity="0.35">
        <rect x="500" y="180" width="300" height="380" rx="6" />
        <rect x="860" y="180" width="220" height="380" rx="6" />
        <rect x="1470" y="120" width="110" height="560" rx="6" />
      </g>
      <g :stroke="c('wood-3')" stroke-width="3" fill="none" opacity="0.55">
        <rect x="520" y="200" width="260" height="340" rx="4" />
        <rect x="880" y="200" width="180" height="340" rx="4" />
        <path d="M 650 230 L 750 370 L 650 510 L 550 370 Z" />
      </g>

      <!-- the window, black night, telegraph poles flying past -->
      <rect x="100" y="160" width="360" height="330" rx="26" :fill="c('wood-2')" />
      <g clip-path="url(#uncanny-window)">
        <rect x="120" y="180" width="320" height="290" :fill="c('night')" />
        <circle cx="360" cy="236" r="15" :fill="c('moon')" />
        <path
          d="M 120 420 C 200 392 290 410 350 388 C 400 372 420 394 440 386 L 440 470 L 120 470 Z"
          :fill="c('night-2')"
        />
        <!-- the drift group slides left on a seamless loop (rotated so its +y runs leftward) -->
        <g data-part="scenery" transform="translate(470 0) rotate(90)">
          <g data-part="drift">
            <g v-for="k in 4" :key="k" :transform="`translate(0 ${(k - 1) * 300})`">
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
        <rect x="120" y="180" width="320" height="60" :fill="c('cloth-c')" />
        <rect x="120" y="236" width="320" height="8" :fill="c('wood-3')" />
        <rect x="272" y="244" width="16" height="16" rx="4" :fill="c('wood-3')" />
      </g>

      <!-- luggage rack: brass rods and netting, a valise on it -->
      <rect x="230" y="64" width="190" height="64" rx="8" :fill="c('wood-2')" />
      <rect x="230" y="84" width="190" height="8" :fill="c('gold-2')" />
      <rect x="310" y="70" width="30" height="12" rx="4" :fill="c('gold-2')" />
      <path
        d="M 70 132 L 820 132 M 70 112 L 820 112"
        :stroke="c('gold')"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path
        v-for="x in 13"
        :key="x"
        :d="`M ${60 + x * 54} 112 L ${60 + x * 54} 132`"
        :stroke="c('gold')"
        stroke-width="3"
      />

      <!-- the berth, made up for the night -->
      <rect x="60" y="600" width="780" height="64" rx="14" :fill="c('cloth-b')" />
      <rect x="60" y="600" width="780" height="18" rx="9" :fill="c('highlight')" opacity="0.3" />
      <ellipse cx="150" cy="592" rx="84" ry="30" :fill="c('highlight')" />
      <rect x="56" y="660" width="788" height="102" :fill="c('wood-2')" />
      <rect x="80" y="680" width="360" height="62" rx="6" :fill="c('wood')" opacity="0.6" />
      <rect x="460" y="680" width="360" height="62" rx="6" :fill="c('wood')" opacity="0.6" />

      <!-- carpet -->
      <rect x="-40" y="760" width="1680" height="180" :fill="c('cloth-a')" />
      <rect x="-40" y="760" width="1680" height="180" :fill="c('ink')" opacity="0.3" />
      <rect x="-40" y="756" width="1680" height="10" :fill="c('wood-2')" />

      <!-- an overcoat on its hook -->
      <circle cx="1525" cy="300" r="9" :fill="c('gold')" />
      <path
        d="M 1525 302 C 1490 310 1482 340 1480 380 L 1470 560 L 1580 560 L 1570 380 C 1568 340 1560 310 1525 302 Z"
        :fill="c('stone-2')"
      />
      <path
        d="M 1525 306 L 1512 380 L 1525 560"
        :stroke="c('ink')"
        stroke-width="3"
        fill="none"
        opacity="0.3"
      />

      <!-- night: the compartment is dim but for the lamp -->
      <rect x="-40" y="-40" width="1680" height="980" :fill="c('night')" opacity="0.32" />
      <g data-part="lamp-swing" data-pivot transform="translate(760 64)">
        <ellipse cx="0" cy="300" rx="430" ry="380" fill="url(#uncanny-pool)" />
      </g>

      <!-- the washroom doorway: casing, and the unlit closet beyond -->
      <rect x="1100" y="222" width="340" height="540" :fill="c('wood-2')" />
      <rect x="1100" y="222" width="340" height="12" :fill="c('gold-2')" opacity="0.6" />
      <g clip-path="url(#uncanny-doorway)">
        <rect x="1120" y="240" width="300" height="522" :fill="c('ink')" />
        <rect x="1120" y="240" width="300" height="522" :fill="c('night')" opacity="0.4" />
        <g :stroke="c('stone')" stroke-width="3" opacity="0.06">
          <path
            v-for="k in 12"
            :key="`h${k}`"
            :d="`M 1120 ${240 + k * 42} L 1420 ${240 + k * 42}`"
          />
          <path
            v-for="k in 6"
            :key="`v${k}`"
            :d="`M ${1120 + k * 46} 240 L ${1120 + k * 46} 762`"
          />
        </g>
        <path d="M 1250 540 L 1370 540 L 1354 586 L 1266 586 Z" :fill="c('stone')" opacity="0.08" />
        <rect x="1306" y="586" width="10" height="176" :fill="c('stone')" opacity="0.06" />
      </g>

      <!-- the hanging lamp (an outer swing for the jolts, an inner ambient sway) -->
      <g data-part="lamp-swing" data-pivot transform="translate(760 64)">
        <Lamp part="ceiling" kind="hanging" :scale="0.6" shade="gold-2" />
      </g>

      <!-- Freud, at the window in his dressing gown and travelling cap -->
      <Figure v-bind="FREUD" part="freud" :x="520" :y="762" :scale="1.2" />

      <!-- the washroom door, hinged on its left; a full-length glass on its inner face -->
      <g transform="translate(1120 762)">
        <g data-part="leaf" data-pivot>
          <g data-part="leaf-out">
            <rect x="0" y="-522" width="300" height="522" :fill="c('wood-2')" />
            <rect x="30" y="-490" width="240" height="210" rx="6" :fill="c('wood')" />
            <rect x="30" y="-250" width="240" height="220" rx="6" :fill="c('wood')" />
            <path
              d="M 150 -470 L 230 -385 L 150 -300 L 70 -385 Z"
              :fill="c('wood-3')"
              opacity="0.5"
            />
            <circle cx="272" cy="-262" r="12" :fill="c('gold')" />
            <rect x="0" y="-522" width="300" height="522" :fill="c('night')" opacity="0.2" />
          </g>
          <!-- inner face, seen through the leaf's flip: drawn unflipped, it comes out mirrored -->
          <g data-part="leaf-in" opacity="0">
            <rect x="0" y="-522" width="300" height="522" :fill="c('wood-3')" />
            <circle cx="272" cy="-262" r="10" :fill="c('gold')" />
            <!-- dark until the lamp catches it: the border is lost against the doorway -->
            <g data-part="leaf-dark">
              <rect x="0" y="-522" width="300" height="522" :fill="c('ink')" />
              <rect x="0" y="-522" width="300" height="522" :fill="c('night')" opacity="0.4" />
            </g>
            <clipPath id="uncanny-glass">
              <rect x="16" y="-506" width="268" height="494" />
            </clipPath>
            <g clip-path="url(#uncanny-glass)">
              <!-- the dark the glass gives back: the same as the washroom beyond -->
              <rect x="16" y="-506" width="268" height="494" :fill="c('ink')" />
              <!-- the man in the glass -->
              <g data-part="refl-pos" data-pivot transform="translate(112 0)">
                <Figure v-bind="FREUD" part="double" :scale="1.12" />
                <rect
                  data-part="refl-shade"
                  x="-130"
                  y="-420"
                  width="150"
                  height="420"
                  fill="url(#uncanny-shade)"
                />
                <ellipse
                  data-part="refl-brow"
                  cx="-12"
                  cy="-292"
                  rx="96"
                  ry="52"
                  fill="url(#uncanny-brow)"
                />
              </g>
              <!-- greyer, colder light in the glass (over the ink: the same dark as the doorway) -->
              <rect
                data-part="glass-tint"
                x="16"
                y="-506"
                width="268"
                height="494"
                :fill="c('night')"
                opacity="0.4"
              />
              <!-- faint streaks left on the glass once it is seen for what it is -->
              <g data-part="sheen" opacity="0">
                <path d="M 230 -506 L 284 -506 L 284 -440 L 120 -12 L 60 -12 Z" :fill="c('highlight')" opacity="0.07" />
                <path d="M 284 -360 L 284 -320 L 190 -12 L 170 -12 Z" :fill="c('highlight')" opacity="0.06" />
              </g>
              <!-- the band of lamplight that slides over the glass -->
              <g data-part="band" transform="translate(380 0)">
                <path d="M -40 -12 L 60 -506 L 130 -506 L 30 -12 Z" :fill="c('glow')" opacity="0.32" />
                <path d="M 50 -12 L 150 -506 L 166 -506 L 66 -12 Z" :fill="c('highlight')" opacity="0.3" />
              </g>
            </g>
            <!-- the gilt frame and the door's edge, unseen until the light finds them -->
            <g data-part="frame" opacity="0">
              <rect
                x="16"
                y="-506"
                width="268"
                height="494"
                fill="none"
                :stroke="c('gold-2')"
                stroke-width="10"
              />
              <path
                d="M 22 -500 L 278 -500 L 278 -18"
                fill="none"
                :stroke="c('glow')"
                stroke-width="3"
                opacity="0.8"
              />
              <rect x="294" y="-522" width="6" height="522" :fill="c('gold')" opacity="0.7" />
            </g>
            <g transform="translate(282 -504)">
              <g data-part="glint" data-pivot>
                <path
                  d="M 0 -26 L 5 -5 L 26 0 L 5 5 L 0 26 L -5 5 L -26 0 L -5 -5 Z"
                  :fill="c('highlight')"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, Lamp, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the elderly gentleman: full-length dressing gown, travelling cap, grey beard (Freud and his image) */
const FREUD = {
  body: 'robe',
  robe: 'cloth-d',
  trim: 'cloth-c',
  belt: 'cloth-c',
  hat: 'cap',
  hatColor: 'stone-2',
  hairColor: 'metal',
  beard: true,
  beardColor: 'metal',
  look: -0.6,
  mood: 'neutral',
  moodTo: ['stern', 'alarmed', 'sad'],
} as const

function build({ tl, p, establish, fall, sway, bob, shake, turn, blink, pop }: SceneApi) {
  /** the same part on Freud and on the man in the glass (one tween = perfect sync) */
  const both = (...parts: string[]) => `${p('freud', ...parts)}, ${p('double', ...parts)}`
  const swap = (sel: string, from: string, to: string, at: number) => {
    tl.to(`${sel} [data-part="${from}"]`, { opacity: 0, duration: 0.1 }, at)
    tl.to(`${sel} [data-part="${to}"]`, { opacity: 1, duration: 0.1 }, at)
  }
  const F = p('freud')
  const D = p('double')

  // night, the train rocking, the poles flying past; Freud at the window
  establish()
  fall(p('scenery'), 0, undefined, 0.9, 300)
  sway(p('ceiling'), 0, undefined, 3, 1.1)
  bob(p('carriage'), 0, undefined, 2, 0.5)
  blink('freud', 0.14)

  // a violent jolt: the room shakes, the lamp swings, the washroom door flies open
  shake(0.3, 14, 0.32)
  tl.to(p('lamp-swing'), { rotation: 16, duration: 0.14, ease: 'power2.out' }, 0.3)
  tl.to(p('lamp-swing'), { rotation: -8, duration: 0.32, ease: 'sine.inOut' }, 0.44)
  tl.to(p('lamp-swing'), { rotation: 4, duration: 0.3, ease: 'sine.inOut' }, 0.76)
  tl.to(p('lamp-swing'), { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, 1.06)
  tl.to(p('freud', 'pose'), { rotation: -3, duration: 0.08, yoyo: true, repeat: 1 }, 0.3)
  tl.to(p('leaf'), { scaleX: 0, duration: 0.12, ease: 'power1.in' }, 0.34)
  tl.set(p('leaf-out'), { opacity: 0 }, 0.46)
  tl.set(p('leaf-in'), { opacity: 1 }, 0.46)
  tl.to(p('leaf'), { scaleX: -0.84, duration: 0.16, ease: 'power2.out' }, 0.46)
  tl.to(p('leaf'), { scaleX: -0.92, duration: 0.45, ease: 'sine.inOut' }, 0.62)

  // …and out of the dark doorway an old man seems to step into the room
  tl.fromTo(
    p('refl-pos'),
    { x: 40, scale: 0.92 },
    { x: 112, scale: 1, duration: 0.55, ease: 'sine.inOut' },
    0.48
  )
  tl.to(p('refl-pos'), { y: -4, duration: 0.13, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.5)

  // Freud whirls round: so does he
  tl.to(both('eyes'), { x: 12, duration: 0.08 }, 0.95)
  tl.to(both('pose'), { y: -16, duration: 0.09, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.95)
  swap(F, 'face', 'face-alt', 0.97)
  swap(D, 'face', 'face-alt', 0.97)

  // he steps up to put the intruder out — and the intruder steps up, hand raised, in mirror image
  tl.to(F, { x: 610, duration: 0.3, ease: 'power2.out' }, 1.08)
  tl.to(p('refl-pos'), { x: 135, scale: 1.03, duration: 0.3, ease: 'power2.out' }, 1.08)
  tl.to(both('pose'), { rotation: 2, duration: 0.3 }, 1.08)
  turn(both('arm-r'), 1.1, -164, 0.24, 'back.out(1.6)')
  tl.to(
    both('arm-r'),
    { rotation: -156, duration: 0.07, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    1.38
  )

  // the lamp swings; a band of light slides over the glass and finds a gilt frame — a mirror
  tl.to(p('lamp-swing'), { rotation: -11, duration: 0.2, ease: 'power2.out' }, 1.52)
  tl.to(p('lamp-swing'), { rotation: 5, duration: 0.35, ease: 'sine.inOut' }, 1.72)
  tl.to(p('lamp-swing'), { rotation: 0, duration: 0.35, ease: 'sine.inOut' }, 2.07)
  tl.fromTo(p('band'), { x: 380 }, { x: -200, duration: 0.42, ease: 'power1.inOut' }, 1.56)
  tl.to(p('frame'), { opacity: 1, duration: 0.2 }, 1.64)
  tl.to(p('leaf-dark'), { opacity: 0.45, duration: 0.35 }, 1.62)
  tl.to(p('sheen'), { opacity: 1, duration: 0.3 }, 1.7)
  pop(p('glint'), 1.68, 0.22)
  tl.to(p('glint'), { opacity: 0, duration: 0.3 }, 1.95)
  tl.to(p('refl-shade'), { opacity: 0.4, duration: 0.3 }, 1.64)
  tl.to(p('refl-brow'), { opacity: 0, duration: 0.3 }, 1.64)
  tl.to(p('glass-tint'), { opacity: 0.16, duration: 0.3 }, 1.64)

  // dumbfounded: the hand comes slowly down (on both of them)
  swap(F, 'face-alt', 'face-alt-2', 1.74)
  swap(D, 'face-alt', 'face-alt-2', 1.74)
  tl.to(both('arm-r'), { rotation: -50, duration: 0.3, ease: 'power1.inOut' }, 1.74)
  tl.to(both('pose'), { rotation: 0, duration: 0.3 }, 1.74)

  // he turns away, disliking the look of the man; the man in the glass follows — a fraction late,
  // and his eyes never quite leave Freud
  tl.to(p('freud', 'eyes'), { x: -6, duration: 0.12 }, 2.02)
  turn(p('freud', 'head'), 2.02, -11, 0.3)
  turn(p('freud', 'arm-r'), 2.02, 0, 0.25)
  tl.to(F, { x: 560, duration: 0.4, ease: 'power2.inOut' }, 2.04)
  tl.to(p('freud', 'pose'), { rotation: -3, duration: 0.3 }, 2.04)
  swap(F, 'face-alt-2', 'face-alt-3', 2.06)
  tl.to(
    p('freud', 'arm-l'),
    { rotation: -120, scaleY: 0.6, duration: 0.28, ease: 'power2.out' },
    2.14
  )

  turn(p('double', 'arm-r'), 2.12, 0, 0.25)
  tl.to(p('refl-pos'), { x: 120, scale: 1, duration: 0.4, ease: 'power2.inOut' }, 2.16)
  tl.to(p('double', 'pose'), { rotation: -2, duration: 0.3 }, 2.18)
  swap(D, 'face-alt-2', 'face-alt-3', 2.2)
  tl.to(
    p('double', 'arm-l'),
    { rotation: -120, scaleY: 0.6, duration: 0.28, ease: 'power2.out' },
    2.26
  )
  turn(p('double', 'head'), 2.3, -3, 0.3)
  tl.to(p('double', 'eyes'), { x: 10, duration: 0.3, ease: 'sine.inOut' }, 2.32)
}
</script>
