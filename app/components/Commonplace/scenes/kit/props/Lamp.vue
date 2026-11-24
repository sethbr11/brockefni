<!--
  Electric / gas light.
  kind="street": iron lamp post, ~380 tall. Anchor = foot of the post.
  kind="hanging": café / kitchen light on a cord, ~200 long. Anchor = top of the cord (ceiling).
  kind="table": small lamp with a shade, ~110 tall. Anchor = base.
  kind="lantern": hand lantern, ~70 tall. Anchor = top of the handle (hang it in a #hand-* slot).
  on: false starts it dark (halo hidden, light dim): turn it on/off with
    tl.to(p('lamp', 'halo'), { opacity: 1 }) / tl.to(p('lamp', 'light'), { opacity: 1 }).
  Parts: halo (glow pool; flicker it), light (the bulb / flame).
-->
<template>
  <KitPlace v-bind="place(props)">
    <g :transform="`translate(0 ${geo.ly})`">
      <g data-part="halo" data-pivot :opacity="on ? 1 : 0">
        <circle :r="geo.halo" :fill="c('glow')" opacity="0.14" />
        <circle :r="geo.halo * 0.6" :fill="c('glow')" opacity="0.2" />
      </g>
    </g>

    <template v-if="kind === 'street'">
      <path d="M -26 0 L 26 0 L 16 -24 L -16 -24 Z" :fill="c(color)" />
      <rect x="-7" y="-320" width="14" height="300" :fill="c(color)" />
      <rect x="-16" y="-330" width="32" height="12" :fill="c(color)" />
      <path d="M -26 -330 L 26 -330 L 18 -390 L -18 -390 Z" :fill="c(color)" />
      <path
        d="M -18 -336 L 18 -336 L 12 -384 L -12 -384 Z"
        :fill="c('glow')"
        data-part="light"
        :opacity="on ? 1 : 0.25"
      />
      <path d="M -32 -390 L 32 -390 L 0 -414 Z" :fill="c(color)" />
    </template>

    <template v-else-if="kind === 'hanging'">
      <rect x="-2" y="0" width="4" height="150" :fill="c(color)" />
      <path
        d="M -60 196 C -60 160 -30 150 0 150 C 30 150 60 160 60 196 Z"
        :fill="c(shade)"
      />
      <ellipse
        data-part="light"
        cx="0"
        cy="198"
        rx="20"
        ry="10"
        :fill="c('glow')"
        :opacity="on ? 1 : 0.25"
      />
    </template>

    <template v-else-if="kind === 'table'">
      <ellipse cx="0" cy="-4" rx="34" ry="8" :fill="c(color)" />
      <rect x="-5" y="-70" width="10" height="66" :fill="c(color)" />
      <circle
        data-part="light"
        cx="0"
        cy="-72"
        r="12"
        :fill="c('glow')"
        :opacity="on ? 1 : 0.25"
      />
      <path d="M -46 -62 L 46 -62 L 28 -116 L -28 -116 Z" :fill="c(shade)" />
    </template>

    <template v-else>
      <path
        d="M -16 20 C -16 -4 16 -4 16 20"
        fill="none"
        :stroke="c(color)"
        stroke-width="4"
      />
      <rect x="-20" y="18" width="40" height="8" rx="3" :fill="c(color)" />
      <rect
        x="-16"
        y="26"
        width="32"
        height="38"
        rx="6"
        :fill="c('glow')"
        data-part="light"
        :opacity="on ? 0.9 : 0.25"
      />
      <path
        d="M -16 34 L 16 34 M -16 52 L 16 52"
        :stroke="c(color)"
        stroke-width="3"
      />
      <rect x="-20" y="62" width="40" height="8" rx="3" :fill="c(color)" />
    </template>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind?: 'street' | 'hanging' | 'table' | 'lantern'
      on?: boolean
      color?: string
      shade?: string
    }
  >(),
  { kind: 'street', on: true, color: 'ink', shade: 'green-2' }
)

/** light centre (y) and halo radius per kind */
const geo = computed(
  () =>
    ({
      street: { ly: -360, halo: 190 },
      hanging: { ly: 200, halo: 220 },
      table: { ly: -72, halo: 110 },
      lantern: { ly: 44, halo: 120 },
    })[props.kind]
)
</script>
