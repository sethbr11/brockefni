<!--
  19th–20th c. interior: papered wall, wainscot, floorboards. Floor line 760.
  wall: colour role of the wallpaper (cream 'cloth-c' by default; 'red' for a red room, 'green-4'…).
  window: 'right' (default) | 'left' | 'none'. The pane is x 1080–1340 (right) or 260–520 (left),
  y 170–470; it shows day sky / night sky by itself. To draw a scene's own view, use the `view`
  slot (via Backdrop's `#view`), in stage coordinates: it is clipped to the pane and drawn under
  the glazing bars and curtains.
  Parts: wall, window.
-->
<template>
  <g>
    <rect data-part="wall" width="1600" height="900" :fill="c(wall)" />
    <path :d="stripes" :stroke="c('ink')" stroke-width="10" opacity="0.06" />
    <rect y="0" width="1600" height="26" :fill="c(trim)" />
    <!-- wainscot -->
    <rect y="560" width="1600" height="200" :fill="c(trim)" />
    <rect
      v-for="x in 8"
      :key="x"
      :x="x * 200 - 180"
      y="590"
      width="160"
      height="140"
      rx="6"
      :fill="c('ink')"
      opacity="0.12"
    />
    <rect y="552" width="1600" height="16" :fill="c('wood-3')" />
    <!-- floor -->
    <rect y="760" width="1600" height="140" :fill="c('wood-2')" />
    <path
      d="M 0 800 L 1600 800 M 0 850 L 1600 850"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.2"
    />
    <rect y="752" width="1600" height="14" :fill="c('wood-3')" />

    <g
      v-if="window !== 'none'"
      data-part="window"
      :transform="`translate(${wx} 0)`"
    >
      <rect x="-20" y="150" width="300" height="340" :fill="c('wood-3')" />
      <g v-for="m in modes" :key="m" :class="cls(m)">
        <rect
          y="170"
          width="260"
          height="300"
          :fill="c(m === 'night' ? 'night' : 'sky')"
        />
        <template v-if="m === 'night'">
          <circle cx="190" cy="240" r="24" :fill="c('moon')" />
          <circle cx="60" cy="230" r="3" :fill="c('star')" />
          <circle cx="110" cy="380" r="2.5" :fill="c('star')" />
        </template>
        <template v-else>
          <circle cx="190" cy="240" r="26" :fill="c('sun')" />
          <path
            :d="cloud"
            :fill="c('highlight')"
            opacity="0.9"
            transform="translate(90 330) scale(0.45)"
          />
        </template>
      </g>
      <clipPath :id="clipId"
        ><rect y="170" width="260" height="300"
      /></clipPath>
      <g :clip-path="`url(#${clipId})`">
        <g :transform="`translate(${-wx} 0)`"><slot name="view" /></g>
      </g>
      <path
        d="M 130 170 L 130 470 M 0 320 L 260 320"
        :stroke="c('wood-3')"
        stroke-width="10"
      />
      <!-- curtains -->
      <path
        d="M -40 140 L 40 140 C 30 260 50 380 20 500 L -40 500 Z M 300 140 L 220 140 C 230 260 210 380 240 500 L 300 500 Z"
        :fill="c(curtain)"
      />
      <rect
        x="-50"
        y="132"
        width="360"
        height="14"
        rx="7"
        :fill="c('wood-2')"
      />
      <rect x="-30" y="490" width="320" height="16" :fill="c('wood-3')" />
    </g>
  </g>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { c } from '../util'
import { cloud } from './shared'
import { useBackdropTime, type Time } from './useBackdropTime'

const props = withDefaults(
  defineProps<{
    time?: Time
    night?: boolean
    wall?: string
    trim?: string
    curtain?: string
    window?: 'right' | 'left' | 'none'
  }>(),
  {
    time: 'auto',
    night: false,
    wall: 'cloth-c',
    trim: 'wood',
    curtain: 'cloth-a',
    window: 'right',
  }
)

const { modes, cls } = useBackdropTime(props)
const clipId = `parlor-view-${useId()}`
const wx = computed(() => (props.window === 'left' ? 260 : 1080))
const stripes = Array.from(
  { length: 27 },
  (_, i) => `M ${i * 60 + 20} 26 L ${i * 60 + 20} 552`
).join(' ')
</script>
