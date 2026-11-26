<!--
  Wakefield — London, some years into his strange absence (day in light mode, night in dark). We stand behind Wakefield in
  the mouth of a dark alley and look out with him across the street to his own lit front door.
  It opens; Mrs. Wakefield steps out and walks along the pavement. He shrinks back into the
  shadow of the wall as she passes, then leans out again to watch her go.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" :skyline="false" :celestial="[640, 160]" />

    <!-- his own front door across the street -->
    <rect x="758" y="558" width="84" height="202" :fill="c('ink')" />
    <rect
      class="cp-night"
      x="766"
      y="566"
      width="68"
      height="130"
      :fill="c('glow')"
      opacity="0.3"
    />
    <Figure
      part="wife"
      :x="800"
      :y="772"
      :scale="0.5"
      robe="cloth-d"
      trim="cloth-c"
      hair="long"
      hat="bonnet"
      hat-color="cloth-c"
      :look="0.6"
    />
    <KitPlace part="door" :x="758" :y="558">
      <rect width="84" height="202" rx="6" :fill="c('cloth-b')" />
      <rect width="84" height="202" rx="6" :fill="c('ink')" opacity="0.4" />
      <circle cx="70" cy="110" r="5" :fill="c('gold')" />
    </KitPlace>
    <g class="cp-day"><Lamp :x="1000" :y="790" :scale="0.7" :on="false" /></g>
    <g class="cp-night"><Lamp part="lamp" :x="1000" :y="790" :scale="0.7" /></g>

    <!-- the alley: brick walls receding toward the street, cobbles underfoot -->
    <g
      v-for="side in [0, 1]"
      :key="side"
      :transform="side ? 'translate(1600 0) scale(-1 1)' : undefined"
    >
      <path d="M 0 0 L 470 130 L 470 820 L 0 900 Z" :fill="c('brick-2')" />
      <path
        v-for="k in 14"
        :key="k"
        :d="`M 0 ${k * 64} L 470 ${130 + k * 49}`"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.35"
      />
      <!-- shadow in the alley: deep at night, lighter by day -->
      <path
        class="cp-night"
        d="M 0 0 L 470 130 L 470 820 L 0 900 Z"
        :fill="c('ink')"
        opacity="0.55"
      />
      <path
        class="cp-day"
        d="M 0 0 L 470 130 L 470 820 L 0 900 Z"
        :fill="c('ink')"
        opacity="0.3"
      />
      <rect
        x="440"
        y="140"
        width="30"
        height="680"
        :fill="c('ink')"
        opacity="0.4"
      />
    </g>
    <path d="M 0 900 L 470 820 L 1130 820 L 1600 900 Z" :fill="c('stone-2')" />
    <path
      d="M 0 900 L 470 820 L 1130 820 L 1600 900 Z"
      :fill="c('ink')"
      class="cp-night"
      opacity="0.6"
    />
    <path
      d="M 0 900 L 470 820 L 1130 820 L 1600 900 Z"
      :fill="c('ink')"
      class="cp-day"
      opacity="0.3"
    />
    <!-- a barrel against the far wall -->
    <g transform="translate(1250 860)">
      <path d="M -50 0 L 50 0 L 58 -130 L -58 -130 Z" :fill="c('wood')" />
      <path
        d="M -54 -40 L 54 -40 M -56 -96 L 56 -96"
        :stroke="c('wood-2')"
        stroke-width="8"
      />
      <path
        d="M -50 0 L 50 0 L 58 -130 L -58 -130 Z"
        :fill="c('ink')"
        opacity="0.5"
      />
    </g>

    <!-- Wakefield, seen from behind: coat collar up, red wig, top hat -->
    <KitPlace part="wake" :x="540" :y="990" :scale="1.55">
      <rect x="-36" y="-92" width="28" height="92" rx="8" :fill="c('ink')" />
      <rect x="8" y="-92" width="28" height="92" rx="8" :fill="c('ink')" />
      <!-- left hand flat against the alley wall -->
      <g transform="translate(-60 -192) rotate(52)">
        <rect
          x="-15"
          y="0"
          width="30"
          height="112"
          rx="14"
          :fill="c('wood-2')"
        />
        <circle cx="0" cy="116" r="15" :fill="c('skin-2')" />
      </g>
      <path
        d="M -58 -205 C -70 -200 -74 -190 -76 -170 L -86 -62 Q -86 -52 -76 -52 L 76 -52 Q 86 -52 86 -62 L 76 -170 C 74 -190 70 -200 58 -205 Z"
        :fill="c('wood-2')"
      />
      <path
        d="M 20 -205 L 58 -205 C 70 -200 74 -190 76 -170 L 86 -62 Q 86 -52 76 -52 L 40 -52 Z"
        :fill="c('ink')"
        opacity="0.18"
      />
      <path
        d="M 0 -120 L 0 -52"
        :stroke="c('ink')"
        stroke-width="4"
        opacity="0.4"
      />
      <rect
        x="-60"
        y="-176"
        width="120"
        height="10"
        :fill="c('ink')"
        opacity="0.12"
      />
      <!-- right arm hanging -->
      <rect
        x="58"
        y="-196"
        width="30"
        height="112"
        rx="14"
        :fill="c('wood-2')"
      />
      <rect
        x="58"
        y="-196"
        width="30"
        height="112"
        rx="14"
        :fill="c('ink')"
        opacity="0.15"
      />
      <circle cx="73" cy="-80" r="15" :fill="c('skin-2')" />
      <!-- head: the back of a red wig, ears, the hat -->
      <g transform="translate(0 -205)">
        <g data-part="head" data-pivot>
          <ellipse cx="-56" cy="-52" rx="9" ry="14" :fill="c('skin-2')" />
          <ellipse cx="56" cy="-52" rx="9" ry="14" :fill="c('skin-2')" />
          <circle cx="0" cy="-58" r="58" :fill="c('red')" />
          <path
            d="M -50 -40 C -30 -20 30 -20 50 -40 L 52 -8 C 20 4 -20 4 -52 -8 Z"
            :fill="c('red')"
          />
          <path d="M -46 -10 L 46 -10 L 50 14 L -50 14 Z" :fill="c('wood-2')" />
          <path
            d="M -40 -106 L -36 -196 L 36 -196 L 40 -106 Z"
            :fill="c('ink')"
          />
          <ellipse cx="0" cy="-106" rx="86" ry="15" :fill="c('ink')" />
        </g>
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  Lamp,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, flicker }: SceneApi) {
  tl.set(p('wake'), { rotation: 3 }, 0)
  establish()
  flicker(p('lamp', 'halo'), 0)

  // across the street, his own door opens…
  tl.to(p('door'), { scaleX: 0.12, duration: 0.35, ease: 'power2.out' }, 0.4)
  tl.to(p('wife'), { y: 784, duration: 0.25, ease: 'power1.out' }, 0.7)

  // …and his wife walks out along the pavement
  tl.to(p('wife'), { x: 1085, duration: 1.5, ease: 'none' }, 0.9)
  bob(p('wife', 'pose'), 0.9, 1.5, 4, 0.34)

  // he shrinks back into the shadow of the wall as she comes his way
  tl.to(
    p('wake'),
    { rotation: -4, x: 500, duration: 0.3, ease: 'power2.out' },
    1.1
  )
  tl.to(p('wake', 'head'), { rotation: -8, y: 6, duration: 0.3 }, 1.1)

  // then leans out again to watch her go
  tl.to(
    p('wake'),
    { rotation: 5, x: 548, duration: 0.4, ease: 'power1.inOut' },
    1.85
  )
  tl.to(p('wake', 'head'), { rotation: 12, y: 0, duration: 0.4 }, 1.85)
}
</script>
