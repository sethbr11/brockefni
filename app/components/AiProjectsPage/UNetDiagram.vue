<!--
  The from-scratch U-Net (BasicUNet in the DiffusionModel repo), drawn with its
  real shapes: a noisy digit goes in, and the predicted clean digit comes out.
-->
<template>
  <div class="diagram-container">
    <div class="diagram-wrapper">
      <svg
        class="unet-svg"
        viewBox="0 0 540 345"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <!-- Heads point along +x; orient="auto" turns them to follow each line -->
          <marker
            v-for="kind in ['conv', 'pool', 'up', 'skip']"
            :id="`unet-${kind}`"
            :key="kind"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path
              d="M 1 1 L 5 3 L 1 5"
              fill="none"
              stroke-width="1.2"
              :class="kind"
            />
          </marker>
        </defs>

        <!-- ═══ OPERATIONS ═══ -->
        <g fill="none" stroke-width="1.8">
          <path
            v-for="arrow in arrows"
            :key="arrow.d"
            :d="arrow.d"
            :class="arrow.kind"
            :marker-end="`url(#unet-${arrow.kind})`"
          />
        </g>

        <!-- Where a shrunken map waits for the next convolution -->
        <circle cx="132" cy="207" r="3" class="joint" />
        <circle cx="190" cy="300" r="3" class="joint" />

        <!-- Where skipped maps are added to the upsampled ones -->
        <g v-for="sum in sums" :key="sum.x" class="sum">
          <circle :cx="sum.x" :cy="sum.y" r="9" />
          <path
            :d="`M ${sum.x - 5} ${sum.y} h 10 M ${sum.x} ${sum.y - 5} v 10`"
          />
        </g>

        <!-- ═══ DATA: images and stacks of feature maps ═══ -->
        <g v-for="tile in tiles" :key="tile.label + tile.x">
          <rect
            v-for="n in tile.sheets"
            :key="n"
            :x="tile.x + (tile.sheets - n + 1) * 3"
            :y="tile.y - (tile.sheets - n + 1) * 3"
            :width="tile.size"
            :height="tile.size"
            rx="2"
            class="sheet"
          />
          <rect
            :x="tile.x"
            :y="tile.y"
            :width="tile.size"
            :height="tile.size"
            rx="2"
            :class="tile.sheets ? 'sheet' : 'image'"
          />
          <path
            v-for="shade in tile.shades"
            :key="shade.opacity"
            :d="shade.d"
            :fill-opacity="shade.opacity"
            :transform="`translate(${tile.x} ${tile.y}) scale(${tile.size / tile.cells})`"
            :class="tile.sheets ? 'map-pixels' : 'image-pixels'"
          />
          <text
            :x="tile.labelX"
            :y="tile.labelY"
            text-anchor="middle"
            class="shape-label"
          >
            {{ tile.label }}
          </text>
        </g>

        <!-- ═══ LABELS ═══ -->
        <text x="34" y="48" text-anchor="middle" class="end-label">INPUT</text>
        <text x="34" y="62" text-anchor="middle" class="op-label">
          Noisy digit
        </text>
        <text x="506" y="48" text-anchor="middle" class="end-label">
          OUTPUT
        </text>
        <text x="506" y="62" text-anchor="middle" class="op-label">
          Clean digit
        </text>
        <text x="270" y="28" text-anchor="middle" class="op-label">
          repeat in small steps to draw a new digit
        </text>
        <text x="270" y="82" text-anchor="middle" class="op-label">
          detail skips across
        </text>
        <text x="118" y="169" text-anchor="end" class="op-label">shrink ½</text>
        <text x="180" y="262" text-anchor="end" class="op-label">shrink ½</text>
        <text x="364" y="259" class="op-label">grow 2×</text>
        <text x="418" y="162" class="op-label">grow 2×</text>

        <!-- ═══ DATA MOVING THROUGH: shrinks going down, grows coming up ═══ -->
        <g class="flow">
          <rect x="-6" y="-6" width="12" height="12" rx="2" class="packet">
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              path="M 62 100 H 132 V 207 H 190 V 300 H 350 V 207 H 408 V 100 H 478"
            />
            <animateTransform
              attributeName="transform"
              type="scale"
              dur="9s"
              repeatCount="indefinite"
              values="1;1;0.7;0.7;0.45;0.45;0.7;0.7;1;1"
              keyTimes="0;0.086;0.217;0.288;0.402;0.598;0.712;0.783;0.914;1"
            />
            <animate
              attributeName="opacity"
              dur="9s"
              repeatCount="indefinite"
              values="0;1;1;0"
              keyTimes="0;0.03;0.97;1"
            />
          </rect>
          <!-- Skipped copies leave and arrive in step with the main one -->
          <rect
            v-for="skip in skips"
            :key="skip.path"
            :x="-skip.size / 2"
            :y="-skip.size / 2"
            :width="skip.size"
            :height="skip.size"
            rx="2"
            opacity="0"
            class="packet skipped"
          >
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              calcMode="linear"
              :path="skip.path"
              keyPoints="0;0;1;1"
              :keyTimes="`0;${skip.leaves};${skip.arrives};1`"
            />
            <animate
              attributeName="opacity"
              dur="9s"
              repeatCount="indefinite"
              calcMode="discrete"
              values="0;1;0"
              :keyTimes="`0;${skip.leaves};${skip.arrives}`"
            />
          </rect>
        </g>

        <!-- ═══ TOOLTIP STEP INDICATORS ═══ -->
        <g
          v-for="step in steps"
          :key="step.id"
          class="step-trigger"
          :class="{ active: activeStepId === step.id }"
          tabindex="0"
          role="button"
          :aria-label="`Step ${step.id}: ${step.title}`"
          :aria-pressed="activeStepId === step.id"
          @mouseenter="onStepHover(step.id)"
          @mouseleave="onStepLeave"
          @focus="onStepHover(step.id)"
          @blur="onStepLeave"
          @click="onStepClick(step.id)"
          @keydown.enter.prevent="onStepClick(step.id)"
          @keydown.space.prevent="onStepClick(step.id)"
        >
          <!-- Invisible larger touch target -->
          <circle
            :cx="step.cx"
            :cy="step.cy"
            r="20"
            fill="white"
            opacity="0"
            style="cursor: pointer; pointer-events: all"
          />

          <!-- Visible indicator circle with solid background fill -->
          <circle :cx="step.cx" :cy="step.cy" r="9" class="tooltip-circle" />
          <text
            :x="step.cx"
            :y="step.cy + 4"
            text-anchor="middle"
            class="tooltip-num"
          >
            {{ step.id }}
          </text>
        </g>
      </svg>

      <!-- Desktop absolute tooltips (calculated using exact SVG layout bounds) -->
      <div class="tooltip-overlay">
        <SharedTooltip
          :active="!!activeStep"
          :title="activeStep?.title"
          :text="activeStep?.text || ''"
          :placement="activeStep?.placement"
          :left="activeStep ? getTooltipStyle(activeStep).left : '0%'"
          :top="activeStep ? getTooltipStyle(activeStep).top : '0%'"
          :step-number="activeStep?.id"
          theme-color="#ff8008"
        />
      </div>
    </div>

    <ul class="legend">
      <li v-for="item in legend" :key="item.kind">
        <svg viewBox="0 0 24 8" aria-hidden="true">
          <path d="M 0 4 H 24" :class="item.kind" />
        </svg>
        <span
          ><strong>{{ item.name }}</strong> {{ item.does }}</span
        >
      </li>
    </ul>
    <p class="diagram-note">
      Labels show maps × height × width, for the from-scratch model trained on
      MNIST digits.
    </p>

    <!-- Mobile Panel explanation below diagram -->
    <div class="mobile-details-panel">
      <span class="mobile-details-title">Tap steps to explore sequence:</span>
      <div class="mobile-steps-row">
        <button
          v-for="step in steps"
          :key="step.id"
          class="mobile-step-btn"
          :class="{ active: activeStepId === step.id }"
          @click="onStepClick(step.id)"
        >
          {{ step.id }}
        </button>
      </div>

      <transition name="tooltip-fade" mode="out-in">
        <div v-if="activeStep" :key="activeStep.id" class="mobile-details-card">
          <div class="card-header">
            <span class="step-badge">Step {{ activeStep.id }}</span>
            <h4>{{ activeStep.title }}</h4>
          </div>
          <p>{{ activeStep.text }}</p>
        </div>
        <div v-else class="mobile-details-placeholder">
          Select a step circle above to explore the U-Net architecture.
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { seededRandom } from '@/assets/scripts/seededRandom'
import SharedTooltip from '@/components/SharedProject/SharedTooltip.vue'

interface Step {
  id: number
  cx: number
  cy: number
  title: string
  placement: 'top' | 'bottom' | 'left' | 'right'
  text: string
}

const steps: Step[] = [
  {
    id: 1,
    cx: 34,
    cy: 164,
    title: 'Input: a Noisy Digit',
    placement: 'right',
    text: "One 28×28 grayscale digit, blended with random noise. This is all the model sees; it isn't told how much noise was added.",
  },
  {
    id: 2,
    cx: 83,
    cy: 120,
    title: 'Convolution',
    placement: 'right',
    text: 'Small 5×5 filters slide across the image, each making a map of where its pattern shows up. The first layer turns 1 image into 32 maps.',
  },
  {
    id: 3,
    cx: 132,
    cy: 165,
    title: 'Max Pooling',
    placement: 'right',
    text: 'Keeps only the strongest value in each 2×2 patch, halving the width and height. The next filters then cover a wider area of the digit.',
  },
  {
    id: 4,
    cx: 300,
    cy: 300,
    title: 'Bottleneck',
    placement: 'top',
    text: 'At 7×7, with 64 maps, the model works with the overall shape of the digit rather than individual pixels.',
  },
  {
    id: 5,
    cx: 350,
    cy: 255,
    title: 'Upsampling',
    placement: 'left',
    text: 'Repeats each value into a 2×2 patch, doubling the size on the way back to 28×28. On its own this would look blocky.',
  },
  {
    id: 6,
    cx: 270,
    cy: 100,
    title: 'Skip Connections',
    placement: 'bottom',
    text: 'Maps saved on the way down are added to the upsampled maps of the same size, bringing back fine detail that pooling threw away.',
  },
  {
    id: 7,
    cx: 506,
    cy: 164,
    title: 'Output: the Clean Digit',
    placement: 'left',
    text: "The model's guess at the digit without noise, the same size as the input. To draw a new digit, start from pure noise and move a little toward each guess, over and over.",
  },
]

/* ── Pictures: a handwritten 7, sampled down to each level's resolution ── */
const DIGIT = [
  '00000000000000',
  '00000000000000',
  '00379999999600',
  '00599999999800',
  '00123333389600',
  '00000000079200',
  '00000000295000',
  '00000000791000',
  '00000003960000',
  '00000008920000',
  '00000029700000',
  '00000069400000',
  '00000079200000',
  '00000000000000',
].map((row) => [...row].map((value) => Number(value) / 9))

// Same mix as the notebook's corrupt(); seeded so server and client agree
const random = seededRandom(7)
const NOISE = 0.6
const noisyDigit = DIGIT.map((row) =>
  row.map((value) => value * (1 - NOISE) + random() * NOISE)
)

/** Averages a square grid down to `cells` × `cells` */
const shrink = (grid: number[][], cells: number) => {
  const block = grid.length / cells
  return Array.from({ length: cells }, (_, y) =>
    Array.from({ length: cells }, (_, x) => {
      const values = grid
        .slice(Math.floor(y * block), Math.ceil((y + 1) * block))
        .flatMap((row) =>
          row.slice(Math.floor(x * block), Math.ceil((x + 1) * block))
        )
      return values.reduce((sum, value) => sum + value, 0) / values.length
    })
  )
}

/** One path per shade, rather than one element per pixel */
const toShades = (grid: number[][]) =>
  [0.2, 0.4, 0.6, 0.8, 1]
    .map((opacity) => ({
      opacity,
      d: grid
        .flatMap((row, y) =>
          row.map((value, x) =>
            Math.round(value * 5) === Math.round(opacity * 5)
              ? `M${x} ${y}h1v1h-1z`
              : ''
          )
        )
        .join(''),
    }))
    .filter((shade) => shade.d)

// Tile size follows resolution; the number of sheets behind follows channels
const makeTile = (
  label: string,
  [x, y, size]: [number, number, number],
  [labelX, labelY]: [number, number],
  sheets: number,
  grid: number[][],
  cells: number
) => ({
  label,
  x,
  y,
  size,
  labelX,
  labelY,
  sheets,
  cells,
  shades: toShades(shrink(grid, cells)),
})

const tiles = [
  makeTile('1 × 28×28', [6, 72, 56], [34, 143], 0, noisyDigit, 14),
  makeTile('32 × 28×28', [104, 72, 56], [136, 58], 2, noisyDigit, 14),
  makeTile('64 × 14×14', [172, 189, 36], [200, 170], 4, noisyDigit, 7),
  makeTile('64 × 7×7', [234, 290, 20], [248, 326], 4, noisyDigit, 4),
  makeTile('64 × 7×7', [340, 290, 20], [354, 326], 4, DIGIT, 4),
  makeTile('32 × 14×14', [390, 189, 36], [411, 241], 2, DIGIT, 7),
  makeTile('1 × 28×28', [478, 72, 56], [506, 143], 0, DIGIT, 14),
]

const sums = [
  { x: 350, y: 207 },
  { x: 408, y: 100 },
]

const arrows = [
  // Generating: each guess feeds the next pass
  { kind: 'skip', d: 'M 506 36 V 14 H 34 V 36' },
  { kind: 'skip', d: 'M 168 100 H 397' },
  { kind: 'skip', d: 'M 222 207 H 339' },
  { kind: 'conv', d: 'M 65 100 H 101' },
  { kind: 'conv', d: 'M 137 207 H 169' },
  { kind: 'conv', d: 'M 195 300 H 231' },
  { kind: 'conv', d: 'M 268 300 H 337' },
  { kind: 'conv', d: 'M 361 207 H 387' },
  { kind: 'conv', d: 'M 419 100 H 475' },
  { kind: 'pool', d: 'M 132 131 V 202' },
  { kind: 'pool', d: 'M 190 228 V 295' },
  { kind: 'up', d: 'M 350 275 V 218' },
  { kind: 'up', d: 'M 408 180 V 111' },
]

const skips = [
  { path: 'M 132 100 H 408', size: 12, leaves: 0.086, arrives: 0.914 },
  { path: 'M 190 207 H 350', size: 8, leaves: 0.288, arrives: 0.712 },
]

const legend = [
  { kind: 'conv', name: 'Convolution', does: 'finds patterns' },
  { kind: 'pool', name: 'Max pool', does: 'halves the size' },
  { kind: 'up', name: 'Upsample', does: 'doubles the size' },
  { kind: 'skip', name: 'Skip', does: 'copies detail, then adds it' },
]

const activeStepId = ref<number | null>(null)

const activeStep = computed(() => {
  if (activeStepId.value === null) return null
  return steps.find((s) => s.id === activeStepId.value) || null
})

// Prevent hover logic from firing when a touch device is used
let isTouch = false
if (typeof window !== 'undefined') {
  window.addEventListener(
    'touchstart',
    () => {
      isTouch = true
    },
    { once: true }
  )
}

// Calculate the percentage styles for the tooltip absolute placement
// viewBox dimensions: minX=0, minY=0, width=540, height=345
const getTooltipStyle = (step: Step) => {
  const minX = 0
  const minY = 0
  const width = 540
  const height = 345

  const xPercent = ((step.cx - minX) / width) * 100
  const yPercent = ((step.cy - minY) / height) * 100

  return {
    left: `${xPercent}%`,
    top: `${yPercent}%`,
  }
}

const onStepHover = (id: number) => {
  if (isTouch) return
  activeStepId.value = id
}

const onStepLeave = () => {
  if (isTouch) return
  activeStepId.value = null
}

const onStepClick = (id: number) => {
  if (activeStepId.value === id) {
    activeStepId.value = null
  } else {
    activeStepId.value = id
  }
}
</script>

<style scoped>
.diagram-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.diagram-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 1rem 0;
}

.unet-svg {
  width: 100%;
  max-width: 540px;
  height: auto;
  display: block;
}

/* Operations, shared by the arrows, their heads and the legend */
.conv {
  stroke: #3b82f6;
}
.pool {
  stroke: #ff8008;
}
.up {
  stroke: #1fa535;
}
.skip {
  stroke: #7b8794;
  stroke-dasharray: 5 4;
}
marker .skip {
  stroke-dasharray: none;
}

.darkmode .conv {
  stroke: #7db4ff;
}
.darkmode .up {
  stroke: #3fd95a;
}
.darkmode .skip {
  stroke: #a9b5c1;
}

.joint {
  fill: #3b82f6;
}
.darkmode .joint {
  fill: #7db4ff;
}

.sum circle {
  fill: var(--background-color, #fff);
  stroke: #1fa535;
  stroke-width: 1.5;
}
.sum path {
  stroke: #1fa535;
  stroke-width: 1.5;
}
.darkmode .sum circle,
.darkmode .sum path {
  stroke: #3fd95a;
}

/* Data */
.image {
  fill: #fff;
  stroke: #7b8794;
}
.image-pixels {
  fill: #1f2937;
}
.sheet {
  fill: #dcebfa;
  stroke: #5e8db8;
}
.map-pixels {
  fill: #2f6299;
}

.packet {
  fill: #ff8008;
  stroke: #fff;
}
.packet.skipped {
  fill: #7b8794;
  stroke-dasharray: none;
}

.end-label {
  fill: #b35900;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.darkmode .end-label {
  fill: #ffc837;
}
.op-label {
  fill: var(--text-color, #1f2937);
  font-size: 11px;
  font-weight: 500;
}
.shape-label {
  fill: var(--secondary-text-color, #4b5563);
  font-size: 11px;
}

/* Legend */
.legend {
  display: grid;
  grid-template-columns: repeat(2, auto);
  gap: 0.35rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.8rem;
  text-align: left;
  color: var(--secondary-text-color, #4b5563);
}
.legend li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.legend svg {
  flex: none;
  width: 24px;
  height: 8px;
  stroke-width: 2;
}
.legend strong {
  color: var(--text-color, #1f2937);
}
.diagram-note {
  margin: 0.75rem 0 0;
  font-size: 0.75rem;
  text-align: center;
  color: var(--secondary-text-color, #4b5563);
}

@media (prefers-reduced-motion: reduce) {
  .flow {
    display: none;
  }
}

/* Covers exactly the svg (inside the wrapper's padding), so percentages line up */
.tooltip-overlay {
  position: absolute;
  inset: 1rem 0;
  max-width: 540px;
  margin: 0 auto;
  pointer-events: none;
  z-index: 10;
}

.tooltip-circle {
  fill: var(--background-color, #181818);
  stroke: #ff8008;
  stroke-width: 1.5;
  cursor: pointer;
  transition:
    fill 0.2s,
    stroke-width 0.2s,
    stroke 0.2s;
}

.step-trigger:hover .tooltip-circle,
.step-trigger:focus-visible .tooltip-circle,
.step-trigger.active .tooltip-circle {
  fill: #ff8008;
  stroke: #ff8008;
  stroke-width: 1.8;
}

.tooltip-num {
  fill: #ff8008;
  font-size: 10px;
  font-weight: 700;
  pointer-events: none;
  transition: fill 0.2s;
}

.step-trigger:hover .tooltip-num,
.step-trigger:focus-visible .tooltip-num,
.step-trigger.active .tooltip-num {
  fill: #111;
  font-weight: 800;
}

/* Mobile panel styles */
.mobile-details-panel {
  display: none;
  width: 100%;
  margin-top: 1rem;
}

.mobile-details-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--secondary-text-color, #888);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
  display: block;
}

.mobile-steps-row {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 1rem;
}

.mobile-step-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1.5px solid #ff8008;
  background: var(--background-color, #181818);
  color: #ff8008;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.mobile-step-btn.active {
  background: #ff8008;
  color: #fff;
  border-color: #ff8008;
  transform: scale(1.1);
}

.mobile-details-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 128, 8, 0.25);
  border-radius: 12px;
  padding: 1.2rem;
  animation: fadeIn 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.6rem;
}

.step-badge {
  background: rgba(255, 128, 8, 0.15);
  color: #ff8008;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 128, 8, 0.3);
}

.card-header h4 {
  margin: 0;
  font-size: 1.05rem;
  color: #b35900;
}

.darkmode .card-header h4 {
  color: #ffc837;
}

.mobile-details-card p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--secondary-text-color, #aaa);
}

.mobile-details-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.01);
  border: 1px dashed var(--outline-color, rgba(255, 255, 255, 0.1));
  border-radius: 12px;
  padding: 1.2rem;
  color: var(--secondary-text-color, #888);
  font-size: 0.85rem;
  line-height: 1.4;
  text-align: center;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Transitions */
.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition:
    opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.95);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .tooltip-overlay {
    display: none;
  }
  .mobile-details-panel {
    display: block;
  }
  .op-label,
  .end-label,
  .shape-label {
    font-size: 13px;
  }
}

.step-trigger:focus {
  outline: none;
}
.step-trigger:focus-visible .tooltip-circle {
  stroke-width: 3;
}
</style>
