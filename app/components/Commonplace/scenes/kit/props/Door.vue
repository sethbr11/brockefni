<!--
  Door in its frame. Anchor = floor at the centre of the doorway. Opening x -90…90, y -380…0
  (a scale-1 Figure, ~330 tall, walks through it); the casing adds ~22 round it.
    kind="panel": six-panel door with a brass knob (a respectable front door).
    kind="plain": flat slab, a modern knob (20th c. interiors).
    kind="blistered": Stevenson's back door on the by-street, "blistered and distained": weathered
      stone casing, a sunken step, stains and peeling paint, and neither bell nor knocker (a keyhole only).
  The `leaf` pivots at the hinge: tween scaleX 1 → 0.15 to open it away from the viewer (into the
  room), or toward -0.6 to swing it out toward the viewer. `open` (0…1) sets a static start.
  Behind the leaf: the doorway (`inside` role, dark by default), the #beyond slot (door-local
  coordinates, clipped to the opening: a room, a figure, another door), then `light` (the opening
  filled with glow) over it. `spill` = a wedge of light on the floor in front.
  `light` and `spill` start at opacity 0 unless `lit`; fade them to 1 as the door opens.
  Parts: leaf, light, spill. Don't name the Door itself `door` (that is a reserved backdrop part).
-->
<template>
  <KitPlace v-bind="place(props)">
    <defs>
      <clipPath :id="clipId"
        ><rect x="-90" y="-380" width="180" height="380"
      /></clipPath>
    </defs>

    <!-- light spilling onto the floor in front -->
    <path
      data-part="spill"
      :d="`M -90 0 L 90 0 L ${130 + hingeSide * 40} 140 L ${-130 + hingeSide * 40} 140 Z`"
      :fill="c(glowColor)"
      :opacity="lit ? 1 : 0"
      fill-opacity="0.35"
    />

    <!-- casing -->
    <template v-if="kind === 'blistered'">
      <rect x="-116" y="-404" width="232" height="404" :fill="c('stone-2')" />
      <rect
        x="-116"
        y="-404"
        width="232"
        height="404"
        fill="none"
        :stroke="c('ink')"
        stroke-width="4"
        opacity="0.2"
      />
      <path
        d="M -116 -300 L -90 -300 M -116 -190 L -90 -190 M -116 -90 L -90 -90 M 90 -340 L 116 -340 M 90 -230 L 116 -230 M 90 -120 L 116 -120 M -60 -404 L -60 -380 M 40 -404 L 40 -380"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.18"
      />
    </template>
    <template v-else>
      <rect x="-112" y="-402" width="224" height="402" :fill="c(frameCol)" />
      <rect
        v-if="kind === 'panel'"
        x="-126"
        y="-418"
        width="252"
        height="18"
        rx="3"
        :fill="c(frameCol)"
      />
      <rect
        x="-112"
        y="-402"
        width="224"
        height="402"
        fill="none"
        :stroke="c('ink')"
        stroke-width="4"
        opacity="0.18"
      />
      <rect
        x="70"
        y="-402"
        width="42"
        height="402"
        :fill="c('ink')"
        opacity="0.1"
      />
    </template>

    <!-- doorway, what lies beyond, and the light -->
    <rect x="-90" y="-380" width="180" height="380" :fill="c(inside)" />
    <g :clip-path="`url(#${clipId})`">
      <slot name="beyond" />
      <rect
        data-part="light"
        x="-90"
        y="-380"
        width="180"
        height="380"
        :fill="c(glowColor)"
        :opacity="lit ? 1 : 0"
      />
    </g>

    <!-- step -->
    <rect
      :x="kind === 'blistered' ? -128 : -120"
      y="-6"
      :width="kind === 'blistered' ? 256 : 240"
      height="10"
      rx="2"
      :fill="c(kind === 'blistered' ? 'stone-3' : frameCol)"
    />

    <!-- the leaf, hinged at one jamb -->
    <g :transform="`translate(${hingeSide * -90} 0)`">
      <g
        data-part="leaf"
        data-pivot
        :transform="open ? `scale(${1 - open * 0.85} 1)` : undefined"
      >
        <g :transform="hinge === 'right' ? 'scale(-1 1)' : undefined">
          <!-- leaf drawn from the hinge (x 0) to the latch (x 180) -->
          <rect x="0" y="-380" width="180" height="380" :fill="c(leafCol)" />
          <rect
            x="0"
            y="-380"
            width="180"
            height="380"
            fill="none"
            :stroke="c('ink')"
            stroke-width="3"
            opacity="0.2"
          />

          <template v-if="kind === 'panel'">
            <g v-for="(r, i) in panels" :key="i">
              <rect
                :x="r[0]"
                :y="r[1]"
                :width="r[2]"
                :height="r[3]"
                rx="3"
                :fill="c('ink')"
                opacity="0.13"
              />
              <rect
                :x="r[0] + 7"
                :y="r[1] + 7"
                :width="r[2] - 14"
                :height="r[3] - 14"
                rx="2"
                :fill="c(leafCol)"
              />
              <path
                :d="`M ${r[0] + 7} ${r[1] + r[3] - 7} L ${r[0] + r[2] - 7} ${r[1] + r[3] - 7} L ${r[0] + r[2] - 7} ${r[1] + 7}`"
                fill="none"
                :stroke="c('ink')"
                stroke-width="3"
                opacity="0.12"
              />
            </g>
            <circle cx="156" cy="-186" r="10" :fill="c('gold')" />
            <circle
              cx="153"
              cy="-189"
              r="3.5"
              :fill="c('highlight')"
              opacity="0.6"
            />
            <rect
              x="152"
              y="-168"
              width="8"
              height="14"
              rx="3"
              :fill="c('ink')"
              opacity="0.5"
            />
          </template>

          <template v-else-if="kind === 'plain'">
            <circle cx="156" cy="-180" r="9" :fill="c('metal')" />
            <rect
              x="140"
              y="-184"
              width="16"
              height="8"
              rx="4"
              :fill="c('metal')"
            />
            <rect
              x="153"
              y="-162"
              width="6"
              height="10"
              rx="2"
              :fill="c('ink')"
              opacity="0.4"
            />
          </template>

          <template v-else>
            <!-- blistered: stains, peeling paint, a crack, warped planks; keyhole, no knocker -->
            <path
              d="M 45 -380 L 45 0 M 90 -380 L 90 0 M 135 -380 L 135 0"
              :stroke="c('ink')"
              stroke-width="3"
              opacity="0.16"
            />
            <path
              v-for="(s, i) in stains"
              :key="`s${i}`"
              :d="s"
              :fill="c(i % 2 ? 'wood-2' : 'stone-3')"
              :opacity="i % 2 ? 0.35 : 0.4"
            />
            <path
              v-for="(b, i) in blisters"
              :key="`b${i}`"
              :d="`M ${b[0]} ${b[1]} l ${b[2]} ${-b[2] * 0.5} l ${b[2] * 0.6} ${b[2] * 0.9} l ${-b[2] * 0.9} ${b[2] * 0.4} Z`"
              :fill="c('stone-3')"
              opacity="0.7"
            />
            <path
              d="M 30 -60 L 52 -110 L 46 -150 L 64 -196"
              fill="none"
              :stroke="c('ink')"
              stroke-width="3"
              opacity="0.3"
            />
            <path
              d="M 0 -18 C 40 -26 120 -10 180 -22 L 180 0 L 0 0 Z"
              :fill="c('ink')"
              opacity="0.16"
            />
            <path
              d="M 152 -196 a 7 7 0 1 1 8 0 l 3 18 l -14 0 Z"
              :fill="c('ink')"
              opacity="0.75"
            />
          </template>
        </g>
      </g>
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
      kind?: 'panel' | 'plain' | 'blistered'
      /** the leaf colour role (default: panel 'wood', plain 'stone-3', blistered 'wood-2') */
      color?: string
      /** casing role (default 'wood-2'; blistered is always weathered stone) */
      frame?: string
      /** which jamb the hinges are on (default 'left') */
      hinge?: 'left' | 'right'
      /** static start: 0 = shut … 1 = wide open (leaf foreshortened to 15%) */
      open?: number
      /** doorway fill behind the leaf (default 'ink') */
      inside?: string
      /** colour of `light` and `spill` (default 'glow') */
      glowColor?: string
      /** start with `light` and `spill` showing */
      lit?: boolean
    }
  >(),
  {
    kind: 'panel',
    color: undefined,
    frame: 'wood-2',
    hinge: 'left',
    open: 0,
    inside: 'ink',
    glowColor: 'glow',
    lit: false,
  }
)

const clipId = `cp-door-${useId()}`
/** -1 = hinged on the left jamb, 1 = right */
const hingeSide = computed(() => (props.hinge === 'right' ? -1 : 1))
const frameCol = computed(() => props.frame)
const leafCol = computed(
  () =>
    props.color ??
    { panel: 'wood', plain: 'stone-3', blistered: 'wood-2' }[props.kind]
)

/** six raised panels: [x, y, w, h] in leaf coordinates */
const panels = [
  [20, -360, 64, 92],
  [96, -360, 64, 92],
  [20, -254, 64, 110],
  [96, -254, 64, 110],
  [20, -130, 64, 110],
  [96, -130, 64, 110],
]
/** blotchy stains (the "distained" door) */
const stains = [
  'M 20 -330 C 40 -350 80 -340 76 -310 C 70 -284 30 -290 20 -330 Z',
  'M 100 -250 C 130 -276 170 -250 164 -214 C 150 -190 110 -206 100 -250 Z',
  'M 14 -150 C 30 -176 70 -160 62 -126 C 50 -106 18 -118 14 -150 Z',
  'M 110 -110 C 140 -126 172 -96 160 -66 C 140 -50 106 -76 110 -110 Z',
  'M 60 -230 C 76 -240 96 -226 88 -206 C 80 -194 58 -208 60 -230 Z',
]
/** flakes of lifting paint: [x, y, size] */
const blisters = [
  [32, -260, 16],
  [120, -330, 12],
  [140, -160, 14],
  [70, -86, 12],
  [24, -200, 10],
]
</script>
