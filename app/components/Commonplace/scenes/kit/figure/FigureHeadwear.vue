<template>
  <g v-if="hat === 'crown'">
    <path
      d="M -46 -110 L -50 -158 L -26 -132 L 0 -168 L 26 -132 L 50 -158 L 46 -110 Z"
      :fill="col(hatColor ?? 'gold')"
    />
    <rect
      x="-48"
      y="-118"
      width="96"
      height="14"
      rx="3"
      :fill="col(hatColor ?? 'gold')"
    />
    <path
      d="M -48 -110 L 48 -110 L 48 -104 L -48 -104 Z"
      :fill="col('ink')"
      opacity="0.15"
    />
    <circle cx="0" cy="-122" r="7" :fill="col('red')" />
    <circle cx="-50" cy="-160" r="5" :fill="col(hatColor ?? 'gold')" />
    <circle cx="50" cy="-160" r="5" :fill="col(hatColor ?? 'gold')" />
    <circle cx="0" cy="-170" r="6" :fill="col(hatColor ?? 'gold')" />
  </g>
  <g v-if="hat === 'helmet'">
    <path
      d="M -66 -64 C -68 -128 -36 -140 0 -140 C 36 -140 68 -128 66 -64 Z"
      :fill="col(hatColor ?? 'metal')"
    />
    <path
      d="M 18 -138 C 50 -132 68 -112 66 -64 L 40 -64 C 44 -100 36 -124 18 -138 Z"
      :fill="col('ink')"
      opacity="0.12"
    />
    <rect x="-5" y="-140" width="10" height="76" :fill="col('gold')" />
    <rect
      x="-68"
      y="-82"
      width="136"
      height="16"
      rx="4"
      :fill="col(hatColor ? hatColor : 'metal-2')"
    />
    <path
      d="M -42 -82 Q -24 -96 -6 -82 M 42 -82 Q 24 -96 6 -82"
      fill="none"
      :stroke="col('gold')"
      stroke-width="5"
      stroke-linecap="round"
    />
    <rect x="-6" y="-80" width="12" height="44" rx="4" :fill="col('metal-2')" />
    <path
      d="M -68 -70 L -50 -70 L -48 -22 Q -60 -24 -68 -34 Z M 68 -70 L 50 -70 L 48 -22 Q 60 -24 68 -34 Z"
      :fill="col(hatColor ?? 'metal')"
    />
  </g>
  <path
    v-if="hat === 'hood'"
    d="M -72 -46 C -76 -130 -38 -146 0 -146 C 38 -146 76 -130 72 -46 L 58 -54 C 58 -110 30 -124 0 -124 C -30 -124 -58 -110 -58 -54 Z"
    :fill="col(hatColor ?? 'cloth-d')"
  />
  <g v-if="hat === 'hat' || hat === 'top-hat' || hat === 'veil'">
    <path
      d="M -42 -112 L -36 -196 Q -36 -204 -28 -204 L 28 -204 Q 36 -204 36 -196 L 42 -112 Z"
      :fill="col(hatColor ?? 'ink')"
    />
    <rect
      x="-42"
      y="-136"
      width="84"
      height="16"
      :fill="col(hat === 'hat' ? 'gold' : 'metal-2')"
      :opacity="hat === 'hat' ? 0.9 : 0.45"
    />
    <ellipse cx="0" cy="-112" rx="88" ry="15" :fill="col(hatColor ?? 'ink')" />
  </g>
  <!-- Hooper's black veil: a top hat with crape hanging over the whole face (part 'veil') -->
  <g v-if="hat === 'veil'" data-part="veil">
    <path
      d="M -62 -112 L 62 -112 L 68 24 Q 0 36 -68 24 Z"
      :fill="col('ink')"
      opacity="0.94"
    />
    <path
      d="M -30 -108 L -34 22 M 6 -108 L 4 30 M 40 -108 L 44 24"
      :stroke="col('highlight')"
      stroke-width="3"
      opacity="0.08"
    />
  </g>
  <g v-if="hat === 'bowler'">
    <path
      d="M -50 -106 C -54 -172 54 -172 50 -106 Z"
      :fill="col(hatColor ?? 'ink')"
    />
    <rect
      x="-50"
      y="-120"
      width="100"
      height="10"
      :fill="col('ink')"
      opacity="0.3"
    />
    <ellipse cx="0" cy="-106" rx="70" ry="11" :fill="col(hatColor ?? 'ink')" />
  </g>
  <g v-if="hat === 'fedora'">
    <path
      d="M -50 -110 C -50 -150 -42 -170 -16 -168 L 0 -156 L 16 -168 C 42 -170 50 -150 50 -110 Z"
      :fill="col(hatColor ?? 'metal-2')"
    />
    <rect
      x="-50"
      y="-128"
      width="100"
      height="14"
      :fill="col('ink')"
      opacity="0.4"
    />
    <path
      d="M -94 -104 Q -60 -122 0 -118 Q 60 -122 94 -110 Q 60 -96 0 -100 Q -60 -96 -94 -104 Z"
      :fill="col(hatColor ?? 'metal-2')"
    />
  </g>
  <g v-if="hat === 'brim'">
    <path
      d="M -46 -110 C -48 -164 48 -164 46 -110 Z"
      :fill="col(hatColor ?? 'wood-3')"
    />
    <rect
      x="-46"
      y="-124"
      width="92"
      height="12"
      :fill="col('ink')"
      opacity="0.3"
    />
    <ellipse
      cx="0"
      cy="-110"
      rx="112"
      ry="16"
      :fill="col(hatColor ?? 'wood-3')"
    />
    <ellipse
      cx="0"
      cy="-106"
      rx="112"
      ry="10"
      :fill="col('ink')"
      opacity="0.12"
    />
  </g>
  <g v-if="hat === 'fur-cap'">
    <path
      d="M -60 -88 C -64 -60 -62 -36 -50 -18 L -36 -24 C -44 -44 -44 -66 -42 -88 Z M 60 -88 C 64 -60 62 -36 50 -18 L 36 -24 C 44 -44 44 -66 42 -88 Z"
      :fill="col(hatColor ?? 'wood')"
    />
    <path
      d="M -60 -92 C -64 -150 64 -150 60 -92 Z"
      :fill="col(hatColor ?? 'wood')"
    />
    <path
      d="M -66 -84 Q -58 -100 -44 -92 Q -32 -104 -18 -94 Q -6 -106 8 -94 Q 22 -104 34 -92 Q 48 -102 58 -90 Q 70 -96 66 -82 Q 0 -70 -66 -84 Z"
      :fill="col('wood-3')"
    />
  </g>
  <g v-if="hat === 'bonnet'">
    <path
      d="M -72 -36 C -84 -140 -40 -154 0 -154 C 44 -154 86 -136 80 -44 L 64 -52 C 64 -110 36 -130 0 -130 C -34 -130 -58 -112 -58 -46 Z"
      :fill="col(hatColor ?? 'cloth-c')"
    />
    <path
      d="M -58 -52 Q 0 58 58 -52"
      fill="none"
      :stroke="col('cloth-a')"
      stroke-width="7"
      stroke-linecap="round"
    />
    <path
      d="M 0 2 l -18 -10 l 0 22 Z M 0 2 l 18 -10 l 0 22 Z"
      :fill="col('cloth-a')"
    />
  </g>
  <!-- 18th-c. tricorn: brim cocked up into three points -->
  <g v-if="hat === 'tricorn'">
    <path
      d="M -50 -108 C -52 -150 52 -150 50 -108 Z"
      :fill="col(hatColor ?? 'ink')"
    />
    <path
      d="M -96 -102 C -70 -150 -30 -122 0 -132 C 30 -122 70 -150 96 -102 C 60 -96 30 -112 0 -100 C -30 -112 -60 -96 -96 -102 Z"
      :fill="col(hatColor ?? 'ink')"
    />
    <path
      d="M -96 -102 C -60 -96 -30 -112 0 -100 C 30 -112 60 -96 96 -102"
      fill="none"
      :stroke="col('gold')"
      stroke-width="4"
      opacity="0.7"
    />
  </g>
  <!-- Civil War kepi: a flat-topped cap tipped forward, with a short visor -->
  <g v-if="hat === 'kepi'">
    <path
      d="M -50 -104 L -44 -160 L 40 -152 L 52 -104 Z"
      :fill="col(hatColor ?? 'cloth-b')"
    />
    <rect
      x="-50"
      y="-118"
      width="102"
      height="10"
      :fill="col('ink')"
      opacity="0.35"
    />
    <path d="M 10 -104 L 74 -98 L 70 -90 L 6 -96 Z" :fill="col('ink')" />
  </g>
  <g v-if="hat === 'cap'">
    <ellipse
      cx="12"
      cy="-118"
      rx="74"
      ry="28"
      :fill="col(hatColor ?? 'cloth-a')"
    />
    <path
      d="M -56 -104 Q 12 -88 82 -104 L 80 -96 Q 12 -80 -54 -96 Z"
      :fill="col('ink')"
      opacity="0.18"
    />
    <circle cx="40" cy="-144" r="8" :fill="col(hatColor ?? 'cloth-a')" />
  </g>
</template>

<script setup lang="ts">
import { useCol } from './useCol'

export type Hat =
  | 'none'
  | 'crown'
  | 'helmet'
  | 'hood'
  | 'wimple'
  | 'hat'
  | 'cap'
  | 'top-hat'
  | 'bowler'
  | 'fedora'
  | 'brim'
  | 'fur-cap'
  | 'bonnet'
  | 'veil'
  | 'tricorn'
  | 'kepi'

const props = defineProps<{
  hat: Hat
  hatColor?: string
  silhouette?: boolean
}>()

const col = useCol(props)
</script>
