<!--
  Mowing — "There was never a sound beside the wood but one, / And that was my long scythe
  whispering to the ground." Frost swings his scythe through the tall grass; a swath falls,
  pale orchises with it, and a bright green snake slips away.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" />
    <!-- the farm across the valley, and an old wall along the hill -->
    <Farmhouse kind="house" :x="230" :y="640" :scale="0.38" />
    <Farmhouse kind="barn" :x="390" :y="645" :scale="0.36" />
    <Tree kind="round" :x="1450" :y="730" :scale="0.9" />
    <Tree kind="round" :x="80" :y="690" :scale="0.45" />

    <!-- the mown side: stubble and windrows of cut hay drying in the sun -->
    <Meadow :x="0" :y="770" :width="700" :depth="130" grass="short" :seed="7" />
    <path :d="windrow(790)" :fill="c('green-5')" />
    <path
      :d="windrow(790)"
      :fill="c('gold')"
      opacity="0.35"
      transform="translate(0 -5)"
    />
    <path :d="windrow(846)" :fill="c('green-5')" />
    <path
      :d="windrow(846)"
      :fill="c('gold')"
      opacity="0.35"
      transform="translate(0 -5)"
    />

    <!-- the standing meadow ahead of the scythe -->
    <Meadow :x="640" :y="770" :width="960" :depth="130" flowers :seed="9" />
    <path data-part="swath-mass" :d="uncut(650, 900)" :fill="c('near')" />
    <path :d="uncut(890, 1620)" :fill="c('near')" />

    <!-- standing grass -->
    <g
      v-for="(b, i) in blades"
      :key="i"
      :data-part="b.cut ? 'cut' : 'stand'"
      data-pivot
      :transform="`translate(${b.x} ${b.y})`"
    >
      <path
        :d="`M -7 0 C -6 ${-b.h * 0.6} -2 ${-b.h * 0.9} ${b.lean} ${-b.h} C 2 ${-b.h * 0.9} 6 ${-b.h * 0.6} 7 0 Z`"
        :fill="c(b.col)"
      />
      <circle
        v-if="b.flower"
        :cx="b.lean"
        :cy="-b.h"
        r="9"
        :fill="c(b.flower)"
      />
    </g>

    <!-- Frost, drawn over the standing grass so his scythe stays in view as it cuts -->
    <Figure
      part="frost"
      v-bind="cast.frost"
      :x="FROST.x"
      :y="FROST.y"
      :scale="FROST.scale"
      :look="0.8"
      :arm-l="REST.armL"
      :arm-r="REST.armR"
    >
      <template #hand-l>
        <!-- the scythe, held two-handed: his left hand on the top of the snath, his right on the
             lower nib. The snath runs down and toward us to the heel, where the curved blade lies
             along the ground at right angles to it, edge leading into the grass. build() poses
             both arms, the snath's foreshortening and the blade every frame of the stroke. -->
        <g data-part="scythe" data-pivot :transform="`rotate(${REST.scythe})`">
          <g data-part="snath" data-pivot :transform="`scale(1 ${REST.k})`">
            <!-- weathered ash, outlined so it reads against his brown coat -->
            <path
              v-for="[col, w] in [
                ['wood-2', 15],
                ['wood-3', 9],
              ]"
              :key="col"
              :d="`M 0 22 C 7 -60 -9 -${SNATH.len - 110} 0 -${SNATH.len}`"
              fill="none"
              :stroke="c(col)"
              :stroke-width="w"
              stroke-linecap="round"
            />
            <!-- the lower nib, under his right hand -->
            <path
              v-for="[col, w] in [
                ['wood-2', 14],
                ['wood-3', 8],
              ]"
              :key="`nib-${col}`"
              :d="`M -2 -${SNATH.grip} L 26 -${SNATH.grip + 12}`"
              :stroke="c(col)"
              :stroke-width="w"
              stroke-linecap="round"
            />
          </g>
          <g
            data-part="heel"
            :transform="`translate(0 ${-SNATH.len * REST.k})`"
          >
            <g
              data-part="blade"
              data-pivot
              :transform="`rotate(${REST.blade})`"
            >
              <path
                d="M -6 -9 C 50 -18 120 -20 178 -36 C 128 -12 60 -1 -6 9 Z"
                :fill="c('metal')"
                :stroke="c('ink')"
                stroke-width="2"
                stroke-opacity="0.35"
                stroke-linejoin="round"
              />
              <path
                d="M -4 -7 C 50 -16 120 -18 170 -33 C 120 -16 55 -9 -4 -2 Z"
                :fill="c('highlight')"
                opacity="0.6"
              />
              <!-- the ring that clamps the blade's tang to the snath -->
              <rect
                x="-12"
                y="-11"
                width="16"
                height="22"
                rx="4"
                :fill="c('ink')"
              />
            </g>
          </g>
        </g>
      </template>
    </Figure>

    <!-- the scythe's whisper: a trail along the path the blade's tip actually sweeps -->
    <path
      data-part="swish"
      pathLength="1"
      :d="SWISH"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="8"
      stroke-linecap="round"
      opacity="0.8"
    />
    <!-- the bright green snake, slithering flat along the ground -->
    <KitPlace part="snake" :x="760" :y="852">
      <g data-part="wave" data-pivot>
        <path
          :d="snakeBody"
          fill="none"
          :stroke="c('green-2')"
          stroke-width="22"
          stroke-linecap="round"
        />
        <path
          :d="snakeBody"
          fill="none"
          :stroke="c('green-3')"
          stroke-width="15"
          stroke-linecap="round"
        />
      </g>
      <ellipse
        cx="226"
        cy="0"
        rx="22"
        ry="14"
        :fill="c('green-3')"
        :stroke="c('green-2')"
        stroke-width="3"
      />
      <circle cx="236" cy="-5" r="3.5" :fill="c('ink')" />
      <path
        d="M 248 2 L 266 0 M 258 1 L 266 6"
        :stroke="c('red')"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Farmhouse,  Figure,  KitPlace,  Meadow,  SceneStage,  Tree,  c,
  cast,  type SceneApi,
} from '../kit'
import { rng } from '../kit/util'

defineProps<{ period: string; title: string; initial?: string }>()

/** the snath's full length and how far down it the right hand's nib sits (figure units) */
const SNATH = { len: 290, grip: 100 }
/** where Frost stands in the scene */
const FROST = { x: 560, y: 800, scale: 0.9 }
/** samples per second for the solved strokes: every rendered frame is a solved pose */
const FPS = 60

/** one frame of the mowing pose: arm, snath and blade angles plus the snath's foreshortening */
interface Pose {
  heel: [number, number]
  lean: number
  armL: number
  armR: number
  scythe: number
  k: number
  blade: number
}

const DEG = Math.PI / 180
const SHOULDER_L = [-56, -190] as const
const SHOULDER_R = [56, -190] as const
const ARM = 100

/**
 * Pose Frost so the blade's heel sits at `heel` (figure units from his feet, x right, y down: a
 * point on the ground in front of him) with his body leaning `lean`°. The left hand holds the top
 * of the snath; the snath runs from it to the heel (foreshortened, since it points down and
 * toward us), and the left-arm angle is solved so the nib down the snath lands in the right hand.
 * The blade is turned back level, pointing along the ground toward the uncut grass.
 */
function solvePose(heel: [number, number], lean: number, prev?: Pose): Pose {
  const cos = Math.cos(-lean * DEG)
  const sin = Math.sin(-lean * DEG)
  const tx = heel[0] * cos - heel[1] * sin
  const ty = heel[0] * sin + heel[1] * cos
  const reach = (a: number) => {
    const lx = SHOULDER_L[0] - ARM * Math.sin(a * DEG)
    const ly = SHOULDER_L[1] + ARM * Math.cos(a * DEG)
    const f = SNATH.grip / SNATH.len
    const gx = lx + (tx - lx) * f
    const gy = ly + (ty - ly) * f
    return {
      lx,
      ly,
      gx,
      gy,
      miss: Math.hypot(gx - SHOULDER_R[0], gy - SHOULDER_R[1]) - ARM,
    }
  }
  // left arm swung in across the chest: scan for the root nearest the last frame's angle
  let best: number | undefined
  const near = prev?.armL ?? -65
  for (let a = -120; a < 40; a += 1) {
    const m0 = reach(a).miss
    const m1 = reach(a + 1).miss
    if (Math.sign(m0) === Math.sign(m1)) continue
    let lo = a
    let hi = a + 1
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2
      if (Math.sign(reach(mid).miss) === Math.sign(m0)) lo = mid
      else hi = mid
    }
    const root = (lo + hi) / 2
    if (best === undefined || Math.abs(root - near) < Math.abs(best - near))
      best = root
  }
  const armL = best ?? near
  const { lx, ly, gx, gy } = reach(armL)
  const snath = Math.atan2(tx - lx, -(ty - ly)) / DEG
  // keep each angle within a half-turn of the last frame's; with no last frame, within ±180°,
  // which is how GSAP reads a rotation back off the SVG (a rest angle of 212° comes back as
  // −148°, and the first keyframe would then spin the scythe a full turn round his hand)
  const unwrap = (v: number, ref = 0) => v - 360 * Math.round((v - ref) / 360)
  return {
    heel,
    lean,
    armL,
    armR: Math.atan2(-(gx - SHOULDER_R[0]), gy - SHOULDER_R[1]) / DEG,
    scythe: unwrap(snath - armL, prev?.scythe),
    k: Math.hypot(tx - lx, ty - ly) / SNATH.len,
    // level, with the tip lifted a touch as the blade lies off along the ground
    blade: unwrap(-(lean + snath) - 3, prev?.blade),
  }
}

/** the scythe drawn back ready to cut (heel out past his right side) — the scene opens here.
 *  There's no windup on screen: swinging the blade back from in front of him whipped the snath
 *  round the top of the handle, across his legs, in a few frames, which read as a glitch. */
const WOUND = { heel: [-90, 12] as [number, number], lean: -6 }
const REST = solvePose(WOUND.heel, WOUND.lean)
/** where the heel settles after the stroke, just ahead of his left foot */
const SETTLED = { heel: [150, 18] as [number, number], lean: 0 }

const eases: Record<string, (t: number) => number> = {
  'power1.inOut': (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  // the cut: starts from rest but reaches full speed within a few frames, then a long
  // follow-through as the blade slows through the end of the swath
  swing: (t) => {
    const x = t ** 0.8
    return x * x * (3 - 2 * x)
  },
}

/**
 * Sample a move of the heel from one ground point to another (with `bow` added to y mid-move:
 * + swings it nearer us, − lifts it) and the lean from one angle to another, eased, into a
 * pose per frame over `dur` seconds.
 */
function stroke(
  from: { heel: [number, number]; lean: number },
  to: { heel: [number, number]; lean: number },
  bow: number,
  ease: string,
  prev: Pose,
  dur: number
): Pose[] {
  const n = Math.round(dur * FPS)
  const out: Pose[] = []
  let last = prev
  for (let i = 1; i <= n; i++) {
    const e = eases[ease]!(i / n)
    const heel: [number, number] = [
      from.heel[0] + (to.heel[0] - from.heel[0]) * e,
      from.heel[1] +
        (to.heel[1] - from.heel[1]) * e +
        bow * Math.sin(Math.PI * e),
    ]
    last = solvePose(heel, from.lean + (to.lean - from.lean) * e, last)
    out.push(last)
  }
  return out
}

const FOLLOWED = { heel: [220, 10] as [number, number], lean: 8 }
const T = {
  swing: { at: 0.5, dur: 0.26 },
  back: { at: 1.6, dur: 0.5 },
}
const SWING = stroke(WOUND, FOLLOWED, 14, 'swing', REST, T.swing.dur)
const BACK = stroke(
  FOLLOWED,
  SETTLED,
  -10,
  'power1.inOut',
  SWING.at(-1)!,
  T.back.dur
)

/**
 * The blade's tip in scene coordinates for a pose. The blade always lies 3° off level (see
 * solvePose), so the tip sits a fixed offset from the heel, which is a point on the ground.
 */
function tipAt(q: Pose): [number, number] {
  const a = -3 * DEG
  const [bx, by] = [178, -36]
  return [
    FROST.x + FROST.scale * (q.heel[0] + bx * Math.cos(a) - by * Math.sin(a)),
    FROST.y + FROST.scale * (q.heel[1] + bx * Math.sin(a) + by * Math.cos(a)),
  ]
}
/** the tip's track through the swing (from the wound-back start) and how far along it each frame is */
const SWING_TIPS = [REST, ...SWING].map(tipAt)
const SWING_ALONG = (() => {
  const d = [0]
  for (let i = 1; i < SWING_TIPS.length; i++)
    d.push(
      d[i - 1]! +
        Math.hypot(
          SWING_TIPS[i]![0] - SWING_TIPS[i - 1]![0],
          SWING_TIPS[i]![1] - SWING_TIPS[i - 1]![1]
        )
    )
  return d.map((v) => v / d.at(-1)!)
})()
const SWISH =
  'M ' +
  SWING_TIPS.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')
/** the moment in the swing that the blade's tip passes `x` in the scene */
function tipPasses(x: number) {
  const i = SWING_TIPS.findIndex(([tx]) => tx >= x)
  return T.swing.at + (i < 0 ? SWING.length : i) / FPS
}

/** a flat S-wave, tail at 0, ending at the head (x ≈ 210) */
const snakeBody =
  'M 0 0 C 18 -16 36 -16 54 0 S 90 16 108 0 S 144 -16 162 0 S 192 12 208 0'

/** a lumpy row of raked hay from the left edge to the mower */
function windrow(y: number) {
  let d = `M -20 ${y}`
  for (let x = -20; x < 600; x += 40)
    d += ` Q ${x + 20} ${y - 22 - ((x * 7) % 9)} ${x + 40} ${y}`
  return d + ` L 600 ${y + 10} L -20 ${y + 10} Z`
}
/** the dense standing grass behind the front blades: a spiky silhouette */
function uncut(x0: number, x1: number) {
  let d = `M ${x0} 810`
  for (let x = x0, i = Math.round(x0 / 18); x < x1; x += 18, i++) {
    const h = 120 + ((i * 53) % 50)
    d += ` L ${x + 9} ${800 - h} L ${x + 18} ${800 - h * 0.55}`
  }
  return d + ` L ${x1} 820 L ${x0} 820 Z`
}

const r = rng(14)
const blades = Array.from({ length: 70 }, (_, i) => {
  const x = 660 + i * 13 + r() * 8
  return {
    x,
    y: 800 + r() * 30,
    h: 130 + r() * 70,
    lean: (r() - 0.5) * 20,
    col: r() > 0.5 ? 'mid' : 'green-5',
    flower: r() > 0.88 ? (r() > 0.5 ? 'cloth-d' : 'highlight') : undefined,
    cut: x < 900,
  }
})

function build({ tl, p, establish, sway }: SceneApi) {
  tl.set(p('swish'), { opacity: 0, strokeDasharray: 1, strokeDashoffset: 1 }, 0)
  establish()
  sway(p('stand'), 0, undefined, 4, 1.4)
  // the rest pose, stated outright so every later keyframe starts from exactly these angles
  tl.set(p('frost', 'scythe'), { rotation: REST.scythe }, 0)
  tl.set(p('frost', 'blade'), { rotation: REST.blade }, 0)

  /** play a run of poses from `at`, one per frame: every rig part steps through its samples */
  const move = (poses: Pose[], at: number) => {
    const step = 1 / FPS
    const keys = (f: (q: Pose) => Record<string, number>) =>
      poses.map((q) => ({ ...f(q), duration: step, ease: 'none' }))
    tl.to(
      p('frost', 'pose'),
      { keyframes: keys((q) => ({ rotation: q.lean })) },
      at
    )
    tl.to(
      p('frost', 'arm-l'),
      { keyframes: keys((q) => ({ rotation: q.armL })) },
      at
    )
    tl.to(
      p('frost', 'arm-r'),
      { keyframes: keys((q) => ({ rotation: q.armR })) },
      at
    )
    tl.to(
      p('frost', 'scythe'),
      { keyframes: keys((q) => ({ rotation: q.scythe })) },
      at
    )
    tl.to(
      p('frost', 'snath'),
      { keyframes: keys((q) => ({ scaleY: q.k })) },
      at
    )
    tl.to(
      p('frost', 'heel'),
      { keyframes: keys((q) => ({ y: -SNATH.len * q.k })) },
      at
    )
    tl.to(
      p('frost', 'blade'),
      { keyframes: keys((q) => ({ rotation: q.blade })) },
      at
    )
  }

  // drawn back as the curtain lifts, then the long swing: the scythe whispers through the grass, its trail drawn frame by frame
  // right up to the blade's tip (autoRound off: the offset only runs 1 → 0)
  move(SWING, T.swing.at)
  tl.to(p('swish'), { opacity: 0.8, duration: 0.08 }, T.swing.at)
  tl.to(
    p('swish'),
    {
      keyframes: SWING_ALONG.slice(1).map((s) => ({
        strokeDashoffset: 1 - s,
        duration: 1 / FPS,
        ease: 'none',
        autoRound: false,
      })),
    },
    T.swing.at
  )
  tl.to(
    p('swish'),
    { opacity: 0, duration: 0.35 },
    T.swing.at + T.swing.dur + 0.08
  )

  // each stem falls as the blade's tip reaches it, and the mass behind goes down with them
  const cutAt = blades.filter((b) => b.cut).map((b) => tipPasses(b.x))
  const firstCut = cutAt[0] ?? T.swing.at
  tl.to(
    p('cut'),
    {
      rotation: 82,
      duration: 0.16,
      ease: 'power1.in',
      stagger: (i: number) => (cutAt[i] ?? firstCut) - firstCut,
    },
    firstCut
  )
  tl.to(
    p('swath-mass'),
    {
      scaleY: 0.15,
      transformOrigin: '50% 100%',
      duration: tipPasses(900) - tipPasses(650) + 0.15,
      ease: 'power1.in',
    },
    tipPasses(650)
  )

  // a bright green snake darts out of the cut grass and slithers off
  tl.from(p('snake'), { opacity: 0, x: '-=60', duration: 0.25 }, 0.9)
  tl.fromTo(
    p('snake', 'wave'),
    { scaleY: 1 },
    { scaleY: -1, duration: 0.14, yoyo: true, repeat: 8, ease: 'sine.inOut' },
    0.9
  )
  tl.to(p('snake'), { x: 1330, duration: 1.4, ease: 'power1.in' }, 0.95)

  // Frost steps forward into the new swath, ready for the next stroke
  move(BACK, T.back.at)
  tl.to(p('frost'), { x: '+=120', duration: 0.6, ease: 'power1.inOut' }, 1.7)
}
</script>
