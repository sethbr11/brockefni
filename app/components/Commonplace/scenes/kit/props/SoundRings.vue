<!--
  Sound rings: arcs of a voice / whistle / bell spreading from a point (a generalised version of
  Song of Myself's yawp). Anchor = the sound's source (a mouth, a whistle, a grille).
  Ring i is an arc of radius `radius` × (1 + i × `gap`), centred on the anchor, spanning `spread`
  degrees around `direction` (degrees clockwise from straight up: 0 = up, 90 = right, -90 = left).
  `gap` 0 stacks every ring at the same radius (the yawp: ripple() then grows each in turn).
  Parts: ring-0 … ring-N (pivot at the anchor), innermost first.
  Animate with the timeline helper: ripple(p('shout'), 1.4) hides them at t = 0, then each ring
  flashes in and expands outward while fading, one after another (see README).
-->
<template>
  <KitPlace v-bind="place(props)">
    <g v-for="(d, i) in arcs" :key="i" :data-part="`ring-${i}`" data-pivot>
      <path
        :d="d"
        fill="none"
        :stroke="c(color)"
        :stroke-width="width"
        stroke-linecap="round"
      />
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
      /** number of rings (default 4) */
      rings?: number
      /** radius of the innermost ring (default 70) */
      radius?: number
      /** each further ring is this fraction of `radius` bigger (default 0.5; 0 = all the same) */
      gap?: number
      /** heading of the sound, degrees clockwise from straight up (default 0 = up) */
      direction?: number
      /** arc width in degrees (default 120; 360 = full circles) */
      spread?: number
      /** colour role (default 'highlight') */
      color?: string
      /** stroke width (default 9) */
      width?: number
    }
  >(),
  {
    rings: 4,
    radius: 70,
    gap: 0.5,
    direction: 0,
    spread: 120,
    color: 'highlight',
    width: 9,
  }
)

const r2 = (v: number) => Math.round(v * 100) / 100
/** point on a circle of radius r, at `deg` clockwise from up */
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return [r2(Math.sin(a) * r), r2(-Math.cos(a) * r)] as const
}

const arcs = computed(() =>
  Array.from({ length: props.rings }, (_, i) => {
    const r = props.radius * (1 + i * props.gap)
    if (props.spread >= 360)
      return `M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0`
    const [x0, y0] = at(r, props.direction - props.spread / 2)
    const [x1, y1] = at(r, props.direction + props.spread / 2)
    return `M ${x0} ${y0} A ${r} ${r} 0 ${props.spread > 180 ? 1 : 0} 1 ${x1} ${y1}`
  })
)
</script>
