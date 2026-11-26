<!--
  Bird facing right.
  kind="songbird" (thrush, mockingbird): ~70 long. Anchor = feet (perched). `flying` spreads the wings.
  kind="gull": seen in flight, ~200 wingspan. Anchor = body centre.
  Parts: head (songbird), wing-l, wing-r (pivot at the shoulder: flap with rotation ±30 / scaleY).
-->
<template>
  <KitPlace v-bind="place(props)">
    <template v-if="kind === 'gull'">
      <g data-part="wing-l" data-pivot>
        <path
          d="M 0 0 C -30 -30 -70 -40 -104 -16 C -70 -24 -40 -14 -6 8 Z"
          :fill="c(col)"
        />
        <path
          d="M -104 -16 C -94 -22 -84 -24 -76 -24 L -84 -14 Z"
          :fill="c('ink')"
        />
      </g>
      <g data-part="wing-r" data-pivot>
        <path
          d="M 0 0 C 30 -30 70 -40 104 -16 C 70 -24 40 -14 6 8 Z"
          :fill="c(col)"
        />
        <path
          d="M 104 -16 C 94 -22 84 -24 76 -24 L 84 -14 Z"
          :fill="c('ink')"
        />
      </g>
      <ellipse cx="0" cy="4" rx="22" ry="9" :fill="c(col)" />
      <circle cx="20" cy="0" r="8" :fill="c(col)" />
      <path d="M 27 0 L 38 3 L 27 5 Z" :fill="c('gold')" />
    </template>

    <template v-else>
      <path
        d="M -10 -4 L -14 0 M 4 -4 L 2 0"
        :stroke="c('ink')"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g transform="translate(-6 -22)">
        <g data-part="wing-l" data-pivot>
          <path
            :d="
              flying
                ? 'M 0 0 C -6 -30 -24 -50 -40 -56 C -34 -30 -22 -10 -6 4 Z'
                : 'M 0 0 Z'
            "
            :fill="c(col)"
            opacity="0.8"
          />
        </g>
      </g>
      <path d="M -26 -20 L -54 -8 L -48 -26 Z" :fill="c(col)" />
      <ellipse cx="-2" cy="-20" rx="28" ry="17" :fill="c(col)" />
      <ellipse cx="6" cy="-14" rx="16" ry="10" :fill="c(breast)" />
      <g transform="translate(20 -34)">
        <g data-part="head" data-pivot>
          <circle r="13" :fill="c(col)" />
          <circle cx="5" cy="-3" r="2.6" :fill="c('ink')" />
          <path d="M 11 -4 L 24 0 L 11 3 Z" :fill="c('gold-2')" />
        </g>
      </g>
      <g transform="translate(-6 -22)">
        <g data-part="wing-r" data-pivot>
          <path
            :d="
              flying
                ? 'M 0 0 C 6 -30 24 -54 44 -60 C 36 -30 22 -8 6 4 Z'
                : 'M -18 -8 C -4 -12 14 -8 22 2 C 8 6 -8 6 -24 0 Z'
            "
            :fill="c(col)"
          />
          <path
            v-if="!flying"
            d="M -18 -8 C -4 -12 14 -8 22 2 C 8 6 -8 6 -24 0 Z"
            :fill="c('ink')"
            opacity="0.15"
          />
        </g>
      </g>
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
      kind?: 'songbird' | 'gull'
      color?: string
      /** songbird breast */
      breast?: string
      flying?: boolean
    }
  >(),
  { kind: 'songbird', color: undefined, breast: 'cloth-c', flying: false }
)
const col = computed(
  () => props.color ?? (props.kind === 'gull' ? 'highlight' : 'wood')
)
</script>
