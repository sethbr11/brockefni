<!--
  The Island of Doctor Moreau (Wells, 1896) — "The Sayers of the Law". In a dim hut of lava and
  wattled rods in the ravine, the Beast Folk squat in a row and chant the Law, swaying from side to
  side and lifting their hands together, the grey Sayer of the Law leading from the shadows at the
  back. Prendick, in his borrowed white ducks among them, first glances nervously along the row,
  then starts swaying too so as not to stand out. Daylight comes in only through the low doorway.
-->
<template>
  <SceneStage :build="build">
    <!-- the ravine, seen through the doorway -->
    <rect class="cp-day" width="1600" height="900" :fill="c('sky')" />
    <rect class="cp-night" width="1600" height="900" :fill="c('night-2')" />
    <path
      d="M 0 360 C 60 300 140 320 200 280 C 240 250 280 270 320 260 L 320 900 L 0 900 Z"
      :fill="c('near')"
    />
    <path
      d="M 0 520 C 80 480 180 500 320 470 L 320 900 L 0 900 Z"
      :fill="c('mid')"
    />

    <!-- the hut: lava footing, wattled walls, a roof of rods -->
    <path
      :d="hutShell"
      :fill="c('wood-2')"
      fill-rule="evenodd"
    />
    <g :stroke="c('wood')" stroke-width="7" opacity="0.55">
      <path v-for="x in wattles" :key="x" :d="`M ${x} 150 L ${x} 520`" />
    </g>
    <path
      d="M 300 210 C 600 196 1000 196 1600 214 M 300 290 C 600 278 1000 278 1600 292 M 300 370 C 600 360 1000 360 1600 372 M 300 450 C 600 442 1000 442 1600 452"
      fill="none"
      :stroke="c('wood-3')"
      stroke-width="6"
      opacity="0.35"
    />
    <!-- lava stones along the foot of the wall -->
    <g :fill="c('stone-2')">
      <path
        v-for="(s, i) in lava"
        :key="i"
        :d="`M ${s[0] - s[1]} 552 C ${s[0] - s[1]} ${552 - s[2] * 1.6} ${s[0] + s[1]} ${552 - s[2] * 1.6} ${s[0] + s[1]} 552 Z`"
      />
    </g>
    <!-- roof rods slanting down from the ridge -->
    <path d="M 0 0 L 1600 0 L 1600 150 C 1100 130 600 130 260 160 L 0 170 Z" :fill="c('wood-2')" />
    <g :stroke="c('wood')" stroke-width="8" stroke-linecap="round" opacity="0.6">
      <path v-for="x in rods" :key="x" :d="`M ${x} 0 L ${x - 60} 150`" />
    </g>
    <!-- the doorway's rough frame -->
    <path
      d="M 96 600 C 90 460 100 300 170 250 C 220 230 270 250 300 300 C 320 380 320 500 316 600"
      fill="none"
      :stroke="c('wood-2')"
      stroke-width="26"
      stroke-linecap="round"
    />
    <!-- earth floor -->
    <path d="M 0 600 C 400 560 1000 540 1600 540 L 1600 900 L 0 900 Z" :fill="c('ground')" />
    <!-- the gloom inside, lifted by daylight from the door -->
    <path :d="hutShell + ' M 0 600 C 400 560 1000 540 1600 540 L 1600 900 L 0 900 Z'" :fill="c('ink')" opacity="0.38" />
    <path
      class="cp-day"
      d="M 110 600 L 316 600 L 980 900 L 160 900 Z"
      :fill="c('glow')"
      opacity="0.18"
    />

    <!-- the Sayer of the Law, grey and shaggy, in the shadows at the back -->
    <KitPlace part="sayer" :x="1290" :y="548" :scale="0.92">
      <Figure
        part="sayer-fig"
        body="tunic"
        seated
        robe="stone-2"
        legs="stone"
        skin="stone-3"
        skin2="stone"
        hair="long"
        hair-color="stone"
        beard="long"
        beard-color="stone"
        :arm-l="40"
        :arm-r="-40"
        mood="stern"
      />
      <path d="M -30 -228 C -10 -236 10 -236 30 -228" fill="none" :stroke="c('stone')" stroke-width="12" stroke-linecap="round" />
    </KitPlace>
    <rect x="1120" y="230" width="420" height="330" :fill="c('ink')" opacity="0.22" />

    <!-- the row: Dog-man, Ape-man, Prendick, Swine-man -->
    <KitPlace part="dog" :x="430" :y="624" :scale="0.96">
      <Figure
        part="dog-fig"
        body="tunic"
        seated
        robe="cloth-c"
        legs="wood-2"
        skin="wood-3"
        skin2="wood"
        hair="short"
        hair-color="wood-2"
        :arm-l="25"
        :arm-r="-25"
        :look="0.4"
        mood="neutral"
      />
      <!-- long hanging ears and a dark muzzle -->
      <ellipse cx="-62" cy="-198" rx="16" ry="42" :fill="c('wood-2')" transform="rotate(16 -62 -198)" />
      <ellipse cx="62" cy="-198" rx="16" ry="42" :fill="c('wood-2')" transform="rotate(-16 62 -198)" />
      <ellipse cx="0" cy="-170" rx="26" ry="18" :fill="c('wood')" />
      <ellipse cx="0" cy="-180" rx="10" ry="7" :fill="c('ink')" />
    </KitPlace>

    <KitPlace part="ape" :x="650" :y="624" :scale="0.96">
      <Figure
        part="ape-fig"
        body="tunic"
        seated
        robe="stone"
        legs="wood-2"
        skin="skin-2"
        hair="long"
        hair-color="hair"
        :arm-l="25"
        :arm-r="-25"
        :look="0.5"
        mood="neutral"
      />
      <!-- heavy brow and a pale, protruding muzzle -->
      <path d="M -44 -218 C -20 -230 20 -230 44 -218" fill="none" :stroke="c('hair')" stroke-width="12" stroke-linecap="round" />
      <ellipse cx="0" cy="-168" rx="28" ry="18" :fill="c('skin')" />
      <path d="M -8 -176 L -4 -172 M 8 -176 L 4 -172" :stroke="c('ink')" stroke-width="4" stroke-linecap="round" />
    </KitPlace>

    <KitPlace part="prendick" :x="870" :y="624" :scale="0.96">
      <Figure
        part="prendick-fig"
        body="coat"
        seated
        robe="cloth-c"
        legs="cloth-c"
        shirt="highlight"
        trim="cloth-c"
        hair="short"
        hair-color="hair"
        :arm-l="25"
        :arm-r="-25"
        mood="alarmed"
      />
    </KitPlace>

    <KitPlace part="swine" :x="1090" :y="624" :scale="0.96">
      <Figure
        part="swine-fig"
        body="tunic"
        seated
        robe="stone-2"
        legs="wood-2"
        skin="pink"
        skin2="skin-2"
        hair="short"
        hair-color="skin-2"
        :arm-l="25"
        :arm-r="-25"
        :look="-0.4"
        mood="neutral"
      />
      <!-- small pricked ears and a round snout -->
      <path d="M -50 -236 L -58 -272 L -26 -252 Z" :fill="c('skin-2')" />
      <path d="M 50 -236 L 58 -272 L 26 -252 Z" :fill="c('skin-2')" />
      <ellipse cx="0" cy="-176" rx="22" ry="15" :fill="c('skin-2')" />
      <ellipse cx="-7" cy="-176" rx="4" ry="5" :fill="c('ink')" opacity="0.6" />
      <ellipse cx="7" cy="-176" rx="4" ry="5" :fill="c('ink')" opacity="0.6" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the hut's walls, with the doorway cut out of the left */
const hutShell =
  'M 0 0 L 1600 0 L 1600 560 L 0 620 Z M 96 600 C 90 460 100 300 170 250 C 220 230 270 250 300 300 C 320 380 320 500 316 600 Z'
const wattles = Array.from({ length: 30 }, (_, i) => 340 + i * 44)
const rods = Array.from({ length: 34 }, (_, i) => 30 + i * 50)
const lava = [
  [360, 26, 22],
  [420, 34, 30],
  [500, 24, 20],
  [580, 30, 26],
  [660, 36, 30],
  [760, 28, 22],
  [840, 32, 28],
  [940, 26, 20],
  [1020, 34, 28],
  [1120, 28, 24],
  [1220, 36, 30],
  [1320, 26, 22],
  [1420, 32, 26],
  [1520, 30, 24],
]

function build({ tl, p, establish, blink }: SceneApi) {
  establish()

  const beasts = ['dog', 'ape', 'swine']
  const beats = [0.35, 0.9, 1.45, 2.0]

  // the Sayer leads: the chant, the sway, the hands lifted together
  beats.forEach((t, k) => {
    const side = k % 2 ? 5 : -5
    const last = k === beats.length - 1
    const swayers = k >= 2 ? [...beasts, 'prendick', 'sayer'] : [...beasts, 'sayer']
    swayers.forEach((who) => {
      const amt = who === 'prendick' && k === 2 ? side * 0.6 : side
      tl.to(p(who), { rotation: amt, duration: 0.5, ease: 'sine.inOut' }, t)
      tl.to(p(`${who}-fig`, 'arm-l'), { rotation: 155, duration: 0.24, ease: 'power2.out' }, t)
      tl.to(p(`${who}-fig`, 'arm-r'), { rotation: -155, duration: 0.24, ease: 'power2.out' }, t)
      if (!last) {
        tl.to(p(`${who}-fig`, 'arm-l'), { rotation: 25, duration: 0.24, ease: 'power2.in' }, t + 0.27)
        tl.to(p(`${who}-fig`, 'arm-r'), { rotation: -25, duration: 0.24, ease: 'power2.in' }, t + 0.27)
      }
    })
  })

  // Prendick glances along the row, then joins in so as not to stand out
  tl.to(p('prendick-fig', 'eyes'), { x: -10, duration: 0.15 }, 0.45)
  tl.to(p('prendick-fig', 'eyes'), { x: 10, duration: 0.2 }, 0.85)
  blink('prendick-fig', 1.2)
  tl.to(p('prendick-fig', 'eyes'), { x: 0, duration: 0.15 }, 1.35)
}
</script>
