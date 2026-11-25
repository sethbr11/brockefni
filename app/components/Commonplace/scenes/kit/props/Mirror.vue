<!--
  Mirror. The default slot is the REFLECTION: it is drawn on the glass, clipped to it, in the
  mirror's own local coordinates (anchor = 0,0; the mirror's scale / flip / rotate apply to it too).
    kind="cheval": standing Victorian glass on a stand, ~450 tall. Anchor = floor centre (y 0 = the
      floor). Glass x -90…90, y -420…-80 (arched top). A reflected <Figure :y="0" flip /> stands
      on the same floor line, its legs hidden below the glass.
    kind="wall": framed wall mirror, ~290 tall. Anchor = centre of the glass. Glass x -100…100,
      y -130…130 (head and shoulders: a Figure's head centre is at y -262 × its scale above its feet).
    kind="shield": round polished bronze shield, ~190 across. Anchor = centre. Glass = circle r 84.
      Hold it with a Figure's #held-l / #held-r slot.
  Parts: glass (the pane, under the reflection), reflection (wraps the slot: fade / shift it),
  sheen (diagonal glints over the reflection; slide it with x), fog (opacity 0 unless `fogged`;
  tween it to 1 to cloud the glass).
-->
<template>
  <KitPlace v-bind="place(props)">
    <defs>
      <clipPath :id="clipId"><path :d="geo.glass" /></clipPath>
    </defs>

    <!-- cheval stand: splayed feet, two uprights with finials, pivot pins -->
    <g v-if="kind === 'cheval'" :fill="c(frameCol)">
      <path d="M -168 0 L -96 0 L -112 -16 L -150 -16 Z" />
      <path d="M 168 0 L 96 0 L 112 -16 L 150 -16 Z" />
      <rect x="-138" y="-300" width="16" height="292" rx="4" />
      <rect x="122" y="-300" width="16" height="292" rx="4" />
      <circle cx="-130" cy="-306" r="11" />
      <circle cx="130" cy="-306" r="11" />
      <rect x="-122" y="-32" width="244" height="12" rx="4" />
      <rect x="-126" y="-262" width="24" height="10" rx="3" />
      <rect x="102" y="-262" width="24" height="10" rx="3" />
      <rect
        x="-138"
        y="-300"
        width="8"
        height="292"
        :fill="c('ink')"
        opacity="0.14"
      />
      <rect
        x="130"
        y="-300"
        width="8"
        height="292"
        :fill="c('ink')"
        opacity="0.14"
      />
    </g>

    <!-- frame -->
    <path :d="geo.frame" :fill="c(frameCol)" />
    <path
      :d="geo.frame"
      fill="none"
      :stroke="c('ink')"
      stroke-width="4"
      opacity="0.2"
    />
    <template v-if="kind === 'shield'">
      <!-- rivets round the bronze rim -->
      <circle
        v-for="(pt, i) in rivets"
        :key="i"
        :cx="pt[0]"
        :cy="pt[1]"
        r="3.5"
        :fill="c('gold')"
      />
    </template>
    <path
      v-if="kind === 'wall'"
      d="M -40 -150 Q 0 -178 40 -150 Z"
      :fill="c(frameCol)"
    />

    <!-- the glass -->
    <g data-part="glass">
      <path :d="geo.glass" :fill="c(paneCol)" />
    </g>
    <g :clip-path="`url(#${clipId})`">
      <g data-part="reflection" data-pivot>
        <slot />
      </g>
      <g data-part="sheen" data-pivot>
        <path
          :d="`M ${b.x0 - 40} ${b.y1} L ${b.x0 + b.w * 0.25} ${b.y0} L ${b.x0 + b.w * 0.25 + 40} ${b.y0} L ${b.x0} ${b.y1} Z`"
          :fill="c('highlight')"
          opacity="0.22"
        />
        <path
          :d="`M ${b.x0 + b.w * 0.18} ${b.y1} L ${b.x0 + b.w * 0.55} ${b.y0} L ${b.x0 + b.w * 0.55 + 16} ${b.y0} L ${b.x0 + b.w * 0.18 + 16} ${b.y1} Z`"
          :fill="c('highlight')"
          opacity="0.14"
        />
      </g>
      <g data-part="fog" data-pivot :opacity="fogged">
        <path :d="geo.glass" :fill="c(fogColor)" opacity="0.55" />
        <ellipse
          v-for="(f, i) in puffs"
          :key="i"
          :cx="f[0]"
          :cy="f[1]"
          :rx="f[2]"
          :ry="f[2] * 0.7"
          :fill="c(fogColor)"
          opacity="0.5"
        />
      </g>
      <!-- inner edge shadow: reads as depth behind the frame -->
      <path
        :d="geo.glass"
        fill="none"
        :stroke="c('ink')"
        stroke-width="10"
        opacity="0.16"
      />
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind?: 'cheval' | 'wall' | 'shield'
      /** frame / stand role (default: cheval 'wood', wall 'gold', shield 'gold-2') */
      frame?: string
      /** the glass itself (default 'metal'; shield 'gold', polished bronze) */
      pane?: string
      /** fog colour role (default 'highlight') */
      fogColor?: string
      /** initial fog opacity 0…1 (default 0) */
      fogged?: number
    }
  >(),
  {
    kind: 'cheval',
    frame: undefined,
    pane: undefined,
    fogColor: 'highlight',
    fogged: 0,
  }
)

const clipId = `cp-mirror-${useId()}`

const frameCol = computed(
  () =>
    props.frame ??
    { cheval: 'wood', wall: 'gold', shield: 'gold-2' }[props.kind]
)
const paneCol = computed(
  () => props.pane ?? (props.kind === 'shield' ? 'gold' : 'metal')
)

const circle = (r: number) =>
  `M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 Z`
const rrect = (x0: number, y0: number, x1: number, y1: number, r: number) =>
  `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`
const arch = (hw: number, top: number, bottom: number) =>
  `M ${-hw} ${bottom} L ${-hw} ${top + hw} A ${hw} ${hw} 0 0 1 ${hw} ${top + hw} L ${hw} ${bottom} Z`

/** glass outline, frame outline, glass bounds */
const geo = computed(() => {
  if (props.kind === 'wall')
    return {
      glass: rrect(-100, -130, 100, 130, 10),
      frame: rrect(-122, -152, 122, 152, 18),
      box: [-100, -130, 100, 130],
    }
  if (props.kind === 'shield')
    return { glass: circle(84), frame: circle(100), box: [-84, -84, 84, 84] }
  return {
    glass: arch(90, -420, -80),
    frame: arch(108, -438, -62),
    box: [-90, -420, 90, -80],
  }
})
const b = computed(() => {
  const [x0, y0, x1, y1] = geo.value.box as [number, number, number, number]
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 }
})
/** rivets round the shield rim (rounded: server and client trig can differ in the last digit) */
const rivets = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6
  return [
    Math.round(Math.cos(a) * 930) / 10,
    Math.round(Math.sin(a) * 930) / 10,
  ]
})
/** fog puffs spread over the glass */
const puffs = computed(() => {
  const { x0, y0, w, h } = b.value
  const r = Math.min(w, h) * 0.32
  return [
    [0.25, 0.3],
    [0.7, 0.22],
    [0.5, 0.55],
    [0.2, 0.75],
    [0.78, 0.7],
  ].map(([fx, fy]) => [x0 + w * fx!, y0 + h * fy!, r])
})
</script>
