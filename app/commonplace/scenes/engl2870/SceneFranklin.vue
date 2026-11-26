<!--
  Franklin's Autobiography — his own printing house in Philadelphia, c. 1730. In shirtsleeves and
  leather apron, Franklin beats ink onto the type with an ink ball, folds the sheet down,
  runs the carriage in under the platen and hauls on the bar; the carriage rolls back out and the
  sheet comes up printed. Fresh sheets hang drying overhead; the type cases stand by the window.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="parlor"
      time="day"
      wall="paper-2"
      curtain="cloth-c"
      parlor-window="left"
    />

    <!-- printed sheets hung up to dry -->
    <path
      d="M 20 150 Q 800 200 1580 150"
      fill="none"
      :stroke="c('wood-2')"
      stroke-width="4"
    />
    <g
      v-for="(s, i) in drying"
      :key="i"
      :transform="`translate(${s[0]} ${s[1]})`"
    >
      <rect x="-45" y="0" width="90" height="118" :fill="c('paper')" />
      <path
        :d="printLines(-34, 14, 68, 7)"
        :stroke="c('ink')"
        stroke-width="4"
        opacity="0.45"
      />
      <rect x="-6" y="-8" width="12" height="16" :fill="c('wood-3')" />
    </g>

    <!-- type cases on their stand -->
    <g transform="translate(330 0)">
      <path d="M -190 560 L 190 560 L 200 640 L -200 640 Z" :fill="c('wood')" />
      <path :d="caseGrid" :stroke="c('wood-2')" stroke-width="3" />
      <path
        d="M -170 640 L -170 760 M 170 640 L 170 760"
        :stroke="c('wood-2')"
        stroke-width="16"
      />
      <rect x="-190" y="690" width="380" height="16" :fill="c('wood-2')" />
    </g>

    <!-- the press: cheeks, head, screw, platen -->
    <g :fill="c('wood-2')">
      <rect x="790" y="370" width="40" height="420" />
      <rect x="970" y="370" width="40" height="420" />
      <rect x="760" y="360" width="280" height="50" rx="6" />
      <rect x="770" y="470" width="260" height="22" />
    </g>
    <rect x="886" y="410" width="28" height="170" :fill="c('metal-2')" />
    <path
      d="M 886 430 L 914 445 M 886 460 L 914 475 M 886 490 L 914 505 M 886 520 L 914 535"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.4"
    />
    <rect
      data-part="platen"
      x="820"
      y="580"
      width="160"
      height="26"
      rx="3"
      :fill="c('wood')"
    />

    <!-- young Franklin, in shirtsleeves and a leather apron -->
    <KitPlace part="ben" :x="1290" :y="800" :scale="0.9">
      <Figure
        part="printer"
        body="coat"
        robe="highlight"
        shirt="highlight"
        trim="highlight"
        legs="wood-2"
        hair-color="hair"
        :look="-0.6"
        :arm-l="20"
        :arm-r="-20"
        mood="neutral"
        mood-to="happy"
      >
        <template #hand-l>
          <!-- the ink ball: leather pad on a wooden handle, kept pointing down -->
          <g data-part="ink-ball" data-pivot>
            <rect x="-5" y="-4" width="10" height="26" :fill="c('wood-3')" />
            <path d="M -28 46 C -28 18 28 18 28 46 Z" :fill="c('wood-3')" />
            <path
              d="M -28 46 C -28 30 -10 22 0 22 C -14 26 -20 34 -20 46 Z"
              :fill="c('highlight')"
              opacity="0.3"
            />
            <rect
              x="-28"
              y="42"
              width="56"
              height="6"
              rx="3"
              :fill="c('ink')"
            />
          </g>
        </template>
      </Figure>
      <path d="M -40 -186 L 40 -186 L 56 -70 L -56 -70 Z" :fill="c('wood-3')" />
      <path
        d="M -40 -186 L -26 -205 M 40 -186 L 26 -205"
        :stroke="c('wood-3')"
        stroke-width="6"
      />
    </KitPlace>

    <!-- the bed and the carriage that runs in and out under the platen -->
    <rect x="680" y="650" width="800" height="20" :fill="c('wood-2')" />
    <rect x="700" y="670" width="20" height="120" :fill="c('wood-2')" />
    <rect x="1450" y="670" width="20" height="120" :fill="c('wood-2')" />
    <!-- the bar he hauls on (behind the carriage, so the lifted sheet hides its handle) -->
    <g data-part="bar" data-pivot transform="translate(900 520)">
      <path
        d="M 0 0 L 270 36"
        :stroke="c('metal-2')"
        stroke-width="12"
        stroke-linecap="round"
      />
      <rect x="262" y="24" width="18" height="52" rx="8" :fill="c('wood')" />
    </g>
    <KitPlace part="carriage" :x="0" :y="0">
      <rect x="1050" y="634" width="200" height="16" :fill="c('wood')" />
      <rect x="1080" y="622" width="140" height="14" :fill="c('metal-2')" />
      <rect
        data-part="inked"
        x="1080"
        y="622"
        width="140"
        height="14"
        :fill="c('ink')"
        opacity="0"
      />
      <!-- the sheet on its frame: laid flat over the type to print, lifted to show the page -->
      <g data-part="tympan">
        <rect x="1080" y="456" width="140" height="170" :fill="c('wood-3')" />
        <rect x="1090" y="466" width="120" height="150" :fill="c('paper')" />
        <path
          data-part="print"
          :d="printLines(1102, 480, 96, 11)"
          :stroke="c('ink')"
          stroke-width="5"
          opacity="0"
        />
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

/** [x, y] of each sheet on the drying line */
const drying: [number, number][] = [
  [640, 176],
  [760, 182],
  [1180, 182],
  [1300, 176],
  [1420, 168],
]
/** rows of printed lines (unreadable, just the look of a page) */
function printLines(x: number, y: number, w: number, rows: number) {
  let d = ''
  for (let i = 0; i < rows; i++) {
    const len = i % 4 === 3 ? w * 0.55 : w
    d += `M ${x} ${y + i * 12} L ${x + len} ${y + i * 12} `
  }
  return d
}
/** the compartments of a type case */
const caseGrid = (() => {
  let d = ''
  for (let x = -170; x <= 170; x += 34) d += `M ${x} 566 L ${x * 1.04} 634 `
  for (const y of [583, 600, 617]) d += `M -194 ${y} L 194 ${y} `
  return d
})()

function build({ tl, p, establish, shake, turn }: SceneApi) {
  // the type starts bare; the sheet is laid on it after inking
  tl.set(
    p('tympan'),
    { scaleY: 0.06, transformOrigin: '50% 100%', opacity: 0 },
    0
  )
  establish()

  // he reaches over the type and beats ink onto it with the ink ball
  const reach = (
    at: number,
    angle: number,
    dur: number,
    ease = 'power1.inOut'
  ) => {
    turn(p('printer', 'arm-l'), at, angle, dur, ease)
    turn(p('printer', 'ink-ball'), at, -angle, dur, ease)
  }
  reach(0.1, 126, 0.25)
  for (let i = 0; i < 3; i++) {
    const at = 0.38 + i * 0.18
    reach(at, 140, 0.08, 'power2.in')
    reach(at + 0.09, 126, 0.08, 'power2.out')
  }
  tl.to(p('inked'), { opacity: 0.85, duration: 0.45 }, 0.42)
  // then sets the ball aside
  reach(0.95, 20, 0.25)
  tl.to(p('printer', 'ink-ball'), { opacity: 0, duration: 0.15 }, 1.05)

  // lays the sheet down over the inked type
  tl.to(p('tympan'), { opacity: 1, duration: 0.15 }, 1.0)
  // …runs the carriage in under the platen…
  tl.to(p('carriage'), { x: -250, duration: 0.3, ease: 'power2.inOut' }, 1.2)

  // …and hauls on the bar: the platen comes down on the sheet
  turn(p('printer', 'arm-l'), 1.3, 135, 0.2, 'power2.out')
  turn(p('bar'), 1.55, 24, 0.18, 'power3.in')
  turn(p('printer', 'arm-l'), 1.55, 110, 0.18, 'power3.in')
  tl.to(p('ben'), { rotation: -4, duration: 0.18 }, 1.55)
  tl.to(p('platen'), { y: 10, duration: 0.18, ease: 'power3.in' }, 1.55)
  shake(1.73, 5, 0.2)
  turn(p('bar'), 1.82, 0, 0.2)
  tl.to(p('platen'), { y: 0, duration: 0.2 }, 1.82)
  tl.to(p('ben'), { rotation: 0, duration: 0.2 }, 1.82)
  turn(p('printer', 'arm-l'), 1.85, 20, 0.25)

  // the carriage rolls back out and up comes the printed sheet
  tl.to(p('carriage'), { x: 0, duration: 0.3, ease: 'power2.inOut' }, 1.95)
  tl.set(p('print'), { opacity: 0.7 }, 2.2)
  tl.to(p('tympan'), { scaleY: 1, duration: 0.3, ease: 'back.out(1.6)' }, 2.25)
  tl.to(p('printer', 'face'), { opacity: 0, duration: 0.15 }, 2.35)
  tl.to(p('printer', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.35)
}
</script>
