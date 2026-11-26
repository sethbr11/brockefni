<!--
  Cixous, "The Laugh of the Medusa" (1975). The myth's version first: in a Greek portico a young
  hero tiptoes backward toward Medusa, eyes averted, seeing her only in his polished bronze shield,
  where she is a snarling monster whose snakes lunge and hiss (a stone hero behind him froze
  mid-flinch). He sweats, gulps, the shield trembles. Then he squeezes his eyes shut, lowers the
  shield in stages and turns to look at her straight on (the camera pulls back to show her). He
  cracks one eye open, then the other, checks his hand (palm, back, wiggling fingers: still flesh)
  and pats his cheek. She is a calm, beautiful woman; her snakes tilt their heads at him and one
  flicks its tongue, and her smile starts at one corner of her mouth. "You only have to look at the
  Medusa straight on to see her. And she's not deadly. She's beautiful and she's laughing." She
  stifles a giggle behind her hand, then gives in and throws her head back laughing; her snakes
  relax into soft white curls, two locks taper into pen tips, and from them two lines of cursive
  white ink (écriture féminine) write across the sky in thick-thin strokes, a bright nib at each
  tip, flicking droplets at the end. The monster in the shield cracks and fades, the stone hero cracks, comes
  back to colour from head to toe and stretches his stiff neck, and the young man rubs the back of
  his head sheepishly, then laughs along with her.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" :celestial="[800, -300]" />

    <!-- the portico floor -->
    <rect x="0" y="740" width="1600" height="160" :fill="c('stone-2')" />
    <rect x="0" y="740" width="1600" height="14" :fill="c('stone')" />
    <path
      d="M 0 800 L 1600 800 M 0 862 L 1600 862 M 300 754 L 240 900 M 800 754 L 800 900 M 1300 754 L 1360 900"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.1"
    />

    <!-- columns -->
    <g v-for="x in columns" :key="x" :transform="`translate(${x} 0)`">
      <rect x="-58" y="722" width="116" height="20" :fill="c('stone')" />
      <rect x="-50" y="708" width="100" height="16" :fill="c('stone-3')" />
      <rect x="-44" y="150" width="88" height="560" :fill="c('stone-3')" />
      <path
        d="M -22 150 L -22 708 M 0 150 L 0 708 M 22 150 L 22 708"
        :stroke="c('ink')"
        stroke-width="3"
        opacity="0.1"
      />
      <rect x="-44" y="150" width="24" height="560" :fill="c('ink')" opacity="0.06" />
      <rect x="-54" y="138" width="108" height="16" :fill="c('stone')" />
      <rect x="-62" y="120" width="124" height="20" :fill="c('stone-3')" />
    </g>
    <!-- architrave and frieze -->
    <rect x="0" y="62" width="1600" height="60" :fill="c('stone-3')" />
    <rect x="0" y="108" width="1600" height="14" :fill="c('stone')" />
    <rect x="0" y="0" width="1600" height="64" :fill="c('stone')" />
    <g :fill="c('ink')" opacity="0.1">
      <rect v-for="k in 20" :key="k" :x="k * 80 - 60" y="10" width="12" height="44" />
    </g>

    <!-- an earlier hero on a plinth, turned to stone mid-flinch -->
    <rect x="74" y="724" width="152" height="66" :fill="c('stone-3')" />
    <rect x="74" y="724" width="152" height="66" :fill="c('ink')" opacity="0.08" />
    <rect x="64" y="712" width="172" height="16" :fill="c('stone')" />
    <KitPlace part="hero-live">
      <Figure
        part="hero"
        :x="150"
        :y="712"
        :scale="0.9"
        body="tunic"
        robe="green-2"
        trim="gold"
        legs="skin"
        beard
        :arm-l="40"
        :arm-r="-158"
        :lean="-8"
        :look="0.6"
        mood="alarmed"
        mood-to="happy"
      />
    </KitPlace>
    <!-- the stone: clipped by a rect that slides down, so colour returns from head to toe -->
    <clipPath :id="stoneClip">
      <rect data-part="stone-wipe" x="0" y="380" width="320" height="420" />
    </clipPath>
    <g :clip-path="`url(#${stoneClip})`">
      <KitPlace part="hero-stone">
        <Figure
          part="hero"
          :x="150"
          :y="712"
          :scale="0.9"
          body="tunic"
          skin="stone-3"
          skin2="stone"
          robe="stone-3"
          trim="stone"
          legs="stone-3"
          hair-color="stone"
          beard
          :arm-l="40"
          :arm-r="-158"
          :lean="-8"
          :look="0.6"
          mood="alarmed"
        />
        <g
          data-part="stone-cracks"
          fill="none"
          :stroke="c('ink')"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          opacity="0.55"
        >
          <path
            v-for="(d, i) in stoneCracks"
            :key="i"
            :d="d"
            pathLength="1"
          />
        </g>
      </KitPlace>
    </g>

    <!-- the white ink: lines of cursive handwriting flowing from two pen-tipped locks.
         Each stroke is a filled thick-thin calligraphic shape, revealed by a mask path that
         draw() writes on along the stroke's centre line. -->
    <defs>
      <mask
        v-for="(r, i) in ribbons"
        :id="`${inkMask}-${i}`"
        :key="i"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1600"
        height="900"
        style="mask-type: alpha"
      >
        <path
          :data-part="`ink-reveal-${i}`"
          :d="r.d"
          pathLength="1"
          fill="none"
          :stroke="c('ink')"
          :stroke-width="r.reveal"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </mask>
    </defs>
    <g v-for="(r, i) in ribbons" :key="`ink${i}`" :mask="`url(#${inkMask}-${i})`">
      <path
        :d="r.shape"
        :fill="c('highlight')"
        :stroke="c('cloth-b')"
        stroke-width="2.5"
        stroke-opacity="0.55"
        stroke-linejoin="round"
      />
    </g>
    <!-- ink droplets flicked off at the end of each line -->
    <template v-for="(r, i) in ribbons" :key="`drops${i}`">
      <g v-for="(d, k) in r.drops" :key="k" :transform="`translate(${d[0]} ${d[1]})`">
        <g :data-part="`drop-${i}-${k}`" data-pivot>
          <circle :r="d[2]" :fill="c('highlight')" :stroke="c('cloth-b')" stroke-width="2" stroke-opacity="0.55" />
        </g>
      </g>
    </template>
    <!-- the bright nib at the head of each stroke -->
    <g v-for="(r, i) in ribbons" :key="`n${i}`" :data-part="`nib-${i}`" style="opacity: 0">
      <circle r="12" :fill="c('glow')" opacity="0.45" />
      <circle r="6" :fill="c('highlight')" />
    </g>

    <!-- the dais -->
    <rect x="1080" y="768" width="390" height="16" :fill="c('stone-3')" />
    <rect x="1086" y="784" width="378" height="40" :fill="c('stone')" />
    <rect x="1086" y="784" width="378" height="40" :fill="c('ink')" opacity="0.08" />

    <!-- Medusa: a living woman in a chiton, snakes for hair (local: feet at 0, neck at 0,-200) -->
    <KitPlace part="medusa" :x="1270" :y="778" :scale="1.5">
      <defs>
        <clipPath :id="eyeClip">
          <path :d="EYE_L" />
          <path :d="EYE_R" />
        </clipPath>
      </defs>
      <g data-part="m-pose" data-pivot>
        <!-- sandalled toes under the hem -->
        <ellipse cx="-26" cy="-2" rx="15" ry="6" :fill="c('ink')" />
        <ellipse cx="26" cy="-2" rx="15" ry="6" :fill="c('ink')" />
        <!-- chiton -->
        <path
          d="M -46 -205 C -62 -205 -68 -192 -68 -178 L -88 -10 Q -90 0 -80 0 L 80 0 Q 90 0 88 -10 L 68 -178 C 68 -192 62 -205 46 -205 Z"
          :fill="c('cloth-d')"
        />
        <path
          d="M 22 -205 L 46 -205 C 62 -205 68 -192 68 -178 L 88 -10 Q 90 0 80 0 L 34 0 Z"
          :fill="c('ink')"
          opacity="0.14"
        />
        <path
          d="M -30 -136 L -48 -6 M -10 -136 L -14 -6 M 12 -136 L 18 -6 M 32 -136 L 52 -6 M -30 -196 L -40 -150 M 26 -196 L 38 -150"
          fill="none"
          :stroke="c('ink')"
          stroke-width="3"
          opacity="0.15"
          stroke-linecap="round"
        />
        <path
          d="M -88 -15 L 88 -15 L 88 -10 Q 90 0 80 0 L -80 0 Q -90 0 -88 -10 Z"
          :fill="c('gold')"
        />
        <rect x="-64" y="-148" width="128" height="10" rx="3" :fill="c('gold')" />
        <path d="M -24 -205 Q 0 -178 24 -205 Z" :fill="c('skin')" />
        <path
          d="M -26 -205 Q 0 -176 26 -205"
          fill="none"
          :stroke="c('gold')"
          stroke-width="4"
        />
        <circle cx="-36" cy="-200" r="5" :fill="c('gold')" />
        <circle cx="36" cy="-200" r="5" :fill="c('gold')" />

        <!-- head (pivot at the neck) -->
        <g transform="translate(0 -200)">
          <g data-part="m-head" data-pivot>
            <!-- dark under-hair between the locks -->
            <path :d="HAIR_UNDER" :fill="c('green-4')" />

            <!-- long locks hanging behind, separate strands with gaps between -->
            <g data-part="m-green">
              <g v-for="(l, i) in backLocks" :key="i" :transform="l.t">
                <path :d="l.d" fill="none" :stroke="c('green-2')" stroke-width="15" stroke-linecap="round" />
                <path :d="l.d" fill="none" :stroke="c('green-3')" stroke-width="10" stroke-linecap="round" />
                <g :transform="l.head">
                  <ellipse cx="0" cy="0" rx="7.5" ry="9" :fill="c('green-3')" :stroke="c('green-2')" stroke-width="2.5" />
                  <circle cx="-3" cy="2" r="1.6" :fill="c('ink')" />
                  <circle cx="3" cy="2" r="1.6" :fill="c('ink')" />
                </g>
              </g>
            </g>
            <g data-part="m-white" style="opacity: 0">
              <g v-for="(l, i) in backLocks" :key="i" :transform="l.t">
                <path :d="l.d" fill="none" :stroke="c('cloth-b')" stroke-width="14" stroke-linecap="round" opacity="0.35" />
                <path :d="l.d" fill="none" :stroke="c('highlight')" stroke-width="10" stroke-linecap="round" />
              </g>
            </g>

            <!-- neck and a longer, oval face -->
            <rect x="-13" y="-20" width="26" height="34" rx="5" :fill="c('skin-2')" />
            <path :d="FACE" :fill="c('skin')" />
            <path
              d="M 30 -126 C 46 -116 52 -98 52 -76 C 52 -44 34 -12 6 -8 C 30 -20 42 -46 42 -76 C 42 -98 38 -114 30 -126 Z"
              :fill="c('ink')"
              opacity="0.07"
            />
            <!-- a small defined nose -->
            <path
              d="M 2 -72 Q 6 -60 5 -55 Q 2 -50 -4 -52"
              fill="none"
              :stroke="c('ink')"
              stroke-width="2.4"
              stroke-linecap="round"
              opacity="0.5"
            />

            <!-- calm face: open almond eyes looking at him, arched brows, shaped lips -->
            <g data-part="m-calm">
              <g transform="translate(0 -75)">
                <g data-part="m-eyes" data-pivot>
                  <g transform="translate(0 75)">
                    <path :d="EYE_L" :fill="c('highlight')" />
                    <path :d="EYE_R" :fill="c('highlight')" />
                    <g :clip-path="`url(#${eyeClip})`">
                      <g v-for="x in [-23, 17]" :key="x">
                        <circle :cx="x" cy="-75.5" r="6" :fill="c('hair')" />
                        <circle :cx="x" cy="-75.5" r="3" :fill="c('ink')" />
                        <circle :cx="x + 2" cy="-78" r="1.7" :fill="c('highlight')" />
                      </g>
                    </g>
                    <g fill="none" :stroke="c('ink')" stroke-linecap="round">
                      <path
                        d="M -33 -74 Q -21 -86 -8 -75 M -33 -74 L -38 -79 M 33 -74 Q 21 -86 8 -75 M 33 -74 L 38 -79"
                        stroke-width="3.2"
                      />
                      <path
                        d="M -30 -73 Q -20 -67 -11 -74 M 30 -73 Q 20 -67 11 -74"
                        stroke-width="1.6"
                        opacity="0.3"
                      />
                    </g>
                  </g>
                </g>
              </g>
              <path
                d="M -36 -91 Q -24 -100 -10 -95 M 36 -91 Q 24 -100 10 -95"
                fill="none"
                :stroke="c('ink')"
                stroke-width="3.4"
                stroke-linecap="round"
              />
              <circle cx="-33" cy="-50" r="8" :fill="c('pink')" opacity="0.35" />
              <circle cx="33" cy="-50" r="8" :fill="c('pink')" opacity="0.35" />
              <!-- lips: at rest, then a smile at one corner, then a full smile -->
              <g
                v-for="(lip, i) in LIPS"
                :key="i"
                :data-part="`m-lips-${i}`"
                :style="i ? 'opacity: 0' : undefined"
              >
                <path :d="lip.upper" :fill="c('red')" opacity="0.85" />
                <path :d="lip.lower" :fill="c('red')" opacity="0.85" />
                <path
                  :d="lip.line"
                  fill="none"
                  :stroke="c('ink')"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  opacity="0.6"
                />
                <ellipse cx="2" cy="-31" rx="4" ry="1.4" :fill="c('highlight')" opacity="0.45" />
              </g>
            </g>

            <!-- stifled giggle: eyes crinkled, a pressed, wide smile (her hand covers most of it) -->
            <g data-part="m-giggle" style="opacity: 0">
              <g fill="none" :stroke="c('ink')" stroke-linecap="round">
                <path
                  d="M -32 -76 Q -21 -86 -9 -76 M 32 -76 Q 21 -86 9 -76 M -32 -76 L -37 -80 M 32 -76 L 37 -80"
                  stroke-width="4"
                />
                <path d="M -36 -95 Q -24 -103 -10 -98 M 36 -95 Q 24 -103 10 -98" stroke-width="3.4" />
              </g>
              <path
                d="M -17 -40 Q -8 -44 0 -41 Q 8 -44 17 -40 Q 0 -30 -17 -40 Z"
                :fill="c('red')"
                opacity="0.85"
              />
              <circle cx="-34" cy="-52" r="10" :fill="c('pink')" opacity="0.5" />
              <circle cx="34" cy="-52" r="10" :fill="c('pink')" opacity="0.5" />
            </g>

            <!-- laughing out loud: head thrown back, crescent eyes, lips round an open mouth -->
            <g data-part="m-laugh" style="opacity: 0">
              <g fill="none" :stroke="c('ink')" stroke-linecap="round">
                <path
                  d="M -32 -80 Q -21 -92 -9 -80 M 32 -80 Q 21 -92 9 -80 M -32 -80 L -37 -84 M 32 -80 L 37 -84"
                  stroke-width="4.5"
                />
                <path d="M -37 -100 Q -24 -109 -10 -103 M 37 -100 Q 24 -109 10 -103" stroke-width="3.4" />
              </g>
              <path
                d="M -22 -49 Q -10 -55 0 -52 Q 10 -55 22 -49 Q 18 -17 0 -15 Q -18 -17 -22 -49 Z"
                :fill="c('red')"
              />
              <path d="M -18 -47 Q 0 -49 18 -47 Q 15 -22 0 -20 Q -15 -22 -18 -47 Z" :fill="c('ink')" />
              <path
                d="M -16.5 -47 Q 0 -49 16.5 -47 L 15.5 -42 Q 0 -44 -15.5 -42 Z"
                :fill="c('highlight')"
              />
              <ellipse cx="0" cy="-25" rx="9" ry="4.5" :fill="c('pink')" />
              <circle cx="-35" cy="-56" r="10" :fill="c('pink')" opacity="0.5" />
              <circle cx="35" cy="-56" r="10" :fill="c('pink')" opacity="0.5" />
            </g>

            <!-- fringe under the ringlets -->
            <path :d="FRINGE" :fill="c('green-4')" />
            <!-- the snakes: gentle ringlets round her face, each head free to turn -->
            <g data-part="m-green">
              <g v-for="(s, i) in snakes" :key="i" :transform="s.t">
                <g :data-part="`snake-${i}`" data-pivot>
                  <path :d="SNAKE" fill="none" :stroke="c('green-2')" stroke-width="15" stroke-linecap="round" />
                  <path :d="SNAKE" fill="none" :stroke="c('green-3')" stroke-width="10" stroke-linecap="round" />
                  <g transform="translate(0 -40)">
                    <g :data-part="`snake-head-${i}`" data-pivot>
                      <g v-if="i === TONGUE" transform="translate(0 -17)">
                        <g data-part="tongue" data-pivot style="opacity: 0">
                          <path
                            d="M 0 0 L 0 -8 L -3 -12 M 0 -8 L 3 -12"
                            fill="none"
                            :stroke="c('red')"
                            stroke-width="2"
                            stroke-linecap="round"
                          />
                        </g>
                      </g>
                      <ellipse cx="0" cy="-8" rx="7.5" ry="9.5" :fill="c('green-3')" :stroke="c('green-2')" stroke-width="2.5" />
                      <circle cx="-3" cy="-10" r="1.8" :fill="c('ink')" />
                      <circle cx="3" cy="-10" r="1.8" :fill="c('ink')" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <!-- the same locks, relaxed and white: soft curls lying close to her head, and two
                 locks that taper into fine pen tips, where the lines of ink begin -->
            <g data-part="m-white" style="opacity: 0">
              <template v-for="(s, i) in snakes" :key="i">
                <g v-if="!PEN_ROOTS.includes(i)" :transform="s.t">
                  <path :d="SNAKE_W" fill="none" :stroke="c('cloth-b')" stroke-width="14" stroke-linecap="round" opacity="0.35" />
                  <path :d="SNAKE_W" fill="none" :stroke="c('highlight')" stroke-width="10" stroke-linecap="round" />
                </g>
              </template>
              <path
                v-for="(d, i) in penLocks"
                :key="`pen${i}`"
                :d="d"
                :fill="c('highlight')"
                :stroke="c('cloth-b')"
                stroke-width="2"
                stroke-opacity="0.55"
                stroke-linejoin="round"
              />
            </g>

            <!-- her laugh -->
            <SoundRings
              v-for="r in laughRings"
              :key="r.part"
              :part="r.part"
              :x="r.x"
              :y="-32"
              :direction="r.dir"
              :spread="80"
              :rings="3"
              :radius="34"
              :width="5"
              color="gold"
            />
          </g>
        </g>

        <!-- arms (pivot at the shoulders; l is the side toward him) -->
        <g v-for="side in (['l', 'r'] as const)" :key="side" :transform="`translate(${side === 'l' ? -56 : 56} -190)`">
          <g :data-part="`m-arm-${side}`" data-pivot :transform="`rotate(${side === 'l' ? 8 : -8})`">
            <rect x="-14" y="-10" width="28" height="104" rx="14" :fill="c('skin')" />
            <rect x="-14" y="-10" width="28" height="104" rx="14" :fill="c('ink')" :opacity="side === 'l' ? 0.06 : 0.12" />
            <rect x="-18" y="-16" width="36" height="46" rx="16" :fill="c('cloth-d')" />
            <rect x="-18" y="22" width="36" height="6" :fill="c('gold')" />
            <circle cx="0" cy="100" r="15" :fill="c('skin')" />
          </g>
        </g>
      </g>
    </KitPlace>

    <!-- the young hero, backing in, watching her only in his shield -->
    <KitPlace part="perseus" :x="600" :y="815" :scale="1.4">
      <Figure
        part="man"
        body="tunic"
        robe="cloth-a"
        trim="gold"
        legs="skin"
        belt="wood-2"
        cape="cloth-b"
        hair="short"
        hair-color="hair"
        :arm-l="105"
        :arm-r="-70"
        :look="-1"
        :tilt="-10"
        mood="alarmed"
        :mood-to="['stern', 'alarmed', 'happy']"
      >
        <template #held-l>
          <g transform="translate(0 25) rotate(-105)">
            <g data-part="shield" data-pivot>
              <Mirror kind="shield" :scale="1.1">
                <!-- the myth's Medusa: what he sees in the bronze -->
                <g data-part="monster">
                  <circle cx="0" cy="4" r="50" :fill="c('ink')" opacity="0.55" />
                  <g v-for="(h, i) in hissers" :key="i" :transform="h.t">
                    <g :data-part="`hiss-${i}`" data-pivot>
                      <path
                        d="M 0 0 C 10 -12 -10 -22 0 -34 C 6 -41 3 -46 0 -50"
                        fill="none"
                        :stroke="c('green-2')"
                        stroke-width="9"
                        stroke-linecap="round"
                      />
                      <path d="M -8 -48 L 0 -64 L 8 -48 Q 0 -44 -8 -48 Z" :fill="c('green-2')" />
                      <path d="M -3 -56 L 0 -50 L 3 -56" fill="none" :stroke="c('highlight')" stroke-width="1.6" />
                      <circle cx="-3" cy="-56" r="1.8" :fill="c('red')" />
                      <circle cx="3" cy="-56" r="1.8" :fill="c('red')" />
                      <path
                        d="M 0 -64 L 0 -71 L -3 -75 M 0 -71 L 3 -75"
                        fill="none"
                        :stroke="c('red')"
                        stroke-width="1.8"
                        stroke-linecap="round"
                      />
                    </g>
                  </g>
                  <circle cx="0" cy="8" r="36" :fill="c('green-5')" />
                  <path d="M -36 8 A 36 36 0 0 0 36 8 L 30 8 A 30 30 0 0 1 -30 8 Z" :fill="c('ink')" opacity="0.18" />
                  <!-- glaring eyes under a scowl -->
                  <path d="M -27 -10 L -6 0 M 27 -10 L 6 0" fill="none" :stroke="c('ink')" stroke-width="6" stroke-linecap="round" />
                  <ellipse cx="-14" cy="7" rx="8" ry="6" :fill="c('highlight')" />
                  <ellipse cx="14" cy="7" rx="8" ry="6" :fill="c('highlight')" />
                  <circle cx="-13" cy="7" r="3.5" :fill="c('red')" />
                  <circle cx="13" cy="7" r="3.5" :fill="c('red')" />
                  <path d="M -6 16 L -3 21 M 6 16 L 3 21" fill="none" :stroke="c('ink')" stroke-width="2.5" stroke-linecap="round" />
                  <!-- snarling mouth with fangs -->
                  <path d="M -20 26 Q 0 20 20 26 Q 16 42 0 43 Q -16 42 -20 26 Z" :fill="c('ink')" />
                  <path d="M -14 24 L -10 35 L -6 23 Z M 14 24 L 10 35 L 6 23 Z" :fill="c('highlight')" />
                  <path d="M -9 42 L -6 35 L -3 42 Z M 9 42 L 6 35 L 3 42 Z" :fill="c('highlight')" />
                  <!-- the bronze tints what it shows -->
                  <circle cx="0" cy="0" r="84" :fill="c('gold-2')" opacity="0.14" />
                </g>
                <g
                  data-part="cracks"
                  fill="none"
                  :stroke="c('ink')"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    v-for="(d, i) in cracks"
                    :key="i"
                    :d="d"
                    pathLength="1"
                  />
                </g>
              </Mirror>
            </g>
          </g>
        </template>
        <!-- his own hand, with fingers: he turns it over and wiggles them -->
        <template #held-r>
          <g data-part="hand" data-pivot>
            <g v-for="fx in [-8.5, -3, 2.5, 8]" :key="fx" :transform="`translate(${fx} 9)`">
              <g :data-part="`finger-${fx < 0 ? 'a' : 'b'}${Math.abs(Math.round(fx))}`" data-pivot>
                <rect x="-2.7" y="0" width="5.4" height="16" rx="2.7" :fill="c('skin')" />
              </g>
            </g>
            <g transform="translate(13 0) rotate(-40)">
              <rect x="-3" y="0" width="6" height="13" rx="3" :fill="c('skin')" />
            </g>
            <circle cx="0" cy="0" r="16" :fill="c('skin')" />
            <path
              data-part="palm"
              d="M -9 1 Q 0 7 9 0 M -6 -5 Q 1 -2 7 -6"
              fill="none"
              :stroke="c('skin-2')"
              stroke-width="2"
              stroke-linecap="round"
              style="opacity: 0"
            />
          </g>
        </template>
      </Figure>
      <!-- a bead of sweat at his temple (follows his lean and head tilt) -->
      <g data-part="sweat-pose" data-pivot>
        <g transform="translate(0 -200) rotate(-10)">
          <g data-part="sweat" style="opacity: 0" transform="translate(46 -76)">
            <path
              d="M 0 -8 Q 5 -1 4.5 2.5 A 4.6 4.6 0 1 1 -4.5 2.5 Q -5 -1 0 -8 Z"
              :fill="c('water-2')"
              :stroke="c('water')"
              stroke-width="1.5"
            />
            <circle cx="-1.5" cy="2" r="1.3" :fill="c('highlight')" />
          </g>
        </g>
      </g>
      <!-- sandal straps -->
      <path
        d="M -36 -52 L -8 -36 M -8 -52 L -36 -36 M -36 -26 L -8 -26 M 8 -52 L 36 -36 M 36 -52 L 8 -36 M 8 -26 L 36 -26"
        fill="none"
        :stroke="c('wood-2')"
        stroke-width="4"
        stroke-linecap="round"
      />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { useId } from 'vue'
// prettier-ignore
import {
  Backdrop,  Figure,  KitPlace,  Mirror,  SceneStage,  SoundRings,  c,
  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const uid = useId()
const stoneClip = `lom-stone-${uid}`
const eyeClip = `lom-eyes-${uid}`
const inkMask = `lom-ink-${uid}`

const columns = [40, 410, 880, 1560]

/* ---------- Medusa's head (neck at 0,0; face centre about 0,-70) ---------- */

/** a longer oval face, tapering to the chin */
const FACE =
  'M 0 -132 C 33 -132 52 -108 52 -76 C 52 -44 34 -10 0 -8 C -34 -10 -52 -44 -52 -76 C -52 -108 -33 -132 0 -132 Z'
/** almond eyes */
const EYE_L = 'M -33 -74 Q -21 -86 -8 -75 Q -20 -67 -33 -74 Z'
const EYE_R = 'M 33 -74 Q 21 -86 8 -75 Q 20 -67 33 -74 Z'
/** closed lips: at rest, smiling at one corner (the one toward him), smiling fully */
const LIPS = [
  {
    upper: 'M -13 -36 Q -7 -41 0 -38.5 Q 7 -41 13 -36 Q 0 -35 -13 -36 Z',
    lower: 'M -12 -35.5 Q 0 -34.5 12 -35.5 Q 7 -28 0 -28 Q -7 -28 -12 -35.5 Z',
    line: 'M -13 -36 Q 0 -34.5 13 -36',
  },
  {
    upper: 'M -15 -39.5 Q -7 -42 0 -39 Q 7 -41 13 -36 Q 0 -35 -15 -39.5 Z',
    lower: 'M -14 -38.5 Q 0 -34.5 12 -35.5 Q 7 -28 0 -28 Q -8 -29 -14 -38.5 Z',
    line: 'M -16 -40 Q -4 -34 13 -36',
  },
  {
    upper: 'M -15 -39.5 Q -7 -43 0 -40 Q 7 -43 15 -39.5 Q 0 -35 -15 -39.5 Z',
    lower: 'M -14 -38.5 Q 0 -34.5 14 -38.5 Q 8 -28 0 -27.5 Q -8 -28 -14 -38.5 Z',
    line: 'M -16 -40 Q 0 -33.5 16 -40',
  },
]
/** dark under-hair behind the locks, and the fringe over her brow */
const HAIR_UNDER =
  'M -58 -80 C -64 -138 -30 -150 0 -150 C 30 -150 64 -138 58 -80 L 50 -66 L -50 -66 Z'
const FRINGE =
  'M -50 -94 C -46 -124 -24 -136 0 -136 C 24 -136 46 -124 50 -94 C 36 -110 18 -116 0 -116 C -18 -116 -36 -110 -50 -94 Z'
/** one snake in its own frame: root at 0,0, growing toward -y; a soft S-curl, then the head */
const SNAKE =
  'M 0 0 C -18 -6 -16 -22 -3 -24 C 10 -26 9 -36 0 -40'
/** the same lock relaxed and white: no head, a soft curl that lies along her head */
const SNAKE_W = 'M 0 0 C -2 -10 -12 -16 -22 -14 C -32 -12 -34 -2 -27 2 C -21 5 -17 0 -19 -4'
/** the crown positions (indices into snakes) that become pen-tipped locks instead of curls */
const PEN_ROOTS = [2, 3]
/** which ringlet flicks its tongue at him */
const TONGUE = 2

const r1 = (v: number) => Math.round(v * 10) / 10

/** ringlets round the hairline, mirrored on her right so they curl symmetrically */
const snakes = [-104, -78, -52, -26, 0, 26, 52, 78, 104].map((a) => {
  const rad = (a * Math.PI) / 180
  const x = r1(Math.sin(rad) * 44)
  const y = r1(-82 - Math.cos(rad) * 50)
  return { t: `translate(${x} ${y}) rotate(${a})${a > 0 ? ' scale(-1 1)' : ''}` }
})

/** long locks hanging behind her head to the shoulders: three a side, with gaps */
const backLocks = (
  [
    { d: 'M -20 -122 C -58 -112 -68 -82 -62 -52 C -56 -22 -72 0 -66 24', end: [-66, 24] },
    { d: 'M -40 -104 C -76 -92 -82 -62 -76 -38 C -70 -14 -90 4 -86 30', end: [-86, 30] },
    { d: 'M -52 -84 C -62 -64 -54 -40 -50 -22 C -46 -4 -52 8 -48 22', end: [-48, 22] },
  ] as { d: string; end: [number, number] }[]
).flatMap((l) =>
  [1, -1].map((s) => ({
    t: s < 0 ? 'scale(-1 1)' : '',
    d: l.d,
    head: `translate(${l.end[0]} ${l.end[1] + 8})`,
  }))
)

const laughRings = [
  { part: 'laugh', x: -6, dir: -62 },
  { part: 'laugh-2', x: 6, dir: 62 },
  { part: 'laugh-3', x: -6, dir: -62 },
]

/* ---------- the shield and the statue ---------- */

/** the monster's rearing snakes, radiating from behind its face (shield coordinates) */
const hissers = [-140, -100, -62, -24, 24, 62, 100, 140].map((a) => {
  const rad = (a * Math.PI) / 180
  const x = r1(Math.sin(rad) * 30)
  const y = r1(4 - Math.cos(rad) * 30)
  return { t: `translate(${x} ${y}) rotate(${a})${a > 0 ? ' scale(-1 1)' : ''}` }
})

/** cracks spreading across the bronze from one point */
const cracks = [
  'M 8 -6 L 22 -22 L 30 -30 L 46 -40 L 70 -48',
  'M 8 -6 L 2 -26 L 8 -44 L 0 -66 L 4 -84',
  'M 8 -6 L -14 -12 L -30 -28 L -52 -34 L -76 -40',
  'M 8 -6 L -6 12 L -22 22 L -40 46 L -54 64',
  'M 8 -6 L 20 14 L 18 34 L 34 54 L 44 74',
  'M 8 -6 L 30 2 L 52 -2 L 82 8',
]

/** fine cracks running down the stone hero, head to toe (stage coordinates) */
const stoneCracks = [
  'M 156 440 L 150 462 L 158 480 L 152 500',
  'M 140 528 L 146 556 L 138 580 L 146 606 L 140 628',
  'M 172 540 L 166 566 L 174 594 L 168 620',
  'M 136 650 L 142 676 L 136 700',
  'M 166 650 L 160 676 L 166 704',
  'M 206 480 L 200 500 L 206 516',
]

/* ---------- the white-ink ribbons: cursive loop chains with a curl at the end ---------- */

type Pt = [number, number]
interface Stroke {
  /** start (behind her head) and end of the baseline */
  from: Pt
  to: Pt
  /** number of loops, their height and how far each loop doubles back */
  loops: number
  h: number
  back: number
  /** sideways arch of the whole stroke; side = which side of the baseline the loops rise on */
  bow: number
  side: 1 | -1
  /** closing curl: radius, turns, which side it turns to */
  curl: { r: number; turns: number; side: 1 | -1 }
  /** calligraphic width: thinnest (along the nib) and thickest (across it) */
  wMin: number
  wMax: number
}

const smooth = (t: number) => t * t * (3 - 2 * t)

function strokePoints(s: Stroke) {
  const [x0, y0] = s.from
  const dx = s.to[0] - x0
  const dy = s.to[1] - y0
  const L = Math.hypot(dx, dy)
  const u: Pt = [dx / L, dy / L]
  const up: Pt = [-u[1] * s.side, u[0] * s.side]
  const pts: Pt[] = []
  const N = s.loops * 22
  for (let k = 0; k <= N; k++) {
    const t = k / N
    const a = t * s.loops * Math.PI * 2
    const env = smooth(Math.min(1, t / 0.14)) * smooth(Math.min(1, (1 - t) / 0.1))
    const along = L * t - s.back * env * Math.sin(a)
    const across = (s.h * env * (1 - Math.cos(a))) / 2 + s.bow * Math.sin(Math.PI * t)
    pts.push([x0 + u[0] * along + up[0] * across, y0 + u[1] * along + up[1] * across])
  }
  // the end of the chain heads along u; turn it into a tightening curl
  const E = pts[pts.length - 1]!
  const q: Pt = [-u[1] * s.curl.side, u[0] * s.curl.side]
  const C: Pt = [E[0] + q[0] * s.curl.r, E[1] + q[1] * s.curl.r]
  const th0 = Math.atan2(-q[1], -q[0])
  const span = Math.PI * 2 * s.curl.turns
  const M = Math.round(s.curl.turns * 26)
  for (let k = 1; k <= M; k++) {
    const f = (k / M) * span
    const R = s.curl.r * (1 - (0.62 * f) / span)
    const th = th0 + s.curl.side * f
    pts.push([C[0] + R * Math.cos(th), C[1] + R * Math.sin(th)])
  }
  return pts.map(([x, y]) => [r1(x), r1(y)] as Pt)
}

/** Catmull-Rom through the samples, as cubic Béziers */
function toPath(pts: Pt[]) {
  const P = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))]!
  let d = `M ${pts[0]![0]} ${pts[0]![1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1)
    const p1 = P(i)
    const p2 = P(i + 1)
    const p3 = P(i + 2)
    d += ` C ${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`
  }
  return d
}

/**
 * A thick-thin calligraphic stroke along a centre line, as a filled outline: a broad nib held
 * at a fixed angle is thin moving along its edge and thick moving across it (nearly flat here, so
 * the up- and down-strokes of each loop swell and the joins stay fine). Tapered at both ends.
 */
function inkShape(pts: Pt[], wMin: number, wMax: number, nibDeg = 20) {
  const n = pts.length
  const phi = (nibDeg * Math.PI) / 180
  const left: Pt[] = []
  const right: Pt[] = []
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)]!
    const b = pts[Math.min(n - 1, i + 1)]!
    const tx = b[0] - a[0]
    const ty = b[1] - a[1]
    const len = Math.hypot(tx, ty) || 1
    const t = i / (n - 1)
    const taper = Math.min(1, 0.25 + (0.75 * t) / 0.08, 0.15 + (0.85 * (1 - t)) / 0.12)
    const w = ((wMin + (wMax - wMin) * Math.abs(Math.sin(Math.atan2(ty, tx) - phi))) * taper) / 2
    const [x, y] = pts[i]!
    left.push([r1(x - (ty / len) * w), r1(y + (tx / len) * w)])
    right.push([r1(x + (ty / len) * w), r1(y - (tx / len) * w)])
  }
  return `${toPath(left)} L${toPath(right.reverse()).slice(1)} Z`
}

const ribbons = (
  [
    // the main line: from the lower pen-lock, leftward over his head, a curl above the stone hero
    {
      from: [1122, 316],
      to: [330, 312],
      loops: 5,
      h: 92,
      back: 54,
      bow: 14,
      side: 1,
      curl: { r: 32, turns: 1.15, side: -1 },
      wMin: 5,
      wMax: 17,
    },
    // a shorter line above it, from the upper pen-lock
    {
      from: [1140, 264],
      to: [600, 180],
      loops: 4,
      h: 62,
      back: 42,
      bow: 24,
      side: 1,
      curl: { r: 24, turns: 1.2, side: 1 },
      wMin: 4,
      wMax: 14,
    },
  ] as Stroke[]
).map((s) => {
  const pts = strokePoints(s)
  const [ex, ey] = pts[pts.length - 1]!
  return {
    d: toPath(pts),
    shape: inkShape(pts, s.wMin, s.wMax),
    reveal: s.wMax + 8,
    pts,
    // droplets flicked off the end of the line
    drops: [
      [r1(ex + 22), r1(ey + 18), 5],
      [r1(ex - 4), r1(ey + 32), 3.5],
      [r1(ex + 34), r1(ey - 2), 3],
    ] as [number, number, number][],
  }
})

/**
 * The two locks that taper into pen tips (head coordinates; neck at 0,0). A cubic from the root
 * under the fringe to a fine point aimed along the line of ink that starts there.
 */
const penLocks = (
  [
    [[-30, -108], [-44, -132], [-64, -104], [-84, -118]],
    [[-18, -124], [-30, -152], [-48, -138], [-66, -150]],
  ] as Pt[][]
).map(([p0, c1, c2, p3]) => {
  const at = (t: number): Pt => {
    const u = 1 - t
    return [
      u * u * u * p0![0] + 3 * u * u * t * c1![0] + 3 * u * t * t * c2![0] + t * t * t * p3![0],
      u * u * u * p0![1] + 3 * u * u * t * c1![1] + 3 * u * t * t * c2![1] + t * t * t * p3![1],
    ]
  }
  const N = 20
  const left: Pt[] = []
  const right: Pt[] = []
  for (let k = 0; k <= N; k++) {
    const t = k / N
    const [x, y] = at(t)
    const [ax, ay] = at(Math.max(0, t - 0.02))
    const [bx, by] = at(Math.min(1, t + 0.02))
    const len = Math.hypot(bx - ax, by - ay) || 1
    const w = 6 * (1 - 0.9 * t)
    left.push([r1(x - ((by - ay) / len) * w), r1(y + ((bx - ax) / len) * w)])
    right.push([r1(x + ((by - ay) / len) * w), r1(y - ((bx - ax) / len) * w)])
  }
  return `${toPath(left)} L${toPath(right.reverse()).slice(1)} Z`
})

/**
 * Keyframes that carry a nib along a ribbon in step with draw(): draw() eases the dash offset
 * (= the fraction of the stroke's length) with power1.inOut, so each sample is reached at the
 * time where that ease hits its share of the length.
 */
function nibFrames(pts: Pt[], dur: number) {
  const cum = [0]
  for (let i = 1; i < pts.length; i++)
    cum.push(cum[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]))
  const total = cum[cum.length - 1]!
  const inv = (s: number) => (s < 0.5 ? Math.sqrt(s / 2) : 1 - Math.sqrt((1 - s) / 2))
  const frames: { x: number; y: number; duration: number; ease: string }[] = []
  let prev = 0
  for (let i = 2; i < pts.length; i += 2) {
    const t = inv(cum[i]! / total)
    frames.push({ x: pts[i]![0], y: pts[i]![1], duration: (t - prev) * dur, ease: 'none' })
    prev = t
  }
  const last = pts[pts.length - 1]!
  frames.push({ x: last[0], y: last[1], duration: (1 - prev) * dur, ease: 'none' })
  return frames
}

function build({ tl, p, sway, ripple, draw, turn }: SceneApi) {
  const cam = p('camera')
  const man = (part: string) => p('man', part)
  // eyes and mouth share one parent offset in the kit face: shift them together so they stay aligned
  const features = ['eyes', 'face', 'face-alt', 'face-alt-2', 'face-alt-3'].map((f) => man(f)).join(', ')
  const eye1 = `${man('eyes')} > circle:nth-of-type(1)`
  const eye2 = `${man('eyes')} > circle:nth-of-type(2)`
  const eyes = `${eye1}, ${eye2}`
  const lean = `${man('pose')}, ${p('sweat-pose')}`
  const swap = (from: string, to: string, at: number, dur = 0.12) => {
    tl.to(from, { opacity: 0, duration: dur }, at)
    tl.to(to, { opacity: 1, duration: dur }, at)
  }
  const ORIGIN = { transformOrigin: '50% 50%' }

  // the myth's view: tight on him and his shield; she is off-frame to the right
  tl.set(cam, { scale: 1.45, x: 1194, y: 290 }, 0)
  tl.set(lean, { rotation: -6 }, 0)
  tl.set(eyes, ORIGIN, 0)

  /* ---- 0–1.6 · FEAR: tiptoeing backward, seeing her only as the monster in the bronze ---- */
  // three careful steps: heel lift, a slide, a pause
  ;[0.15, 0.62, 1.08].forEach((at, k) => {
    tl.to(p('perseus'), { y: 803, duration: 0.11, ease: 'power1.out' }, at)
    tl.to(p('perseus'), { x: 600 + (k + 1) * 54, duration: 0.24, ease: 'power1.inOut' }, at)
    tl.to(p('perseus'), { y: 815, duration: 0.11, ease: 'power1.in' }, at + 0.13)
    // his free hand gropes behind him on each step
    tl.to(man('arm-r'), { rotation: -88, duration: 0.14, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at)
  })
  // the shield trembles in his grip
  tl.to(p('shield'), { rotation: 2.5, duration: 0.05, yoyo: true, repeat: 27, ease: 'sine.inOut' }, 0.1)
  // in the bronze, the monster's snakes hiss and lunge in turn
  hissers.forEach((_, i) => {
    sway(p(`hiss-${i}`), 0, 2.3, 10, 0.4 + (i % 3) * 0.06)
    tl.to(p(`hiss-${i}`), { scale: 1.22, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.2 + ((i * 3) % 8) * 0.16)
  })
  // her real snakes, off-frame, sway gently
  snakes.forEach((_, i) => sway(p(`snake-${i}`), 0, 3.7, 7, 1 + (i % 3) * 0.18))
  // a gulp
  tl.to(man('head'), { y: 4, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.48)
  // a bead of sweat runs down his temple
  tl.to(p('sweat'), { opacity: 1, duration: 0.1 }, 0.72)
  tl.to(p('sweat'), { y: -44, duration: 0.6, ease: 'power1.in' }, 0.8)
  tl.to(p('sweat'), { opacity: 0, duration: 0.12 }, 1.36)

  /* ---- 1.6–3.0 · STRAIGHT ON: he lowers the shield and looks ---- */
  // eyes squeezed shut, jaw set
  tl.to(eyes, { scaleY: 0.14, duration: 0.08 }, 1.6)
  swap(man('face'), man('face-alt'), 1.6, 0.08)
  tl.to(lean, { rotation: 0, duration: 0.3 }, 1.62)
  tl.to(man('arm-r'), { rotation: -40, duration: 0.25 }, 1.64)
  turn(man('head'), 1.72, 16, 0.3)
  // the shield comes down slowly, in stages (counter-turned so the face stays upright)
  ;[
    [1.72, 82, 23],
    [1.98, 60, 45],
    [2.22, 38, 67],
  ].forEach(([at, arm, shield]) => {
    turn(man('arm-l'), at!, arm!, 0.18, 'power2.inOut')
    tl.to(p('shield'), { rotation: shield, duration: 0.18, ease: 'power2.inOut' }, at)
  })
  // the camera pulls back: there she is, calm and beautiful
  tl.to(cam, { scale: 1, x: 800, y: 450, duration: 0.8, ease: 'power2.inOut' }, 1.8)
  // her snakes notice him and tilt their heads; one flicks its tongue
  snakes.forEach((_, i) =>
    turn(p(`snake-head-${i}`), 2.1 + (i % 4) * 0.05, i % 2 ? 22 : -22, 0.2, 'back.out(2)')
  )
  tl.to(p('tongue'), { opacity: 1, duration: 0.01 }, 2.5)
  tl.fromTo(
    p('tongue'),
    { scaleY: 0.3 },
    { scaleY: 1.2, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false },
    2.5
  )
  tl.to(p('tongue'), { opacity: 0, duration: 0.01 }, 2.75)
  tl.to(p('m-eyes'), { scaleY: 0.1, duration: 0.06, yoyo: true, repeat: 1 }, 2.15)

  // he cracks one eye open (the one nearer her), then the other
  tl.to(features, { x: 20, duration: 0.12 }, 2.3)
  swap(man('face-alt'), man('face-alt-2'), 2.3, 0.08)
  tl.to(eye2, { scaleY: 0.5, duration: 0.08 }, 2.3)
  tl.to(eye2, { scaleY: 1, duration: 0.08 }, 2.42)
  tl.to(eye1, { scaleY: 1, duration: 0.1 }, 2.52)

  // ...and checks his hand: up, palm, back, wiggling fingers. Still flesh, not stone.
  turn(man('arm-r'), 2.6, -128, 0.18, 'power2.out')
  turn(man('head'), 2.6, 24, 0.16)
  tl.to(features, { y: 6, duration: 0.1 }, 2.62)
  tl.to(p('hand'), { scaleX: -1, duration: 0.1, ease: 'power1.inOut' }, 2.76)
  tl.to(p('palm'), { opacity: 1, duration: 0.01 }, 2.81)
  tl.to(p('hand'), { scaleX: 1, duration: 0.1, ease: 'power1.inOut' }, 2.88)
  tl.to(p('palm'), { opacity: 0, duration: 0.01 }, 2.93)
  ;['a8', 'a3', 'b3', 'b8'].forEach((f, k) =>
    tl.to(p(`finger-${f}`), { rotation: 18, duration: 0.05, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.98 + k * 0.03)
  )
  // her smile starts at one corner, then becomes a full smile
  swap(p('m-lips-0'), p('m-lips-1'), 2.72, 0.1)
  swap(p('m-lips-1'), p('m-lips-2'), 2.98, 0.12)

  // a pat on his own cheek, and relief
  tl.to(features, { y: 0, duration: 0.1 }, 3.2)
  turn(man('head'), 3.2, 10, 0.18)
  tl.to(man('arm-r'), { rotation: -178, scaleY: 0.72, duration: 0.18, ease: 'power2.out' }, 3.2)
  tl.to(man('arm-r'), { rotation: -171, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 3.4)
  swap(man('face-alt-2'), man('face-alt-3'), 3.38, 0.1)
  tl.to(man('arm-r'), { rotation: -40, scaleY: 1, duration: 0.2 }, 3.66)

  /* ---- 3.1–5.0 · THE LAUGH: a stifled giggle, then she gives in; the white ink ---- */
  // a giggle behind her hand, shoulders shaking
  tl.to(p('m-arm-r'), { rotation: 129, scaleY: 0.72, duration: 0.2, ease: 'power2.out' }, 3.12)
  swap(p('m-calm'), p('m-giggle'), 3.2, 0.1)
  tl.to(p('m-pose'), { y: -3, duration: 0.06, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 3.28)
  tl.to(p('m-head'), { rotation: 4, duration: 0.18 }, 3.25)

  // she gives in: hand down, head thrown back, laughing out loud
  tl.to(p('m-arm-r'), { rotation: 34, scaleY: 1, duration: 0.22 }, 3.68)
  turn(p('m-arm-l'), 3.68, 62, 0.28, 'back.out(1.6)')
  swap(p('m-giggle'), p('m-laugh'), 3.7, 0.1)
  tl.to(p('m-head'), { rotation: -10, y: -5, duration: 0.22, ease: 'back.out(2)' }, 3.7)
  tl.to(p('m-head'), { rotation: -7.5, duration: 0.1, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 3.94)
  tl.to(p('m-pose'), { y: -5, duration: 0.1, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 3.94)
  ripple(p('laugh'), 3.74, { stagger: 0.1, dur: 0.55, grow: 3 })
  ripple(p('laugh-2'), 3.9, { stagger: 0.1, dur: 0.55, grow: 3 })
  ripple(p('laugh-3'), 4.3, { stagger: 0.1, dur: 0.55, grow: 3 })

  // her snakes relax: they droop and settle, then soften into white hair; two locks taper into
  // pen tips, and from them lines of white ink write across the sky, a bright nib at each tip
  snakes.forEach((_, i) => {
    tl.to(p(`snake-${i}`), { rotation: -34, scale: 0.9, duration: 0.2, ease: 'power2.inOut' }, 3.7)
    turn(p(`snake-head-${i}`), 3.7, 0, 0.15)
  })
  swap(p('m-green'), p('m-white'), 3.78, 0.25)
  const writes = [
    [3.9, 1.15],
    [4.02, 0.85],
  ]
  ribbons.forEach((r, i) => {
    const [at, dur] = writes[i]! as [number, number]
    const nib = p(`nib-${i}`)
    draw(p(`ink-reveal-${i}`), at, dur)
    tl.set(nib, { x: r.pts[0]![0], y: r.pts[0]![1] }, 0)
    tl.to(nib, { opacity: 1, duration: 0.08 }, at + 0.04)
    tl.to(nib, { keyframes: nibFrames(r.pts, dur) }, at)
    tl.to(nib, { opacity: 0, scale: 0.4, duration: 0.18 }, at + dur - 0.04)
    r.drops.forEach((_, k) =>
      tl.from(p(`drop-${i}-${k}`), { scale: 0, opacity: 0, duration: 0.25, ease: 'back.out(2.5)' }, at + dur - 0.12 + k * 0.06)
    )
  })

  // the monster in the shield cracks and fades
  draw(`${p('cracks')} path`, 4.12, 0.18)
  tl.to(p('monster'), { opacity: 0, duration: 0.35 }, 4.26)

  // he rubs the back of his head, sheepish... then laughs along with her
  tl.to(man('arm-r'), { rotation: -186, scaleY: 0.84, duration: 0.26, ease: 'back.out(1.4)' }, 3.86)
  tl.to(man('arm-r'), { rotation: -176, duration: 0.07, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 4.12)
  turn(man('head'), 3.86, 2, 0.26)
  tl.to(man('arm-r'), { rotation: -30, scaleY: 1, duration: 0.25 }, 4.42)
  tl.to(eyes, { scaleY: 0.35, duration: 0.08 }, 4.46)
  turn(man('head'), 4.46, -5, 0.2)
  tl.to(man('pose'), { y: -5, duration: 0.09, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 4.5)

  // the ink reaches the stone hero: the stone cracks, colour flows back from head to toe,
  // and he stretches and rubs his stiff neck
  draw(`${p('stone-cracks')} path`, 4.12, 0.25)
  tl.to(p('stone-wipe'), { attr: { y: 760 }, duration: 0.4, ease: 'power1.in' }, 4.3)
  swap(p('hero-live', 'face'), p('hero-live', 'face-alt'), 4.5, 0.1)
  turn(p('hero', 'arm-l'), 4.66, 168, 0.2, 'power2.out')
  turn(p('hero', 'arm-r'), 4.66, -168, 0.2, 'power2.out')
  turn(p('hero', 'arm-l'), 4.88, 18, 0.2)
  tl.to(p('hero', 'arm-r'), { rotation: -178, scaleY: 0.75, duration: 0.18 }, 4.88)
  turn(p('hero', 'head'), 4.88, -12, 0.18)
  tl.to(p('hero', 'arm-r'), { rotation: -170, duration: 0.07, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 5.06)
}
</script>
