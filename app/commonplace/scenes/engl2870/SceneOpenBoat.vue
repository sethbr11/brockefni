<!--
  The Open Boat (Crane) — four men in a ten-foot dinghy on a grey, slate-coloured sea after the
  wreck, a lighthouse tiny on the far shore. A gull flaps down and settles on the injured
  captain's head; he dares not knock it off for fear of upsetting the boat, and sits frozen while
  the others row, until it lifts away.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="sea" time="day" :celestial="[1300, 150]" />
    <rect width="1600" height="900" :fill="c('stone-2')" opacity="0.28" />

    <!-- the far shore and its lighthouse -->
    <path
      d="M 120 540 C 200 520 360 518 480 528 L 540 540 Z"
      :fill="c('green-4')"
    />
    <g transform="translate(330 524)">
      <path d="M -10 0 L -7 -64 L 7 -64 L 10 0 Z" :fill="c('highlight')" />
      <rect x="-10" y="-74" width="20" height="12" :fill="c('cloth-a')" />
      <path
        d="M -6 -40 L 6 -40 M -7 -20 L 7 -20"
        :stroke="c('cloth-a')"
        stroke-width="5"
      />
    </g>

    <!-- a swell behind the boat -->
    <path data-part="swell-back" :d="swell(650, 90)" :fill="c('water')" />
    <path
      data-part="swell-back"
      :d="crest(650, 90)"
      fill="none"
      :stroke="c('foam')"
      stroke-width="6"
      opacity="0.7"
    />

    <!-- the dinghy rides the swell -->
    <KitPlace part="afloat" :x="760" :y="660" :scale="1.25">
      <Boat part="dinghy" kind="dinghy" hull="wood-3" stripe="cloth-c">
        <template #crew>
          <!-- the captain at the stern, the cook, the correspondent and the oiler at the oars -->
          <Figure
            part="captain"
            :x="-120"
            :y="-24"
            :scale="0.4"
            body="coat"
            robe="ink"
            trim="highlight"
            hat="cap"
            hat-color="ink"
            beard
            hair-color="hair"
            :look="0.4"
            mood="neutral"
            mood-to="alarmed"
          />
          <Figure
            part="cook"
            :x="-50"
            :y="-22"
            :scale="0.42"
            body="coat"
            robe="cloth-c"
            trim="cloth-c"
            hair="bald"
            :look="0.3"
          />
          <Figure
            part="correspondent"
            :x="20"
            :y="-22"
            :scale="0.4"
            body="coat"
            robe="cloth-b"
            shirt="highlight"
            trim="cloth-b"
            hair-color="ink"
            :look="-0.3"
          />
          <Figure
            part="oiler"
            :x="90"
            :y="-22"
            :scale="0.4"
            body="coat"
            robe="stone-2"
            shirt="highlight"
            trim="stone-2"
            hair-color="gold-2"
            :look="-0.3"
          />
          <!-- the gull -->
          <Bird part="gull" kind="gull" :x="-420" :y="-360" :scale="0.6" />
        </template>
      </Boat>
    </KitPlace>

    <!-- the chop at the boat's waterline, the full width of the sea: it rises and falls with the
         boat so the hull always sits down in the water -->
    <path
      data-part="chop"
      :d="`${chop} L 1900 900 L -300 900 Z`"
      :fill="c('water')"
    />
    <path
      data-part="chop"
      :d="chop"
      fill="none"
      :stroke="c('foam')"
      stroke-width="4"
      stroke-dasharray="70 90"
      stroke-linecap="round"
      opacity="0.6"
    />

    <!-- the big swell in front -->
    <path data-part="swell-front" :d="swell(770, 120)" :fill="c('water')" />
    <path
      data-part="swell-front"
      :d="swell(770, 120)"
      :fill="c('ink')"
      opacity="0.12"
    />
    <path
      data-part="swell-front"
      :d="crest(770, 120)"
      fill="none"
      :stroke="c('foam')"
      stroke-width="8"
      opacity="0.8"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Bird,  Boat,  Figure,  KitPlace,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** the crest line of a rolling swell at height y, wave amplitude a (extends past both edges) */
function crest(y: number, a: number) {
  let d = `M -300 ${y}`
  for (let x = -300; x < 1900; x += 400)
    d += ` C ${x + 120} ${y - a} ${x + 200} ${y - a} ${x + 260} ${y - a * 0.4} S ${x + 340} ${y + a * 0.3} ${x + 400} ${y}`
  return d
}
/** small waves along the waterline (y 648 = the hull's waterline at rest) */
const chop = (() => {
  let d = 'M -300 648'
  for (let x = -300; x < 1900; x += 160)
    d += ` C ${x + 40} 638 ${x + 80} 638 ${x + 100} 644 S ${x + 140} 656 ${x + 160} 648`
  return d
})()
const swell = (y: number, a: number) => `${crest(y, a)} L 1900 900 L -300 900 Z`

function build({ tl, p, establish, bob, blink }: SceneApi) {
  establish()

  // the boat pitches and climbs on the swells; the sea rolls under it
  tl.fromTo(
    p('dinghy', 'hull'),
    { rotation: -7 },
    { rotation: 7, duration: 0.65, yoyo: true, repeat: 3, ease: 'sine.inOut' },
    0
  )
  bob(p('afloat'), 0, undefined, 18, 1.3)
  bob(p('chop'), 0, undefined, 18, 1.3)
  tl.to(p('chop'), { x: -120, duration: 2.6, ease: 'none' }, 0)
  tl.to(p('swell-front'), { x: -260, duration: 2.6, ease: 'none' }, 0)
  tl.to(p('swell-back'), { x: 160, duration: 2.6, ease: 'none' }, 0)
  bob(p('swell-front'), 0, undefined, 10, 1.3)

  // the correspondent and the oiler row
  tl.fromTo(
    `${p('dinghy', 'oar-l')}, ${p('dinghy', 'oar-r')}`,
    { rotation: -18 },
    { rotation: 18, duration: 0.4, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    0
  )

  // a gull flaps down out of the grey…
  const wings = `${p('gull')} [data-part^="wing-"]`
  tl.fromTo(
    wings,
    { scaleY: 1 },
    { scaleY: -0.5, duration: 0.14, yoyo: true, repeat: 5 },
    0.1
  )
  tl.to(
    p('gull'),
    { x: -118, y: -176, duration: 0.85, ease: 'power2.out' },
    0.15
  )
  tl.to(wings, { scaleY: 0.5, duration: 0.15 }, 0.95)

  // …and settles on the captain's head; he freezes, eyes rolled up at it
  tl.to(p('captain', 'eyes'), { y: -9, x: -4, duration: 0.2 }, 1.0)
  tl.to(p('captain', 'face'), { opacity: 0, duration: 0.12 }, 1.05)
  tl.to(p('captain', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.05)
  tl.to(
    `${p('cook', 'eyes')}, ${p('correspondent', 'eyes')}`,
    { x: -10, duration: 0.2 },
    1.15
  )
  blink('captain', 1.5)

  // until it lifts away again
  tl.fromTo(
    wings,
    { scaleY: 1 },
    { scaleY: -0.5, duration: 0.12, yoyo: true, repeat: 5 },
    1.85
  )
  tl.to(p('gull'), { x: 260, y: -420, duration: 0.7, ease: 'power2.in' }, 1.9)
  tl.to(p('captain', 'eyes'), { y: 0, x: 0, duration: 0.2 }, 2.1)
}
</script>
