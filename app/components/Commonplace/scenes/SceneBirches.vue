<!--
  Birches — "One could do worse than be a swinger of birches." A boy climbs a birch to the very
  top, flings out, and the tree bows him gently down to the ground; he lets go and it springs
  back up. Older birches stand bent across the hillside from the ice-storms.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[1300, 150]" />

    <!-- darker, straighter trees, and birches the ice-storms bent -->
    <Tree kind="pine" :x="330" :y="730" :scale="0.75" leaves="green-4" />
    <Tree kind="pine" :x="1520" :y="740" :scale="0.85" leaves="green-4" />
    <Tree kind="birch" :x="180" :y="760" :scale="0.8" :rotate="-22" />
    <Tree kind="birch" :x="470" :y="770" :scale="0.9" :rotate="26" />
    <Tree kind="birch" :x="640" :y="760" :scale="0.75" :rotate="-18" />

    <Tree part="birch" kind="birch" :x="TREE.x" :y="TREE.y" :scale="TREE.s">
      <!-- the boy, hanging from his hands (the group's origin), rides the bend -->
      <KitPlace part="hang" :x="0" :y="HANG_START">
        <Figure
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
import {
  Backdrop,
  Figure,
  KitPlace,
  SceneStage,
  Tree,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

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

function build({ tl, p, establish, bob, turn }: SceneApi) {
  tl.set(p('landed'), { opacity: 0 }, 0)
  establish()

  // he climbs carefully to the top branches
  tl.to(
    p('birch', 'hang'),
    { y: HANG_TOP, duration: 0.8, ease: 'power1.inOut' },
    0.2
  )
  bob(p('birch', 'hang'), 0.2, 0.8, 10, 0.2)

  // flings outward, feet first, and the birch bows him down to the ground
  turn(p('birch', 'trunk'), 1.1, BEND.low, 0.7, 'power2.inOut')
  turn(p('birch', 'trunk-mid'), 1.13, BEND.mid, 0.7, 'power2.inOut')
  turn(p('birch', 'trunk-top'), 1.16, BEND.top, 0.7, 'power2.inOut')
  turn(
    p('birch', 'hang'),
    1.1,
    -(BEND.low + BEND.mid + BEND.top),
    0.76,
    'power2.inOut'
  )

  // he lets go — and the tree springs back up
  tl.set(p('birch', 'hang'), { opacity: 0 }, 1.9)
  tl.set(p('landed'), { opacity: 1 }, 1.9)
  tl.from(p('landed'), { y: '-=20', duration: 0.25, ease: 'bounce.out' }, 1.9)
  turn(p('birch', 'trunk'), 1.92, 0, 0.8, 'elastic.out(1, 0.4)')
  turn(p('birch', 'trunk-mid'), 1.92, 0, 0.8, 'elastic.out(1, 0.38)')
  turn(p('birch', 'trunk-top'), 1.92, 0, 0.8, 'elastic.out(1, 0.35)')
  turn(p('landed', 'arm-l'), 2.1, 170, 0.25, 'back.out(2)')
  turn(p('landed', 'arm-r'), 2.1, -170, 0.25, 'back.out(2)')
}
</script>
