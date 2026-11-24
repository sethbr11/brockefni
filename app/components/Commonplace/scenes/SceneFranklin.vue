<!--
  Franklin's Autobiography — Philadelphia, 1723. The runaway apprentice walks up Market Street
  with a great puffy roll under his arm, eating another, his pockets stuffed with shirts and
  stockings. Deborah Read, standing at her father's door, sees the "most awkward ridiculous
  appearance" and laughs; he takes another bite and walks on.
-->
<template>
  <SceneStage :build="build">
    <Backdrop
      variant="city"
      time="day"
      :skyline="false"
      :celestial="[1300, 140]"
    />

    <!-- Deborah Read at her father's door -->
    <Figure
      part="deborah"
      :x="1120"
      :y="772"
      :scale="0.78"
      robe="cloth-b"
      trim="highlight"
      hair="long"
      hat="bonnet"
      hat-color="highlight"
      :look="-0.6"
      mood="neutral"
      mood-to="happy"
    />

    <KitPlace part="ben" :x="560" :y="812">
      <Figure
        part="young-ben"
        :scale="0.85"
        body="coat"
        robe="wood-3"
        shirt="highlight"
        trim="highlight"
        legs="stone-2"
        hat="tricorn"
        :look="0.5"
        :arm-r="20"
      >
        <template #hand-r>
          <g data-part="roll-bite">
            <ellipse cx="0" cy="-6" rx="24" ry="16" :fill="c('gold-2')" />
            <ellipse cx="-4" cy="-10" rx="15" ry="7" :fill="c('gold')" />
          </g>
        </template>
      </Figure>
      <!-- the other two rolls, tucked under his left arm -->
      <g :transform="`translate(-50 -118)`">
        <ellipse cx="0" cy="0" rx="34" ry="22" :fill="c('gold-2')" />
        <ellipse cx="-4" cy="-6" rx="22" ry="10" :fill="c('gold')" />
        <ellipse cx="-6" cy="34" rx="32" ry="20" :fill="c('gold-2')" />
        <ellipse cx="-10" cy="28" rx="20" ry="9" :fill="c('gold')" />
      </g>
    </KitPlace>
  </SceneStage>
</template>

<script setup lang="ts">
import { Backdrop, Figure, KitPlace, SceneStage, c, type SceneApi } from './kit'

defineProps<{ period: string; title: string; initial?: string }>()

function build({ tl, p, establish, bob, blink, turn }: SceneApi) {
  establish()

  // up Market Street, eating as he goes
  tl.from(p('ben'), { x: '-=520', duration: 1.2, ease: 'power1.out' }, 0)
  bob(p('young-ben', 'pose'), 0, 1.2, 8, 0.34)
  turn(p('young-ben', 'arm-r'), 0.4, 125, 0.3, 'power2.inOut')
  tl.to(p('young-ben', 'roll-bite'), { scale: 0.75, duration: 0.1 }, 0.7)
  turn(p('young-ben', 'arm-r'), 0.85, 20, 0.3, 'power2.inOut')

  // Deborah, at her door, sees him… and laughs
  tl.to(p('deborah', 'eyes'), { x: -10, duration: 0.2 }, 0.9)
  blink('deborah', 1.05)
  tl.to(p('deborah', 'face'), { opacity: 0, duration: 0.12 }, 1.25)
  tl.to(p('deborah', 'face-alt'), { opacity: 1, duration: 0.12 }, 1.25)
  turn(p('deborah', 'arm-r'), 1.25, 125, 0.3, 'power2.out')
  tl.to(
    p('deborah', 'pose'),
    { rotation: 3, duration: 0.09, yoyo: true, repeat: 5, ease: 'sine.inOut' },
    1.4
  )

  // he glances over, mid-chew, and walks on with another bite
  tl.to(p('young-ben', 'eyes'), { x: 10, duration: 0.2 }, 1.35)
  tl.to(p('young-ben', 'head'), { rotation: 6, duration: 0.25 }, 1.35)
  tl.to(p('ben'), { x: 820, duration: 0.9, ease: 'power1.inOut' }, 1.7)
  bob(p('young-ben', 'pose'), 1.7, 0.9, 8, 0.34)
  turn(p('young-ben', 'arm-r'), 1.9, 125, 0.3, 'power2.inOut')
  tl.to(p('young-ben', 'roll-bite'), { scale: 0.5, duration: 0.1 }, 2.2)
}
</script>
