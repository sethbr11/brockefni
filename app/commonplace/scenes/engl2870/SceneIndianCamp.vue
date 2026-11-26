<!--
  Indian Camp (Hemingway) — the end of the story, not its middle. Early morning on the lake: Nick
  and his father row back from the camp as the sun comes up over the hills. Nick sits in the stern
  trailing his hand in the water, which feels warm in the sharp chill; a bass jumps, making a
  circle in the water, and Nick feels quite sure he will never die.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1180, 620]" />

    <!-- the far shore: dark hills and pines the sun is coming up behind -->
    <path
      d="M 0 548 L 0 470 C 200 440 420 470 600 450 C 820 426 1000 470 1200 446 C 1380 426 1500 456 1600 450 L 1600 548 Z"
      :fill="c('green-4')"
    />
    <path :d="pines" :fill="c('green-2')" />
    <path d="M 0 540 L 1600 540 L 1600 552 L 0 552 Z" :fill="c('green-4')" />

    <!-- mist on the water -->
    <!-- (soft, broad banks rather than thin lines, which read as stray bars) -->
    <g data-part="mist" :fill="c('highlight')" opacity="0.2">
      <rect x="60" y="566" width="560" height="26" rx="13" />
      <rect x="140" y="572" width="400" height="14" rx="7" />
      <rect x="740" y="584" width="680" height="24" rx="12" />
      <rect x="840" y="590" width="480" height="12" rx="6" />
      <rect x="280" y="612" width="500" height="22" rx="11" />
    </g>

    <!-- the bass, jumping -->
    <g data-part="ring" transform="translate(1190 698)" opacity="0">
      <ellipse
        rx="40"
        ry="8"
        fill="none"
        :stroke="c('foam')"
        stroke-width="5"
      />
    </g>
    <KitPlace part="bass" :x="1150" :y="700" :scale="1.6">
      <path
        d="M -34 0 C -20 -16 18 -16 32 0 C 18 14 -20 14 -34 0 Z"
        :fill="c('green-5')"
      />
      <path d="M -34 0 L -52 -14 L -50 14 Z" :fill="c('green-5')" />
      <circle cx="20" cy="-3" r="3" :fill="c('ink')" />
    </KitPlace>

    <!-- the boat, Nick's father at the oars, Nick in the stern -->
    <Boat
      part="boat"
      kind="dinghy"
      :x="640"
      :y="712"
      :scale="1.25"
      hull="wood"
      stripe="cloth-c"
      :looms="LOOM"
      :oarlock-y="OARLOCK.r[1]"
    >
      <template #crew>
        <Figure
          part="nick"
          :x="-118"
          :y="-20"
          :scale="0.36"
          v-bind="cast.nickBoy"
          :look="0.6"
          :arm-l="35"
          mood="neutral"
          mood-to="happy"
        />
        <Figure
          part="father"
          :x="FATHER.x"
          :y="FATHER.y"
          :scale="FATHER.scale"
          body="coat"
          robe="wood-2"
          shirt="cloth-c"
          trim="wood-2"
          hair-color="ink"
          beard
          beard-color="ink"
          :look="-0.4"
          :arm-l="START.armL"
          :arm-r="START.armR"
        />
      </template>
    </Boat>
    <!-- Nick's hand trailing in the water, and the wake behind the stern -->
    <path
      data-part="wake"
      d="M 470 706 C 430 712 380 716 330 720 M 470 714 C 430 724 390 732 350 740"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.7"
    />
    <!-- the water in front, so the boat sits in the lake -->
    <path :d="frontWater" :fill="c('water')" />
    <!-- the sun's path on the water carries on down through the near water (the backdrop's own
         glint stops at its edge, which left a cut-off box floating on the lake) -->
    <clipPath :id="clipId"><path :d="frontWater" /></clipPath>
    <rect
      :clip-path="`url(#${clipId})`"
      x="1120"
      y="680"
      width="120"
      height="220"
      :fill="c('sun')"
      opacity="0.14"
    />
    <path
      d="M 160 760 q 50 -12 100 0 M 900 740 q 50 -12 100 0 M 1300 790 q 60 -14 120 0 M 520 820 q 60 -14 120 0"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.5"
    />
    <!-- the early light over everything -->
    <rect
      data-part="dawn"
      width="1600"
      height="900"
      :fill="c('glow-2')"
      opacity="0.22"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
// prettier-ignore
import {
  Backdrop,  Boat,  Figure,  KitPlace,  SceneStage,  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const frontWater =
  'M 0 696 C 120 690 240 702 360 696 S 600 690 720 696 S 960 702 1080 696 S 1320 690 1440 696 S 1560 702 1600 696 L 1600 900 L 0 900 Z'
const clipId = `cp-ic-${useId()}`

const pines = Array.from({ length: 24 }, (_, i) => {
  const x = i * 70 - 10
  const base = 548
  const h = 50 + ((i * 37) % 40)
  return `M ${x - 24} ${base} L ${x} ${base - h} L ${x + 24} ${base} Z`
}).join(' ')

/**
 * The rowing rig, in boat coordinates (y 0 = waterline). The oars are slaved to the father's
 * hands so he is always holding them: each stroke is driven by his body swing (leaning forward
 * towards the stern for the catch, back for the finish) and the height of his hands (raised to
 * bury the blades, dropped to lift them out). His arms are solved to put his hands at that height,
 * and each oar is then turned and foreshortened about its oarlock so its handle end sits in his
 * hand; the blade, on the other side of the oarlock, sweeps and dips as the lever dictates.
 */
const FATHER = { x: 26, y: -20, scale: 0.44 }
/** up on the gunwale (Boat's oarlock-y) */
const OARLOCK = { l: [-10, -62], r: [10, -62] } as const
/**
 * the oars' inboard length (Boat draws the looms this long). The outboard is 177 to the blade, so
 * the blade moves ~4.3× as far as his hands, the other way: a long sweep from a short pull
 */
const LOOM = 41
const ARM = 100 * FATHER.scale
const DEG = Math.PI / 180

/** hand heights: raised to bury the blades (≈ 15 below the waterline), dropped to lift them clear */
const HANDS_IN = -80
const HANDS_OUT = -68
/** body lean at the catch (reaching towards Nick in the stern) and at the finish */
const LEAN_CATCH = -14
const LEAN_FINISH = 10

interface RowPose {
  lean: number
  armL: number
  armR: number
  oarL: number
  reachL: number
  oarR: number
  reachR: number
}

/** where the near oar sits with its handle end at `hand`: its turn about the oarlock and foreshortening */
function oarTo(hand: number[]) {
  const [lx, ly] = OARLOCK.r
  const vx = hand[0]! - lx
  const vy = hand[1]! - ly
  let turn = Math.atan2(vy, vx) / DEG - 205 // Boat's shaft runs at 25° in the oar's frame
  turn -= 360 * Math.round(turn / 360)
  return { turn, reach: Math.hypot(vx, vy) / LOOM, v: [vx, vy] }
}

function rowPose(lean: number, handY: number): RowPose {
  const cos = Math.cos(lean * DEG)
  const sin = Math.sin(lean * DEG)
  /** a shoulder, carried round by the lean (which pivots at his feet) */
  const shoulder = (side: 'l' | 'r') => {
    const sx = (side === 'l' ? -56 : 56) * FATHER.scale
    const sy = -190 * FATHER.scale
    return [FATHER.x + sx * cos - sy * sin, FATHER.y + sx * sin + sy * cos]
  }
  /** the hand of an arm at `angle` (world), and the arm's rotation within the leaning body */
  const handAt = (s: number[], angle: number) => ({
    hand: [
      s[0]! - ARM * Math.sin(angle * DEG),
      s[1]! + ARM * Math.cos(angle * DEG),
    ],
    arm: angle - lean,
  })

  // right hand, on the near oar: at the wanted height, reaching towards the stern of the shoulder
  const sr = shoulder('r')
  const dy = Math.min(ARM, Math.max(-ARM, handY - sr[1]!))
  const right = handAt(sr, Math.atan2(Math.sqrt(ARM * ARM - dy * dy), dy) / DEG)
  const near = oarTo(right.hand)

  // left hand, on the far oar: that oar pulls in step with the near one, so it's posed the same;
  // its handle end lies behind his body, and the left hand reaches as near to it as it can
  const sl = shoulder('l')
  const grip = [OARLOCK.l[0] + near.v[0]!, OARLOCK.l[1] + near.v[1]!]
  const left = handAt(
    sl,
    Math.atan2(-(grip[0]! - sl[0]!), grip[1]! - sl[1]!) / DEG
  )

  return {
    lean,
    armL: left.arm,
    armR: right.arm,
    oarL: near.turn,
    reachL: near.reach,
    oarR: near.turn,
    reachR: near.reach,
  }
}

const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const sineInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2
/** progress of a move from `a` to `b` seconds, eased, clamped to 0…1 */
const span = (u: number, a: number, b: number, ease: (t: number) => number) =>
  ease(Math.min(1, Math.max(0, (u - a) / (b - a))))

/** four full strokes of 0.65 s, ending on the last finish with the blades out */
const STROKE = 0.65
const STROKES = 4
function rowAt(t: number): RowPose {
  const i = Math.min(STROKES - 1, Math.floor(t / STROKE))
  const u = t - i * STROKE
  const last = i === STROKES - 1
  // drive: swing back from the catch to the finish; recovery: forward again
  let lean =
    LEAN_CATCH + (LEAN_FINISH - LEAN_CATCH) * span(u, 0.06, 0.36, inOut)
  if (!last)
    lean += (LEAN_CATCH - LEAN_FINISH) * span(u, 0.4, STROKE, sineInOut)
  // catch: hands up, blades in; finish: hands down, blades out
  const handY =
    HANDS_OUT +
    (HANDS_IN - HANDS_OUT) *
      (span(u, 0, 0.08, (x) => x * x) -
        span(u, 0.36, 0.44, (x) => 1 - (1 - x) ** 2))
  return rowPose(lean, handY)
}
const START = rowAt(0)

function build({ tl, p, establish, bob, blink }: SceneApi) {
  tl.set(p('bass'), { opacity: 0 }, 0)
  establish()

  // the sun comes up behind the hills; the dawn light warms and fades
  tl.to(p('sun'), { y: '-=230', duration: 2.6, ease: 'power1.out' }, 0)
  tl.to(p('dawn'), { opacity: 0.08, duration: 2.6 }, 0)
  tl.to(p('mist'), { x: 60, opacity: 0.12, duration: 2.6, ease: 'none' }, 0)

  // his father rows them home across the still lake
  tl.to(p('boat'), { x: 780, duration: 2.6, ease: 'power1.inOut' }, 0)
  tl.to(p('wake'), { x: 140, duration: 2.6, ease: 'power1.inOut' }, 0)
  // four full strokes, sampled every frame from the rig so the oars never leave his hands
  const FPS = 60
  const frames = Array.from(
    { length: Math.round(STROKE * STROKES * FPS) },
    (_, k) => rowAt((k + 1) / FPS)
  )
  // keep each angle continuous from frame to frame (atan2 wraps at ±180°)
  const turns = ['armL', 'armR', 'oarL', 'oarR'] as const
  let before = START
  for (const f of frames) {
    for (const k of turns) f[k] -= 360 * Math.round((f[k] - before[k]) / 360)
    before = f
  }
  const track = (target: string, prop: string, key: keyof RowPose) =>
    tl.to(
      target,
      {
        keyframes: frames.map((f) => ({
          [prop]: f[key],
          duration: 1 / FPS,
          ease: 'none',
        })),
      },
      0
    )
  tl.set(p('father', 'pose'), { rotation: START.lean }, 0)
  tl.set(p('boat', 'oar-l'), { rotation: START.oarL }, 0)
  tl.set(p('boat', 'oar-l-reach'), { scaleX: START.reachL }, 0)
  tl.set(p('boat', 'oar-r'), { rotation: START.oarR }, 0)
  tl.set(p('boat', 'oar-r-reach'), { scaleX: START.reachR }, 0)
  track(p('father', 'pose'), 'rotation', 'lean')
  track(p('father', 'arm-l'), 'rotation', 'armL')
  track(p('father', 'arm-r'), 'rotation', 'armR')
  track(p('boat', 'oar-l'), 'rotation', 'oarL')
  track(p('boat', 'oar-l-reach'), 'scaleX', 'reachL')
  track(p('boat', 'oar-r'), 'rotation', 'oarR')
  track(p('boat', 'oar-r-reach'), 'scaleX', 'reachR')
  bob(p('boat', 'hull'), 0, undefined, 3, 1.4)
  blink('nick', 0.6)

  // a bass jumps, making a circle in the water
  tl.to(p('bass'), { opacity: 1, duration: 0.05 }, 1.1)
  tl.to(p('bass'), { y: 590, duration: 0.25, ease: 'power2.out' }, 1.1)
  tl.to(p('bass'), { y: 702, duration: 0.25, ease: 'power2.in' }, 1.35)
  tl.fromTo(
    p('bass'),
    { rotation: -40 },
    { rotation: 60, duration: 0.5, ease: 'none' },
    1.1
  )
  tl.set(p('bass'), { opacity: 0 }, 1.6)
  tl.set(p('ring'), { opacity: 0.9 }, 1.6)
  tl.from(
    p('ring'),
    {
      scale: 0.3,
      transformOrigin: '50% 50%',
      duration: 0.6,
      ease: 'power2.out',
    },
    1.6
  )
  tl.to(p('ring'), { opacity: 0, duration: 0.5 }, 1.9)

  // Nick turns to watch it, and is quite sure he will never die
  tl.to(p('nick', 'eyes'), { x: 10, duration: 0.2 }, 1.2)
  tl.to(p('nick', 'head'), { rotation: 8, duration: 0.3 }, 1.2)
  tl.to(p('nick', 'face'), { opacity: 0, duration: 0.15 }, 1.75)
  tl.to(p('nick', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.75)
}
</script>
