<!--
  Goblin Market (Christina Rossetti, 1862). Evening in the glen: Laura and Lizzie, golden head by
  golden head, crouch close among the brookside rushes while "come buy" calls ripple down the glen.
  The little goblin men tramp down the winding path, each in his own way: the cat-faced one hauls
  a basket, ears twitching; the rat-faced one scurries; a whisk-tailed one hops with his tail
  swishing; the wombat prowls, tottering under the golden dish; the ratel tumbles hurry-skurry;
  the last crawls like a snail. They leer and signal to each other. Lizzie covers her eyes, stops
  her ears and runs home. The goblins crowd round Laura (basket set down, plate reared, a crown
  woven, the golden dish heaved up); she shows empty hands, they all point at her golden hair, and
  she clips a curl, drops a tear, hands it over and lifts a fruit to her lips.
-->
<template>
  <SceneStage :build="build">
    <!-- dusk sky / night sky -->
    <defs>
      <linearGradient id="goblin-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="c('sky')" />
        <stop offset="0.5" :stop-color="c('glow')" stop-opacity="0.85" />
        <stop offset="1" :stop-color="c('glow-2')" stop-opacity="0.8" />
      </linearGradient>
    </defs>
    <g class="cp-day">
      <rect width="1600" height="900" :fill="c('sky')" />
      <rect width="1600" height="440" fill="url(#goblin-dusk)" opacity="0.6" />
    </g>
    <g class="cp-night">
      <rect width="1600" height="900" :fill="c('night')" />
      <circle cx="1240" cy="190" r="34" :fill="c('moon')" />
      <circle
        v-for="(s, i) in stars"
        :key="i"
        :cx="s[0]"
        :cy="s[1]"
        r="3"
        :fill="c('star')"
      />
    </g>

    <!-- far hills at the head of the glen, the glen floor, the wooded slopes closing in -->
    <path
      d="M 960 420 C 1060 310 1160 274 1240 286 C 1330 270 1450 300 1620 330 L 1620 620 L 960 620 Z"
      :fill="c('far')"
    />
    <path d="M 1140 312 L 1340 312 L 1620 620 L 820 620 Z" :fill="c('mid')" />
    <path :d="slopeL" :fill="c('near')" />
    <path :d="slopeLInner" :fill="c('mid')" opacity="0.35" />
    <path :d="slopeR" :fill="c('near')" />
    <path :d="slopeRInner" :fill="c('mid')" opacity="0.35" />

    <!-- the meadow by the brook -->
    <path
      d="M -20 566 C 200 548 420 556 640 544 C 860 532 1000 544 1110 548 C 1300 556 1450 542 1620 552 L 1620 900 L -20 900 Z"
      :fill="c('mid')"
    />
    <path
      :d="tufts"
      fill="none"
      :stroke="c('near')"
      stroke-width="4"
      stroke-linecap="round"
    />

    <!-- the path winding down the glen -->
    <g fill="none" :stroke="c('ground')" stroke-linecap="round">
      <path
        v-for="(d, i) in pathSegs"
        :key="i"
        :d="d"
        :stroke-width="[9, 16, 26, 44][i]"
      />
    </g>

    <!-- "come buy, come buy": the cry rippling down from the head of the glen -->
    <SoundRings
      part="call-a"
      :x="1240"
      :y="302"
      :radius="26"
      :gap="0.6"
      :direction="-118"
      :spread="100"
      :width="6"
    />
    <SoundRings
      part="call-b"
      :x="1236"
      :y="306"
      :radius="30"
      :gap="0.6"
      :direction="-125"
      :spread="100"
      :width="6"
    />

    <!-- evening dims the glen -->
    <rect
      class="cp-day"
      width="1600"
      height="900"
      :fill="c('night')"
      opacity="0.12"
    />

    <!-- the snail-crawler (side view, facing left), the last to arrive -->
    <KitPlace part="gob-snail" :x="1185" :y="644" :scale="0.8">
      <g data-part="pose" data-pivot>
        <g data-part="facing" data-pivot>
          <!-- kneeling leg -->
          <g transform="translate(30 -30)">
            <g data-part="leg-b" data-pivot>
              <rect
                x="-9"
                y="-4"
                width="18"
                height="34"
                rx="9"
                :fill="c('wood-2')"
              />
              <path
                d="M -6 22 L 34 22 Q 40 22 40 28 L 40 30 L -6 30 Z"
                :fill="c('wood-2')"
              />
            </g>
          </g>
          <g data-part="body" data-pivot>
            <ellipse cx="0" cy="-36" rx="46" ry="20" :fill="c('green-4')" />
            <!-- his shell-like pack -->
            <g transform="translate(10 -64)">
              <circle r="34" :fill="c('autumn-2')" />
              <path
                d="M 0 0 C 6 -2 8 -10 2 -14 C -8 -18 -16 -8 -14 2 C -12 14 4 20 16 12 C 28 4 26 -16 14 -26 C 2 -34 -18 -32 -28 -18"
                fill="none"
                :stroke="c('gold-2')"
                stroke-width="5"
                stroke-linecap="round"
              />
              <path
                d="M 6 -30 A 34 34 0 0 1 30 14"
                fill="none"
                :stroke="c('ink')"
                stroke-width="5"
                opacity="0.15"
              />
            </g>
          </g>
          <!-- head with eye stalks -->
          <g transform="translate(-40 -44)">
            <g data-part="head" data-pivot>
              <g transform="translate(-22 -22)">
                <g data-part="stalks" data-pivot>
                  <path
                    d="M -4 0 L -12 -30 M 6 0 L 6 -32"
                    :stroke="c('green-5')"
                    stroke-width="5"
                    stroke-linecap="round"
                  />
                  <circle cx="-12" cy="-32" r="6.5" :fill="c('ink')" />
                  <circle cx="6" cy="-34" r="6.5" :fill="c('ink')" />
                  <circle cx="-14" cy="-34" r="2" :fill="c('highlight')" />
                  <circle cx="4" cy="-36" r="2" :fill="c('highlight')" />
                </g>
              </g>
              <circle cx="-16" cy="-6" r="22" :fill="c('green-5')" />
              <path
                d="M -38 -2 Q -30 8 -18 4"
                fill="none"
                :stroke="c('ink')"
                stroke-width="3.5"
                stroke-linecap="round"
              />
              <circle cx="-34" cy="-10" r="3" :fill="c('ink')" opacity="0.4" />
            </g>
          </g>
          <!-- front arm, crawling -->
          <g transform="translate(-30 -40)">
            <g data-part="arm-f" data-pivot>
              <rect
                x="-7"
                y="-4"
                width="14"
                height="40"
                rx="7"
                :fill="c('green-5')"
              />
              <circle cy="38" r="8" :fill="c('green-5')" />
            </g>
          </g>
        </g>
      </g>
    </KitPlace>

    <!-- the goblin men -->
    <KitPlace
      v-for="g in goblins"
      :key="g.id"
      :part="`gob-${g.id}`"
      :x="g.x"
      :y="g.y"
      :scale="g.s"
    >
      <g data-part="pose" data-pivot>
        <g transform="translate(0 -90)">
          <g data-part="roll" data-pivot>
            <g transform="translate(0 90)">
              <!-- tails (behind) -->
              <g v-if="g.id === 'squirrel'" transform="translate(20 -70)">
                <g data-part="tail" data-pivot>
                  <path
                    d="M 0 0 C 46 8 78 -30 56 -84 C 46 -110 70 -146 96 -136 C 70 -176 12 -150 22 -96 C 30 -54 6 -34 -8 -14 Z"
                    :fill="c(g.fur)"
                  />
                  <path
                    d="M 8 -10 C 40 -16 58 -44 44 -84 C 38 -104 54 -128 76 -132"
                    fill="none"
                    :stroke="c(g.fur2)"
                    stroke-width="6"
                    stroke-linecap="round"
                  />
                </g>
              </g>
              <path
                v-if="g.id === 'rat'"
                d="M 16 -62 C 56 -52 70 -76 78 -100 C 84 -118 98 -122 104 -112"
                fill="none"
                :stroke="c('pink')"
                stroke-width="5"
                stroke-linecap="round"
              />

              <!-- legs in breeches -->
              <g
                v-for="sd in [-1, 1]"
                :key="sd"
                :transform="`translate(${sd * 16 * g.wide} -62)`"
              >
                <g :data-part="sd < 0 ? 'leg-l' : 'leg-r'" data-pivot>
                  <rect
                    x="-10"
                    y="-4"
                    width="20"
                    height="58"
                    rx="10"
                    :fill="c(g.legs)"
                  />
                  <ellipse
                    :cx="sd * 6"
                    cy="56"
                    rx="15"
                    ry="8"
                    :fill="c('ink')"
                  />
                </g>
              </g>

              <!-- pot-bellied body in a waistcoat -->
              <g :transform="g.wide !== 1 ? `scale(${g.wide} 1)` : undefined">
                <path
                  d="M -28 -136 C -46 -132 -52 -100 -48 -80 C -44 -60 -26 -54 0 -54 C 26 -54 44 -60 48 -80 C 52 -100 46 -132 28 -136 Z"
                  :fill="c(g.coat)"
                />
                <path d="M -14 -136 L 0 -104 L 14 -136 Z" :fill="c(g.shirt)" />
                <path
                  d="M 0 -104 L 0 -56"
                  :stroke="c('ink')"
                  stroke-width="3"
                  opacity="0.3"
                />
                <circle
                  v-for="by in [-94, -80, -66]"
                  :key="by"
                  cx="7"
                  :cy="by"
                  r="3.5"
                  :fill="c('gold')"
                />
                <path
                  d="M 12 -136 L 28 -136 C 46 -132 52 -100 48 -80 C 44 -60 26 -54 12 -55 Z"
                  :fill="c('ink')"
                  opacity="0.13"
                />
              </g>

              <!-- head -->
              <g transform="translate(0 -132)">
                <g data-part="head" data-pivot>
                  <!-- cat -->
                  <template v-if="g.id === 'cat'">
                    <g transform="translate(-22 -64)">
                      <g data-part="ear-l" data-pivot>
                        <path d="M -14 10 L -8 -28 L 14 4 Z" :fill="c(g.fur)" />
                        <path d="M -8 6 L -6 -16 L 7 3 Z" :fill="c('pink')" />
                      </g>
                    </g>
                    <g transform="translate(22 -64)">
                      <g data-part="ear-r" data-pivot>
                        <path d="M 14 10 L 8 -28 L -14 4 Z" :fill="c(g.fur)" />
                        <path d="M 8 6 L 6 -16 L -7 3 Z" :fill="c('pink')" />
                      </g>
                    </g>
                    <path
                      d="M -36 -30 L -48 -22 L -34 -16 M 36 -30 L 48 -22 L 34 -16"
                      :fill="c(g.fur)"
                    />
                    <circle cy="-38" r="38" :fill="c(g.fur)" />
                    <path
                      d="M -10 -75 L -6 -62 M 0 -76 L 0 -60 M 10 -75 L 6 -62"
                      :stroke="c(g.fur2)"
                      stroke-width="4"
                      stroke-linecap="round"
                    />
                    <ellipse cy="-21" rx="18" ry="11" :fill="c('cloth-c')" />
                    <path d="M -5 -30 L 5 -30 L 0 -24 Z" :fill="c('pink')" />
                    <path
                      d="M -16 -24 L -46 -30 M -16 -20 L -46 -17 M 16 -24 L 46 -30 M 16 -20 L 46 -17"
                      :stroke="c('ink')"
                      stroke-width="2"
                      opacity="0.5"
                    />
                  </template>
                  <!-- whisk-tailed (squirrel-faced) -->
                  <template v-else-if="g.id === 'squirrel'">
                    <path
                      d="M -36 -54 L -30 -92 L -24 -100 L -24 -88 L -12 -66 Z M 36 -54 L 30 -92 L 24 -100 L 24 -88 L 12 -66 Z"
                      :fill="c(g.fur)"
                    />
                    <circle cy="-38" r="37" :fill="c(g.fur)" />
                    <ellipse cy="-20" rx="24" ry="15" :fill="c(g.fur2)" />
                    <ellipse cy="-28" rx="5" ry="4" :fill="c('ink')" />
                    <rect
                      x="-5"
                      y="-14"
                      width="10"
                      height="9"
                      rx="2"
                      :fill="c('highlight')"
                    />
                  </template>
                  <!-- rat -->
                  <template v-else-if="g.id === 'rat'">
                    <g transform="translate(-30 -68)">
                      <g data-part="ear-l" data-pivot>
                        <circle r="19" :fill="c(g.fur)" />
                        <circle r="11" :fill="c('pink')" />
                      </g>
                    </g>
                    <g transform="translate(30 -68)">
                      <g data-part="ear-r" data-pivot>
                        <circle r="19" :fill="c(g.fur)" />
                        <circle r="11" :fill="c('pink')" />
                      </g>
                    </g>
                    <path
                      d="M -34 -46 C -36 -80 36 -80 34 -46 C 32 -28 16 -10 0 -4 C -16 -10 -32 -28 -34 -46 Z"
                      :fill="c(g.fur)"
                    />
                    <circle cy="-8" r="6" :fill="c('pink')" />
                    <path
                      d="M -8 -12 L -40 -20 M -8 -8 L -40 -4 M 8 -12 L 40 -20 M 8 -8 L 40 -4"
                      :stroke="c('ink')"
                      stroke-width="2"
                      opacity="0.5"
                    />
                    <rect
                      x="-4"
                      y="0"
                      width="8"
                      height="7"
                      rx="1.5"
                      :fill="c('highlight')"
                    />
                  </template>
                  <!-- wombat -->
                  <template v-else-if="g.id === 'wombat'">
                    <circle cx="-32" cy="-66" r="12" :fill="c(g.fur)" />
                    <circle cx="32" cy="-66" r="12" :fill="c(g.fur)" />
                    <circle
                      cx="-32"
                      cy="-66"
                      r="6"
                      :fill="c('ink')"
                      opacity="0.3"
                    />
                    <circle cx="32" cy="-66" r="6" :fill="c('ink')" opacity="0.3" />
                    <ellipse cy="-36" rx="44" ry="37" :fill="c(g.fur)" />
                    <path
                      d="M -42 -46 L -50 -42 L -42 -36 M 42 -46 L 50 -42 L 42 -36 M -10 -72 L -6 -80 L -2 -72 M 4 -72 L 8 -80 L 12 -72"
                      :fill="c(g.fur)"
                      :stroke="c(g.fur)"
                      stroke-width="3"
                    />
                    <ellipse cy="-24" rx="17" ry="11" :fill="c('ink')" />
                    <ellipse
                      cx="-5"
                      cy="-28"
                      rx="5"
                      ry="2.5"
                      :fill="c('highlight')"
                      opacity="0.4"
                    />
                  </template>
                  <!-- ratel: dark face, a pale grey-white mantle over the crown -->
                  <template v-else>
                    <circle cx="-30" cy="-62" r="10" :fill="c(g.fur)" />
                    <circle cx="30" cy="-62" r="10" :fill="c(g.fur)" />
                    <circle cy="-38" r="37" :fill="c(g.fur)" />
                    <path
                      d="M -37 -40 C -40 -86 40 -86 37 -40 C 30 -62 -30 -62 -37 -40 Z"
                      :fill="c(g.fur2)"
                    />
                    <ellipse cy="-24" rx="7" ry="5" :fill="c('stone-2')" />
                  </template>

                  <!-- eyes -->
                  <g :transform="`translate(0 ${g.eyeY})`">
                    <g data-part="eyes" data-pivot>
                      <g
                        v-for="sx in [-1, 1]"
                        :key="sx"
                        :transform="`translate(${sx * 15} 0)`"
                      >
                        <g :data-part="sx < 0 ? 'eye-l' : 'eye-r'" data-pivot>
                          <ellipse
                            :rx="g.eye.rx"
                            :ry="g.eye.ry"
                            :fill="c(g.eye.fill)"
                          />
                          <ellipse
                            v-if="g.eye.pupil === 'slit'"
                            cx="-1"
                            rx="2.2"
                            ry="6"
                            :fill="c('ink')"
                          />
                          <circle
                            v-else-if="g.eye.pupil === 'dot'"
                            cx="-2"
                            r="3.6"
                            :fill="c('ink')"
                          />
                          <circle
                            cx="2"
                            cy="-3"
                            r="1.8"
                            :fill="c('highlight')"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                  <!-- sly brows and a grin -->
                  <path
                    :d="g.brows"
                    fill="none"
                    :stroke="c(g.line)"
                    stroke-width="4"
                    stroke-linecap="round"
                  />
                  <path
                    :d="g.mouth"
                    fill="none"
                    :stroke="c(g.line)"
                    stroke-width="3.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <!-- caps -->
                  <g v-if="g.cap" :transform="`translate(0 ${g.capY})`">
                    <g data-part="cap" data-pivot>
                      <path
                        v-if="g.id === 'squirrel'"
                        d="M -30 6 C -22 -8 22 -8 30 6 C 20 -20 14 -36 26 -54 C 4 -48 -8 -26 -10 -8 Z"
                        :fill="c(g.cap)"
                      />
                      <path
                        v-else-if="g.id === 'rat'"
                        d="M -30 4 C -30 -18 24 -20 30 -4 L 46 2 Q 48 7 42 7 L -30 7 Z"
                        :fill="c(g.cap)"
                      />
                      <template v-else>
                        <path d="M -26 4 C -26 -16 26 -16 26 4 Z" :fill="c(g.cap)" />
                        <rect
                          x="-2"
                          y="-18"
                          width="4"
                          height="8"
                          rx="2"
                          :fill="c(g.cap)"
                        />
                      </template>
                    </g>
                  </g>

                  <!-- his voice: come buy / a word of welcome / a whistle -->
                  <SoundRings
                    part="cry"
                    :x="-18"
                    :y="-16"
                    :rings="3"
                    :radius="16"
                    :gap="0.7"
                    :direction="-72"
                    :spread="80"
                    :width="5"
                  />
                </g>
              </g>

              <!-- loads carried in front: the basket, the golden dish -->
              <g v-if="g.id === 'cat'" transform="translate(0 -100)">
                <g data-part="load" data-pivot>
                  <template v-for="(f, j) in heaps.basket" :key="j">
                    <circle
                      v-if="f.t === 'c'"
                      :cx="f.cx"
                      :cy="f.cy"
                      :r="f.r"
                      :fill="c(f.f)"
                      :opacity="f.o"
                    />
                    <path
                      v-else
                      :d="f.d"
                      :fill="f.f ? c(f.f) : 'none'"
                      :stroke="f.s ? c(f.s) : undefined"
                      :stroke-width="f.w"
                      stroke-linecap="round"
                    />
                  </template>
                  <path
                    d="M -48 -2 L 48 -2 L 38 38 Q 36 42 30 42 L -30 42 Q -36 42 -38 38 Z"
                    :fill="c('wood-3')"
                  />
                  <path
                    d="M -44 12 L 44 12 M -41 25 L 41 25 M -24 -2 L -20 42 M 0 -2 L 0 42 M 24 -2 L 20 42"
                    :stroke="c('wood')"
                    stroke-width="3"
                    opacity="0.7"
                  />
                  <rect
                    x="-50"
                    y="-6"
                    width="100"
                    height="9"
                    rx="4"
                    :fill="c('wood')"
                  />
                </g>
              </g>
              <g v-if="g.id === 'wombat'" transform="translate(0 -78)">
                <g data-part="load" data-pivot>
                  <ellipse rx="62" ry="8" :fill="c('gold-2')" />
                  <template v-for="(f, j) in heaps.dish" :key="j">
                    <circle
                      v-if="f.t === 'c'"
                      :cx="f.cx"
                      :cy="f.cy"
                      :r="f.r"
                      :fill="c(f.f)"
                      :opacity="f.o"
                    />
                    <path
                      v-else
                      :d="f.d"
                      :fill="f.f ? c(f.f) : 'none'"
                      :stroke="f.s ? c(f.s) : undefined"
                      :stroke-width="f.w"
                      stroke-linecap="round"
                    />
                  </template>
                  <path
                    d="M -66 0 C -62 22 -36 30 0 30 C 36 30 62 22 66 0 C 50 8 -50 8 -66 0 Z"
                    :fill="c('gold')"
                  />
                  <path
                    d="M -48 10 C -36 18 -18 21 -4 21"
                    fill="none"
                    :stroke="c('highlight')"
                    stroke-width="4"
                    stroke-linecap="round"
                    opacity="0.45"
                  />
                  <path d="M -16 29 L 16 29 L 22 38 L -22 38 Z" :fill="c('gold-2')" />
                </g>
              </g>

              <!-- arms (furry, with long pointing fingers) -->
              <g
                v-for="sd in [-1, 1]"
                :key="sd"
                :transform="`translate(${sd * 40 * g.wide} -124)`"
              >
                <g
                  :data-part="sd < 0 ? 'arm-l' : 'arm-r'"
                  data-pivot
                  :transform="`rotate(${sd < 0 ? g.armL : g.armR})`"
                >
                  <!-- the rat's plate, kept level on his paw -->
                  <g
                    v-if="g.id === 'rat' && sd > 0"
                    transform="translate(0 50)"
                  >
                    <g data-part="plate" data-pivot :transform="`rotate(${-g.armR})`">
                      <ellipse cy="-8" rx="40" ry="7" :fill="c('metal')" />
                      <template v-for="(f, j) in heaps.plate" :key="j">
                        <circle
                          v-if="f.t === 'c'"
                          :cx="f.cx"
                          :cy="f.cy"
                          :r="f.r"
                          :fill="c(f.f)"
                          :opacity="f.o"
                        />
                        <path
                          v-else
                          :d="f.d"
                          :fill="f.f ? c(f.f) : 'none'"
                          :stroke="f.s ? c(f.s) : undefined"
                          :stroke-width="f.w"
                          stroke-linecap="round"
                        />
                      </template>
                      <ellipse cy="-6" rx="40" ry="5" :fill="c('metal-2')" />
                    </g>
                  </g>
                  <rect
                    x="-8"
                    y="-6"
                    width="16"
                    height="54"
                    rx="8"
                    :fill="c(g.fur)"
                  />
                  <rect
                    x="-2.5"
                    y="52"
                    width="5"
                    height="14"
                    rx="2.5"
                    :fill="c(g.fur)"
                  />
                  <circle cy="50" r="10" :fill="c(g.fur)" />
                  <circle cy="50" r="10" :fill="c('ink')" opacity="0.15" />
                  <!-- the whisk-tail's crown of tendrils, leaves and rough brown nuts -->
                  <g
                    v-if="g.id === 'squirrel' && sd > 0"
                    transform="translate(0 50)"
                  >
                    <g data-part="crown" data-pivot :transform="`rotate(${-g.armR})`">
                      <path
                        data-part="wreath"
                        d="M -36 -18 A 36 11 0 1 0 36 -18 A 36 11 0 1 0 -36 -18"
                        pathLength="1"
                        fill="none"
                        :stroke="c('green-5')"
                        stroke-width="7"
                        stroke-linecap="round"
                      />
                      <g
                        v-for="(l, j) in crownBits"
                        :key="j"
                        data-part="crown-bit"
                      >
                        <ellipse
                          v-if="l.leaf"
                          :cx="l.x"
                          :cy="l.y"
                          rx="7"
                          ry="3.5"
                          :transform="`rotate(${l.a} ${l.x} ${l.y})`"
                          :fill="c(l.f)"
                        />
                        <circle v-else :cx="l.x" :cy="l.y" r="4.5" :fill="c('wood-2')" />
                      </g>
                    </g>
                  </g>
                  <!-- the clipped golden curl, held up by the cat-faced goblin -->
                  <path
                    v-if="g.id === 'cat' && sd < 0"
                    data-part="prize"
                    d="M 0 56 C 14 64 -10 72 3 82 C 16 92 -9 100 4 110 C 14 118 4 126 -4 121"
                    fill="none"
                    :stroke="c('gold')"
                    stroke-width="8"
                    stroke-linecap="round"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </KitPlace>

    <!-- Lizzie (golden-haired, in blue) -->
    <Figure
      part="lizzie"
      :x="480"
      :y="665"
      :scale="0.8"
      robe="cloth-b"
      trim="cloth-c"
      belt="cloth-c"
      hair="long"
      hair-color="autumn"
      :arm-l="12"
      :arm-r="-95"
      :tilt="7"
      :look="-0.2"
      mood="neutral"
      mood-to="sad"
    />

    <!-- Laura (golden-haired, in rose) -->
    <Figure
      part="laura"
      :x="585"
      :y="665"
      :scale="0.8"
      robe="cloth-a"
      trim="cloth-c"
      belt="cloth-c"
      hair="long"
      hair-color="gold"
      :arm-l="95"
      :arm-r="12"
      :tilt="-7"
      :look="0.5"
      mood="neutral"
      :mood-to="['happy', 'sad']"
    >
      <template #hand-r>
        <g data-part="shears">
          <circle
            cx="-7"
            cy="-4"
            r="6"
            fill="none"
            :stroke="c('metal-2')"
            stroke-width="3"
          />
          <circle
            cx="7"
            cy="-4"
            r="6"
            fill="none"
            :stroke="c('metal-2')"
            stroke-width="3"
          />
          <g transform="translate(0 10)">
            <g data-part="blade-a" data-pivot>
              <path d="M -3 0 L 2 0 L 0 42 Z" :fill="c('metal')" />
            </g>
          </g>
          <g transform="translate(0 10)">
            <g data-part="blade-b" data-pivot>
              <path d="M -2 0 L 3 0 L 0 42 Z" :fill="c('metal-2')" />
            </g>
          </g>
        </g>
      </template>
      <template #held-l>
        <!-- "I have no copper in my purse": the purse turned out, empty -->
        <g data-part="purse" data-pivot>
          <path
            d="M -9 2 C -15 12 -17 24 -13 32 L 13 32 C 17 24 15 12 9 2 Z"
            :fill="c('wood-3')"
          />
          <path
            d="M -9 2 C -15 12 -17 24 -13 32 L -2 32 C -6 22 -6 10 -3 2 Z"
            :fill="c('ink')"
            opacity="0.12"
          />
          <ellipse cy="32" rx="13" ry="4.5" :fill="c('wood-2')" />
          <path
            d="M -6 34 L -9 46 M 6 34 L 10 45"
            :stroke="c('cloth-c')"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </g>
      </template>
      <template #held-r>
        <path
          data-part="lock"
          d="M 0 6 C 10 12 -6 20 4 28 C 12 34 -2 42 6 50"
          fill="none"
          :stroke="c('gold')"
          stroke-width="7"
          stroke-linecap="round"
        />
        <g data-part="fruit" transform="translate(-18 -31)">
          <circle r="17" :fill="c('red')" />
          <circle cx="-6" cy="-6" r="4.5" :fill="c('highlight')" opacity="0.5" />
          <path
            d="M 1 -16 C 2 -22 6 -25 9 -26"
            fill="none"
            :stroke="c('wood-2')"
            stroke-width="3"
            stroke-linecap="round"
          />
        </g>
      </template>
    </Figure>

    <!-- the rushes the sisters crouch among -->
    <path
      d="M 352 724 C 352 650 404 604 464 598 C 520 588 610 586 650 598 C 702 610 716 664 716 724 Z"
      :fill="c('near')"
    />
    <path
      :d="clumpBlades"
      fill="none"
      :stroke="c('mid')"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      :d="clumpBlades2"
      fill="none"
      :stroke="c('near')"
      stroke-width="5"
      stroke-linecap="round"
    />

    <!-- the brook and its near bank -->
    <path
      d="M -20 712 C 300 700 600 716 900 706 C 1200 696 1400 712 1620 702 L 1620 780 C 1300 792 1000 774 700 786 C 400 796 200 778 -20 788 Z"
      :fill="c('water')"
    />
    <path
      d="M 80 742 L 190 738 M 470 750 L 560 747 M 860 736 L 980 733 M 1240 742 L 1340 739 M 1460 728 L 1540 726"
      :stroke="c('water-2')"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      d="M 250 726 L 300 724 M 700 728 L 740 727 M 1080 722 L 1130 721"
      :stroke="c('foam')"
      stroke-width="3"
      stroke-linecap="round"
      opacity="0.7"
    />
    <path
      d="M -20 784 C 300 772 600 790 900 776 C 1200 766 1400 784 1620 772 L 1620 900 L -20 900 Z"
      :fill="c('near')"
    />
    <path
      :d="bankBlades"
      fill="none"
      :stroke="c('mid')"
      stroke-width="6"
      stroke-linecap="round"
    />
    <g :fill="c('wood-2')">
      <ellipse
        v-for="(h, i) in rushHeads"
        :key="i"
        :cx="h[0]"
        :cy="h[1]"
        rx="5"
        ry="13"
      />
    </g>

    <!-- the tear, "more rare than pearl" -->
    <KitPlace part="tear" :x="623" :y="420">
      <path
        d="M 0 -7 C 3 -2 5 1 5 4 A 5 5 0 0 1 -5 4 C -5 1 -3 -2 0 -7 Z"
        :fill="c('water-2')"
      />
      <circle cx="-1.5" cy="3" r="1.6" :fill="c('highlight')" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Figure,  KitPlace,  SceneStage,  SoundRings,  c,  type SceneApi,
} from '../kit'
import { rng } from '../kit/util'

defineProps<{ period: string; title: string; initial?: string }>()

type Pt = [number, number]

const stars: Pt[] = [
  [160, 80],
  [420, 140],
  [760, 60],
  [980, 170],
  [1420, 90],
  [1520, 220],
  [1080, 90],
]

/* ---- the glen: bumpy tree-crowned slopes ---- */
/** a run of round tree crowns along a polyline (left → right), as path commands */
function crowns(pts: Pt[], bump: number, seed: number) {
  const r = rng(seed)
  let d = `M ${pts[0]![0]} ${pts[0]![1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!
    const [x1, y1] = pts[i]!
    const len = Math.hypot(x1 - x0, y1 - y0)
    const n = Math.max(1, Math.round(len / bump))
    const nx = (y1 - y0) / len
    const ny = -(x1 - x0) / len
    for (let k = 0; k < n; k++) {
      const a = k / n
      const b = (k + 1) / n
      const mx = x0 + (x1 - x0) * (a + b) / 2
      const my = y0 + (y1 - y0) * (a + b) / 2
      const h = bump * (0.7 + r() * 0.6)
      const ex = x0 + (x1 - x0) * b
      const ey = y0 + (y1 - y0) * b
      d += ` Q ${(mx + nx * h).toFixed(1)} ${(my + ny * h).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
    }
  }
  return d
}
const slopeL =
  crowns(
    [
      [-30, 150],
      [300, 176],
      [640, 236],
      [930, 290],
      [1196, 326],
    ],
    44,
    3
  ) + ' L 1160 400 C 1100 470 1000 520 880 560 L -30 610 Z'
const slopeLInner =
  crowns(
    [
      [-30, 240],
      [300, 262],
      [640, 318],
      [900, 370],
      [1080, 410],
    ],
    38,
    8
  ) + ' L 1000 500 L -30 560 Z'
const slopeR =
  crowns(
    [
      [1282, 322],
      [1420, 240],
      [1630, 156],
    ],
    44,
    5
  ) + ' L 1630 620 L 1460 566 C 1400 500 1330 420 1282 322 Z'
const slopeRInner =
  crowns(
    [
      [1380, 380],
      [1500, 310],
      [1630, 260],
    ],
    36,
    11
  ) + ' L 1630 560 L 1480 540 Z'

/* ---- the winding path down the glen (cubic segments) ---- */
const SEGS: [Pt, Pt, Pt, Pt][] = [
  [
    [1238, 318],
    [1215, 340],
    [1166, 358],
    [1185, 382],
  ],
  [
    [1185, 382],
    [1204, 408],
    [1302, 420],
    [1290, 452],
  ],
  [
    [1290, 452],
    [1280, 492],
    [1130, 505],
    [1110, 545],
  ],
  [
    [1110, 545],
    [1094, 576],
    [1000, 602],
    [900, 628],
  ],
]
const pathSegs = SEGS.map(
  ([a, b, q, d]) => `M ${a.join(' ')} C ${b.join(' ')} ${q.join(' ')} ${d.join(' ')}`
)
function bez([a, b, q, d]: [Pt, Pt, Pt, Pt], t: number): Pt {
  const u = 1 - t
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t] as const
  return [
    k[0] * a[0] + k[1] * b[0] + k[2] * q[0] + k[3] * d[0],
    k[0] * a[1] + k[1] * b[1] + k[2] * q[1] + k[3] * d[1],
  ]
}
/** the walkers' route: the first three segments sampled (B = index 8, C = 16, D = 24) */
const route: Pt[] = [SEGS[0]![0]]
SEGS.slice(0, 3).forEach((s) => {
  for (let i = 1; i <= 8; i++) route.push(bez(s, i / 8))
})
/** perspective: small at the head of the glen, full size on the meadow */
const depth = (y: number) =>
  0.32 + 0.68 * Math.min(1, Math.max(0, (y - 318) / (600 - 318)))

/* ---- grass and rushes ---- */
function blades(
  x0: number,
  x1: number,
  base: number,
  hMin: number,
  hMax: number,
  n: number,
  seed: number
) {
  const r = rng(seed)
  let d = ''
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * r()
    const h = hMin + (hMax - hMin) * r()
    const lean = (r() - 0.5) * 0.5 * h
    d += `M ${x.toFixed(1)} ${base} Q ${(x + lean * 0.2).toFixed(1)} ${(base - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(base - h).toFixed(1)} `
  }
  return d
}
const tufts = (() => {
  const r = rng(21)
  let d = ''
  for (let i = 0; i < 26; i++) {
    const x = r() * 1600
    const y = 580 + r() * 110
    d += `M ${(x - 8).toFixed(0)} ${y.toFixed(0)} L ${(x - 4).toFixed(0)} ${(y - 14).toFixed(0)} M ${x.toFixed(0)} ${y.toFixed(0)} L ${(x + 2).toFixed(0)} ${(y - 18).toFixed(0)} M ${(x + 8).toFixed(0)} ${y.toFixed(0)} L ${(x + 10).toFixed(0)} ${(y - 12).toFixed(0)} `
  }
  return d
})()
const clumpBlades = blades(360, 664, 712, 90, 210, 44, 4)
const clumpBlades2 = blades(370, 670, 716, 60, 150, 30, 9)
const bankBlades =
  blades(-10, 190, 900, 120, 300, 22, 12) +
  blades(180, 1400, 900, 60, 140, 60, 13) +
  blades(1400, 1610, 900, 120, 330, 24, 14)
const rushHeads: Pt[] = [
  [402, 540],
  [664, 548],
  [40, 640],
  [150, 660],
  [1470, 620],
  [1560, 600],
]

/* ---- the fruit: apples, quinces, oranges, cherries, plums, pomegranates, grapes, pears ---- */
type Shape =
  | { t: 'c'; cx: number; cy: number; r: number; f: string; o?: number }
  | { t: 'p'; d: string; f?: string; s?: string; w?: number }
type Kind =
  | 'apple'
  | 'quince'
  | 'orange'
  | 'plum'
  | 'pear'
  | 'pom'
  | 'grapes'
  | 'cherry'
function heap(items: [Kind, number, number, number][]): Shape[] {
  const out: Shape[] = []
  const circ = (cx: number, cy: number, r: number, f: string, o?: number) =>
    out.push({ t: 'c', cx, cy, r, f, o })
  for (const [k, x, y, r] of items) {
    if (k === 'apple' || k === 'orange' || k === 'plum' || k === 'quince') {
      const f = { apple: 'red', orange: 'glow-2', plum: 'cloth-d', quince: 'autumn' }[k]
      circ(x, y, r, f)
      circ(x - r * 0.35, y - r * 0.35, r * 0.28, 'highlight', 0.45)
      if (k === 'apple' || k === 'quince')
        out.push({
          t: 'p',
          d: `M ${x} ${y - r} L ${x + 2} ${y - r - 6}`,
          s: 'wood-2',
          w: 2.5,
        })
    } else if (k === 'pear') {
      out.push({
        t: 'p',
        d: `M ${x} ${y - r * 1.2} C ${x + r * 0.5} ${y - r * 1.2} ${x + r * 0.4} ${y - r * 0.3} ${x + r} ${y + r * 0.3} C ${x + r * 1.1} ${y + r} ${x - r * 1.1} ${y + r} ${x - r} ${y + r * 0.3} C ${x - r * 0.4} ${y - r * 0.3} ${x - r * 0.5} ${y - r * 1.2} ${x} ${y - r * 1.2} Z`,
        f: 'green-3',
      })
      out.push({
        t: 'p',
        d: `M ${x} ${y - r * 1.2} L ${x + 2} ${y - r * 1.2 - 6}`,
        s: 'wood-2',
        w: 2.5,
      })
    } else if (k === 'pom') {
      out.push({
        t: 'p',
        d: `M ${x - 4} ${y - r + 2} L ${x - 5} ${y - r - 6} L ${x} ${y - r - 2} L ${x + 5} ${y - r - 6} L ${x + 4} ${y - r + 2} Z`,
        f: 'brick-2',
      })
      circ(x, y, r, 'brick')
      circ(x - r * 0.35, y - r * 0.3, r * 0.25, 'highlight', 0.35)
    } else if (k === 'grapes') {
      const g = r * 0.36
      out.push({
        t: 'p',
        d: `M ${x} ${y - r} L ${x + 3} ${y - r - 7}`,
        s: 'green-2',
        w: 2.5,
      })
      for (const [dx, dy] of [
        [-1.6, -1.6],
        [0, -1.6],
        [1.6, -1.6],
        [-0.8, 0],
        [0.8, 0],
        [0, 1.6],
      ] as const)
        circ(x + dx * g, y + dy * g, g, 'cloth-d')
      circ(x - g * 0.6, y - g * 2, g * 0.35, 'highlight', 0.45)
    } else {
      out.push({
        t: 'p',
        d: `M ${x - r * 0.5} ${y} Q ${x - r * 0.2} ${y - r * 1.2} ${x + r * 0.3} ${y - r * 1.4} Q ${x + r * 0.4} ${y - r * 0.9} ${x + r * 0.5} ${y}`,
        s: 'green-2',
        w: 2.5,
      })
      circ(x - r * 0.5, y, r * 0.45, 'red')
      circ(x + r * 0.5, y, r * 0.45, 'red')
    }
  }
  return out
}
const heaps = {
  dish: heap([
    ['grapes', -46, -8, 16],
    ['apple', -24, -10, 14],
    ['orange', 2, -12, 15],
    ['pom', 26, -10, 14],
    ['quince', 48, -6, 12],
    ['pear', -30, -28, 11],
    ['plum', -6, -32, 11],
    ['cherry', 18, -30, 12],
    ['apple', 38, -24, 10],
    ['orange', 6, -46, 11],
  ]),
  basket: heap([
    ['apple', -30, -6, 12],
    ['pear', -9, -12, 12],
    ['plum', 12, -8, 11],
    ['orange', 32, -6, 12],
    ['grapes', -18, -24, 13],
    ['quince', 14, -24, 11],
    ['cherry', -1, -38, 10],
  ]),
  plate: heap([
    ['plum', -24, -16, 10],
    ['grapes', -4, -22, 14],
    ['apple', 17, -18, 11],
    ['cherry', 31, -16, 9],
    ['pom', 3, -36, 10],
  ]),
}
/** leaves and rough brown nuts around the woven crown */
const crownBits = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  const x = Math.cos(a) * 36
  const y = -18 + Math.sin(a) * 11
  return {
    x: +x.toFixed(1),
    y: +y.toFixed(1),
    a: +((a * 180) / Math.PI + 90).toFixed(0),
    leaf: i % 4 !== 1,
    f: i % 2 ? 'green-3' : 'green',
  }
})

/* ---- the goblin men (drawn back to front) ---- */
interface Goblin {
  id: string
  x: number
  y: number
  s: number
  wide: number
  fur: string
  fur2: string
  coat: string
  shirt: string
  legs: string
  cap?: string
  capY: number
  armL: number
  armR: number
  eyeY: number
  eye: { fill: string; rx: number; ry: number; pupil: 'slit' | 'dot' | 'none' }
  brows: string
  mouth: string
  line: string
}
const SLY = 'M -26 -58 Q -17 -68 -7 -61 M 8 -57 L 26 -59'
const goblins: Goblin[] = [
  {
    id: 'rat',
    x: 985,
    y: 588,
    s: 0.68,
    wide: 1,
    fur: 'stone-3',
    fur2: 'stone-2',
    coat: 'green-4',
    shirt: 'cloth-c',
    legs: 'cloth-b',
    cap: 'cloth-b',
    capY: -70,
    armL: 15,
    armR: -150,
    eyeY: -48,
    eye: { fill: 'ink', rx: 6.5, ry: 7, pupil: 'none' },
    brows: 'M -24 -58 L -8 -57 M 7 -60 Q 16 -70 25 -62',
    mouth: 'M -10 -2 Q 0 6 12 -4',
    line: 'ink',
  },
  {
    id: 'squirrel',
    x: 1085,
    y: 632,
    s: 0.74,
    wide: 1,
    fur: 'wood',
    fur2: 'cloth-c',
    coat: 'cloth-a',
    shirt: 'cloth-c',
    legs: 'green-4',
    cap: 'green-2',
    capY: -70,
    armL: 15,
    armR: -20,
    eyeY: -46,
    eye: { fill: 'ink', rx: 7, ry: 8, pupil: 'none' },
    brows: SLY,
    mouth: 'M -18 -16 Q 0 -2 18 -18',
    line: 'ink',
  },
  {
    id: 'cat',
    x: 880,
    y: 612,
    s: 0.78,
    wide: 1,
    fur: 'autumn',
    fur2: 'autumn-2',
    coat: 'cloth-d',
    shirt: 'cloth-c',
    legs: 'wood-2',
    capY: 0,
    armL: 8,
    armR: -8,
    eyeY: -46,
    eye: { fill: 'green-3', rx: 7, ry: 8, pupil: 'slit' },
    brows: SLY,
    mouth: 'M -14 -15 Q -7 -8 0 -15 Q 7 -8 14 -15',
    line: 'ink',
  },
  {
    id: 'ratel',
    x: 1315,
    y: 596,
    s: 0.66,
    wide: 1,
    fur: 'ink',
    fur2: 'stone-3',
    coat: 'cloth-a',
    shirt: 'stone-3',
    legs: 'ink',
    capY: 0,
    armL: 15,
    armR: -15,
    eyeY: -42,
    eye: { fill: 'highlight', rx: 7, ry: 7.5, pupil: 'dot' },
    brows: 'M -25 -54 Q -16 -64 -7 -56 M 8 -53 L 25 -55',
    mouth: 'M -16 -14 Q 0 -2 16 -16',
    line: 'stone-3',
  },
  {
    id: 'wombat',
    x: 765,
    y: 640,
    s: 0.8,
    wide: 1.15,
    fur: 'stone-2',
    fur2: 'wood',
    coat: 'cloth-b',
    shirt: 'cloth-c',
    legs: 'wood-2',
    cap: 'cloth-a',
    capY: -72,
    armL: 26,
    armR: -26,
    eyeY: -46,
    eye: { fill: 'ink', rx: 5, ry: 5.5, pupil: 'none' },
    brows: 'M -28 -56 L -10 -55 M 9 -57 Q 19 -66 28 -59',
    mouth: 'M -14 -10 Q 0 -2 14 -12',
    line: 'ink',
  },
]
const byId = Object.fromEntries(goblins.map((g) => [g.id, g])) as Record<
  string,
  Goblin
>

/** Laura's golden head, where every goblin finger points */
const HAIR: Pt = [614, 362]
function pointAt(id: string) {
  const g = byId[id]!
  const sx = g.x - 40 * g.wide * g.s
  const sy = g.y - 124 * g.s
  return (Math.atan2(-(HAIR[0] - sx), HAIR[1] - sy) * 180) / Math.PI
}

function build(api: SceneApi) {
  const { tl, p, establish, ripple, draw, blink, sway, bob, zoom } = api
  establish()
  const G = (id: string, ...rest: string[]) => p(`gob-${id}`, ...rest)
  const L = (...rest: string[]) => p('laura', ...rest)
  const Z = (...rest: string[]) => p('lizzie', ...rest)

  /* ---- helpers (all tweens: seeking skips callbacks) ---- */
  /** a yoyo between a and b for about `dur`; returns when it ends */
  const osc = (
    sel: string,
    at: number,
    dur: number,
    a: number,
    b: number,
    period: number,
    prop = 'rotation'
  ) => {
    const half = period / 2
    const n = Math.max(1, Math.round(dur / half))
    tl.fromTo(
      sel,
      { [prop]: a },
      {
        [prop]: b,
        duration: half,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: n - 1,
        immediateRender: false,
      },
      at
    )
    return at + n * half
  }
  const to = (sel: string, at: number, vars: gsap.TweenVars, dur = 0.2) =>
    tl.to(sel, { ease: 'power2.out', ...vars, duration: dur }, at)
  /** hops of height h, ending back on the ground */
  const hop = (sel: string, at: number, dur: number, h: number, period: number) => {
    const n = Math.max(2, 2 * Math.round(dur / period))
    tl.fromTo(
      sel,
      { y: 0 },
      {
        y: -h,
        duration: period / 2,
        ease: 'power1.out',
        yoyo: true,
        repeat: n - 1,
        immediateRender: false,
      },
      at
    )
    return at + (n * period) / 2
  }
  /** legs swinging in turn */
  const stride = (id: string, at: number, dur: number, deg: number, period: number) => {
    osc(G(id, 'leg-l'), at, dur, -deg, deg, period)
    const end = osc(G(id, 'leg-r'), at, dur, deg, -deg, period)
    to(G(id, 'leg-l'), end, { rotation: 0 }, 0.12)
    to(G(id, 'leg-r'), end, { rotation: 0 }, 0.12)
  }
  const twitch = (sel: string, at: number, deg: number) =>
    tl.to(sel, { rotation: deg, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at)
  const wink = (id: string, at: number, eye = 'eye-r') =>
    tl.to(G(id, eye), { scaleY: 0.1, duration: 0.08, yoyo: true, repeat: 1 }, at)
  /** a goblin's voice; resets the rings so the same set can sound again */
  const cry = (id: string, at: number, grow = 2.6) => {
    tl.set(`${G(id, 'cry')} [data-part^="ring-"]`, { scale: 0.2, opacity: 0 }, Math.max(0, at - 0.01))
    ripple(G(id, 'cry'), at, { stagger: 0.09, dur: 0.45, grow, step: 0.5 })
  }
  /** tramp down the glen path to (x, y); returns the time at a route index */
  const walk = (id: string, at: number, dur: number, dx = 0) => {
    const g = id === 'snail' ? { x: 1185, y: 644 } : byId[id]!
    const pts: Pt[] = [
      ...route.map(([x, y]): Pt => [x + dx * depth(y), y]),
      [g.x, g.y],
    ]
    const lens = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i]![0], q[1] - pts[i]![1]))
    const total = lens.reduce((a, b) => a + b, 0)
    tl.set(G(id), { x: pts[0]![0], y: pts[0]![1], scale: depth(pts[0]![1]), opacity: 0 }, 0)
    tl.to(G(id), { opacity: 1, duration: 0.2 }, at)
    const last = pts.length - 2
    tl.to(
      G(id),
      {
        keyframes: lens.map((len, i) => ({
          x: pts[i + 1]![0],
          y: pts[i + 1]![1],
          scale: i === last ? 1 : depth(pts[i + 1]![1]),
          duration: (dur * len) / total,
          ease: i === last ? 'power1.out' : 'none',
        })),
      },
      at
    )
    const cum = [0]
    lens.forEach((l) => cum.push(cum[cum.length - 1]! + l))
    return (k: number) => at + (dur * cum[k]!) / total
  }

  /* ---- initial states ---- */
  tl.set(L('pose'), { rotation: -4 }, 0)
  tl.set(Z('pose'), { rotation: 4 }, 0)
  tl.set([L('shears'), L('lock'), L('fruit'), L('purse'), G('cat', 'prize'), p('tear')], { opacity: 0 }, 0)
  tl.set(L('blade-a'), { rotation: 16 }, 0)
  tl.set(L('blade-b'), { rotation: -16 }, 0)
  tl.set(G('squirrel', 'crown-bit'), { opacity: 0 }, 0)

  /* ---- 0–0.6: "come buy, come buy" rippling down the glen ---- */
  ripple(p('call-a'), 0.1, { stagger: 0.12, dur: 0.6, grow: 2.6, step: 0.5 })
  ripple(p('call-b'), 0.6, { stagger: 0.12, dur: 0.6, grow: 2.8, step: 0.5 })

  /* ---- 0.3–2.45: down the glen, each in his own way ---- */
  // the cat-faced one hauls the basket, ears twitching
  walk('cat', 0.2, 1.1, -12)
  stride('cat', 0.2, 1.1, 16, 0.38)
  hop(G('cat', 'pose'), 0.2, 1.1, 5, 0.38)
  to(G('cat', 'roll'), osc(G('cat', 'roll'), 0.2, 1.1, -5, 5, 0.76), { rotation: 0 }, 0.12)
  to(G('cat', 'load'), osc(G('cat', 'load'), 0.2, 1.1, 4, -4, 0.38), { rotation: 0 }, 0.12)
  twitch(G('cat', 'ear-l'), 0.8, -28)
  twitch(G('cat', 'ear-r'), 1.08, 28)
  twitch(G('cat', 'ear-l'), 1.4, -28)
  twitch(G('cat', 'ear-r'), 1.75, 28)
  twitch(G('cat', 'ear-l'), 2.45, -28)
  cry('cat', 0.95)

  // the rat-faced one scurries in quick little steps, head darting
  walk('rat', 0.7, 0.75, 20)
  stride('rat', 0.7, 0.75, 24, 0.14)
  hop(G('rat', 'pose'), 0.7, 0.75, 4, 0.14)
  to(G('rat', 'head'), osc(G('rat', 'head'), 0.7, 0.75, -9, 9, 0.3), { rotation: 0 }, 0.1)
  to(G('rat', 'plate'), osc(G('rat', 'plate'), 0.7, 0.75, 145, 155, 0.28), { rotation: 150 }, 0.1)

  // the whisk-tailed one hops along, tail swishing
  walk('squirrel', 0.5, 1.05, 14)
  hop(G('squirrel', 'pose'), 0.5, 1.05, 18, 0.3)
  to(G('squirrel', 'leg-l'), osc(G('squirrel', 'leg-l'), 0.5, 1.05, 0, 16, 0.3), { rotation: 0 }, 0.1)
  to(G('squirrel', 'leg-r'), osc(G('squirrel', 'leg-r'), 0.5, 1.05, 0, -16, 0.3), { rotation: 0 }, 0.1)
  sway(G('squirrel', 'tail'), 0.3, undefined, 46, 0.42)

  // the wombat prowls, low and furry, tottering under the golden dish
  walk('wombat', 0.38, 1.42, -20)
  to(G('wombat', 'roll'), osc(G('wombat', 'roll'), 0.38, 1.42, -7, 7, 0.71), { rotation: 0 }, 0.15)
  stride('wombat', 0.38, 1.42, 10, 0.71)
  hop(G('wombat', 'pose'), 0.38, 1.42, 3, 0.355)
  to(G('wombat', 'load'), osc(G('wombat', 'load'), 0.38, 1.42, 5, -5, 0.71), { rotation: 0 }, 0.15)
  tl.to(G('wombat', 'pose'), { rotation: -9, duration: 0.12, yoyo: true, repeat: 1 }, 1.22)

  // the ratel tumbles head over heels, hurry-skurry
  walk('ratel', 0.85, 0.85, 4)
  to(G('ratel', 'arm-l'), 0.78, { rotation: -70 }, 0.1)
  to(G('ratel', 'arm-r'), 0.78, { rotation: 70 }, 0.1)
  to(G('ratel', 'leg-l'), 0.78, { rotation: 35 }, 0.1)
  to(G('ratel', 'leg-r'), 0.78, { rotation: -35 }, 0.1)
  tl.to(G('ratel', 'roll'), { rotation: -1080, duration: 0.85, ease: 'none' }, 0.85)
  hop(G('ratel', 'pose'), 0.85, 0.85, 22, 0.283)
  to(G('ratel', 'arm-l'), 1.68, { rotation: 130, ease: 'back.out(2)' }, 0.18)
  to(G('ratel', 'arm-r'), 1.68, { rotation: -130, ease: 'back.out(2)' }, 0.18)
  to(G('ratel', 'leg-l'), 1.66, { rotation: 0 }, 0.12)
  to(G('ratel', 'leg-r'), 1.66, { rotation: 0 }, 0.12)
  tl.to(G('ratel', 'pose'), { scaleY: 0.86, duration: 0.07, yoyo: true, repeat: 1 }, 1.68)

  // the last crawls like a snail, lagging behind
  const snailAt = walk('snail', 0.45, 2.0, 6)
  to(G('snail', 'facing'), snailAt(8) - 0.06, { scaleX: -1 }, 0.12)
  to(G('snail', 'facing'), snailAt(16) - 0.06, { scaleX: 1 }, 0.12)
  to(G('snail', 'arm-f'), osc(G('snail', 'arm-f'), 0.45, 2.0, -16, 16, 0.55), { rotation: 0 }, 0.12)
  to(G('snail', 'leg-b'), osc(G('snail', 'leg-b'), 0.45, 2.0, 10, -10, 0.55), { rotation: 0 }, 0.12)
  to(G('snail', 'body'), osc(G('snail', 'body'), 0.45, 2.0, 1, 1.1, 0.55, 'scaleX'), { scaleX: 1 }, 0.12)
  sway(G('snail', 'stalks'), 0.5, undefined, 18, 0.9)
  bob(G('cat', 'pose'), 1.35, undefined, 3, 0.5)

  /* ---- leering and signalling, brother with sly brother ---- */
  to(G('cat', 'head'), 1.5, { rotation: 12 }, 0.2)
  to(G('cat', 'eyes'), 1.5, { x: 5 }, 0.15)
  wink('cat', 1.62)
  to(G('rat', 'head'), 1.58, { rotation: -12 }, 0.18)
  to(G('rat', 'eyes'), 1.58, { x: -5 }, 0.15)
  // the rat tips his cap
  to(G('rat', 'arm-l'), 1.62, { rotation: -155 }, 0.14)
  to(G('rat', 'cap'), 1.74, { rotation: -26, y: -8 }, 0.1)
  to(G('rat', 'cap'), 1.88, { rotation: 0, y: 0 }, 0.12)
  to(G('rat', 'arm-l'), 1.9, { rotation: 15 }, 0.15)
  // the whisk-tail nudges the rat, who jostles
  tl.to(G('squirrel', 'arm-l'), { rotation: 75, duration: 0.08, yoyo: true, repeat: 1 }, 1.95)
  tl.to(G('rat', 'pose'), { rotation: -9, duration: 0.08, yoyo: true, repeat: 1 }, 2.0)
  to(G('squirrel', 'eyes'), 1.9, { x: -5 }, 0.15)
  // the ratel points at Laura and winks
  to(G('ratel', 'arm-l'), 1.88, { rotation: pointAt('ratel') }, 0.16)
  to(G('ratel', 'arm-r'), 1.88, { rotation: -15 }, 0.16)
  to(G('ratel', 'eyes'), 1.88, { x: -5 }, 0.15)
  wink('ratel', 1.98, 'eye-l')
  to(G('ratel', 'arm-l'), 2.18, { rotation: 15 }, 0.16)
  to(G('wombat', 'eyes'), 1.85, { x: -4, y: -2 }, 0.15)

  /* ---- 1.0–2.2: Lizzie covers her eyes, stops her ears and runs ---- */
  to(Z('eyes'), 0.7, { x: 5 }, 0.15)
  to(Z('face'), 1.0, { opacity: 0 }, 0.12)
  to(Z('face-alt'), 1.0, { opacity: 1 }, 0.12)
  to(Z('arm-l'), 1.0, { rotation: -163, scaleY: 0.86 }, 0.22)
  to(Z('arm-r'), 1.0, { rotation: 163, scaleY: 0.86 }, 0.22)
  to(Z('eyes'), 1.08, { scaleY: 0.1 }, 0.08)
  to(Z('arm-l'), 1.34, { rotation: -188, scaleY: 0.72, ease: 'power2.inOut' }, 0.16)
  to(Z('arm-r'), 1.34, { rotation: 188, scaleY: 0.72, ease: 'power2.inOut' }, 0.16)
  to(p('lizzie'), 1.48, { y: 612 }, 0.15)
  to(Z('pose'), 1.48, { rotation: -13 }, 0.2)
  tl.to(p('lizzie'), { x: -170, duration: 0.6, ease: 'power2.in' }, 1.6)
  hop(Z('pose'), 1.6, 0.6, 14, 0.2)

  /* ---- Laura stays, rises and leans forward, curious ---- */
  to(L('head'), 0.9, { rotation: 8 }, 0.3)
  to(L('arm-l'), 1.3, { rotation: 12 }, 0.2)
  to(p('laura'), 1.38, { x: 600, y: 615 }, 0.3)
  to(L('pose'), 1.5, { rotation: 6 }, 0.3)
  to(L('eyes'), 1.4, { x: 6 }, 0.15)
  to(L('face'), 1.6, { opacity: 0 }, 0.15)
  to(L('face-alt'), 1.6, { opacity: 1 }, 0.15)
  to(L('head'), 1.6, { rotation: 3 }, 0.2)
  blink('laura', 1.95)

  /* ---- 2.0–2.6: they crowd round with their offerings ---- */
  // one sets his basket down (and purrs)
  to(G('cat', 'head'), 2.0, { rotation: -4 }, 0.2)
  to(G('cat', 'eyes'), 2.0, { x: -4 }, 0.15)
  to(G('cat', 'load'), 2.0, { x: 62, y: 58, ease: 'power2.inOut' }, 0.3)
  to(G('cat', 'arm-r'), 2.0, { rotation: -34, ease: 'power2.inOut' }, 0.3)
  tl.to(G('cat', 'pose'), { rotation: 10, duration: 0.14, yoyo: true, repeat: 1 }, 2.04)
  to(G('cat', 'arm-r'), 2.32, { rotation: -14 }, 0.15)
  cry('cat', 2.12, 2)
  // one rears his plate, and speaks a word of welcome
  to(G('rat', 'head'), 2.05, { rotation: 0 }, 0.15)
  to(G('rat', 'arm-r'), 2.12, { rotation: -178, ease: 'back.out(1.6)' }, 0.25)
  to(G('rat', 'plate'), 2.12, { rotation: 178, ease: 'back.out(1.6)' }, 0.25)
  cry('rat', 2.22)
  // one begins to weave a crown of tendrils, leaves and rough nuts brown
  to(G('squirrel', 'arm-r'), 2.0, { rotation: 60 }, 0.2)
  to(G('squirrel', 'crown'), 2.0, { rotation: -60 }, 0.2)
  to(G('squirrel', 'arm-l'), 2.12, { rotation: -55 }, 0.12)
  draw(G('squirrel', 'wreath'), 2.15, 0.35)
  tl.to(G('squirrel', 'crown-bit'), { opacity: 1, duration: 0.06, stagger: 0.025 }, 2.25)
  to(G('squirrel', 'arm-l'), osc(G('squirrel', 'arm-l'), 2.24, 0.36, -45, -68, 0.12), { rotation: -55 }, 0.06)
  // one heaves the golden weight of dish and fruit to offer her
  to(G('wombat', 'pose'), 2.1, { scaleY: 0.88 }, 0.12)
  to(G('wombat', 'pose'), 2.22, { scaleY: 1, rotation: -6, ease: 'back.out(2)' }, 0.28)
  to(G('wombat', 'load'), 2.22, { x: -55, y: -27, ease: 'back.out(1.4)' }, 0.3)
  to(G('wombat', 'arm-l'), 2.22, { rotation: 57 }, 0.3)
  to(G('wombat', 'arm-r'), 2.22, { rotation: 63 }, 0.3)
  // one whistles like a bird
  to(G('ratel', 'head'), 2.28, { rotation: 10 }, 0.12)
  cry('ratel', 2.3, 1.8)
  to(G('ratel', 'head'), 2.5, { rotation: 0 }, 0.12)
  // the crawler arrives, last, and lifts his head
  to(G('snail', 'head'), 2.45, { rotation: 16 }, 0.2)

  /* ---- 2.35: "Good folk, I have no coin" ---- */
  // she holds out her purse, turned upside down: empty
  to(L('purse'), 2.34, { opacity: 1 }, 0.06)
  to(L('arm-l'), 2.34, { rotation: 62 }, 0.2)
  to(L('purse'), 2.34, { rotation: -62 }, 0.2)
  tl.to(L('purse'), { rotation: -48, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.5)
  to(L('arm-r'), 2.36, { rotation: -18 }, 0.2)
  tl.to(L('head'), { rotation: -9, duration: 0.09, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.38)
  to(L('face-alt'), 2.4, { opacity: 0 }, 0.12)
  to(L('face-alt-2'), 2.4, { opacity: 1 }, 0.12)

  /* ---- 2.62: all together: "you have much gold upon your head" ---- */
  to(G('cat', 'arm-l'), 2.62, { rotation: pointAt('cat'), ease: 'back.out(1.6)' }, 0.18)
  to(G('rat', 'arm-l'), 2.64, { rotation: pointAt('rat'), ease: 'back.out(1.6)' }, 0.18)
  to(G('squirrel', 'arm-l'), 2.62, { rotation: pointAt('squirrel'), ease: 'back.out(1.6)' }, 0.18)
  to(G('squirrel', 'arm-r'), 2.62, { rotation: -150 }, 0.22)
  to(G('squirrel', 'crown'), 2.62, { rotation: 150 }, 0.22)
  to(G('ratel', 'arm-l'), 2.63, { rotation: pointAt('ratel'), ease: 'back.out(1.6)' }, 0.18)
  to(G('snail', 'arm-f'), 2.64, { rotation: 125 }, 0.2)
  tl.to(G('wombat', 'head'), { rotation: -10, duration: 0.1, yoyo: true, repeat: 1 }, 2.64)
  ;['cat', 'rat', 'squirrel', 'ratel', 'wombat'].forEach((id) => cry(id, 2.7))
  to(L('arm-l'), 2.72, { rotation: 10 }, 0.18)
  to(L('purse'), 2.72, { opacity: 0 }, 0.12)
  to(L('arm-r'), 2.72, { rotation: -14 }, 0.18)
  to(L('eyes'), 2.72, { y: -4 }, 0.15)
  // fingers come down as she lifts the shears
  to(G('cat', 'arm-l'), 3.04, { rotation: 20 }, 0.16)
  to(G('rat', 'arm-l'), 3.1, { rotation: 20 }, 0.16)
  to(G('squirrel', 'arm-l'), 3.12, { rotation: 15 }, 0.16)
  to(G('ratel', 'arm-l'), 3.08, { rotation: 15 }, 0.16)
  to(G('snail', 'arm-f'), 3.1, { rotation: 20 }, 0.18)

  /* ---- 2.7–3.4: the camera pushes in on the bargain so the snip, tear and curl read ---- */
  zoom(2.7, 1.38, 0.7, { x: 950, y: 400 })

  /* ---- 2.9–3.5: she clips a precious golden lock, drops a tear, hands it over ---- */
  to(L('pose'), 2.9, { rotation: 2 }, 0.2)
  to(L('head'), 2.9, { rotation: 0 }, 0.2)
  to(L('eyes'), 2.9, { y: 0, x: 4 }, 0.15)
  to(L('arm-r'), 2.95, { rotation: -172 }, 0.2)
  to(L('shears'), 2.98, { opacity: 1 }, 0.06)
  to(L('blade-a'), 3.15, { rotation: 0, ease: 'power4.in' }, 0.06)
  to(L('blade-b'), 3.15, { rotation: 0, ease: 'power4.in' }, 0.06)
  to(L('lock'), 3.17, { opacity: 1 }, 0.04)
  to(p('tear'), 3.2, { opacity: 1 }, 0.08)
  tl.to(p('tear'), { y: '+=16', duration: 0.45, ease: 'power1.in' }, 3.24)
  to(p('tear'), 3.66, { opacity: 0 }, 0.12)
  to(L('shears'), 3.28, { opacity: 0 }, 0.06)
  to(L('arm-r'), 3.3, { rotation: -110, ease: 'power2.inOut' }, 0.17)
  // the cat-faced goblin leaps in and snatches it…
  to(G('cat'), 3.28, { x: 795, y: 556 }, 0.19)
  to(G('cat', 'arm-l'), 3.28, { rotation: 118 }, 0.17)
  to(L('lock'), 3.47, { opacity: 0 }, 0.04)
  to(G('cat', 'prize'), 3.47, { opacity: 1 }, 0.04)
  // …and holds the golden curl up in triumph
  tl.to(G('cat'), { x: 880, duration: 0.22, ease: 'power1.inOut' }, 3.5)
  tl.to(G('cat'), { y: 612, duration: 0.22, ease: 'power2.in' }, 3.5)
  to(G('cat', 'arm-l'), 3.55, { rotation: 152, ease: 'back.out(1.8)' }, 0.25)
  to(G('cat', 'head'), 3.6, { rotation: -10 }, 0.2)
  twitch(G('cat', 'ear-r'), 3.78, 28)

  /* ---- 3.55–4.0: she takes a fruit globe from the golden dish and lifts it to her lips ---- */
  to(L('arm-r'), 3.55, { rotation: -40 }, 0.14)
  to(L('fruit'), 3.66, { opacity: 1 }, 0.05)
  to(L('arm-r'), 3.72, { rotation: 112, ease: 'power2.inOut' }, 0.3)
  to(L('pose'), 3.62, { rotation: 0 }, 0.25)
  to(L('head'), 3.76, { rotation: 6 }, 0.22)
  to(L('eyes'), 3.7, { x: 0 }, 0.15)
  to(L('face-alt-2'), 3.84, { opacity: 0 }, 0.15)
  to(L('face-alt'), 3.84, { opacity: 1 }, 0.15)

  /* ---- the others caper ---- */
  hop(G('rat', 'pose'), 3.62, 0.4, 16, 0.2)
  to(G('rat', 'arm-l'), 3.6, { rotation: 160, ease: 'back.out(2)' }, 0.18)
  hop(G('squirrel', 'pose'), 3.66, 0.36, 22, 0.18)
  to(G('squirrel', 'arm-l'), 3.62, { rotation: 150, ease: 'back.out(2)' }, 0.18)
  tl.to(G('ratel', 'roll'), { rotation: -720, duration: 0.38, ease: 'power1.inOut' }, 3.6)
  tl.to(G('ratel', 'pose'), { y: -42, duration: 0.19, ease: 'power2.out', yoyo: true, repeat: 1 }, 3.6)
  to(G('ratel', 'arm-l'), 3.6, { rotation: 140 }, 0.15)
  to(G('ratel', 'arm-r'), 3.6, { rotation: -140 }, 0.15)
  tl.to(G('wombat', 'pose'), { scaleY: 0.94, duration: 0.1, yoyo: true, repeat: 3 }, 3.62)
  tl.to(G('snail', 'head'), { rotation: 4, duration: 0.1, yoyo: true, repeat: 3 }, 3.62)
  wink('squirrel', 3.9, 'eye-l')

  /* ---- held pose: the goblins keep bobbing with glee under the title ---- */
  bob(G('rat', 'pose'), 4.05, undefined, 6, 0.3)
  bob(G('squirrel', 'pose'), 4.1, undefined, 7, 0.34)
  bob(G('ratel', 'pose'), 4.08, undefined, 6, 0.28)
}
</script>
