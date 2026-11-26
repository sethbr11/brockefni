<!--
  Small hand props in one file. Hand-held kinds follow the Figure #hand-* convention: anchor = grip,
  drawn upright (toward -y), so they stand up in a hanging hand.
  kind="scythe": long snath, blade at the top curving left. ~360 tall.
  kind="rod": fishing rod, ~330 long, with the line hanging from the tip (part `line`: draw / rotate).
  kind="rifle": ~240 long, muzzle up.
  kind="ladder": orchard ladder. Anchor = foot, ~440 tall, narrowing to a point at the top.
  kind="handbag": Victorian handbag. Anchor = bottom centre, ~80 tall.
  kind="cup": coffee cup and saucer. Anchor = base. Part `steam` (three wisps; pathLength 1 → draw,
    or bob/opacity).
  kind="skillet": frying pan, handle left. Anchor = bottom centre of the pan. Part `smoke`.
-->
<template>
  <KitPlace v-bind="place(props)">
    <template v-if="kind === 'scythe'">
      <path
        d="M 0 40 C 6 -100 -6 -220 4 -320"
        fill="none"
        :stroke="c(color ?? 'wood-3')"
        stroke-width="10"
        stroke-linecap="round"
      />
      <path
        d="M -14 -150 L 18 -142"
        :stroke="c(color ?? 'wood-3')"
        stroke-width="9"
        stroke-linecap="round"
      />
      <path
        d="M 4 -322 C -60 -340 -140 -318 -200 -270 C -130 -300 -60 -306 6 -300 Z"
        :fill="c('metal')"
      />
      <path
        d="M 4 -322 C -60 -340 -140 -318 -200 -270 L -190 -276 C -130 -318 -60 -332 4 -314 Z"
        :fill="c('highlight')"
        opacity="0.6"
      />
    </template>

    <template v-else-if="kind === 'rod'">
      <path
        d="M 0 30 L 0 -300"
        :stroke="c(color ?? 'wood-3')"
        stroke-width="6"
        stroke-linecap="round"
      />
      <rect x="-5" y="-10" width="10" height="44" rx="4" :fill="c('wood-2')" />
      <circle cx="-8" cy="0" r="9" :fill="c('metal-2')" />
      <g transform="translate(0 -300)">
        <path
          data-part="line"
          data-pivot
          pathLength="1"
          d="M 0 0 C 30 40 50 120 56 220"
          fill="none"
          :stroke="c('highlight')"
          stroke-width="2"
          opacity="0.8"
        />
      </g>
    </template>

    <template v-else-if="kind === 'rifle'">
      <path
        d="M -10 50 L 10 50 L 14 0 L 6 -20 L -6 -20 Z"
        :fill="c(color ?? 'wood')"
      />
      <rect x="-4" y="-200" width="8" height="190" :fill="c('metal-2')" />
      <rect
        x="-7"
        y="-60"
        width="14"
        height="50"
        rx="3"
        :fill="c(color ?? 'wood')"
      />
    </template>

    <template v-else-if="kind === 'ladder'">
      <path
        d="M -60 0 L -8 -440 M 60 0 L 8 -440"
        :stroke="c(color ?? 'wood-3')"
        stroke-width="12"
        stroke-linecap="round"
      />
      <path
        v-for="k in 9"
        :key="k"
        :d="`M ${-60 + k * 5.6} ${-k * 46} L ${60 - k * 5.6} ${-k * 46}`"
        :stroke="c(color ?? 'wood-3')"
        stroke-width="8"
      />
    </template>

    <template v-else-if="kind === 'handbag'">
      <path
        d="M -24 -60 C -24 -96 24 -96 24 -60"
        fill="none"
        :stroke="c('ink')"
        stroke-width="6"
      />
      <path
        d="M -48 0 L 48 0 L 40 -60 L -40 -60 Z"
        :fill="c(color ?? 'wood-2')"
      />
      <rect x="-42" y="-66" width="84" height="10" rx="3" :fill="c('gold')" />
      <circle cx="0" cy="-48" r="5" :fill="c('gold')" />
    </template>

    <template v-else-if="kind === 'cup'">
      <ellipse cx="0" cy="-4" rx="62" ry="10" :fill="c(color ?? 'highlight')" />
      <path
        d="M -40 -64 L 40 -64 L 32 -10 Q 0 0 -32 -10 Z"
        :fill="c(color ?? 'highlight')"
      />
      <path
        d="M 38 -52 C 64 -52 64 -22 34 -22"
        fill="none"
        :stroke="c(color ?? 'highlight')"
        stroke-width="8"
      />
      <ellipse cx="0" cy="-64" rx="40" ry="8" :fill="c('ink')" />
      <g data-part="steam" data-pivot transform="translate(0 -78)">
        <path
          v-for="x in [-18, 0, 18]"
          :key="x"
          pathLength="1"
          :d="`M ${x} 0 C ${x - 12} -24 ${x + 12} -40 ${x} -64 C ${x - 10} -80 ${x + 8} -92 ${x} -110`"
          fill="none"
          :stroke="c('highlight')"
          stroke-width="5"
          stroke-linecap="round"
          opacity="0.6"
        />
      </g>
    </template>

    <template v-else-if="kind === 'skillet'">
      <path
        d="M -60 -26 L -190 -40"
        :stroke="c('ink')"
        stroke-width="14"
        stroke-linecap="round"
      />
      <path d="M -70 -36 L 70 -36 L 58 0 L -58 0 Z" :fill="c(color ?? 'ink')" />
      <ellipse cx="0" cy="-36" rx="70" ry="10" :fill="c('metal-2')" />
      <g data-part="smoke" data-pivot transform="translate(0 -50)">
        <circle cx="-20" cy="-20" r="22" :fill="c('stone-2')" opacity="0.5" />
        <circle cx="16" cy="-50" r="30" :fill="c('stone-2')" opacity="0.4" />
        <circle cx="-8" cy="-96" r="36" :fill="c('stone-2')" opacity="0.3" />
      </g>
    </template>
  </KitPlace>
</template>

<script setup lang="ts">
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind:
        | 'scythe'
        | 'rod'
        | 'rifle'
        | 'ladder'
        | 'handbag'
        | 'cup'
        | 'skillet'
      /** main colour role (each kind has its own default) */
      color?: string
    }
  >(),
  { color: undefined }
)
</script>
