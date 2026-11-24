<!--
  A field of falling snow / leaves / petals over the stage. Anchor (x, y) = top-left of the field
  (default 0, 0: the whole stage). kind: 'snow' | 'leaf' | 'petal'. Static on its own; animate it
  with the `fall(p('<part>'), at)` timeline helper, which loops the inner `drift` group downward
  seamlessly (the field is drawn twice, stacked, so the loop never shows a gap).
  Parts: drift.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g data-part="drift">
      <g v-for="dy in [0, -height]" :key="dy" :transform="`translate(0 ${dy})`">
        <template v-for="(f, i) in flakes" :key="i">
          <circle
            v-if="kind === 'snow'"
            :cx="f.x"
            :cy="f.y"
            :r="f.s * 7"
            :fill="c(col)"
            :opacity="f.o"
          />
          <path
            v-else-if="kind === 'leaf'"
            d="M 0 -14 C 12 -8 12 8 0 14 C -12 8 -12 -8 0 -14 Z M 0 -14 L 0 14"
            :fill="c(i % 3 ? col : alt)"
            :stroke="c('ink')"
            stroke-width="1.5"
            stroke-opacity="0.25"
            :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s * 1.4})`"
          />
          <ellipse
            v-else
            rx="11"
            ry="6"
            :fill="c(i % 3 ? col : alt)"
            :opacity="f.o"
            :transform="`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`"
          />
        </template>
      </g>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, rng, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind?: 'snow' | 'leaf' | 'petal'
      count?: number
      width?: number
      height?: number
      seed?: number
      /** main colour role (default: snow / autumn / red) and a second one for every third flake */
      color?: string
      color2?: string
    }
  >(),
  {
    kind: 'snow',
    count: 60,
    width: 1600,
    height: 900,
    seed: 5,
    color: undefined,
    color2: undefined,
  }
)

const col = computed(
  () =>
    props.color ??
    { snow: 'snow', leaf: 'autumn', petal: 'red' }[props.kind] ??
    'snow'
)
const alt = computed(
  () =>
    props.color2 ??
    { snow: 'snow', leaf: 'autumn-2', petal: 'cloth-a' }[props.kind] ??
    col.value
)

const flakes = computed(() => {
  const r = rng(props.seed)
  return Array.from({ length: props.count }, () => ({
    x: r() * props.width,
    y: r() * props.height,
    s: 0.5 + r() * 0.8,
    o: 0.55 + r() * 0.45,
    r: r() * 360,
  }))
})
</script>
