<!--
  Tree. Anchor = base of the trunk. kind: 'round' | 'pine' | 'bare' | 'apple' (round + fruit) |
  'birch' | 'acacia'. ~380 tall. Parts: canopy (sway: small rotation), apples (apple kind).
  birch: slim white trunk in three 130-tall segments that bend: rotate `trunk` (pivot at the
  base), `trunk-mid` and `trunk-top` (pivots at each joint) the same way to bow it over in a
  curve (Birches). The default slot is drawn inside `trunk-top` (its origin is the segment's foot;
  the crown is at y -130), so a climber placed there rides the bend.
  season: 'autumn' turns the default leaves gold, 'winter' adds snow (pine) or strips the leaves.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g v-if="kind === 'birch'" data-part="trunk" data-pivot>
      <path d="M -12 0 L -10 -130 L 10 -130 L 12 0 Z" :fill="c('snow')" />
      <path :d="birchMarks(10)" :fill="c('ink')" opacity="0.8" />
      <g transform="translate(0 -130)">
        <g data-part="trunk-mid" data-pivot>
          <path d="M -10 0 L -7 -130 L 7 -130 L 10 0 Z" :fill="c('snow')" />
          <path :d="birchMarks(8)" :fill="c('ink')" opacity="0.8" />
          <g transform="translate(0 -130)">
            <g data-part="trunk-top" data-pivot>
              <path d="M -7 0 L -4 -130 L 4 -130 L 7 0 Z" :fill="c('snow')" />
              <path :d="birchMarks(6)" :fill="c('ink')" opacity="0.8" />
              <g
                v-if="leafy"
                data-part="canopy"
                data-pivot
                transform="translate(0 -100)"
              >
                <ellipse cx="-30" cy="0" rx="52" ry="70" :fill="c(leafCol)" />
                <ellipse cx="34" cy="-20" rx="50" ry="74" :fill="c(leafCol)" />
                <ellipse cx="0" cy="-70" rx="46" ry="60" :fill="c(leafCol)" />
                <ellipse
                  cx="34"
                  cy="-20"
                  rx="50"
                  ry="74"
                  :fill="c('ink')"
                  opacity="0.08"
                />
              </g>
              <!-- birch only: drawn in the top segment (origin = its foot, y -130 = the crown), riding the bend -->
              <slot />
            </g>
          </g>
        </g>
      </g>
    </g>
    <template v-else-if="kind === 'acacia'">
      <path
        d="M -14 0 L -8 -150 L -70 -250 M -8 -150 L 60 -260 M -8 -150 L 0 -240"
        fill="none"
        :stroke="c(trunk)"
        stroke-width="18"
        stroke-linecap="round"
      />
      <g data-part="canopy" data-pivot transform="translate(0 -260)">
        <path
          d="M -180 10 C -170 -40 -80 -50 0 -46 C 80 -50 170 -40 180 10 C 120 22 -120 22 -180 10 Z"
          :fill="c(leafCol)"
        />
        <path
          d="M -180 10 C -120 22 120 22 180 10 L 170 18 C 100 30 -100 30 -170 18 Z"
          :fill="c('ink')"
          opacity="0.15"
        />
      </g>
    </template>
    <path v-else d="M -22 0 L -16 -200 L 16 -200 L 22 0 Z" :fill="c(trunk)" />
    <g
      v-if="
        kind === 'bare' || (!leafy && (kind === 'round' || kind === 'apple'))
      "
      fill="none"
      :stroke="c(trunk)"
      stroke-linecap="round"
    >
      <path
        d="M 0 -150 C -40 -200 -90 -230 -130 -300 M -60 -210 L -40 -290 M 0 -190 C 20 -260 10 -320 0 -380 M 6 -160 C 60 -200 110 -240 140 -300 M 90 -230 L 130 -250"
        stroke-width="16"
      />
    </g>
    <g
      v-else-if="kind !== 'birch' && kind !== 'acacia'"
      data-part="canopy"
      data-pivot
      transform="translate(0 -200)"
    >
      <template v-if="kind === 'pine'">
        <path
          d="M -150 40 L 0 -180 L 150 40 Z M -120 -50 L 0 -230 L 120 -50 Z"
          :fill="c(leafCol)"
        />
        <path
          v-if="season === 'winter'"
          d="M 0 -230 L 40 -170 L 12 -178 L 0 -160 L -14 -178 L -40 -170 Z M -150 40 L -110 -20 L -80 0 L -40 -30 L 0 -10 L 40 -30 L 80 0 L 110 -20 L 150 40 Z"
          :fill="c('snow')"
        />
        <path
          d="M 0 -230 L 120 -50 L 60 -50 L 150 40 L 0 40 Z"
          :fill="c('ink')"
          opacity="0.12"
        />
      </template>
      <template v-else>
        <circle cx="-70" cy="-30" r="90" :fill="c(leafCol)" />
        <circle cx="70" cy="-40" r="96" :fill="c(leafCol)" />
        <circle cx="0" cy="-120" r="110" :fill="c(leafCol)" />
        <path
          d="M 40 -222 A 110 110 0 0 1 40 -18 A 130 130 0 0 0 40 -222 Z M 120 -116 A 96 96 0 0 1 120 36 A 116 116 0 0 0 120 -116 Z"
          :fill="c('ink')"
          opacity="0.1"
        />
        <g v-if="kind === 'apple'" data-part="apples">
          <circle
            v-for="(a, i) in apples"
            :key="i"
            :cx="a[0]"
            :cy="a[1]"
            r="15"
            :fill="c(fruit)"
          />
        </g>
      </template>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind?: 'round' | 'pine' | 'bare' | 'apple' | 'birch' | 'acacia'
      leaves?: string
      trunk?: string
      fruit?: string
      season?: 'summer' | 'autumn' | 'winter'
    }
  >(),
  {
    kind: 'round',
    leaves: undefined,
    trunk: 'wood-2',
    fruit: 'red',
    season: 'summer',
  }
)

/** fruit on the apple kind, around the canopy */
const apples = [
  [-80, -40],
  [-20, -150],
  [60, -110],
  [90, -10],
  [-10, -40],
  [30, -200],
  [-90, -120],
]

/** winter strips the broadleaf kinds (pines keep their needles, under snow) */
const leafy = computed(() => props.season !== 'winter' || props.kind === 'pine')
const leafCol = computed(
  () =>
    props.leaves ??
    (props.season === 'autumn'
      ? 'autumn'
      : props.kind === 'birch'
        ? 'green-3'
        : props.kind === 'acacia'
          ? 'green-5'
          : props.kind === 'pine' && props.season === 'winter'
            ? 'green-4'
            : 'green')
)

/** dark bark marks on one 130-tall birch segment of half-width w */
function birchMarks(w: number) {
  return [20, 55, 90, 118]
    .map((y, i) => {
      const side = i % 2 ? 1 : -1
      return `M ${side * w} ${-y} l ${-side * 9} -4 l 0 8 Z`
    })
    .join(' ')
}
</script>
