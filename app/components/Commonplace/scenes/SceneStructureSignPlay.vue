<!--
  Derrida, "Structure, Sign, and Play in the Discourse of the Human Sciences" — a 1960s gallery
  with a Calder-style mobile hung from a single central hook. A hand lifts the hook away. The
  mobile dips, but it does not fall: its pieces keep circling and balancing one another, and the
  hook itself drifts in to join the ring. Structure without a centre, and the play that goes on.
-->
<template>
  <SceneStage :build="build">
    <!-- the gallery: white walls, a ceiling line and a polished floor -->
    <rect width="1600" height="900" :fill="c('paper')" />
    <rect width="1600" height="900" :fill="c('ink')" opacity="0.03" />
    <rect width="1600" height="30" :fill="c('stone-3')" />
    <rect y="30" width="1600" height="8" :fill="c('ink')" opacity="0.08" />
    <rect y="738" width="1600" height="16" :fill="c('stone-2')" />
    <rect y="754" width="1600" height="146" :fill="c('wood-2')" />
    <path d="M 0 806 L 1600 806 M 0 858 L 1600 858" :stroke="c('ink')" stroke-width="4" opacity="0.18" />
    <ellipse cx="800" cy="790" rx="420" ry="26" :fill="c('ink')" opacity="0.1" />

    <!-- abstract canvases on the walls: blocks of colour, nothing written -->
    <g v-for="(f, i) in frames" :key="i" :transform="`translate(${f.x} ${f.y})`">
      <rect x="-6" y="-6" :width="f.w + 12" :height="f.h + 12" :fill="c('ink')" />
      <rect :width="f.w" :height="f.h" :fill="c(f.bg)" />
      <circle :cx="f.w * 0.35" :cy="f.h * 0.4" :r="f.w * 0.2" :fill="c(f.a)" />
      <rect :x="f.w * 0.5" :y="f.h * 0.5" :width="f.w * 0.38" :height="f.h * 0.32" :fill="c(f.b)" />
      <path :d="`M 0 ${f.h * 0.88} L ${f.w} ${f.h * 0.7} L ${f.w} ${f.h} L 0 ${f.h} Z`" :fill="c(f.c)" />
    </g>

    <!-- the ceiling wire, ending in a small loop, and the S-hook that carries the mobile -->
    <path data-part="ceiling-wire" d="M 800 30 L 800 108" :stroke="c('metal')" stroke-width="4" />
    <ellipse cx="800" cy="116" rx="10" ry="12" fill="none" :stroke="c('metal')" stroke-width="4" />
    <path data-part="mobile-wire" d="M 800 198 L 800 330" :stroke="c('metal')" stroke-width="4" />

    <!-- the mobile: a ring of arms turning about its middle, each piece hanging upright from its arm -->
    <KitPlace part="ring" :x="800" :y="hubY">
      <g data-part="spokes">
        <path
          v-for="s in slots"
          :key="s.k"
          :data-part="s.shape === 'hook' ? 'spoke-hook' : undefined"
          :d="`M 0 0 L ${s.x} ${s.y}`"
          :stroke="c('ink')"
          stroke-width="4"
          stroke-linecap="round"
        />
        <circle r="9" :fill="c('ink')" />
      </g>
      <KitPlace
        v-for="s in slots"
        :key="`p${s.k}`"
        :part="`pc-${s.k}`"
        :x="s.x"
        :y="s.y"
      >
        <path d="M 0 0 L 0 34" :stroke="c('ink')" stroke-width="3" />
        <g :transform="`translate(0 ${s.drop})`">
          <!-- red disc -->
          <circle v-if="s.shape === 'disc'" r="36" :fill="c(s.col)" />
          <!-- blue leaf -->
          <path v-else-if="s.shape === 'leaf'" d="M 0 -4 Q 44 8 38 52 Q -4 56 -30 20 Q -30 -2 0 -4 Z" :fill="c(s.col)" />
          <!-- yellow crescent -->
          <path v-else-if="s.shape === 'moon'" d="M -26 0 Q 0 60 28 4 Q 2 30 -26 0 Z" :fill="c(s.col)" />
          <!-- black kidney -->
          <path v-else-if="s.shape === 'kidney'" d="M -34 8 Q -34 -8 -10 -6 Q 8 4 22 -8 Q 44 -6 36 20 Q 18 42 -10 36 Q -34 30 -34 8 Z" :fill="c(s.col)" />
          <!-- green fan -->
          <path v-else-if="s.shape === 'fan'" d="M 0 0 L 38 14 Q 44 40 8 54 Q -34 52 -38 14 Z" :fill="c(s.col)" />
          <!-- the hook that joins the ring -->
          <g v-else data-part="hook-in" opacity="0" transform="scale(1.5)">
            <path d="M -10 -16 Q -10 -30 0 -30 Q 10 -30 10 -18 Q 10 -8 0 0 Q -10 8 -10 20 Q -10 34 0 34 Q 10 34 10 22" fill="none" :stroke="c('gold')" stroke-width="7" stroke-linecap="round" transform="translate(0 28)" />
          </g>
        </g>
      </KitPlace>
    </KitPlace>

    <!-- the S-hook (the hand takes it) -->
    <KitPlace part="hook" :x="800" :y="150" :scale="1.5">
      <path d="M -10 -16 Q -10 -30 0 -30 Q 10 -30 10 -18 Q 10 -8 0 0 Q -10 8 -10 20 Q -10 34 0 34 Q 10 34 10 22" fill="none" :stroke="c('gold')" stroke-width="7" stroke-linecap="round" />
    </KitPlace>

    <!-- visitors looking up at it -->
    <Figure
      part="visitor-a"
      :x="340"
      :y="800"
      body="suit"
      robe="cloth-b"
      trim="highlight"
      legs="ink"
      hair="short"
      hair-color="hair"
      :look="0.7"
      :tilt="-6"
      mood="neutral"
      mood-to="happy"
    />
    <Figure
      part="visitor-b"
      :x="1280"
      :y="800"
      body="dress"
      robe="cloth-a"
      skirt="cloth-a"
      trim="ink"
      hair="long"
      hair-color="hair"
      :look="-0.7"
      :tilt="6"
      mood="neutral"
      mood-to="happy"
    />

    <!-- a bench beside the second visitor -->
    <rect x="1370" y="700" width="170" height="16" rx="4" :fill="c('wood')" />
    <rect x="1385" y="716" width="9" height="42" :fill="c('ink')" />
    <rect x="1516" y="716" width="9" height="42" :fill="c('ink')" />

    <!-- the hand from above, a white cuff and a dark sleeve; the fingertips meet at the hook -->
    <KitPlace part="hand" :x="800" :y="-120" :scale="1.5">
      <rect x="-27" y="-420" width="54" height="360" rx="6" :fill="c('ink')" />
      <rect x="-30" y="-64" width="60" height="22" rx="4" :fill="c('highlight')" />
      <rect x="-23" y="-44" width="46" height="62" rx="18" :fill="c('skin')" />
      <rect x="-22" y="6" width="17" height="48" rx="8" :fill="c('skin')" />
      <path d="M 14 -18 Q 26 20 4 50" fill="none" :stroke="c('skin')" stroke-width="15" stroke-linecap="round" />
      <rect x="-23" y="-44" width="46" height="18" rx="8" :fill="c('skin-2')" opacity="0.35" />
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'
import { gsap } from 'gsap'

defineProps<{ period: string; title: string; initial?: string }>()

const hubY = 350
const R = 165
const START = 30
const shapes = [
  { shape: 'disc', col: 'cloth-a', drop: 40 },
  { shape: 'leaf', col: 'cloth-b', drop: 34 },
  { shape: 'moon', col: 'gold', drop: 34 },
  { shape: 'kidney', col: 'ink', drop: 34 },
  { shape: 'fan', col: 'green-3', drop: 34 },
  { shape: 'hook', col: 'gold', drop: 0 },
]
/** where each piece hangs, in the ring's frame (ring starts turned START degrees) */
const slots = shapes.map((s, k) => {
  const a = ((k * 60 + START) * Math.PI) / 180
  return { k, ...s, x: Math.round(R * Math.sin(a)), y: Math.round(-R * Math.cos(a)) }
})

const frames = [
  { x: 130, y: 190, w: 250, h: 190, bg: 'sky-2', a: 'cloth-a', b: 'ink', c: 'gold' },
  { x: 470, y: 140, w: 150, h: 200, bg: 'cloth-c', a: 'cloth-b', b: 'cloth-a', c: 'ink' },
  { x: 1000, y: 140, w: 150, h: 200, bg: 'pink', a: 'green-3', b: 'cloth-b', c: 'ink' },
  { x: 1220, y: 190, w: 270, h: 190, bg: 'gold', a: 'ink', b: 'cloth-d', c: 'cloth-a' },
]

function build({ tl, p, establish, bob }: SceneApi) {
  establish()

  // the ring starts still, then quivers slightly as the hand arrives
  tl.set(p('hook-in'), { opacity: 0 }, 0)
  tl.set(p('spoke-hook'), { opacity: 0 }, 0)
  tl.to(p('visitor-a', 'head'), { rotation: -12, duration: 0.5, ease: 'sine.inOut' }, 0.2)
  tl.to(p('visitor-b', 'head'), { rotation: 12, duration: 0.5, ease: 'sine.inOut' }, 0.2)

  // the hand comes down and takes the hook (pinching it at y 150)
  tl.fromTo(p('hand'), { y: -300 }, { y: 150, duration: 0.6, ease: 'power2.out' }, 0.35)

  // it lifts the hook out of the ceiling loop, up and to the side
  tl.to(p('hook'), { y: 100, duration: 0.3, ease: 'power1.inOut' }, 1.0)
  tl.to(p('hand'), { y: 100, duration: 0.3, ease: 'power1.inOut' }, 1.0)
  tl.to(p('hook'), { x: 880, y: 70, duration: 0.3, ease: 'power1.inOut' }, 1.3)
  tl.to(p('hand'), { x: 880, y: 70, duration: 0.3, ease: 'power1.inOut' }, 1.3)
  tl.to(p('mobile-wire'), { opacity: 0, duration: 0.2 }, 1.1)

  // the mobile dips as though it must fall ... and doesn't
  tl.to(p('ring'), { y: hubY + 26, duration: 0.18, ease: 'power2.out' }, 1.15)
  tl.to(p('ring'), { y: hubY, duration: 0.55, ease: 'elastic.out(1, 0.45)' }, 1.33)
  tl.to(p('visitor-a', 'eyes'), { y: -8, duration: 0.2 }, 1.1)
  tl.to(p('visitor-b', 'eyes'), { y: -8, duration: 0.2 }, 1.1)

  // the pieces circle: the ring turns, each piece stays upright
  const TURN = 330
  const T0 = 1.3
  const DUR = 1.5
  tl.to(p('ring'), { rotation: TURN, duration: DUR, ease: 'power1.out' }, T0)
  slots.forEach((s) => {
    tl.to(p(`pc-${s.k}`), { rotation: -TURN, duration: DUR, ease: 'power1.out' }, T0)
  })

  // the hand lets go and leaves; the hook drifts in to take its place on the ring
  tl.to(p('hand'), { y: -320, duration: 0.35, ease: 'power2.in' }, 1.7)
  const slot = slots.find((s) => s.shape === 'hook')!
  const Ta = 2.25
  const ease = gsap.parseEase('power1.out')
  const rotAt = TURN * ease(Math.min(1, (Ta - T0) / DUR))
  const th = ((rotAt + 0) * Math.PI) / 180
  // slot position in the stage at Ta (the ring's frame already holds START in the slot coordinates)
  const sx = 800 + slot.x * Math.cos(th) - slot.y * Math.sin(th)
  const sy = hubY + slot.x * Math.sin(th) + slot.y * Math.cos(th) + 42
  tl.to(p('hook'), { x: sx, y: sy, duration: Ta - 1.7, ease: 'power2.inOut' }, 1.7)
  tl.set(p('hook'), { opacity: 0 }, Ta)
  tl.set(p('hook-in'), { opacity: 1 }, Ta)
  tl.to(p('spoke-hook'), { opacity: 1, duration: 0.2 }, Ta - 0.3)
  tl.to(p('visitor-a', 'face'), { opacity: 0, duration: 0.15 }, 2.0)
  tl.to(p('visitor-a', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.0)
  tl.to(p('visitor-b', 'face'), { opacity: 0, duration: 0.15 }, 2.1)
  tl.to(p('visitor-b', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.1)
  void bob
}
</script>
