<!--
  Althusser, On the Reproduction of Capitalism — interpellation. A Paris street in the 1960s. A
  policeman on the pavement blows his whistle and raises his hand; the rings of sound go out over
  the crowd. One passer-by, walking away, turns right round, and a spotlight falls on them: the
  hail has made them a subject.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="city" time="day" :skyline="false" />

    <!-- a plane tree and a street lamp, as in any Paris street -->
    <Tree kind="round" :x="1450" :y="800" :scale="1.15" leaves="green-4" />
    <Lamp kind="street" :x="130" :y="796" :scale="1.0" />

    <!-- the crowd on the pavement, walking about their business (far to near) -->
    <Figure
      v-for="w in walkers"
      :key="w.part"
      :part="w.part"
      :x="w.x"
      :y="w.y"
      :scale="w.s"
      :flip="w.flip"
      :body="w.body"
      :robe="w.robe"
      :legs="w.legs"
      :skirt="w.skirt"
      :trim="w.trim"
      :hat="w.hat"
      :hat-color="w.robe"
      :skin="w.skin"
      :skin2="w.skin2"
      :hair="w.hair"
      hair-color="hair"
      :look="w.flip ? -0.8 : 0.8"
      mood="neutral"
    />

    <!-- the policeman -->
    <Figure
      part="cop"
      :x="1280"
      :y="790"
      body="coat"
      robe="cloth-b"
      legs="cloth-b"
      trim="highlight"
      hat="kepi"
      hat-color="cloth-b"
      cape="cloth-b"
      hair="short"
      hair-color="hair"
      :look="-0.7"
      :arm-r="-8"
      mood="stern"
    />
    <SoundRings part="whistle" :x="1246" :y="534" :rings="4" :radius="50" :gap="0.55" :direction="-90" :spread="110" color="highlight" :width="9" />

    <!-- the spotlight: dusk over the street, a beam down onto the subject -->
    <rect data-part="dusk" width="1600" height="900" :fill="c('night')" opacity="0" />
    <g data-part="beam" opacity="0">
      <path d="M 540 0 L 640 0 L 710 790 L 470 790 Z" :fill="c('glow')" opacity="0.35" />
      <ellipse cx="590" cy="792" rx="140" ry="26" :fill="c('glow')" opacity="0.5" />
    </g>
    <!-- the one who is hailed: walking away, then turning round -->
    <Figure
      part="subject"
      :x="640"
      :y="790"
      body="suit"
      robe="metal-2"
      legs="metal-2"
      trim="cloth-a"
      hat="fedora"
      hat-color="wood-2"
      skin="skin-3"
      skin2="skin-3-shade"
      hair="short"
      hair-color="ink"
      :look="-0.9"
      mood="neutral"
      mood-to="alarmed"
    />

  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, Lamp, SceneStage, SoundRings, Tree, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

const walkers = [
  { part: 'w1', x: 330, y: 770, s: 0.8, flip: true, body: 'suit', robe: 'cloth-c', legs: 'wood-2', trim: 'cloth-d', hat: 'none', hair: 'short', skin: 'skin-2', skin2: 'skin-2' },
  { part: 'w2', x: 220, y: 782, s: 0.9, flip: true, body: 'dress', robe: 'cloth-a', skirt: 'cloth-a', trim: 'cloth-c', hat: 'none', hair: 'long', skin: 'skin-3', skin2: 'skin-3-shade' },
  { part: 'w3', x: 890, y: 772, s: 0.82, flip: true, body: 'suit', robe: 'ink', legs: 'ink', trim: 'cloth-a', hat: 'bowler', hair: 'short', skin: 'skin-2', skin2: 'skin-2' },
  { part: 'w4', x: 1040, y: 784, s: 0.92, flip: true, body: 'dress', robe: 'cloth-b', skirt: 'cloth-c', trim: 'highlight', hat: 'none', hair: 'long', skin: 'skin-4', skin2: 'skin-4-shade' },
  { part: 'w5', x: 470, y: 762, s: 0.72, flip: true, body: 'dress', robe: 'cloth-d', skirt: 'cloth-d', trim: 'gold', hat: 'none', hair: 'long', skin: 'skin-2', skin2: 'skin-2' },
] as const

function build({ tl, p, establish, turn, ripple }: SceneApi) {
  establish()
  tl.set(p('beam'), { opacity: 0 }, 0)

  // everyone is walking about their business
  for (const w of walkers) {
    const dir = w.flip ? -1 : 1
    tl.to(p(w.part), { x: `+=${dir * 130}`, duration: 2.2, ease: 'none' }, 0)
    tl.to(p(w.part, 'pose'), { y: -9, duration: 0.17, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 0)
  }
  // the subject walks away from the policeman
  tl.to(p('subject'), { x: 590, duration: 1.6, ease: 'none' }, 0)
  tl.to(p('subject', 'pose'), { y: -9, duration: 0.17, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 0)

  // the hail: hand up, whistle blown
  turn(p('cop', 'arm-r'), 0.7, -150, 0.3, 'back.out(1.6)')
  tl.to(p('cop', 'pose'), { rotation: 3, duration: 0.15 }, 0.7)
  ripple(p('whistle'), 1.0, { grow: 3, step: 0.9, dur: 0.6 })

  // the subject stops and turns right round
  tl.to(p('subject', 'pose'), { y: 0, duration: 0.1 }, 1.45)
  tl.to(p('subject'), { scaleX: 0, duration: 0.18, ease: 'power2.in' }, 1.5)
  tl.to(p('subject'), { scaleX: -1, duration: 0.18, ease: 'power2.out' }, 1.68)
  tl.to(p('subject', 'face'), { opacity: 0, duration: 0.12 }, 1.7)
  tl.to(p('subject', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.7)
  tl.to(p('subject', 'eyes'), { x: 0, duration: 0.1 }, 1.7)

  // the light falls on them
  tl.to(p('dusk'), { opacity: 0.4, duration: 0.45 }, 1.85)
  tl.to(p('beam'), { opacity: 1, duration: 0.45 }, 1.9)
}
</script>
