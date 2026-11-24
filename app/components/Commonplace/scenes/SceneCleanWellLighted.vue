<!--
  A Clean, Well-Lighted Place (Hemingway) — a Spanish café late at night. The deaf old man sits
  under the electric light in the shadow of the leaves, the saucers stacking up in front of him.
  The young waiter, wanting to go home, starts stacking the chairs; the old man pays and walks away
  with dignity, unsteadily. The older waiter, alone, reaches up and switches off the light, and
  stands in the dark.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="city"
      time="night"
      :skyline="false"
      :celestial="[1440, 110]"
    />

    <!-- the café front: whitewashed wall, lit doorway, awning -->
    <rect x="160" y="300" width="900" height="480" :fill="c('paper')" />
    <rect
      x="160"
      y="300"
      width="900"
      height="480"
      :fill="c('ink')"
      opacity="0.25"
    />
    <rect
      x="200"
      y="470"
      width="140"
      height="310"
      :fill="c('glow')"
      opacity="0.7"
    />
    <rect
      x="200"
      y="470"
      width="140"
      height="310"
      fill="none"
      :stroke="c('wood-2')"
      stroke-width="8"
    />
    <path
      d="M 140 300 L 1080 300 L 1100 360 L 120 360 Z"
      :fill="c('cloth-b')"
    />
    <path :d="awningStripes" :fill="c('highlight')" opacity="0.7" />

    <!-- the tree whose leaves throw their shadow on the table -->
    <Tree kind="round" :x="1260" :y="790" :scale="1.1" leaves="green-4" />

    <!-- the electric light -->
    <Lamp
      part="light"
      kind="hanging"
      :x="760"
      :y="360"
      :scale="0.9"
      shade="metal-2"
    />

    <!-- stacked chairs at the next table -->
    <g :stroke="c('ink')" stroke-width="7" fill="none" stroke-linecap="round">
      <path
        d="M 960 800 L 960 700 L 1040 700 L 1040 800 M 960 740 L 1040 740 M 1040 700 L 1040 640"
      />
    </g>
    <g
      data-part="chair"
      :stroke="c('ink')"
      stroke-width="7"
      fill="none"
      stroke-linecap="round"
    >
      <path d="M 880 800 L 880 740 L 940 740 L 940 800 M 940 740 L 940 680" />
    </g>

    <!-- the old man at his table -->
    <Figure
      part="old-man"
      :x="700"
      :y="810"
      :scale="0.72"
      body="coat"
      robe="ink"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair-color="metal"
      :look="0.3"
      :eyes="'open'"
      mood="sad"
    >
      <template #hand-r>
        <g data-part="glass">
          <path
            d="M -10 -10 L -8 -40 L 8 -40 L 10 -10 Z"
            :fill="c('gold-2')"
            opacity="0.8"
          />
        </g>
      </template>
    </Figure>
    <Table
      :x="740"
      :y="820"
      :width="240"
      :cloth="false"
      :items="false"
      top="wood"
    />
    <g :fill="c('highlight')">
      <ellipse cx="780" cy="686" rx="26" ry="6" />
      <ellipse cx="780" cy="678" rx="24" ry="6" />
      <ellipse cx="780" cy="670" rx="22" ry="6" />
    </g>
    <!-- the leaf shadow -->
    <g :fill="c('ink')" opacity="0.18">
      <circle cx="700" cy="700" r="22" />
      <circle cx="740" cy="694" r="16" />
      <circle cx="660" cy="708" r="14" />
    </g>

    <!-- the two waiters -->
    <Figure
      part="young"
      :x="1000"
      :y="815"
      :scale="0.78"
      body="coat"
      robe="highlight"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair-color="ink"
      :look="-0.5"
      mood="stern"
    />
    <Figure
      part="older"
      :x="1160"
      :y="815"
      :scale="0.8"
      body="coat"
      robe="highlight"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair-color="stone-2"
      :look="-0.6"
      mood="sad"
    />

    <!-- the dark, after the light goes out -->
    <rect
      data-part="dark"
      width="1600"
      height="900"
      :fill="c('ink')"
      opacity="0"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  Lamp,
  SceneStage,
  Table,
  Tree,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const awningStripes = Array.from({ length: 12 }, (_, i) => {
  const x = 150 + i * 80
  return `M ${x} 300 L ${x + 40} 300 L ${x + 42} 360 L ${x - 2} 360 Z`
}).join(' ')

function build({ tl, p, establish, flicker, turn, blink }: SceneApi) {
  establish()
  flicker(p('light', 'halo'), 0, 1.9)

  // the old man sips his brandy
  turn(p('old-man', 'arm-r'), 0.15, 125, 0.3, 'power2.out')
  turn(p('old-man', 'arm-r'), 0.55, 20, 0.25)

  // the young waiter, wanting his bed, stacks a chair
  tl.to(
    p('chair'),
    {
      x: 100,
      y: -120,
      rotation: 180,
      transformOrigin: '50% 50%',
      duration: 0.4,
      ease: 'power2.inOut',
    },
    0.45
  )
  turn(p('young', 'arm-l'), 0.45, 120, 0.25)
  turn(p('young', 'arm-l'), 0.85, 0, 0.2)
  blink('older', 0.7)

  // the old man rises and walks away with dignity, unsteadily
  tl.set(p('old-man', 'glass'), { opacity: 0 }, 0.95)
  tl.to(p('old-man'), { y: 790, duration: 0.2 }, 1.0)
  tl.to(p('old-man'), { x: 330, duration: 0.8, ease: 'power1.in' }, 1.15)
  tl.to(
    p('old-man', 'pose'),
    { rotation: 4, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    1.15
  )
  tl.to(p('old-man'), { opacity: 0, duration: 0.25 }, 1.75)
  tl.to(p('older', 'eyes'), { x: -12, duration: 0.25 }, 1.2)

  // the young waiter goes home; the older one, alone, puts out the light
  tl.to(
    p('young'),
    { x: 270, opacity: 0, duration: 0.6, ease: 'power1.in' },
    1.5
  )
  tl.to(p('older'), { x: 900, duration: 0.35, ease: 'power1.inOut' }, 1.5)
  turn(p('older', 'arm-l'), 1.85, 150, 0.3, 'power2.out')
  tl.to(p('light', 'halo'), { opacity: 0, duration: 0.1 }, 2.1)
  tl.to(p('light', 'light'), { opacity: 0.2, duration: 0.1 }, 2.1)
  tl.to(p('dark'), { opacity: 0.45, duration: 0.25 }, 2.1)
  turn(p('older', 'arm-l'), 2.2, 0, 0.3)
  tl.to(p('older', 'head'), { rotation: 8, duration: 0.4 }, 2.2)
}
</script>
