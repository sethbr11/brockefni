<!--
  Spivak, Can the Subaltern Speak? — a crowded hall in colonial Bengal, 19th c. A woman speaks:
  small rings of sound go out from her. Two men step in front of her, a British official and a
  local notable, and speak over her, each as if translating for her. Their big rings spread across
  hers until her voice is lost between them: speaking *for* someone in place of hearing her.
-->
<template>
  <SceneStage :build="build">
    <!-- the hall: whitewashed wall, tall arched openings with green shutters -->
    <rect width="1600" height="900" :fill="c('stone-3')" />
    <rect y="0" width="1600" height="70" :fill="c('stone')" />
    <rect y="66" width="1600" height="14" :fill="c('stone-2')" />
    <g v-for="ax in arches" :key="ax">
      <path
        :d="`M ${ax - 96} 560 L ${ax - 96} 250 C ${ax - 96} 130 ${ax + 96} 130 ${ax + 96} 250 L ${ax + 96} 560 Z`"
        :fill="c('stone')"
      />
      <path
        :d="`M ${ax - 80} 560 L ${ax - 80} 256 C ${ax - 80} 150 ${ax + 80} 150 ${ax + 80} 256 L ${ax + 80} 560 Z`"
        :fill="c('sky')"
      />
      <path
        :d="`M ${ax - 80} 560 C ${ax - 40} 520 ${ax + 30} 530 ${ax + 80} 500 L ${ax + 80} 560 Z`"
        :fill="c('mid')"
      />
      <!-- louvred shutters folded back against the wall -->
      <g v-for="sd in [-1, 1]" :key="sd">
        <rect
          :x="sd < 0 ? ax - 150 : ax + 96"
          y="230"
          width="54"
          height="330"
          :fill="c('green-4')"
        />
        <path
          :d="louvres(sd < 0 ? ax - 150 : ax + 96)"
          :stroke="c('ink')"
          stroke-width="3"
          opacity="0.25"
        />
      </g>
    </g>
    <!-- pillars between the openings -->
    <g v-for="px in pillars" :key="px">
      <rect :x="px - 26" y="80" width="52" height="640" :fill="c('highlight')" />
      <rect :x="px - 36" y="80" width="72" height="22" :fill="c('stone')" />
      <rect :x="px - 36" y="690" width="72" height="30" :fill="c('stone')" />
      <rect :x="px + 8" y="102" width="18" height="588" :fill="c('ink')" opacity="0.07" />
    </g>
    <!-- stone floor -->
    <rect y="700" width="1600" height="200" :fill="c('stone-2')" />
    <path
      d="M 0 760 L 1600 760 M 0 830 L 1600 830 M 200 700 L 120 900 M 600 700 L 560 900 M 1000 700 L 1040 900 M 1400 700 L 1480 900"
      :stroke="c('ink')"
      stroke-width="3"
      opacity="0.15"
    />

    <!-- the gathering, at the back of the hall -->
    <Figure
      v-for="(f, i) in crowd"
      :key="i"
      :x="f.x"
      :y="f.y"
      :scale="f.s"
      :skin="f.skin"
      :skin2="f.skin2"
      :robe="f.robe"
      :trim="f.trim"
      :hat="f.hat"
      :hat-color="f.robe"
      :cape="f.cape"
      hair="short"
      hair-color="ink"
      :look="f.look"
      mood="neutral"
    />
    <rect y="0" width="1600" height="900" :fill="c('stone-3')" opacity="0.32" />

    <!-- the woman who speaks -->
    <Figure
      part="woman"
      :x="800"
      :y="744"
      :scale="0.92"
      skin="skin-3"
      skin2="skin-3-shade"
      robe="green"
      trim="gold"
      hat="hood"
      hat-color="green"
      hair="long"
      hair-color="ink"
      mood="neutral"
      mood-to="sad"
    />
    <SoundRings
      part="her-voice"
      :x="800"
      :y="520"
      :rings="3"
      :radius="92"
      :gap="0.24"
      :spread="90"
      color="gold"
      :width="10"
    />

    <!-- the official and the notable, who speak for her -->
    <Figure
      part="official"
      :x="520"
      :y="744"
      :scale="0.92"
      body="coat"
      robe="cloth-c"
      legs="cloth-c"
      trim="ink"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      :look="-0.3"
      mood="neutral"
    />
    <Figure
      part="notable"
      :x="1080"
      :y="744"
      :scale="0.92"
      skin="skin-3"
      skin2="skin-3-shade"
      robe="highlight"
      cape="gold-2"
      hair="short"
      hair-color="ink"
      :look="0.3"
      mood="neutral"
    />
    <!-- their voices: a quick burst each, then the rings that stay -->
    <SoundRings
      v-for="v in voices"
      :key="v.part"
      :part="v.part"
      :x="v.x"
      :y="572"
      :rings="4"
      :radius="104"
      :gap="0.34"
      :direction="v.dir"
      :spread="96"
      :color="v.color"
      :width="10"
    />
  </SceneStage>
</template>

<script setup lang="ts">
import { Figure, SceneStage, SoundRings, c, type SceneApi } from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const arches = [170, 590, 1010, 1430]
const pillars = [380, 800, 1220]
const louvres = (x: number) =>
  Array.from({ length: 15 }, (_, i) => `M ${x + 6} ${246 + i * 20} L ${x + 48} ${246 + i * 20}`).join(' ')

const crowd = [
  { x: 110, robe: 'highlight', look: 0.4 },
  { x: 260, robe: 'cloth-a', hat: 'hood', trim: 'gold', look: 0.6, skin: 'skin-4' },
  { x: 410, robe: 'cloth-c', cape: 'cloth-b', look: 0.7 },
  { x: 610, robe: 'highlight', look: 0.3, skin: 'skin-2', y: 708 },
  { x: 990, robe: 'gold', hat: 'hood', trim: 'cloth-a', look: -0.3, y: 708 },
  { x: 1190, robe: 'highlight', cape: 'cloth-c', look: -0.6, skin: 'skin-4' },
  { x: 1340, robe: 'cloth-d', hat: 'hood', trim: 'gold', look: -0.6 },
  { x: 1490, robe: 'cloth-c', look: -0.4, skin: 'skin-2' },
].map((f) => {
  const skin = f.skin ?? 'skin-3'
  return {
    x: f.x,
    y: f.y ?? 712,
    s: 0.66,
    skin,
    skin2: skin === 'skin-4' ? 'skin-4-shade' : skin === 'skin-3' ? 'skin-3-shade' : 'skin-2',
    robe: f.robe,
    trim: f.trim,
    hat: (f.hat ?? 'none') as 'none' | 'hood',
    cape: f.cape,
    look: f.look,
  }
})

const voices = [
  { part: 'official-burst', x: 670, dir: 0, color: 'cloth-b' },
  { part: 'official-voice', x: 670, dir: 0, color: 'cloth-b' },
  { part: 'notable-burst', x: 930, dir: 0, color: 'cloth-d' },
  { part: 'notable-voice', x: 930, dir: 0, color: 'cloth-d' },
]

function build({ tl, p, establish, turn, blink }: SceneApi) {
  establish()
  const rings = (part: string) => `${p(part)} [data-part^="ring-"]`
  for (const v of ['her-voice', ...voices.map((x) => x.part)])
    tl.set(rings(v), { opacity: 0 }, 0)

  /** one spoken phrase: each ring flashes in and spreads out while fading */
  const pulse = (part: string, at: number, grow: number, peak = 0.95, from = 0.8) =>
    tl.fromTo(
      rings(part),
      { scale: from, opacity: peak },
      {
        scale: grow,
        opacity: 0,
        duration: 0.55,
        ease: 'power1.out',
        stagger: 0.1,
      },
      at
    )

  // she speaks
  turn(p('woman', 'arm-r'), 0.15, -28, 0.3, 'power2.out')
  pulse('her-voice', 0.25, 1.3)
  pulse('her-voice', 0.75, 1.3)

  // the two men step in front of her, one from each side
  for (const [part, x] of [
    ['official', 670],
    ['notable', 930],
  ] as const) {
    tl.to(p(part), { x, y: 800, scale: 1, duration: 0.38, ease: 'power2.inOut' }, 0.75)
    tl.to(p(part, 'pose'), { y: -14, duration: 0.1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.75)
  }
  tl.to(p('woman', 'eyes'), { x: -6, duration: 0.2 }, 0.9)

  // and talk over her, each "translating" for her
  turn(p('official', 'arm-l'), 1.1, 60, 0.25, 'back.out(2)')
  turn(p('notable', 'arm-r'), 1.15, -60, 0.25, 'back.out(2)')
  pulse('official-burst', 1.15, 1.5)
  pulse('notable-burst', 1.2, 1.5)
  pulse('her-voice', 1.35, 1.1, 0.7)
  tl.to(p('woman', 'eyes'), { x: 6, duration: 0.2 }, 1.4)

  // their rings stay, spread right across where her voice was
  tl.fromTo(
    rings('official-voice'),
    { scale: 0.6, opacity: 0 },
    { scale: 1, opacity: 0.9, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.09 },
    1.65
  )
  tl.fromTo(
    rings('notable-voice'),
    { scale: 0.6, opacity: 0 },
    { scale: 1, opacity: 0.9, duration: 0.4, ease: 'back.out(1.6)', stagger: 0.09 },
    1.7
  )
  turn(p('woman', 'arm-r'), 1.75, 0, 0.35)
  tl.to(p('woman', 'eyes'), { x: 0, duration: 0.2 }, 1.9)
  tl.to(p('woman', 'face'), { opacity: 0, duration: 0.15 }, 2.0)
  tl.to(p('woman', 'face-alt'), { opacity: 1, duration: 0.15 }, 2.0)
  blink('woman', 2.15)
}
</script>
