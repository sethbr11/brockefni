<!--
  New England farm buildings for the middle distance. Anchor = bottom centre.
  kind="house": white clapboard farmhouse, gable roof, centre chimney, ~280 wide × 230 tall.
  kind="barn": red barn, gambrel roof, big sliding door, ~300 wide × 250 tall.
  Lit windows at night come from `cp-night` (they glow in dark mode only).
-->
<template>
  <KitPlace v-bind="place(props)">
    <template v-if="kind === 'house'">
      <rect x="40" y="-250" width="30" height="70" :fill="c('brick')" />
      <path
        d="M -150 -150 L 0 -230 L 150 -150 Z"
        :fill="c(roof ?? 'stone-2')"
      />
      <rect
        x="-130"
        y="-150"
        width="260"
        height="150"
        :fill="c(walls ?? 'highlight')"
      />
      <path
        d="M -130 -120 L 130 -120 M -130 -90 L 130 -90 M -130 -60 L 130 -60 M -130 -30 L 130 -30"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.1"
      />
      <rect x="-18" y="-80" width="36" height="80" :fill="c('wood-2')" />
      <g v-for="(w, i) in windows" :key="i">
        <rect :x="w[0]" :y="w[1]" width="34" height="40" :fill="c('night-2')" />
        <rect
          class="cp-night"
          :x="w[0]"
          :y="w[1]"
          width="34"
          height="40"
          :fill="c('glow')"
          opacity="0.8"
        />
        <path
          :d="`M ${w[0] + 17} ${w[1]} L ${w[0] + 17} ${w[1] + 40} M ${w[0]} ${w[1] + 20} L ${w[0] + 34} ${w[1] + 20}`"
          :stroke="c(walls ?? 'highlight')"
          stroke-width="3"
        />
      </g>
    </template>

    <template v-else>
      <path
        d="M -150 -150 L -120 -215 L 0 -255 L 120 -215 L 150 -150 Z"
        :fill="c(roof ?? 'stone-2')"
      />
      <rect
        x="-140"
        y="-150"
        width="280"
        height="150"
        :fill="c(walls ?? 'cloth-a')"
      />
      <path
        d="M -110 -150 L -110 0 M -70 -150 L -70 0 M 70 -150 L 70 0 M 110 -150 L 110 0"
        :stroke="c('ink')"
        stroke-width="2"
        opacity="0.12"
      />
      <rect
        x="-50"
        y="-110"
        width="100"
        height="110"
        :fill="c(walls ?? 'cloth-a')"
      />
      <path
        d="M -50 -110 L 50 0 M 50 -110 L -50 0 M -50 -110 L 50 -110 L 50 0 L -50 0 Z"
        fill="none"
        :stroke="c('highlight')"
        stroke-width="6"
      />
      <rect
        x="-20"
        y="-200"
        width="40"
        height="36"
        :fill="c('ink')"
        opacity="0.6"
      />
    </template>
  </KitPlace>
</template>

<script setup lang="ts">
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & { kind?: 'house' | 'barn'; walls?: string; roof?: string }
  >(),
  { kind: 'house', walls: undefined, roof: undefined }
)

const windows: [number, number][] = [
  [-110, -125],
  [-70, -125],
  [36, -125],
  [76, -125],
  [-110, -60],
  [76, -60],
]
</script>
