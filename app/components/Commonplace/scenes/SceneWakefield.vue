<!--
  Wakefield — a London street of townhouses, evening, some years into his strange absence.
  Wakefield, disguised in a red wig, lurks behind a street lamp across from his own house. The
  door opens; Mrs. Wakefield steps out and walks right past him; he shrinks behind the post,
  then leans out to watch her go.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="city"
      time="night"
      :skyline="false"
      :celestial="[1380, 120]"
    />

    <!-- his own front door: dark hall behind, the door panel swinging in -->
    <rect x="438" y="558" width="84" height="202" :fill="c('ink')" />
    <rect
      x="446"
      y="566"
      width="68"
      height="120"
      :fill="c('glow')"
      opacity="0.25"
    />
    <Figure
      part="wife"
      :x="480"
      :y="772"
      :scale="0.76"
      robe="cloth-d"
      trim="cloth-c"
      hair="long"
      hat="bonnet"
      hat-color="cloth-c"
      :look="0.6"
    />
    <KitPlace part="door" :x="438" :y="558">
      <rect width="84" height="202" rx="6" :fill="c('green-2')" />
      <rect width="84" height="202" rx="6" :fill="c('ink')" opacity="0.45" />
      <circle cx="70" cy="110" r="5" :fill="c('gold')" />
    </KitPlace>

    <!-- Wakefield, red wig and all, behind the lamp post -->
    <Figure
      part="wakefield"
      :x="950"
      :y="860"
      :scale="0.92"
      body="coat"
      robe="wood-2"
      shirt="highlight"
      trim="ink"
      legs="ink"
      hair="long"
      hair-color="red"
      hat="top-hat"
      :look="-0.8"
      mood="neutral"
      mood-to="alarmed"
    />
    <Lamp part="lamp" :x="905" :y="880" :scale="1.15" />
  </SceneStage>
</template>

<script setup lang="ts">
import {
  Backdrop,
  Figure,
  KitPlace,
  Lamp,
  SceneStage,
  c,
  type SceneApi,
} from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, blink, flicker }: SceneApi) {
  establish()
  flicker(p('lamp', 'halo'), 0)

  // he watches his own door from behind the lamp
  tl.to(p('wakefield', 'pose'), { rotation: -6, duration: 0.4 }, 0.1)
  blink('wakefield', 0.35)

  // it opens, and his wife steps out
  tl.to(p('door'), { scaleX: 0.12, duration: 0.35, ease: 'power2.out' }, 0.45)
  tl.to(p('wife'), { y: 802, duration: 0.25, ease: 'power1.out' }, 0.75)

  // she walks right past him
  tl.to(p('wife'), { x: 1480, duration: 1.6, ease: 'none' }, 0.95)
  bob(p('wife', 'pose'), 0.95, 1.6, 6, 0.34)

  // he shrinks behind the post as she passes…
  tl.to(p('wakefield', 'face'), { opacity: 0, duration: 0.12 }, 1.1)
  tl.to(p('wakefield', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.1)
  tl.to(
    p('wakefield', 'pose'),
    { rotation: 0, scaleX: 0.86, duration: 0.25 },
    1.15
  )
  tl.to(p('wakefield', 'head'), { rotation: -8, duration: 0.25 }, 1.15)

  // …then leans out to watch her go
  tl.to(
    p('wakefield', 'pose'),
    { scaleX: 1, rotation: 12, duration: 0.35 },
    1.95
  )
  tl.to(p('wakefield', 'head'), { rotation: 8, duration: 0.3 }, 1.95)
  tl.to(p('wakefield', 'eyes'), { x: 12, duration: 0.25 }, 1.95)
}
</script>
