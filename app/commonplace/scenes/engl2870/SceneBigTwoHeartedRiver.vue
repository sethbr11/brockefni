<!--
  Big Two-Hearted River (Hemingway) — Nick, back from the war, alone on the river in Michigan.
  Behind him on the far hills stand the charred stumps of the burned country; downstream the dark
  swamp he does not want to fish yet. He wades in the clear current, his rod bends, and a big trout
  leaps clear of the water; Nick braces, steady and glad.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="river" time="day" :celestial="[620, 140]" />

    <!-- the burned country on the far hills -->
    <g :fill="c('ink')" opacity="0.7">
      <path
        v-for="(s, i) in stumps"
        :key="i"
        :d="`M ${s[0] - 5} ${s[1]} L ${s[0] - 3} ${s[1] - s[2]} L ${s[0] + 3} ${s[1] - s[2]} L ${s[0] + 5} ${s[1]} Z`"
      />
    </g>
    <path
      d="M 0 600 C 120 580 260 590 380 600 L 380 640 L 0 650 Z"
      :fill="c('ink')"
      opacity="0.2"
    />

    <!-- the swamp downstream: close, dark cedars, thinning out toward the open river -->
    <Tree
      v-for="(t, i) in swampBack"
      :key="`b${i}`"
      kind="pine"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      leaves="green-4"
    />
    <Tree
      v-for="(t, i) in swampFront"
      :key="`f${i}`"
      kind="pine"
      :x="t[0]"
      :y="t[1]"
      :scale="t[2]"
      leaves="green-4"
    />

    <!-- thick undergrowth at the swamp's edge, over the cedar trunks -->
    <path
      d="M 1236 690 C 1238 668 1252 652 1276 648 C 1296 632 1320 628 1342 630 C 1366 612 1400 606 1428 610 C 1460 594 1500 592 1530 598 C 1560 588 1600 588 1620 592 L 1620 690 Z"
      :fill="c('green-4')"
    />
    <path
      d="M 1236 690 C 1238 668 1252 652 1276 648 C 1296 632 1320 628 1342 630 C 1366 612 1400 606 1428 610 C 1460 594 1500 592 1530 598 C 1560 588 1600 588 1620 592 L 1620 690 Z"
      :fill="c('ink')"
      opacity="0.35"
    />

    <!-- the trout -->
    <KitPlace part="trout" :x="1110" :y="742">
      <path
        d="M -46 0 C -26 -20 26 -20 44 0 C 26 18 -26 18 -46 0 Z"
        :fill="c('stone-2')"
      />
      <path
        d="M -40 2 C -20 8 20 8 40 2"
        fill="none"
        :stroke="c('cloth-a')"
        stroke-width="5"
        opacity="0.8"
      />
      <path d="M -46 0 L -70 -18 L -66 18 Z" :fill="c('stone-2')" />
      <circle cx="-10" cy="-6" r="2.5" :fill="c('ink')" />
      <circle cx="8" cy="-8" r="2.5" :fill="c('ink')" />
      <circle cx="30" cy="-4" r="3" :fill="c('ink')" />
    </KitPlace>
    <g data-part="splash" transform="translate(1110 748)">
      <ellipse
        rx="56"
        ry="10"
        fill="none"
        :stroke="c('foam')"
        stroke-width="6"
      />
      <path
        d="M -30 -4 L -40 -30 M 0 -6 L 0 -38 M 30 -4 L 40 -30"
        :stroke="c('foam')"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>

    <!-- Nick, wading, with his fly rod -->
    <Figure
      part="nick"
      v-bind="cast.nick"
      :x="660"
      :y="792"
      :scale="0.85"
      hat="cap"
      hat-color="stone-2"
      :look="0.7"
      :arm-r="-40"
      mood="neutral"
      mood-to="happy"
    >
      <template #hand-r>
        <g data-part="rod" data-pivot>
          <path
            d="M 0 30 L 0 -300"
            :stroke="c('wood-3')"
            stroke-width="6"
            stroke-linecap="round"
            transform="rotate(80)"
          />
        </g>
      </template>
    </Figure>
    <!-- the fly line: redrawn every frame from the rod tip to the fly (or the trout) -->
    <path
      data-part="line"
      d="M 926 523 C 990 600 1050 700 1100 744"
      fill="none"
      :stroke="c('highlight')"
      stroke-width="2.5"
      opacity="0.9"
    />

    <!-- the current around his legs -->
    <path
      d="M 0 768 C 160 762 320 774 480 768 S 800 762 960 768 S 1280 774 1440 768 S 1560 762 1600 768 L 1600 806 C 1300 812 1000 798 700 808 C 400 816 200 802 0 806 Z"
      :fill="c('water')"
    />
    <path
      d="M 590 772 C 620 762 700 762 730 772 M 560 790 C 610 780 710 780 760 790"
      fill="none"
      :stroke="c('foam')"
      stroke-width="5"
      stroke-linecap="round"
      opacity="0.8"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  SceneStage,  Tree,  c,  cast,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, base y, height] of the burned stumps on the far hills */
const stumps: [number, number, number][] = [
  [40, 590, 60],
  [110, 584, 44],
  [170, 588, 70],
  [240, 592, 50],
  [300, 596, 36],
  [350, 600, 56],
]
/** the swamp's cedars [x, base y, scale] on the far bank: small at the edge, closing in tall
 * and dense beyond. The undergrowth in front hides their trunks. */
const swampBack: [number, number, number][] = [
  [1330, 688, 0.42],
  [1420, 688, 0.6],
  [1500, 688, 0.7],
  [1580, 688, 0.66],
]
const swampFront: [number, number, number][] = [
  [1270, 688, 0.26],
  [1310, 688, 0.34],
  [1370, 688, 0.46],
  [1450, 688, 0.55],
  [1530, 688, 0.6],
  [1600, 688, 0.58],
]

function build({ tl, p, root, establish, bob, turn, blink }: SceneApi) {
  // keep the fly line fastened to the rod tip, whatever the rod and Nick are doing
  const line = root.querySelector<SVGPathElement>(p('line'))
  const rod = root.querySelector<SVGPathElement>(p('nick', 'rod') + ' path')
  const trout = root.querySelector<SVGGraphicsElement>(p('trout'))
  const space = line?.parentNode as SVGGraphicsElement | null
  const toSpace = (el: SVGGraphicsElement, x: number, y: number) =>
    new DOMPoint(x, y).matrixTransform(
      space!.getScreenCTM()!.inverse().multiply(el.getScreenCTM()!)
    )
  const LINE_DUR = 2.6
  const lineState = { t: 0 }
  const drawLine = () => {
    if (!line || !rod || !trout || !space) return
    const end = rod.getPointAtLength(rod.getTotalLength())
    const tip = toSpace(rod, end.x, end.y)
    if (lineState.t * LINE_DUR < 1.0) {
      // slack, curving down to the fly on the water
      line.setAttribute(
        'd',
        `M ${tip.x} ${tip.y} C ${tip.x + 60} ${tip.y + 80} ${tip.x + 120} ${tip.y + 180} 1100 744`
      )
    } else {
      // taut, straight to the hooked fish wherever it is
      const fish = toSpace(trout, 30, 0)
      line.setAttribute('d', `M ${tip.x} ${tip.y} L ${fish.x} ${fish.y}`)
    }
  }
  // seeks suppress onUpdate, so redraw from a setter (it also fires when the preview scrubs);
  // the microtask runs after GSAP has written every transform for this frame
  let queued = false
  const lineDriver = new Proxy(lineState, {
    set(target, key, value) {
      ;(target as unknown as Record<string | symbol, unknown>)[key] = value
      if (!queued) {
        queued = true
        queueMicrotask(() => {
          queued = false
          drawLine()
        })
      }
      return true
    },
  })
  tl.to(lineDriver, { t: 1, duration: LINE_DUR, ease: 'none' }, 0)

  tl.set(`${p('trout')}, ${p('splash')}`, { opacity: 0 }, 0)
  establish()
  bob(p('ripples'), 0, undefined, 4, 1.2)
  blink('nick', 0.4)

  // he works the fly down the current
  turn(p('nick', 'arm-r'), 0.2, -48, 0.4, 'sine.inOut')
  turn(p('nick', 'arm-r'), 0.6, -40, 0.4, 'sine.inOut')

  // a strike: the line snaps taut, the rod bows
  tl.to(
    p('nick', 'rod'),
    { rotation: 14, duration: 0.12, ease: 'power2.out' },
    1.0
  )
  tl.to(
    p('nick', 'rod'),
    { rotation: 8, duration: 0.08, yoyo: true, repeat: 5 },
    1.12
  )
  tl.to(
    p('nick', 'pose'),
    { rotation: -6, duration: 0.2, ease: 'back.out(2)' },
    1.0
  )

  // and the trout leaps clear of the river
  tl.set(`${p('trout')}, ${p('splash')}`, { opacity: 1 }, 1.15)
  tl.to(p('trout'), { y: 620, duration: 0.3, ease: 'power2.out' }, 1.15)
  tl.to(p('trout'), { y: 742, duration: 0.3, ease: 'power2.in' }, 1.45)
  tl.fromTo(
    p('trout'),
    { rotation: -50 },
    { rotation: 50, duration: 0.6, ease: 'none' },
    1.15
  )
  tl.from(
    p('splash'),
    { scale: 0.3, transformOrigin: '50% 50%', duration: 0.4 },
    1.15
  )
  tl.to(p('splash'), { opacity: 0, duration: 0.3 }, 1.5)
  tl.set(p('trout'), { opacity: 0 }, 1.75)

  // Nick braces, steady and glad
  tl.to(p('nick', 'face'), { opacity: 0, duration: 0.15 }, 1.6)
  tl.to(p('nick', 'face-alt'), { opacity: 1, duration: 0.15 }, 1.6)
  turn(p('nick', 'arm-l'), 1.7, 30, 0.3)
  tl.to(p('nick', 'pose'), { rotation: -3, duration: 0.4 }, 1.8)

  // and lifts the rod high, playing the fish as it bores against the current
  turn(p('nick', 'arm-r'), 2.05, -58, 0.4, 'power2.out')
  tl.to(
    p('nick', 'rod'),
    { rotation: 12, duration: 0.1, yoyo: true, repeat: 3 },
    2.1
  )
}
</script>
