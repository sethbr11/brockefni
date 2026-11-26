<!--
  John Donne — Holy Sonnets 10 & 14 ("Death, be not proud" and "Batter my heart, three-person'd
  God"). In a dim chapel, a hooded silhouette of Death looms beside a resting speaker while a
  heavy panelled door stands shut. Three golden rays strike the door; it bursts open with light,
  the speaker wakes and stands tall, and Death shrinks and fades into shadow.
-->
<template>
  <SceneStage :build="build">
    <Backdrop variant="chapel" time="night" />

    <!-- Sonnet 14: heavy door struck open by three-fold golden light -->
    <Door part="portal" kind="panel" :x="1140" :y="720" />

    <KitPlace part="rays" :x="0" :y="0">
      <polygon
        v-for="(r, i) in rayPolys"
        :key="i"
        :points="r"
        :fill="c('glow')"
        opacity="0.34"
      />
    </KitPlace>

    <Burst part="flash" :x="1080" :y="540" :scale="0.85" />

    <!-- Sonnet 10: Death looms over the resting speaker, then shrinks and fades -->
    <Figure
      part="death"
      :x="310"
      :y="720"
      :scale="1.05"
      silhouette
      hat="hood"
      cape
      :look="1"
      mood="stern"
    />

    <Figure
      part="speaker"
      :x="580"
      :y="720"
      :scale="0.92"
      body="robe"
      robe="cloth-d"
      trim="gold"
      hair="short"
      hair-color="hair"
      beard
      beard-color="hair"
      eyes="closed"
      mood="sad"
      mood-to="happy"
    />
  </SceneStage>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  Backdrop,  Burst,  Door,  Figure,  KitPlace,  SceneStage,  c,  type SceneApi,
} from '../kit'

defineProps<{ period: string; title: string; initial?: string }>()

const rayPolys = [
  '1490,-20 1565,-20 1120,610 1050,570',
  '1600,-20 1665,10 1160,650 1100,620',
  '1385,-20 1445,-20 1070,560 1015,525',
]

function build({ tl, p, establish, pop, exit, turn }: SceneApi) {
  establish()
  tl.set(p('rays'), { opacity: 0 }, 0)
  tl.set(p('flash'), { opacity: 0, scale: 0.4 }, 0)

  // three golden rays strike the shut door
  tl.to(p('rays'), { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.45)

  // the door bursts open, flooding the chamber with light
  pop(p('flash'), 0.85, 0.25)
  exit(p('flash'), 1.15, 0.25)
  tl.to(
    p('portal', 'leaf'),
    { scaleX: 0.15, duration: 0.55, ease: 'power3.out' },
    0.88
  )
  tl.to(p('portal', 'light'), { opacity: 1, duration: 0.45 }, 0.92)
  tl.to(p('portal', 'spill'), { opacity: 1, duration: 0.55 }, 0.95)

  // the speaker wakes and rises into the light; Death shrinks, bows, and fades
  tl.to(p('speaker', 'face'), { opacity: 0, duration: 0.35 }, 1.2)
  tl.to(p('speaker', 'face-alt'), { opacity: 1, duration: 0.35 }, 1.2)
  tl.to(p('speaker', 'eyes-closed'), { opacity: 0, duration: 0.25 }, 1.2)
  tl.to(p('speaker', 'eyes-open'), { opacity: 1, duration: 0.25 }, 1.2)
  turn(p('speaker', 'arm-l'), 1.3, 42, 0.5)
  turn(p('speaker', 'arm-r'), 1.3, -42, 0.5)

  tl.to(
    p('death'),
    { scale: 0.68, rotation: -10, opacity: 0, duration: 0.9, ease: 'power2.in' },
    1.25
  )
}
</script>
