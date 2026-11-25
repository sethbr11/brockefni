<!--
  Horse, side view facing right. Anchor = ground under the middle of the body. ~400 tall
  (to ear tip), ~470 long at scale 1. Saddle top ≈ y -262 (seat a Figure at y ≈ -150 so
  its robe drapes over the back).
  braid: color role → gold-thread bands along the mane and a tie on the tail.
  Parts: body (bob it), head (neck pivot), tail, leg-fl / leg-fr / leg-bl / leg-br (hip pivot).
  Gallop: rotate legs ±25° yoyo with offsets, bob the body.
-->
<template>
  <KitPlace v-bind="place(props)">
    <g data-part="body" data-pivot>
      <!-- far legs -->
      <g
        v-for="l in farLegs"
        :key="l.part"
        :transform="`translate(${l.x} -180)`"
      >
        <g :data-part="l.part" data-pivot>
          <path :d="legPath(l.part)" :fill="c(coat)" />
          <path :d="legPath(l.part)" :fill="c('ink')" opacity="0.28" />
          <rect
            x="-17"
            y="150"
            width="34"
            height="20"
            rx="4"
            :fill="c('ink')"
          />
        </g>
      </g>
      <!-- tail -->
      <g transform="translate(-150 -235)">
        <g data-part="tail" data-pivot>
          <path
            d="M 0 0 C -50 10 -70 60 -66 140 C -50 110 -40 90 -30 70 C -26 96 -20 110 -8 124 C -10 80 -6 40 10 16 Z"
            :fill="c(mane)"
          />
          <rect
            v-if="braid"
            x="-24"
            y="38"
            width="22"
            height="8"
            rx="3"
            :fill="c(braid)"
            transform="rotate(-24 -13 42)"
          />
        </g>
      </g>
      <!-- body -->
      <!-- barrel: high round croup behind, a dip at the back, deep chest in front -->
      <path
        d="M 118 -268 C 60 -262 10 -256 -40 -266 C -100 -282 -152 -276 -170 -238 C -184 -204 -170 -166 -140 -150 C -100 -134 40 -132 110 -146 C 152 -156 178 -186 172 -220 C 166 -248 148 -266 118 -268 Z"
        :fill="c(coat)"
      />
      <!-- belly shadow and the line of the hindquarter -->
      <path
        d="M -130 -156 C -60 -136 60 -134 140 -160 C 120 -146 60 -132 0 -132 C -60 -132 -104 -140 -130 -156 Z"
        :fill="c('ink')"
        opacity="0.15"
      />
      <path
        d="M -96 -268 C -80 -230 -84 -190 -110 -148"
        fill="none"
        :stroke="c('ink')"
        stroke-width="5"
        stroke-linecap="round"
        opacity="0.12"
      />
      <!-- neck + head -->
      <g transform="translate(130 -240)">
        <g data-part="head" data-pivot>
          <!-- far ear, a shade darker -->
          <path d="M 64 -162 L 78 -198 L 88 -160 Z" :fill="c(coat)" />
          <path
            d="M 64 -162 L 78 -198 L 88 -160 Z"
            :fill="c('ink')"
            opacity="0.3"
          />
          <!-- neck: a thick arched crest down to the chest -->
          <path
            d="M -52 36 C -38 -30 -2 -102 44 -148 L 104 -112 C 88 -62 72 -10 52 46 Z"
            :fill="c(coat)"
          />
          <!-- head: broad brow tapering to the muzzle, with the jaw rounded underneath -->
          <path
            d="M 32 -150 C 58 -180 108 -178 132 -134 L 170 -90 C 180 -74 172 -54 152 -56 C 130 -58 110 -62 94 -70 C 66 -80 42 -100 32 -120 Z"
            :fill="c(coat)"
          />
          <path
            d="M 94 -70 C 72 -78 56 -90 50 -104 C 66 -96 80 -90 100 -86 Z"
            :fill="c('ink')"
            opacity="0.15"
          />
          <path d="M 44 -160 L 52 -200 L 70 -162 Z" :fill="c(coat)" />
          <path
            d="M 150 -78 L 168 -86 C 178 -72 170 -56 152 -58 Z"
            :fill="c('ink')"
            opacity="0.35"
          />
          <ellipse
            cx="160"
            cy="-76"
            rx="4"
            ry="3"
            :fill="c('ink')"
            opacity="0.7"
          />
          <circle cx="94" cy="-124" r="7" :fill="c('ink')" />
          <!-- mane: grows from the poll to the withers, with a little body above the crest, and
               falls over the near side of the neck in soft locks that hang down and back -->
          <path
            d="M -43 -7 C -43 -16 -42 -24 -38 -30 C -36 -41 -32 -51 -27 -59 C -24 -70 -19 -79 -13 -87 C -9 -97 -2 -105 4 -112 C 8 -121 15 -128 21 -133 C 24 -139 30 -143 35 -146 C 44 -156 48 -163 54 -163 C 53 -134 46 -118 41 -117 C 37 -116 39 -119 34 -119 C 39 -105 37 -90 33 -89 C 29 -88 25 -93 20 -92 C 23 -81 20 -67 16 -65 C 11 -64 10 -68 5 -68 C 12 -56 11 -42 7 -40 C 3 -38 -5 -45 -10 -44 C -6 -35 -9 -24 -13 -23 C -17 -20 -21 -25 -26 -23 C -26 -17 -39 -10 -43 -7 Z"
            :fill="c(mane)"
          />
          <path
            d="M 41 -140 Q 40 -127 39 -125 M 23 -118 Q 28 -102 30 -97 M 6 -93 Q 10 -77 12 -73 M -8 -69 Q -1 -52 3 -48 M -20 -46 Q -17 -33 -17 -30"
            fill="none"
            :stroke="c('ink')"
            stroke-width="2.5"
            stroke-linecap="round"
            opacity="0.13"
          />
          <!-- forelock: out between the ears and down over the brow -->
          <path
            d="M 54 -164 C 62 -168 70 -166 72 -160 C 80 -154 86 -146 86 -134 C 80 -140 76 -144 72 -146 C 73 -142 72 -138 69 -134 C 66 -144 60 -152 52 -156 Z"
            :fill="c(mane)"
          />
          <!-- mane braided with thread of gold -->
          <g v-if="braid" :fill="c(braid)">
            <rect
              v-for="(b, i) in braids"
              :key="i"
              x="-9"
              y="-3.5"
              width="18"
              height="7"
              rx="3"
              :transform="`translate(${b[0]} ${b[1]}) rotate(${b[2]})`"
            />
          </g>
          <path
            v-if="saddle"
            d="M 98 -64 L 60 -100 M 60 -100 L 30 -60"
            fill="none"
            :stroke="c(saddle === true ? 'cloth-a' : saddle)"
            stroke-width="7"
            stroke-linecap="round"
          />
        </g>
      </g>
      <!-- saddle cloth -->
      <g v-if="saddle">
        <path
          d="M -78 -268 C -20 -280 40 -280 74 -268 L 84 -150 L -88 -150 Z"
          :fill="c(saddle === true ? 'cloth-a' : saddle)"
        />
        <path
          d="M -88 -164 L 84 -164 L 84 -150 L -88 -150 Z"
          :fill="c('gold')"
        />
      </g>
      <!-- near legs -->
      <g
        v-for="l in nearLegs"
        :key="l.part"
        :transform="`translate(${l.x} -180)`"
      >
        <g :data-part="l.part" data-pivot>
          <path :d="legPath(l.part, 1)" :fill="c(coat)" />
          <rect
            x="-18"
            y="150"
            width="36"
            height="20"
            rx="4"
            :fill="c('ink')"
          />
        </g>
      </g>
    </g>
  </KitPlace>
</template>

<script setup lang="ts">
import KitPlace from '../KitPlace.vue'
import { c, place, type Placement } from '../util'

const props = withDefaults(
  defineProps<
    Placement & {
      coat?: string
      mane?: string
      saddle?: boolean | string
      braid?: string
    }
  >(),
  {
    coat: 'wood',
    mane: 'ink',
    saddle: true,
    braid: undefined,
  }
)
const braids = [
  [42, -133, 42],
  [27, -115, 38],
  [13, -95, 34],
  [0, -74, 30],
  [-12, -52, 26],
  [-21, -31, 23],
]
/**
 * A leg from the hip pivot (y 0) to the hoof (y 150–170): muscled at the top, slim through the
 * cannon, with a knob at the fetlock. Hind legs are heavier above (the gaskin).
 */
function legPath(part: string, near = 0) {
  const hind = part.startsWith('leg-b')
  const top = (hind ? 24 : 19) + near * 2
  return `M ${-top} -12 C ${-top - 2} 34 ${-12} 66 -10 96 L -10 136 C -14 142 -14 148 -12 152 L 12 152 C 14 148 14 142 10 136 L 10 96 C 12 66 ${top - 4} 34 ${top} -12 Z`
}
const farLegs = [
  { part: 'leg-bl', x: -90 },
  { part: 'leg-fl', x: 96 },
]
const nearLegs = [
  { part: 'leg-br', x: -122 },
  { part: 'leg-fr', x: 124 },
]
</script>
