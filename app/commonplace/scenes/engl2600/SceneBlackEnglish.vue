<!--
  Baldwin, "If Black English Isn't a Language, Then Tell Me What Is?" (1979) — language as identity,
  and Black English shaping American English. Harlem, a summer evening in the late 1970s. On a
  brownstone stoop three neighbours talk; their talk shows as warm rings and notes (no words) that
  float off down the street into a club, where a trumpeter takes them up as a horn line. The horn
  notes spread across the skyline and every window lights up with a radio carrying the sound.
-->
<template>
  <SceneStage :build="build">
    <!-- night sky, a thin moon, the rooftops -->
    <rect width="1600" height="900" :fill="c('night')" />
    <g :fill="c('star')">
      <circle v-for="(s, i) in stars" :key="i" :cx="s[0]" :cy="s[1]" :r="s[2]" opacity="0.8" />
    </g>
    <Celestial :x="800" :y="68" :scale="0.4" time="night" />
    <!-- a wooden water tower on the roof -->
    <g>
      <path d="M 726 150 L 726 112 M 774 150 L 774 112 M 740 150 L 740 112 M 760 150 L 760 112" :stroke="c('ink')" stroke-width="5" />
      <rect x="718" y="62" width="64" height="52" :fill="c('wood-3')" />
      <path d="M 718 62 L 750 38 L 782 62 Z" :fill="c('wood-2')" />
      <path d="M 718 80 L 782 80 M 718 98 L 782 98" :stroke="c('ink')" stroke-width="3" opacity="0.5" />
    </g>

    <!-- the street's buildings -->
    <rect x="0" y="108" width="640" height="660" :fill="c('brick')" />
    <rect x="0" y="96" width="640" height="22" :fill="c('stone')" />
    <rect x="640" y="150" width="260" height="620" :fill="c('brick-2')" />
    <rect x="640" y="138" width="260" height="20" :fill="c('stone-2')" />
    <rect x="900" y="90" width="280" height="680" :fill="c('brick')" />
    <rect x="900" y="78" width="280" height="20" :fill="c('stone')" />
    <rect x="1180" y="128" width="420" height="640" :fill="c('brick-2')" />
    <rect x="1180" y="116" width="420" height="20" :fill="c('stone-2')" />
    <!-- brick courses -->
    <g :stroke="c('ink')" stroke-width="2" opacity="0.1">
      <path v-for="y in 12" :key="y" :d="`M 0 ${y * 55 + 100} L 1600 ${y * 55 + 100}`" />
    </g>
    <!-- party walls -->
    <path d="M 640 150 L 640 768 M 900 90 L 900 768 M 1180 128 L 1180 768" :stroke="c('ink')" stroke-width="5" opacity="0.3" />
    <!-- fire escapes on the middle houses -->
    <g :stroke="c('ink')" stroke-width="5" opacity="0.7" fill="none">
      <path d="M 990 296 L 1130 296 M 990 466 L 1130 466 M 990 296 L 990 316 M 1130 296 L 1130 316 M 990 466 L 990 486 M 1130 466 L 1130 486" />
      <path d="M 1080 316 L 1130 466 M 1030 486 L 1080 636" />
    </g>

    <!-- windows -->
    <g v-for="(w, i) in windows" :key="i">
      <rect :x="w.x - 6" :y="w.y - 6" width="92" height="132" :fill="c('stone-3')" />
      <rect :x="w.x" :y="w.y" width="80" height="120" :fill="c('night-2')" />
      <rect
        :x="w.x"
        :y="w.y"
        width="80"
        height="120"
        :fill="c('glow')"
        :opacity="w.lit ? 0.4 : 0"
      />
      <rect
        v-if="w.radio >= 0"
        :data-part="`lit-${w.radio}`"
        :x="w.x"
        :y="w.y"
        width="80"
        height="120"
        :fill="c('glow')"
        opacity="0.25"
      />
      <path
        :d="`M ${w.x + 40} ${w.y} L ${w.x + 40} ${w.y + 120} M ${w.x} ${w.y + 60} L ${w.x + 80} ${w.y + 60}`"
        :stroke="c('stone-3')"
        stroke-width="5"
      />
      <rect :x="w.x - 10" :y="w.y + 120" width="100" height="10" :fill="c('stone')" />
    </g>

    <!-- the club: an open-fronted room at street level, a striped awning, a little stage -->
    <rect x="1236" y="516" width="308" height="250" :fill="c('stone-3')" />
    <rect x="1250" y="530" width="280" height="236" :fill="c('wood-3')" />
    <rect x="1250" y="530" width="280" height="236" :fill="c('glow')" opacity="0.45" />
    <g :fill="c('ink')" opacity="0.18">
      <rect x="1250" y="530" width="280" height="30" />
    </g>
    <rect x="1280" y="738" width="230" height="26" :fill="c('wood')" />
    <circle cx="1390" cy="610" r="150" :fill="c('glow')" opacity="0.15" />
    <Lamp kind="hanging" :x="1300" :y="528" :scale="0.45" />
    <!-- the awning -->
    <path d="M 1216 520 L 1564 520 L 1584 470 L 1196 470 Z" :fill="c('highlight')" />
    <path
      v-for="i in 7"
      :key="i"
      :d="`M ${1196 + (i - 1) * 55.4} 470 L ${1196 + i * 55.4 - 27.7} 470 L ${1216 + i * 49.7 - 24.8} 520 L ${1216 + (i - 1) * 49.7} 520 Z`"
      :fill="c('cloth-a')"
    />
    <path d="M 1216 520 L 1564 520" :stroke="c('ink')" stroke-width="4" opacity="0.3" />

    <!-- the trumpeter on the club's stage -->
    <Figure
      part="trumpeter"
      :x="1390"
      :y="738"
      :scale="0.6"
      body="suit"
      robe="ink"
      legs="ink"
      shirt="highlight"
      trim="cloth-a"
      hair-color="ink"
      skin="skin-4"
      skin2="skin-4-shade"
      :arm-r="-30"
      :look="0.5"
      mood="neutral"
    >
      <template #hand-r>
        <g data-part="horn" transform="rotate(212)">
          <path d="M 0 78 L 0 -66" :stroke="c('gold-2')" stroke-width="11" stroke-linecap="round" />
          <path d="M 0 -62 L 30 -108 L -30 -108 Z" :fill="c('gold-2')" />
          <path d="M 0 -62 L 30 -108 L 22 -108 L 0 -70 Z" :fill="c('highlight')" opacity="0.35" />
          <rect x="-9" y="-10" width="18" height="26" rx="4" :fill="c('gold')" />
        </g>
      </template>
    </Figure>

    <!-- the pavement, kerb and street -->
    <rect y="766" width="1600" height="74" :fill="c('stone')" />
    <path
      v-for="x in 22"
      :key="x"
      :d="`M ${x * 76 - 40} 766 L ${x * 76 - 52} 840`"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.14"
    />
    <rect y="838" width="1600" height="10" :fill="c('stone-3')" />
    <rect y="848" width="1600" height="52" :fill="c('stone-2')" />

    <!-- the brownstone's door and stoop -->
    <rect x="80" y="424" width="190" height="228" :fill="c('stone-3')" />
    <rect x="96" y="440" width="158" height="212" :fill="c('wood-3')" />
    <path d="M 96 440 C 96 410 254 410 254 440 Z" :fill="c('stone')" />
    <rect x="108" y="450" width="64" height="190" :fill="c('wood-2')" />
    <rect x="178" y="450" width="64" height="190" :fill="c('wood-2')" />
    <path d="M 108 500 L 172 500 M 178 500 L 242 500 M 108 560 L 172 560 M 178 560 L 242 560" :stroke="c('ink')" stroke-width="3" opacity="0.25" />
    <circle cx="166" cy="560" r="5" :fill="c('gold')" />
    <rect x="96" y="672" width="174" height="76" :fill="c('night-2')" />
    <path d="M 118 672 L 118 748 M 148 672 L 148 748 M 178 672 L 178 748 M 208 672 L 208 748 M 238 672 L 238 748" :stroke="c('ink')" stroke-width="5" />
    <rect x="260" y="640" width="150" height="24" :fill="c('stone')" />
    <rect x="260" y="664" width="150" height="102" :fill="c('stone-2')" />
    <g v-for="k in 5" :key="`s${k}`">
      <rect :x="400 + (k - 1) * 48" :y="640 + k * 24" width="48" :height="126 - k * 24" :fill="c('stone')" />
      <rect :x="400 + (k - 1) * 48" :y="640 + k * 24" width="48" height="6" :fill="c('stone-3')" />
    </g>
    <!-- railing along the steps -->
    <g :stroke="c('ink')" stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M 400 590 L 640 710" />
      <path v-for="k in 6" :key="`r${k}`" :d="`M ${400 + (k - 1) * 48} ${590 + (k - 1) * 24} L ${400 + (k - 1) * 48} ${640 + (k - 1) * 24}`" />
      <path d="M 262 600 L 400 590" />
    </g>

    <!-- a street lamp -->
    <Lamp kind="street" :x="800" :y="800" :scale="0.9" />

    <!-- the three neighbours on the stoop and the pavement -->
    <Figure
      part="elder"
      :x="330"
      :y="640"
      :scale="0.62"
      body="suit"
      robe="wood-2"
      legs="wood-3"
      shirt="highlight"
      trim="cloth-b"
      hat="cap"
      hat-color="ink"
      hair-color="stone-2"
      skin="skin-4"
      skin2="skin-4-shade"
      :look="0.7"
      mood="happy"
    />
    <Figure
      part="woman"
      :x="480"
      :y="688"
      :scale="0.6"
      body="dress"
      robe="cloth-a"
      skirt="cloth-d"
      hair="long"
      hair-color="ink"
      skin="skin-3"
      skin2="skin-3-shade"
      :look="-0.6"
      mood="happy"
    />
    <Figure
      part="young"
      :x="650"
      :y="802"
      :scale="0.66"
      body="suit"
      robe="cloth-b"
      legs="cloth-b"
      shirt="gold-2"
      trim="gold-2"
      hair-color="ink"
      skin="skin-4"
      skin2="skin-4-shade"
      :look="-0.7"
      mood="happy"
    />

    <!-- their talk: warm rings -->
    <SoundRings part="talk-1" :x="352" :y="494" :rings="3" :radius="30" :gap="0.55" :spread="80" :direction="90" color="gold" :width="7" />
    <SoundRings part="talk-2" :x="462" :y="544" :rings="3" :radius="30" :gap="0.55" :spread="80" :direction="-90" color="cloth-a" :width="7" />
    <SoundRings part="talk-3" :x="628" :y="628" :rings="3" :radius="30" :gap="0.55" :spread="80" :direction="-90" color="pink" :width="7" />

    <!-- radios on the sills, off until the music arrives -->
    <KitPlace v-for="r in radios" :key="r.i" :part="`radio-${r.i}`" :x="r.x + 40" :y="r.y + 116">
      <rect x="-30" y="-34" width="60" height="34" rx="6" :fill="c('wood')" />
      <rect x="-30" y="-34" width="60" height="34" rx="6" fill="none" :stroke="c('ink')" stroke-width="3" opacity="0.4" />
      <circle cx="-12" cy="-17" r="11" :fill="c('wood-3')" />
      <path d="M -20 -17 L -4 -17 M -12 -25 L -12 -9" :stroke="c('gold-2')" stroke-width="3" />
      <rect x="6" y="-28" width="18" height="8" rx="2" :fill="c('gold')" />
      <circle cx="15" cy="-10" r="4" :fill="c('cloth-a')" />
      <path d="M 18 -34 L 30 -58" :stroke="c('metal')" stroke-width="3" stroke-linecap="round" />
    </KitPlace>
    <SoundRings
      v-for="r in radios"
      :key="`rr${r.i}`"
      :part="`rr-${r.i}`"
      :x="r.x + 40"
      :y="r.y + 70"
      :rings="3"
      :radius="30"
      :gap="0.55"
      :spread="360"
      color="gold"
      :width="6"
    />

    <!-- the notes: first from the stoop, then the horn line across the skyline -->
    <Note v-for="n in 3" :key="`sn${n}`" :part="`sn-${n}`" :x="540" :y="560" :scale="0.8" :color="['gold', 'cloth-a', 'pink'][n - 1]" />
    <Note v-for="r in radios" :key="`hn${r.i}`" :part="`hn-${r.i}`" :x="1476" :y="612" :scale="0.8" :color="r.i % 2 ? 'gold' : 'glow-2'" />
  </SceneStage>
</template>

<script setup lang="ts">
import Note from '../kit/props/Note.vue'
import { Celestial, Figure, KitPlace, Lamp, SceneStage, SoundRings, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const stars = [
  [60, 40, 2.5], [210, 70, 2], [380, 36, 3], [560, 60, 2], [1010, 40, 2.5], [1090, 60, 2],
  [1300, 40, 3], [1440, 72, 2], [1560, 30, 2.5], [1170, 20, 2],
]

// windows: building columns x rows; [x, y] top-left. Radio windows carry an index.
const radioPos: [number, number][] = [
  [190, 160], [490, 330], [780, 160], [665, 500],
  [1050, 330], [925, 160], [1360, 160], [1490, 330],
]
const radios = radioPos.map(([x, y], i) => ({ x, y, i }))
const rows = [160, 330, 500]
const grid: [number, number][] = []
const cols: Record<string, number[]> = {
  A: [40, 190, 340, 490],
  B1: [665, 780],
  B2: [925, 1050],
  C: [1230, 1360, 1490],
}
for (const [b, xs] of Object.entries(cols))
  for (const x of xs)
    for (const y of rows) {
      if (b === 'A' && y === 500 && x < 300) continue // the door
      if (b === 'C' && y === 500) continue // the club
      grid.push([x, y])
    }
const windows = grid.map(([x, y]) => {
  const ri = radioPos.findIndex((r) => r[0] === x && r[1] === y)
  return { x, y, radio: ri, lit: ri < 0 && (x * 7 + y * 3) % 5 < 2 }
})

function build({ tl, p, establish, bob, ripple, turn, blink }: SceneApi) {
  establish()
  const all = radios.map((r) => r.i)
  tl.set(all.map((i) => p(`radio-${i}`)), { opacity: 0, scale: 0.3 }, 0)
  tl.set(all.map((i) => p(`lit-${i}`)), { opacity: 0 }, 0)
  tl.set(all.map((i) => p(`hn-${i}`)), { opacity: 0, scale: 0.3 }, 0)
  tl.set([1, 2, 3].map((n) => p(`sn-${n}`)), { opacity: 0, scale: 0.3 }, 0)

  for (const n of ['elder', 'woman', 'young']) bob(p(n, 'pose'), 0, 1.4, 3, 0.5)

  // three neighbours talk, back and forth
  turn(p('elder', 'arm-r'), 0.1, -50, 0.25, 'back.out(2)')
  ripple(p('talk-1'), 0.15, { dur: 0.5, grow: 2, step: 0.4 })
  turn(p('woman', 'arm-l'), 0.45, 50, 0.25, 'back.out(2)')
  ripple(p('talk-2'), 0.5, { dur: 0.5, grow: 2, step: 0.4 })
  turn(p('young', 'arm-r'), 0.7, -45, 0.25, 'back.out(2)')
  ripple(p('talk-3'), 0.75, { dur: 0.5, grow: 2, step: 0.4 })

  // the talk lifts off the stoop as three coloured notes and drifts down the street to the club
  ;[1, 2, 3].forEach((n, k) => {
    const t = 0.85 + k * 0.1
    tl.to(p(`sn-${n}`), { opacity: 1, scale: 0.9, duration: 0.2, ease: 'back.out(2)' }, t)
    tl.to(p(`sn-${n}`), { x: 1260, duration: 0.65, ease: 'power1.inOut' }, t + 0.1)
    tl.to(p(`sn-${n}`), { y: 520 - k * 14, duration: 0.3, ease: 'sine.out' }, t + 0.1)
    tl.to(p(`sn-${n}`), { y: 640, scale: 0.4, opacity: 0, duration: 0.35, ease: 'sine.in' }, t + 0.4)
  })

  // the trumpeter lifts the horn: the same phrase now a horn line
  turn(p('trumpeter', 'arm-r'), 1.3, -110, 0.3, 'back.out(1.6)')
  tl.to(p('trumpeter', 'pose'), { rotation: -4, duration: 0.25, ease: 'sine.out' }, 1.35)

  // horn notes fan out across the skyline, one to each radio
  const order = [0, 1, 5, 2, 3, 4, 6, 7]
  order.forEach((i, k) => {
    const [rx, ry] = radioPos[i]
    const t = 1.5 + k * 0.07
    const dur = 0.5
    const tx = rx + 40
    const ty = ry + 70
    const apex = Math.min(612, ty) - 110
    tl.to(p(`hn-${i}`), { opacity: 1, scale: 1, duration: 0.12 }, t)
    tl.to(p(`hn-${i}`), { x: tx, duration: dur, ease: 'power1.inOut' }, t)
    tl.to(p(`hn-${i}`), { y: apex, duration: dur * 0.5, ease: 'sine.out' }, t)
    tl.to(p(`hn-${i}`), { y: ty, duration: dur * 0.5, ease: 'sine.in' }, t + dur * 0.5)
    tl.to(p(`hn-${i}`), { opacity: 0, scale: 0.3, duration: 0.12 }, t + dur)
    // the radio takes the sound and plays it
    tl.to(p(`radio-${i}`), { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2.2)' }, t + dur - 0.05)
    tl.to(p(`lit-${i}`), { opacity: 0.85, duration: 0.3 }, t + dur - 0.05)
    ripple(p(`rr-${i}`), t + dur, { dur: 0.5, stagger: 0.1, grow: 2.2, step: 0.4 })
  })
  blink('trumpeter', 2.4)
}
</script>
