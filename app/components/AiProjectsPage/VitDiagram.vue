<!--
  The Vision Transformer from PyTorch-ImgClassification (model.py, config.py),
  drawn with its real shapes: a 32×32 CIFAR-10 photo is cut into 64 patches of
  4×4 pixels, each becomes 64 numbers, a class token joins them, 6 encoder
  layers mix them, and their average is scored against 10 classes.
-->
<template>
  <div class="diagram-container">
    <div class="diagram-wrapper">
      <svg
        class="vit-svg"
        viewBox="0 0 540 345"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="vit-arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M 1 1 L 5 3 L 1 5" fill="none" class="flow-line" />
          </marker>
        </defs>

        <!-- ═══ INPUT: the photo, with the patch grid over it ═══ -->
        <text x="69" y="18" text-anchor="middle" class="end-label">INPUT</text>
        <text x="69" y="31" text-anchor="middle" class="op-label">
          Color photo
        </text>
        <g :transform="`translate(${IMG.x} ${IMG.y}) scale(${IMG.size / 32})`">
          <path
            v-for="shade in photo"
            :key="shade.fill"
            :d="shade.d"
            :fill="shade.fill"
          />
          <path :d="gridLines" class="grid" />
        </g>
        <rect
          :x="IMG.x"
          :y="IMG.y"
          :width="IMG.size"
          :height="IMG.size"
          class="frame"
        />
        <!-- The patch being looked at, in step with its token below -->
        <rect
          v-for="(token, i) in patchTokens"
          :key="`focus-${token.n}`"
          :x="IMG.x + token.col * (IMG.size / 8)"
          :y="IMG.y + token.row * (IMG.size / 8)"
          :width="IMG.size / 8"
          :height="IMG.size / 8"
          class="focus"
          :class="{ held: token.n === '28' }"
          :style="{ animationDelay: `${(i + 1) * BEAT}s` }"
        />
        <text x="69" y="164" text-anchor="middle" class="shape-label">
          3 colors × 32×32 pixels
        </text>

        <!-- ═══ PATCHES → TOKENS ═══ -->
        <path
          d="M 128 54 H 228"
          class="flow-line"
          marker-end="url(#vit-arrow)"
        />
        <text x="178" y="34" text-anchor="middle" class="op-label">
          cut into
        </text>
        <text x="178" y="47" text-anchor="middle" class="op-label">
          64 patches
        </text>

        <g v-for="token in patchTokens" :key="`patch-${token.n}`">
          <text :x="token.x" y="34" text-anchor="middle" class="shape-label">
            {{ token.n }}
          </text>
          <g :transform="`translate(${token.x - 14} 40) scale(7)`">
            <path
              v-for="shade in token.pixels"
              :key="shade.fill"
              :d="shade.d"
              :fill="shade.fill"
            />
          </g>
          <rect :x="token.x - 14" y="40" width="28" height="28" class="frame" />
          <path
            :d="`M ${token.x} 71 V 84`"
            class="flow-line"
            marker-end="url(#vit-arrow)"
          />
        </g>
        <text
          v-for="x in [334, 463]"
          :key="`gap-${x}`"
          :x="x"
          y="58"
          text-anchor="middle"
          class="op-label"
        >
          …
        </text>
        <text x="205" y="80" text-anchor="middle" class="class-label">
          class
        </text>

        <!-- Each token: 64 numbers (8 drawn), position already added -->
        <g v-for="token in tokens" :key="`vec-${token.n}`">
          <rect
            v-for="(value, k) in token.vector"
            :key="k"
            :x="token.x - 8"
            :y="88 + k * 6"
            width="16"
            height="6"
            :fill-opacity="value"
            :class="token.n === 'C' ? 'cell class-cell' : 'cell'"
          />
          <rect
            :x="token.x - 8"
            y="88"
            width="16"
            height="48"
            class="vector"
            :class="{ 'class-vector': token.n === 'C' }"
          />
        </g>
        <text x="355" y="153" text-anchor="middle" class="op-label">
          65 tokens of 64 numbers, each with its position added
        </text>
        <path
          d="M 355 158 V 184"
          class="flow-line"
          marker-end="url(#vit-arrow)"
        />

        <!-- ═══ ENCODER: every token looks at every other ═══ -->
        <rect
          v-for="n in [2, 1]"
          :key="`layer-${n}`"
          :x="182 + n * 4"
          :y="190 - n * 4"
          width="340"
          height="122"
          rx="10"
          class="layer"
        />
        <rect
          x="182"
          y="190"
          width="340"
          height="122"
          rx="10"
          class="encoder"
        />
        <text x="352" y="209" text-anchor="middle" class="title-label">
          Transformer encoder × 6
        </text>
        <g
          v-for="(token, i) in tokens"
          :key="`attn-${token.n}`"
          class="attention"
          :class="{ held: token.n === '28' }"
          :style="{ animationDelay: `${i * BEAT}s` }"
        >
          <path
            v-for="arc in token.arcs"
            :key="arc.d"
            :d="arc.d"
            :stroke-width="arc.weight"
            class="arc"
          />
        </g>
        <g v-for="token in tokens" :key="`dot-${token.n}`">
          <circle
            :cx="token.x"
            cy="290"
            r="9"
            :class="token.n === 'C' ? 'dot class-dot' : 'dot'"
          />
          <text :x="token.x" y="293.5" text-anchor="middle" class="dot-label">
            {{ token.n }}
          </text>
        </g>
        <text x="352" y="333" text-anchor="middle" class="op-label">
          self-attention with 8 heads, then a small feed-forward network
        </text>

        <!-- ═══ OUTPUT: average every token, then score each class ═══ -->
        <path
          d="M 180 262 H 128"
          class="flow-line"
          marker-end="url(#vit-arrow)"
        />
        <text x="154" y="254" text-anchor="middle" class="op-label">
          average
        </text>
        <text x="154" y="276" text-anchor="middle" class="shape-label">
          65 → 1
        </text>

        <text x="66" y="198" text-anchor="middle" class="end-label">
          OUTPUT
        </text>
        <g v-for="(item, i) in scores" :key="item.name">
          <text
            x="60"
            :y="222 + i * 12"
            text-anchor="end"
            class="score-label"
            :class="{ top: i === TOP }"
          >
            {{ item.name }}
          </text>
          <rect
            x="64"
            :y="214 + i * 12"
            :width="item.width"
            height="9"
            rx="2"
            :class="i === TOP ? 'bar top' : 'bar'"
          />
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

    <p class="diagram-note">
      Only 8 of each token's 64 numbers are drawn. Scores are an example, not a
      real prediction.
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
          Select a step circle above to follow a photo through the model.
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
    cx: 124,
    cy: 40,
    title: 'Input: a Small Photo',
    placement: 'right',
    text: 'One 32×32 color photo from CIFAR-10, a set of 60,000 pictures in 10 classes such as ships, cats and trucks.',
  },
  {
    id: 2,
    cx: 166,
    cy: 70,
    title: 'Cut Into Patches',
    placement: 'bottom',
    text: 'The photo is cut into an 8×8 grid of patches, 4×4 pixels each. The model reads these 64 patches the way a language model reads words.',
  },
  {
    id: 3,
    cx: 528,
    cy: 112,
    title: 'Patch Embedding and Position',
    placement: 'left',
    text: "A learned layer turns each patch into a list of 64 numbers. A learned position is added to each list, since attention on its own doesn't know where a patch came from.",
  },
  {
    id: 4,
    cx: 183,
    cy: 112,
    title: 'Class Token',
    placement: 'right',
    text: 'One extra learned token is put in front of the 64 patches, giving 65 tokens in all.',
  },
  {
    id: 5,
    cx: 182,
    cy: 190,
    title: 'Transformer Encoder',
    placement: 'right',
    text: 'In each of 6 layers, every token looks at every other token (self-attention, 8 heads at once) and takes in what it needs, then passes through a small feed-forward network. A patch of hull can learn there is water below it.',
  },
  {
    id: 6,
    cx: 154,
    cy: 294,
    title: 'Average',
    placement: 'right',
    text: 'The 65 tokens are averaged into one list of 64 numbers that sums up the whole photo.',
  },
  {
    id: 7,
    cx: 20,
    cy: 194,
    title: 'Output: 10 Scores',
    placement: 'right',
    text: 'A final layer turns that summary into one score per class, and the highest wins. The improved model got about 85% of test photos right, up from 10% (guessing) at the start.',
  },
]

/* ── The photo: a ship at sea, 32×32 like CIFAR-10 ── */
const SKY = '#a9d5f0'
const pixel = (x: number, y: number) => {
  if (x >= 16 && x <= 19 && y >= 4 && y <= 10)
    return y <= 5 ? '#222831' : '#d9482b'
  if (y >= 11 && y <= 16 && x >= 9 && x <= 22) {
    return y >= 13 && y <= 14 && x % 3 === 1 ? '#3b6a94' : '#f2f2ee'
  }
  if (y >= 17 && y <= 22 && x >= 3 + (y - 17) && x <= 28 - (y - 17)) {
    return y >= 21 ? '#8b2e2e' : '#26364d'
  }
  if (y >= 20) return (x + 2 * y) % 7 === 0 ? '#4a90bd' : '#2d6f9e'
  if (
    y >= 2 &&
    y <= 4 &&
    x >= 2 + (y === 2 ? 2 : 0) &&
    x <= 9 - (y === 2 ? 2 : 0)
  ) {
    return '#ffffff'
  }
  return y < 8 ? '#8cc4ea' : SKY
}

/** One path per color over a square of the photo, rather than one rect per pixel */
const paint = (left: number, top: number, size: number) => {
  const byColor = new Map<string, string>()
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const fill = pixel(left + x, top + y)
      byColor.set(fill, (byColor.get(fill) ?? '') + `M${x} ${y}h1v1h-1z`)
    }
  }
  return [...byColor].map(([fill, d]) => ({ fill, d }))
}

const IMG = { x: 14, y: 40, size: 110 }
const photo = paint(0, 0, 32)
const gridLines = Array.from({ length: 7 }, (_, i) => (i + 1) * 4)
  .map((p) => `M${p} 0V32M0 ${p}H32`)
  .join('')

/* ── Tokens: the class token and five of the 64 patches ── */
const BEAT = 1.2 // seconds each token is in focus
const random = seededRandom(32)
const SLOTS: Array<[string, number]> = [
  ['C', 205],
  ['1', 248],
  ['2', 291],
  ['28', 377],
  ['29', 420],
  ['64', 506],
]

// Strongest links first: the hull and cabin patches attend to each other
const LINKS: Record<string, number> = { '28-29': 3, 'C-28': 2.2, 'C-29': 2.2 }
const weight = (a: string, b: string) =>
  LINKS[`${a}-${b}`] ?? LINKS[`${b}-${a}`] ?? 0.7 + random() * 0.9

const tokens = SLOTS.map(([n, x]) => ({
  n,
  x,
  vector: Array.from({ length: 8 }, () => 0.15 + random() * 0.85),
  arcs: SLOTS.filter(([m]) => m !== n).map(([m, x2]) => {
    const lift = 10 + Math.abs(x2 - x) * 0.16
    return {
      d: `M ${x} 281 Q ${(x + x2) / 2} ${281 - lift * 2} ${x2} 281`,
      weight: weight(n, m),
    }
  }),
}))

const patchTokens = tokens
  .filter((token) => token.n !== 'C')
  .map((token) => {
    const index = Number(token.n) - 1
    const row = Math.floor(index / 8)
    const col = index % 8
    return { ...token, row, col, pixels: paint(col * 4, row * 4, 4) }
  })

/* ── Output: an example set of scores, ship on top ── */
const TOP = 8
const scores = [
  ['airplane', 18],
  ['automobile', 6],
  ['bird', 5],
  ['cat', 3],
  ['deer', 2],
  ['dog', 2],
  ['frog', 3],
  ['horse', 2],
  ['ship', 54],
  ['truck', 9],
].map(([name, width]) => ({ name: name as string, width: width as number }))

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

.vit-svg {
  width: 100%;
  max-width: 540px;
  height: auto;
  display: block;
}

.flow-line {
  fill: none;
  stroke: #7b8794;
  stroke-width: 1.6;
}
.darkmode .flow-line {
  stroke: #a9b5c1;
}

.grid {
  stroke: #fff;
  stroke-width: 0.12;
  stroke-opacity: 0.8;
}
.frame {
  fill: none;
  stroke: #7b8794;
  stroke-width: 1;
}

/* One patch at a time lights up in the photo, and its links in the encoder */
.focus {
  fill: none;
  stroke: #ff8008;
  stroke-width: 2.5;
  opacity: 0;
  animation: focusCycle 7.2s infinite;
}
.attention {
  opacity: 0;
  animation: focusCycle 7.2s infinite;
}
@keyframes focusCycle {
  0%,
  16.6% {
    opacity: 1;
  }
  17%,
  100% {
    opacity: 0;
  }
}

.cell {
  fill: #2f6299;
}
.class-cell {
  fill: #ff8008;
}
.darkmode .cell {
  fill: #7db4ff;
}
.vector {
  fill: none;
  stroke: #5e8db8;
}
.class-vector {
  stroke: #ff8008;
}

.layer,
.encoder {
  fill: var(--background-color, #fff);
  stroke: #3b82f6;
  stroke-width: 1.5;
}
.layer {
  stroke-opacity: 0.45;
}
.darkmode .layer,
.darkmode .encoder {
  stroke: #7db4ff;
}

.arc {
  fill: none;
  stroke: #ff8008;
  stroke-opacity: 0.75;
  stroke-linecap: round;
}
.dot {
  fill: #dcebfa;
  stroke: #5e8db8;
}
.class-dot {
  fill: #ffe3c7;
  stroke: #ff8008;
}
.dot-label {
  fill: #1f2937;
  font-size: 8px;
  font-weight: 700;
}

.bar {
  fill: #9fb3c8;
}
.bar.top {
  fill: #ff8008;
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
.title-label {
  fill: var(--text-color, #1f2937);
  font-size: 12px;
  font-weight: 700;
}
.op-label {
  fill: var(--text-color, #1f2937);
  font-size: 11px;
  font-weight: 500;
}
.shape-label,
.score-label {
  fill: var(--secondary-text-color, #4b5563);
  font-size: 10px;
}
.class-label {
  fill: #b35900;
  font-size: 10px;
  font-weight: 700;
}
.darkmode .class-label {
  fill: #ffc837;
}
.score-label.top {
  fill: var(--text-color, #1f2937);
  font-weight: 700;
}

.diagram-note {
  margin: 0.25rem 0 0;
  font-size: 0.75rem;
  text-align: center;
  color: var(--secondary-text-color, #4b5563);
}

/* Without motion, hold on the cabin patch and its links */
@media (prefers-reduced-motion: reduce) {
  .focus,
  .attention {
    animation: none;
  }
  .focus.held,
  .attention.held {
    opacity: 1;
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
}

.step-trigger:focus {
  outline: none;
}
.step-trigger:focus-visible .tooltip-circle {
  stroke-width: 3;
}
</style>
