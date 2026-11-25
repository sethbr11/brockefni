<!--
  Small craft facing right. Anchor = waterline centre.
  kind="dinghy": open rowboat, ~320 long. Parts: hull (rock: rotation), oar-l / oar-r (pivot at the
    oarlock; rotate ±30 to row). The near oar is drawn in front of the hull, the far one behind.
    oar-l-reach / oar-r-reach: scaleX foreshortens an oar along its shaft (it swinging round towards
    or away from us). `looms` (an inboard length) draws the near oar's handle end too, from the
    oarlock back up into the boat, so a rower's hand can hold it (the far oar's is out of sight
    behind the rower). The oarlocks are at (∓10, oarlockY):
    -46 by default; -62 sits them up on the gunwale.
  kind="ferry": side-wheel steam ferry, ~720 long, ~330 tall. Parts: hull, smoke (puffs: scale /
    opacity / y), wheel (paddle wheel: rotation).
  Slot #crew: drawn inside the boat, behind the gunwale / ferry rail, in boat coordinates (y 0 =
  waterline). Dinghy: a figure at scale ~0.6 at y ≈ -20 shows from the waist up. Ferry: stand figures on
  the deck at y = -120; the open rail (balusters, top bar at -156) is drawn in front of them.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g data-part="hull" data-pivot>
      <template v-if="kind === 'dinghy'">
        <g :transform="`translate(-10 ${oarlockY})`">
          <g data-part="oar-l" data-pivot>
            <!-- the shaft runs along +x in this frame; oar-l-reach scaleX foreshortens it -->
            <g transform="rotate(25)">
              <g data-part="oar-l-reach" data-pivot>
                <path
                  d="M 0 0 L 165 0"
                  :stroke="c('wood-3')"
                  stroke-width="9"
                  stroke-linecap="round"
                />
                <ellipse cx="177" cy="0" rx="26" ry="9" :fill="c('wood-3')" />
              </g>
            </g>
          </g>
        </g>
        <slot name="crew" />
        <path
          d="M -170 -60 L 170 -60 C 176 -40 150 -6 110 0 L -130 0 C -160 -8 -172 -36 -170 -60 Z"
          :fill="c(hull)"
        />
        <path
          d="M -170 -60 L 170 -60 L 168 -48 L -169 -48 Z"
          :fill="c(stripe)"
        />
        <path
          d="M -140 -20 C -60 -10 60 -10 140 -20"
          fill="none"
          :stroke="c('ink')"
          stroke-width="4"
          opacity="0.18"
        />
        <g :transform="`translate(10 ${oarlockY})`">
          <g data-part="oar-r" data-pivot>
            <!-- the shaft runs along +x in this frame; oar-r-reach scaleX foreshortens it -->
            <g transform="rotate(25)">
              <g data-part="oar-r-reach" data-pivot>
                <path
                  v-if="looms"
                  :d="`M ${-looms} 0 L 0 0`"
                  :stroke="c('wood-3')"
                  stroke-width="10"
                  stroke-linecap="round"
                />
                <path
                  d="M 0 0 L 165 0"
                  :stroke="c('wood-3')"
                  stroke-width="10"
                  stroke-linecap="round"
                />
                <ellipse cx="177" cy="0" rx="28" ry="10" :fill="c('wood-3')" />
              </g>
            </g>
          </g>
        </g>
      </template>

      <template v-else>
        <!-- smokestack + smoke -->
        <rect x="-40" y="-330" width="44" height="160" :fill="c('ink')" />
        <rect x="-48" y="-338" width="60" height="14" :fill="c(stripe)" />
        <g data-part="smoke" data-pivot transform="translate(-18 -350)">
          <circle cx="0" cy="0" r="28" :fill="c('stone-3')" opacity="0.8" />
          <circle cx="-40" cy="-30" r="36" :fill="c('stone-3')" opacity="0.6" />
          <circle cx="-96" cy="-50" r="44" :fill="c('stone-3')" opacity="0.4" />
        </g>
        <!-- cabins -->
        <rect
          x="-250"
          y="-200"
          width="440"
          height="80"
          rx="6"
          :fill="c('highlight')"
        />
        <rect
          x="-200"
          y="-250"
          width="300"
          height="56"
          rx="6"
          :fill="c('highlight')"
        />
        <rect
          v-for="x in 7"
          :key="x"
          :x="-238 + x * 56"
          y="-182"
          width="30"
          height="34"
          rx="4"
          :fill="c('water-2')"
        />
        <rect x="-210" y="-258" width="320" height="10" :fill="c(stripe)" />
        <slot name="crew" />
        <!-- deck, rail, hull -->
        <rect x="-330" y="-120" width="660" height="12" :fill="c('wood-2')" />
        <path
          v-for="x in 23"
          :key="x"
          :d="`M ${-340 + x * 28} -150 L ${-340 + x * 28} -116`"
          :stroke="c('ink')"
          stroke-width="4"
          opacity="0.5"
        />
        <rect
          x="-330"
          y="-156"
          width="660"
          height="8"
          rx="4"
          :fill="c('ink')"
          opacity="0.6"
        />
        <path
          d="M -360 -110 L 360 -110 C 370 -70 340 -14 290 0 L -310 0 C -350 -20 -366 -70 -360 -110 Z"
          :fill="c(hull)"
        />
        <path
          d="M -360 -110 L 360 -110 L 358 -94 L -361 -94 Z"
          :fill="c(stripe)"
        />
        <!-- paddle-wheel box -->
        <path d="M -110 -110 A 90 90 0 0 1 70 -110 Z" :fill="c(hull)" />
        <g transform="translate(-20 -110)">
          <g data-part="wheel" data-pivot>
            <circle
              r="44"
              fill="none"
              :stroke="c('ink')"
              stroke-width="6"
              opacity="0.35"
            />
            <path
              v-for="a in 8"
              :key="a"
              d="M 0 0 L 0 -44"
              :stroke="c('ink')"
              stroke-width="5"
              opacity="0.35"
              :transform="`rotate(${a * 45})`"
            />
          </g>
        </g>
      </template>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      kind?: 'dinghy' | 'ferry'
      hull?: string
      stripe?: string
      /** dinghy: draw the near oar's inboard loom, this long, back from its oarlock */
      looms?: number
      /** dinghy: the oarlocks' height (default -46) */
      oarlockY?: number
    }
  >(),
  { kind: 'dinghy', hull: 'wood', stripe: 'cloth-a', looms: 0, oarlockY: -46 }
)
</script>
