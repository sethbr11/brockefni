<!--
  Birches — "One could do worse than be a swinger of birches." A boy climbs a birch to the very
  top, flings out, and the tree bows him gently down to the ground; he lets go and it springs
  back up. Older birches stand bent across the hillside from the ice-storms.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[1300, 150]" />

    <!-- a far woodline and an old stone wall -->
    <Tree
      v-for="(t, i) in woodline"
      :key="`w${i}`"
      kind="pine"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      :leaves="i % 2 ? 'green-4' : 'green-2'"
    />
    <Wall :x="800" :y="705" :width="1600" :rows="1" :scale="0.32" :seed="5" />

    <!-- darker, straighter trees, and birches the ice-storms bent -->
    <Tree kind="pine" :x="330" :y="730" :scale="0.75" leaves="green-4" />
    <Tree kind="pine" :x="1520" :y="740" :scale="0.85" leaves="green-4" />
    <Tree kind="birch" :x="180" :y="760" :scale="0.8" :rotate="-22" />
    <Tree kind="birch" :x="470" :y="770" :scale="0.9" :rotate="26" />
    <Tree kind="birch" :x="640" :y="760" :scale="0.75" :rotate="16" />

    <Meadow :x="0" :y="780" :width="1600" :depth="120" flowers :seed="27" />

    <Tree part="birch" kind="birch" :x="TREE.x" :y="TREE.y" :scale="TREE.s">
      <!-- the boy, hanging from his hands (the group's origin), rides the bend -->
      <KitPlace part="hang" :x="0" :y="HANG_START">
        <Figure
          part="boy"
          :x="0"
          :y="BOY_DROP / TREE.s"
          :scale="BOY.s / TREE.s"
          v-bind="BOY.look"
          :arm-l="172"
          :arm-r="-172"
          mood="happy"
        />
      </KitPlace>
    </Tree>

    <!-- the same boy, landed (shown when he lets go) -->
    <Figure
      part="landed"
      :x="LAND.x"
      :y="TREE.y"
      :scale="BOY.s"
      v-bind="BOY.look"
      :arm-l="150"
      :arm-r="-150"
      mood="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  Meadow,  SceneStage,  Tree,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const woodline: [number, number, number][] = [
  [700, 640, 0.36],
  [790, 630, 0.42],
  [880, 640, 0.34],
  [1100, 650, 0.4],
  [1200, 640, 0.36],
  [1290, 650, 0.42],
]

const TREE = { x: 960, y: 790, s: 1.1 }
const BOY = {
  s: 0.44,
  /** a farm boy around 1915: jacket, knickers, flat cap */
  look: {
    body: 'coat',
    robe: 'cloth-b',
    shirt: 'cloth-c',
    trim: 'cloth-c',
    legs: 'wood-2',
    hat: 'cap',
    hatColor: 'stone-2',
    hairColor: 'gold',
  } as const,
}
/** feet hang this far below the hands (world units): arms overhead ≈ 300 figure units */
const BOY_DROP = BOY.s * 300
/** hands' height in the upper segment at the start (feet on the ground) and at the crown */
const HANG_START = 260 - BOY_DROP / TREE.s
const HANG_TOP = -125
/** the bend at each joint, added up the trunk (degrees, + = toward the right) */
const BEND = { low: 30, mid: 36, top: 40 }

/** where the boy's feet land when the tree has bowed him down (world coords) */
const LAND = (() => {
  const rad = (d: number) => (d * Math.PI) / 180
  const seg = 130 * TREE.s
  const a1 = rad(BEND.low)
  const a2 = rad(BEND.low + BEND.mid)
  const a3 = rad(BEND.low + BEND.mid + BEND.top)
  return {
    x:
      TREE.x +
      seg * Math.sin(a1) +
      seg * Math.sin(a2) +
      -HANG_TOP * TREE.s * Math.sin(a3),
  }
})()

function build({ tl, p, establish, turn }: SceneApi) {
  tl.set(p('landed'), { opacity: 0 }, 0)
  establish()

  // he climbs hand over hand, one hitch at a time, up to the crown
  const hitches = 5
  const step = (HANG_START - HANG_TOP) / hitches
  for (let i = 0; i < hitches; i++) {
    const at = 0.15 + i * 0.19
    const left = i % 2 === 0
    turn(p('boy', 'arm-l'), at - 0.06, left ? 178 : 150, 0.1)
    turn(p('boy', 'arm-r'), at - 0.06, left ? -150 : -178, 0.1)
    tl.to(
      p('birch', 'hang'),
      { y: HANG_START - step * (i + 1), duration: 0.13, ease: 'power2.out' },
      at
    )
    tl.to(
      p('boy', 'pose'),
      { rotation: left ? 5 : -5, duration: 0.13, ease: 'sine.inOut' },
      at
    )
  }
  turn(p('boy', 'arm-l'), 1.05, 172, 0.08)
  turn(p('boy', 'arm-r'), 1.05, -172, 0.08)
  tl.to(p('boy', 'pose'), { rotation: 0, duration: 0.1 }, 1.05)

  // near the top the slim crown starts to give under his weight
  turn(p('birch', 'trunk-top'), 0.7, 9, 0.4, 'sine.inOut')
  turn(p('birch', 'trunk-mid'), 0.8, 4, 0.35, 'sine.inOut')

  // he flings out, feet first…
  tl.to(
    p('birch', 'hang'),
    { rotation: -22, duration: 0.15, ease: 'power2.out' },
    1.1
  )

  // …and the birch bows him slowly down to the ground
  turn(p('birch', 'trunk'), 1.22, BEND.low, 0.75, 'power2.inOut')
  turn(p('birch', 'trunk-mid'), 1.25, BEND.mid, 0.75, 'power2.inOut')
  turn(p('birch', 'trunk-top'), 1.28, BEND.top, 0.75, 'power2.inOut')
  turn(
    p('birch', 'hang'),
    1.25,
    -(BEND.low + BEND.mid + BEND.top),
    0.78,
    'power2.inOut'
  )

  // he lets go — and the tree springs back up
  tl.set(p('birch', 'hang'), { opacity: 0 }, 2.03)
  tl.set(p('landed'), { opacity: 1 }, 2.03)
  tl.from(p('landed'), { y: '-=20', duration: 0.22, ease: 'bounce.out' }, 2.03)
  turn(p('birch', 'trunk'), 2.05, 0, 0.7, 'elastic.out(1, 0.4)')
  turn(p('birch', 'trunk-mid'), 2.05, 0, 0.7, 'elastic.out(1, 0.38)')
  turn(p('birch', 'trunk-top'), 2.05, 0, 0.7, 'elastic.out(1, 0.35)')
  turn(p('landed', 'arm-l'), 2.2, 170, 0.22, 'back.out(2)')
  turn(p('landed', 'arm-r'), 2.2, -170, 0.22, 'back.out(2)')
}
</script>
