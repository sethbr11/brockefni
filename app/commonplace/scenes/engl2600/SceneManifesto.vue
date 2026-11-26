<!--
  Marx & Engels, Manifesto of the Communist Party — the displacement of rural life by industrial
  capitalism and the splitting of society into two camps. A rural worker in a tunic and brim hat
  stands beside a farmhouse and trees on a hillside. As a brick factory rises and the rural scene
  completely disappears, he lifts his brim hat off with one hand, swings it behind his back where
  it vanishes, and pulls out a factory cap from behind his back to put on as his tunic gives way
  to a factory coat. Two more workers join him on the paved floor while a top-hatted bourgeois
  figure walks in from the right on the same ground.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="hills" time="day" :celestial="[220, 140]" />

    <!-- busy cityscape replacing the green hills as industrialization takes over -->
    <KitPlace part="city-bg" :x="0" :y="0" style="filter: brightness(0.84)">
      <Backdrop variant="city" time="day" :celestial="[220, 140]" />
    </KitPlace>

    <!-- smog clouds replacing the white clouds and dimming the sun -->
    <KitPlace part="smog" :x="0" :y="0">
      <g :fill="c('stone-3')" opacity="0.5">
        <ellipse cx="240" cy="148" rx="125" ry="44" />
        <ellipse cx="320" cy="132" rx="95" ry="38" />
        <ellipse cx="165" cy="162" rx="85" ry="32" />
        <ellipse cx="640" cy="120" rx="135" ry="42" />
        <ellipse cx="730" cy="108" rx="95" ry="34" />
        <ellipse cx="1160" cy="145" rx="130" ry="40" />
        <ellipse cx="1260" cy="160" rx="90" ry="30" />
      </g>
      <g :fill="c('stone-2')" opacity="0.45">
        <ellipse cx="275" cy="165" rx="105" ry="34" />
        <ellipse cx="920" cy="130" rx="115" ry="36" />
        <ellipse cx="1380" cy="128" rx="110" ry="35" />
      </g>
    </KitPlace>

    <!-- quiet rural hillside: meadow, farmhouse, trees -->
    <KitPlace part="rural" :x="0" :y="0">
      <Meadow :y="700" :depth="200" grass="short" :seed="7" />
      <Farmhouse kind="house" :x="420" :y="708" :scale="0.88" />
      <Tree kind="round" :x="200" :y="712" :scale="0.78" leaves="green-4" />
      <Tree kind="round" :x="640" :y="712" :scale="0.68" leaves="green-3" />
    </KitPlace>

    <!-- industrial skyline rising behind the hillside -->
    <KitPlace part="factory" :x="0" :y="0">
      <!-- smokestacks -->
      <rect x="760" y="160" width="38" height="320" :fill="c('brick-2')" />
      <rect x="754" y="152" width="50" height="14" :fill="c('stone-3')" />
      <rect x="940" y="200" width="34" height="280" :fill="c('brick-2')" />
      <rect x="935" y="192" width="44" height="12" :fill="c('stone-3')" />
      <!-- smoke plumes -->
      <g data-part="smoke" :fill="c('stone-2')" opacity="0.55">
        <circle cx="788" cy="128" r="24" />
        <circle cx="820" cy="108" r="32" />
        <circle cx="862" cy="96" r="28" />
        <circle cx="964" cy="168" r="20" />
        <circle cx="994" cy="148" r="26" />
      </g>
      <!-- sawtooth factory roof and brick hall -->
      <path
        d="M 520 420 L 620 355 L 620 420 L 740 355 L 740 420 L 860 355 L 860 420 L 980 355 L 980 420 L 1120 355 L 1120 420 L 1120 704 L 520 704 Z"
        :fill="c('brick')"
      />
      <path
        d="M 520 420 L 620 355 L 620 420 L 740 355 L 740 420 L 860 355 L 860 420 L 980 355 L 980 420 L 1120 355 L 1120 420 Z"
        :fill="c('metal-2')"
      />
      <!-- factory windows -->
      <g v-for="wx in [560, 660, 760, 860, 960, 1050]" :key="wx">
        <rect :x="wx" y="458" width="44" height="72" rx="4" :fill="c('night-2')" />
        <rect
          class="cp-night"
          :x="wx"
          y="458"
          width="44"
          height="72"
          rx="4"
          :fill="c('glow')"
          opacity="0.7"
        />
      </g>
    </KitPlace>

    <!-- paved factory floor -->
    <KitPlace part="pavement" :x="0" :y="0">
      <rect x="0" y="694" width="1600" height="14" :fill="c('stone-3')" />
      <rect x="0" y="708" width="1600" height="192" :fill="c('stone-2')" />
    </KitPlace>

    <!-- central worker + hats, shifted down onto the lower factory floor as the scene transforms -->
    <KitPlace part="worker-shift" :x="0" :y="0">
      <!-- hats passing behind his torso (brim/cap centered at origin via translate(0 115)) -->
      <KitPlace part="rural-hat-back" :x="400" :y="606" :scale="0.9">
        <g transform="translate(0 115)">
          <FigureHeadwear hat="brim" hat-color="gold-2" />
        </g>
      </KitPlace>
      <KitPlace part="factory-hat-back" :x="375" :y="608" :scale="0.9">
        <g transform="translate(0 115)">
          <FigureHeadwear hat="cap" hat-color="stone-3" />
        </g>
      </KitPlace>

      <!-- rural worker (tunic), crossfades into worker-2 (coat) as the factory arrives -->
      <Figure
        part="farmer"
        :x="380"
        :y="702"
        :scale="0.9"
        body="tunic"
        robe="wood-2"
        belt="wood-3"
        legs="wood-3"
        hair="short"
        hair-color="hair"
        beard
        beard-color="hair"
        hat="none"
        mood="neutral"
      >
        <template #held-r>
          <g data-part="hand-rural-hat" transform="rotate(145) translate(0 115)">
            <FigureHeadwear hat="brim" hat-color="gold-2" />
          </g>
          <g data-part="hand-factory-hat-f" transform="rotate(145) translate(0 115)">
            <FigureHeadwear hat="cap" hat-color="stone-3" />
          </g>
        </template>
      </Figure>

      <Figure
        part="worker-2"
        :x="380"
        :y="702"
        :scale="0.9"
        body="coat"
        robe="wood-3"
        legs="ink"
        trim="wood"
        hair="short"
        hair-color="hair"
        beard
        beard-color="hair"
        hat="none"
        :look="1"
        mood="stern"
      >
        <template #held-r>
          <g data-part="hand-rural-hat-w" transform="rotate(145) translate(0 115)">
            <FigureHeadwear hat="brim" hat-color="gold-2" />
          </g>
          <g data-part="hand-factory-hat" transform="rotate(145) translate(0 115)">
            <FigureHeadwear hat="cap" hat-color="stone-3" />
          </g>
        </template>
      </Figure>

      <!-- hats resting on his head (before removal and after placement) -->
      <KitPlace part="rural-hat" :x="380" :y="522" :scale="0.9">
        <FigureHeadwear hat="brim" hat-color="gold-2" />
      </KitPlace>
      <KitPlace part="factory-hat" :x="380" :y="522" :scale="0.9">
        <FigureHeadwear hat="cap" hat-color="stone-3" />
      </KitPlace>
    </KitPlace>

    <!-- proletariat: other workers joining on the lower factory floor (y = 778) -->
    <Figure
      part="worker-1"
      :x="230"
      :y="778"
      :scale="0.88"
      body="coat"
      robe="cloth-c"
      legs="wood-3"
      trim="wood-2"
      hair="short"
      hair-color="hair"
      hat="cap"
      hat-color="wood-2"
      :look="1"
      mood="stern"
    />
    <Figure
      part="worker-3"
      :x="530"
      :y="778"
      :scale="0.87"
      body="coat"
      robe="cloth-b"
      legs="wood-3"
      trim="stone"
      hair="short"
      hair-color="hair"
      hat="cap"
      hat-color="wood-2"
      :look="1"
      mood="stern"
    />

    <!-- bourgeoisie: top-hatted figure walking in on the same ground -->
    <Figure
      part="owner"
      :x="1220"
      :y="702"
      :scale="0.92"
      body="suit"
      robe="ink"
      legs="stone-3"
      trim="gold"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      hat="top-hat"
      hat-color="ink"
      :look="-1"
      mood="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Farmhouse,  Figure,  KitPlace,  Meadow,  SceneStage,  Tree,  c,
  type SceneApi,
} from '../kit'
import FigureHeadwear from '../kit/figure/FigureHeadwear.vue'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, turn }: SceneApi) {
  establish()
  tl.set(p('city-bg'), { opacity: 0 }, 0)
  tl.set(p('city-bg', 'clouds'), { opacity: 0 }, 0)
  tl.set(p('smog'), { x: 40, opacity: 0 }, 0)
  tl.set(p('factory'), { y: 180, opacity: 0 }, 0)
  tl.set(p('smoke'), { y: 24, opacity: 0 }, 0)
  tl.set(p('pavement'), { opacity: 0 }, 0)
  tl.set(p('hand-rural-hat'), { opacity: 0 }, 0)
  tl.set(p('hand-rural-hat-w'), { opacity: 0 }, 0)
  tl.set(p('hand-factory-hat'), { opacity: 0 }, 0)
  tl.set(p('hand-factory-hat-f'), { opacity: 0 }, 0)
  tl.set(p('rural-hat-back'), { rotation: 165, opacity: 0 }, 0)
  tl.set(p('factory-hat-back'), { rotation: 170, opacity: 0 }, 0)
  tl.set(p('factory-hat'), { opacity: 0 }, 0)
  tl.set(p('worker-1'), { x: 90, opacity: 0 }, 0)
  tl.set(p('worker-2'), { opacity: 0 }, 0)
  tl.set(p('worker-3'), { x: 640, opacity: 0 }, 0)
  tl.set(p('owner'), { x: 1620, opacity: 0 }, 0)

  // the cityscape, smog, and factory rise behind the hillside; the rural scene disappears and the worker steps down
  tl.to(p('city-bg'), { opacity: 1, duration: 0.9, ease: 'power1.inOut' }, 0.4)
  tl.to(p('clouds'), { opacity: 0, duration: 0.7 }, 0.4)
  tl.to(p('smog'), { x: 0, opacity: 1, duration: 1.1, ease: 'power1.out' }, 0.5)
  tl.to(p('factory'), { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, 0.35)
  tl.to(p('smoke'), { y: 0, opacity: 0.55, duration: 1.0, ease: 'power1.out' }, 0.7)
  tl.to(p('pavement'), { opacity: 1, duration: 0.65 }, 0.65)
  tl.to(p('rural'), { opacity: 0, duration: 0.85, ease: 'power1.inOut' }, 0.45)
  tl.to(p('worker-shift'), { y: 76, duration: 0.85, ease: 'power1.inOut' }, 0.45)

  // right arm choreography: lift to head -> swing behind back -> reach back -> lift to head -> rest
  for (const fig of ['farmer', 'worker-2']) {
    turn(p(fig, 'arm-r'), 0.55, -145, 0.25)
    turn(p(fig, 'arm-r'), 0.82, 22, 0.48)
    turn(p(fig, 'arm-r'), 1.48, -145, 0.42)
    turn(p(fig, 'arm-r'), 1.94, 0, 0.24)
  }

  // take off rural hat: rides the arm down, then tucks behind his torso and disappears
  tl.set(p('rural-hat'), { opacity: 0 }, 0.8)
  tl.set(p('hand-rural-hat'), { opacity: 1 }, 0.8)
  tl.set(p('hand-rural-hat-w'), { opacity: 1 }, 0.8)
  tl.set(p('hand-rural-hat'), { opacity: 0 }, 1.26)
  tl.set(p('hand-rural-hat-w'), { opacity: 0 }, 1.26)
  tl.set(p('rural-hat-back'), { opacity: 1 }, 1.26)
  tl.to(
    p('rural-hat-back'),
    { x: 372, y: 610, rotation: 185, opacity: 0, duration: 0.2, ease: 'power2.in' },
    1.26
  )

  // his tunic changes to a factory coat as he reaches behind his back
  tl.to(p('farmer'), { opacity: 0, duration: 0.38 }, 0.96)
  tl.to(p('worker-2'), { opacity: 1, duration: 0.38 }, 0.96)

  // pull out factory cap from behind his back, swing up onto his head, and settle
  tl.to(
    p('factory-hat-back'),
    { x: 400, y: 606, rotation: 165, opacity: 1, duration: 0.18, ease: 'power1.out' },
    1.34
  )
  tl.set(p('factory-hat-back'), { opacity: 0 }, 1.52)
  tl.set(p('hand-factory-hat'), { opacity: 1 }, 1.52)
  tl.set(p('hand-factory-hat-f'), { opacity: 1 }, 1.52)
  tl.set(p('hand-factory-hat'), { opacity: 0 }, 1.9)
  tl.set(p('hand-factory-hat-f'), { opacity: 0 }, 1.9)
  tl.set(p('factory-hat'), { opacity: 1 }, 1.9)

  // other workers join him on the factory floor, while the bourgeois figure walks in from the right
  tl.to(p('worker-1'), { x: 230, opacity: 1, duration: 0.7, ease: 'power2.out' }, 1.5)
  tl.to(p('worker-3'), { x: 530, opacity: 1, duration: 0.7, ease: 'power2.out' }, 1.6)
  tl.to(p('owner'), { x: 1220, opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.45)
  turn(p('owner', 'arm-r'), 1.9, -30, 0.35)
}
</script>
