<template>
  <div class="diagram-container">
    <div class="diagram-wrapper">
      <svg
        class="transformer-svg"
        viewBox="-30 180 620 620"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <!-- Heads point along +x; orient="auto" turns them to follow each line -->
          <marker
            id="arrUp"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path
              d="M 1 1 L 7 4 L 1 7"
              fill="none"
              class="flow-line"
              stroke-width="1.2"
            />
          </marker>
        </defs>

        <!-- ═════════ ENCODER (left, x=130 center) ═════════ -->
        <text x="130" y="758" text-anchor="middle" class="svg-label">
          Inputs
        </text>
        <line
          x1="130"
          y1="745"
          x2="130"
          y2="730"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Input Embedding -->
        <rect
          x="58"
          y="698"
          width="144"
          height="28"
          rx="5"
          class="blk embedding"
        />
        <text x="130" y="716" text-anchor="middle" class="blk-txt">
          Input Embedding
        </text>
        <line
          x1="130"
          y1="698"
          x2="130"
          y2="680"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Positional Encoding ⊕ -->
        <circle
          cx="130"
          cy="668"
          r="10"
          fill="none"
          stroke="#888"
          stroke-width="1"
        />
        <text x="130" y="672" text-anchor="middle" class="pe-plus">⊕</text>
        <text x="10" y="672" text-anchor="start" class="pe-label">
          Positional Encoding
        </text>
        <line
          x1="130"
          y1="658"
          x2="130"
          y2="638"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Encoder Nx box -->
        <rect
          x="44"
          y="450"
          width="172"
          height="186"
          rx="8"
          fill="none"
          class="dashed-boundary"
          stroke-width="1"
          stroke-dasharray="5 3"
        />
        <text x="34" y="548" text-anchor="middle" class="nx-label">N×</text>

        <!-- Multi-Head Attention -->
        <rect
          x="58"
          y="598"
          width="144"
          height="28"
          rx="5"
          class="blk attention"
        />
        <text x="130" y="616" text-anchor="middle" class="blk-txt">
          Multi-Head Attention
        </text>
        <path
          d="M 58 612 L 48 612 L 48 568 L 58 568"
          class="flow-line"
          stroke-width="1"
          fill="none"
          stroke-dasharray="3 2"
          opacity="0.5"
        />
        <line
          x1="130"
          y1="598"
          x2="130"
          y2="578"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Add & Norm 1 -->
        <rect
          x="58"
          y="550"
          width="144"
          height="24"
          rx="5"
          class="blk addnorm"
        />
        <text x="130" y="566" text-anchor="middle" class="blk-txt">
          Add & Norm
        </text>
        <line
          x1="130"
          y1="550"
          x2="130"
          y2="530"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Feed Forward -->
        <rect
          x="58"
          y="500"
          width="144"
          height="28"
          rx="5"
          class="blk feedforward"
        />
        <text x="130" y="518" text-anchor="middle" class="blk-txt">
          Feed Forward
        </text>
        <path
          d="M 58 514 L 48 514 L 48 470 L 58 470"
          class="flow-line"
          stroke-width="1"
          fill="none"
          stroke-dasharray="3 2"
          opacity="0.5"
        />
        <line
          x1="130"
          y1="500"
          x2="130"
          y2="480"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Add & Norm 2 -->
        <rect
          x="58"
          y="454"
          width="144"
          height="24"
          rx="5"
          class="blk addnorm"
        />
        <text x="130" y="470" text-anchor="middle" class="blk-txt">
          Add & Norm
        </text>

        <!-- ═════════ DECODER (right, x=370 center) ═════════ -->
        <text x="370" y="758" text-anchor="middle" class="svg-label">
          Outputs
        </text>
        <text x="370" y="770" text-anchor="middle" class="svg-label-sm">
          (shifted right)
        </text>
        <line
          x1="370"
          y1="745"
          x2="370"
          y2="730"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Output Embedding -->
        <rect
          x="298"
          y="698"
          width="144"
          height="28"
          rx="5"
          class="blk embedding"
        />
        <text x="370" y="716" text-anchor="middle" class="blk-txt">
          Output Embedding
        </text>
        <line
          x1="370"
          y1="698"
          x2="370"
          y2="680"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Positional Encoding ⊕ -->
        <circle
          cx="370"
          cy="668"
          r="10"
          fill="none"
          stroke="#888"
          stroke-width="1"
        />
        <text x="370" y="672" text-anchor="middle" class="pe-plus">⊕</text>
        <text x="465" y="672" text-anchor="start" class="pe-label">
          Positional Encoding
        </text>
        <line
          x1="370"
          y1="658"
          x2="370"
          y2="638"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Decoder Nx box -->
        <rect
          x="284"
          y="354"
          width="172"
          height="282"
          rx="8"
          fill="none"
          class="dashed-boundary"
          stroke-width="1"
          stroke-dasharray="5 3"
        />
        <text x="466" y="500" text-anchor="middle" class="nx-label">N×</text>

        <!-- Masked Multi-Head Attention -->
        <rect
          x="298"
          y="598"
          width="144"
          height="28"
          rx="5"
          class="blk attention masked"
        />
        <text x="370" y="611" text-anchor="middle" class="blk-txt">
          Masked Multi-Head
        </text>
        <text x="370" y="621" text-anchor="middle" class="blk-txt">
          Attention
        </text>
        <path
          d="M 298 612 L 288 612 L 288 568 L 298 568"
          class="flow-line"
          stroke-width="1"
          fill="none"
          stroke-dasharray="3 2"
          opacity="0.5"
        />
        <line
          x1="370"
          y1="598"
          x2="370"
          y2="578"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Add & Norm 1 (decoder) -->
        <rect
          x="298"
          y="550"
          width="144"
          height="24"
          rx="5"
          class="blk addnorm"
        />
        <text x="370" y="566" text-anchor="middle" class="blk-txt">
          Add & Norm
        </text>
        <line
          x1="370"
          y1="550"
          x2="370"
          y2="530"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Multi-Head Attention (cross-attention) -->
        <rect
          x="298"
          y="500"
          width="144"
          height="28"
          rx="5"
          class="blk attention"
          :class="{ meeting: isMeeting }"
        />
        <text x="370" y="518" text-anchor="middle" class="blk-txt">
          Multi-Head Attention
        </text>
        <path
          d="M 298 514 L 288 514 L 288 470 L 298 470"
          class="flow-line"
          stroke-width="1"
          fill="none"
          stroke-dasharray="3 2"
          opacity="0.5"
        />
        <line
          x1="370"
          y1="500"
          x2="370"
          y2="480"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Add & Norm 2 (decoder) -->
        <rect
          x="298"
          y="454"
          width="144"
          height="24"
          rx="5"
          class="blk addnorm"
        />
        <text x="370" y="470" text-anchor="middle" class="blk-txt">
          Add & Norm
        </text>
        <line
          x1="370"
          y1="454"
          x2="370"
          y2="434"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Feed Forward (decoder) -->
        <rect
          x="298"
          y="404"
          width="144"
          height="28"
          rx="5"
          class="blk feedforward"
        />
        <text x="370" y="422" text-anchor="middle" class="blk-txt">
          Feed Forward
        </text>
        <path
          d="M 298 418 L 288 418 L 288 374 L 298 374"
          class="flow-line"
          stroke-width="1"
          fill="none"
          stroke-dasharray="3 2"
          opacity="0.5"
        />
        <line
          x1="370"
          y1="404"
          x2="370"
          y2="384"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Add & Norm 3 (decoder) -->
        <rect
          x="298"
          y="358"
          width="144"
          height="24"
          rx="5"
          class="blk addnorm"
        />
        <text x="370" y="374" text-anchor="middle" class="blk-txt">
          Add & Norm
        </text>
        <line
          x1="370"
          y1="358"
          x2="370"
          y2="318"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- ═════════ ABOVE THE Nx BLOCK ═════════ -->
        <!-- Linear -->
        <rect
          x="298"
          y="288"
          width="144"
          height="26"
          rx="5"
          class="blk linear-blk"
        />
        <text x="370" y="305" text-anchor="middle" class="blk-txt">Linear</text>
        <line
          x1="370"
          y1="288"
          x2="370"
          y2="268"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Softmax -->
        <rect
          x="298"
          y="240"
          width="144"
          height="26"
          rx="5"
          class="blk softmax-blk"
        />
        <text x="370" y="257" text-anchor="middle" class="blk-txt">
          Softmax
        </text>
        <line
          x1="370"
          y1="240"
          x2="370"
          y2="220"
          class="flow-line"
          stroke-width="1.2"
          marker-end="url(#arrUp)"
        />

        <!-- Output Probabilities -->
        <text x="370" y="210" text-anchor="middle" class="svg-label">
          Output Probabilities
        </text>

        <!-- ═════════ CROSS-ATTENTION CONNECTION ═════════ -->
        <path
          d="M 202 466 L 240 466 L 240 514 L 298 514"
          stroke="#ff8008"
          stroke-width="2"
          fill="none"
          stroke-dasharray="6 3"
          class="cross-path"
        />

        <!-- ═════════ ONE WORD AT A TIME: the decoding loop ═════════ -->
        <path :d="loopPath" class="loop-line" marker-end="url(#arrUp)" />
        <text
          x="0"
          y="0"
          text-anchor="middle"
          class="loop-label"
          transform="translate(560 430) rotate(90)"
        >
          add the chosen word, run the decoder again
        </text>
        <text
          v-if="prediction"
          x="370"
          y="196"
          text-anchor="middle"
          class="prediction"
        >
          next word: “{{ prediction }}”
        </text>

        <!-- What each dot carries -->
        <g class="key">
          <circle cx="-14" cy="204" r="5" class="packet source" />
          <text x="-4" y="207.5">English sentence (encoder)</text>
          <circle cx="-14" cy="222" r="5" class="packet target" />
          <text x="-4" y="226">Italian so far (decoder)</text>
          <circle cx="-14" cy="240" r="5" class="packet mixed" />
          <text x="-4" y="244">Italian after reading the English</text>
        </g>

        <!-- Example sentence going in, and the translation so far -->
        <g v-for="chip in inputChips" :key="`in-${chip.x}`">
          <rect
            :x="chip.x"
            y="779"
            :width="chip.width"
            height="15"
            rx="3"
            class="chip"
          />
          <text
            :x="chip.x + chip.width / 2"
            y="790"
            text-anchor="middle"
            class="chip-txt"
          >
            {{ chip.text }}
          </text>
        </g>
        <g v-for="(chip, i) in outputChips" :key="`out-${chip.text}`">
          <rect
            :x="chip.x"
            y="779"
            :width="chip.width"
            height="15"
            rx="3"
            class="chip"
            :class="{ newest: i > 0 && i === outputChips.length - 1 }"
          />
          <text
            :x="chip.x + chip.width / 2"
            y="790"
            text-anchor="middle"
            class="chip-txt"
          >
            {{ chip.text }}
          </text>
        </g>

        <!-- Packets: the sentence, the encoder's output, the next word -->
        <circle
          v-for="packet in packets"
          :key="packet.kind"
          :cx="packet.x"
          :cy="packet.y"
          :r="packet.r ?? 4"
          :class="['packet', packet.kind]"
        />

        <!-- ═════════ TOOLTIP STEP INDICATORS ═════════ -->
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
          <!-- Invisible larger touch target for easier tapping on mobile -->
          <circle
            :cx="step.cx"
            :cy="step.cy"
            r="20"
            fill="white"
            opacity="0"
            style="cursor: pointer; pointer-events: all"
          />

          <!-- Visible indicator circle with solid background to mask underlying diagram elements -->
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
          Select a step circle above to explore the Transformer flow.
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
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
    cx: 208,
    cy: 712,
    title: 'Input Embedding',
    placement: 'right',
    text: 'Maps each input token to a dense vector of dimension d_model. This learned lookup table is the first transformation from discrete tokens to continuous representations.',
  },
  {
    id: 2,
    cx: 175,
    cy: 668,
    title: 'Positional Encoding',
    placement: 'right',
    text: 'Sine and cosine functions inject sequence-order information into the embeddings, since transformers have no inherent notion of position.',
  },
  {
    id: 3,
    cx: 208,
    cy: 612,
    title: 'Multi-Head Attention',
    placement: 'right',
    text: 'Queries, Keys, and Values are linearly projected into multiple subspaces. Each "head" learns different relationships, then results are concatenated.',
  },
  {
    id: 4,
    cx: 208,
    cy: 562,
    title: 'Add & Norm',
    placement: 'right',
    text: "A residual connection adds the sub-layer's input back to its output, then Layer Normalization stabilizes training by normalizing activations.",
  },
  {
    id: 5,
    cx: 208,
    cy: 514,
    title: 'Feed Forward Network',
    placement: 'right',
    text: 'Two linear transformations with a ReLU activation in between, applied independently to each position. Expands then contracts the representation.',
  },
  {
    id: 6,
    cx: 448,
    cy: 612,
    title: 'Masked Multi-Head Attention',
    placement: 'left',
    text: 'Same as multi-head attention, but future positions are masked to prevent the decoder from "cheating" by looking ahead during training.',
  },
  {
    id: 7,
    cx: 240,
    cy: 490,
    title: 'Cross-Attention',
    placement: 'top',
    text: 'The encoder\'s output becomes the Keys and Values, while the decoder provides the Queries. This is how the decoder "reads" the source sequence.',
  },
  {
    id: 8,
    cx: 448,
    cy: 253,
    title: 'Output Probabilities',
    placement: 'left',
    text: 'The linear layer maps to vocabulary size, then softmax normalizes into a probability distribution for the next token prediction.',
  },
  {
    id: 9,
    cx: 574,
    cy: 290,
    title: 'One Word at a Time',
    placement: 'left',
    text: "The encoder reads the English sentence once. The decoder then runs once per word: it takes the Italian so far, reads the encoder's output, and picks the likeliest next word, which is added to its input for the next run. It stops at [EOS] (end of sentence).",
  },
]

/* ── Example run: English in, Italian out, as the model was trained (en → it) ── */
const SOURCE = ['The', 'house', 'is', 'small']
const TARGET = ['La', 'casa', 'è', 'piccola', '[EOS]']

/** Lays out words as chips in a row centered on `center` */
const layoutChips = (words: string[], center: number) => {
  const widths = words.map((word) => 8 + word.length * 5.4)
  const total = widths.reduce((sum, w) => sum + w, 0) + (words.length - 1) * 4
  let x = center - total / 2
  return words.map((text, i) => {
    const chip = { text, x, width: widths[i] as number }
    x += chip.width + 4
    return chip
  })
}

/** The point a fraction of the way along a path of straight segments */
type Point = [number, number]
const along = (points: Point[], fraction: number) => {
  const lengths = points
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - points[i]![0], p[1] - points[i]![1]))
  let left =
    Math.min(Math.max(fraction, 0), 1) * lengths.reduce((a, b) => a + b, 0)
  for (let i = 0; i < lengths.length; i++) {
    const length = lengths[i] as number
    if (left <= length || i === lengths.length - 1) {
      const [x1, y1] = points[i] as Point
      const [x2, y2] = points[i + 1] as Point
      const f = length ? left / length : 0
      return { x: x1 + (x2 - x1) * f, y: y1 + (y2 - y1) * f }
    }
    left -= length
  }
  return { x: points[0]![0], y: points[0]![1] }
}

// Timeline, in seconds
const ENCODE = 2.6 // the sentence rises through the encoder once
const STEP = 3.8 // one decoder run per output word
const HOLD = 2.5 // show the finished translation before starting over
const CYCLE = ENCODE + STEP * TARGET.length + HOLD

// Up through the encoder, then over to where its output leaves
const ENCODER_PATH: Point[] = [
  [130, 772],
  [130, 466],
  [202, 466],
]
// Into the middle of the cross-attention block, where the two meet
const CROSS_PATH: Point[] = [
  [202, 466],
  [240, 466],
  [240, 514],
  [370, 514],
]
const DECODER_PATH: Point[] = [
  [370, 772],
  [370, 214],
]
const time = ref(0)
const finished = ref(false) // reduced motion: show the result, no movement

const run = computed(() => {
  if (finished.value) return { step: TARGET.length, phase: 0 }
  const t = time.value - ENCODE
  if (t < 0) return { step: -1, phase: time.value / ENCODE }
  const step = Math.floor(t / STEP)
  return step >= TARGET.length
    ? { step: TARGET.length, phase: 0 }
    : { step, phase: (t - step * STEP) / STEP }
})

// Within one decoder run (fractions of STEP):
const TO_CROSS = 0.25 // Italian rises to cross-attention
const MERGE = 0.38 // the English copy has arrived; the two are combined
const RISE = 0.6 // the combined dot rises to the output
const SHOW = 0.75 // the chosen word is shown, then loops back down
const COPY_LEAVES = 0.08 // the English copy sets off from the encoder

const inputChips = layoutChips(SOURCE, 130)
const outputChips = computed(() => {
  const { step, phase } = run.value
  const done = step < 0 ? 0 : step + (phase >= 1 - 1e-9 ? 1 : 0)
  return layoutChips(['[SOS]', ...TARGET.slice(0, done)], 370)
})

const prediction = computed(() => {
  const { step, phase } = run.value
  return step >= 0 && step < TARGET.length && phase >= RISE ? TARGET[step] : ''
})

const loopEnd = computed(() => {
  const last = outputChips.value[outputChips.value.length - 1]!
  return last.x + last.width + 4
})
const loopPath = computed(
  () => `M 446 206 H 574 V 786.5 H ${(loopEnd.value + 8).toFixed(1)}`
)

const isMeeting = computed(() => {
  const { step, phase } = run.value
  return (
    step >= 0 &&
    step < TARGET.length &&
    phase >= TO_CROSS - 0.02 &&
    phase < MERGE
  )
})

const packets = computed(() => {
  const { step, phase } = run.value
  if (step < 0) return [{ kind: 'source', ...along(ENCODER_PATH, phase) }]
  if (step >= TARGET.length) return []
  // The encoded English waits at the top of the encoder for every run
  const list: Array<{ kind: string; x: number; y: number; r?: number }> = [
    { kind: 'source', x: 202, y: 466 },
  ]
  if (phase < TO_CROSS) {
    list.push({
      kind: 'target',
      ...along(DECODER_PATH.slice(0, 1).concat([[370, 514]]), phase / TO_CROSS),
    })
  } else if (phase < MERGE) {
    // Both sit in the block, then become one dot carrying both
    const f = (phase - TO_CROSS) / (MERGE - TO_CROSS)
    list.push(
      f < 0.45
        ? { kind: 'target', x: 370, y: 514 }
        : {
            kind: 'mixed',
            x: 370,
            y: 514,
            r: 4 + 3 * Math.sin(Math.PI * Math.min((f - 0.45) / 0.55, 1)) + 1,
          }
    )
  } else if (phase < RISE) {
    list.push({
      kind: 'mixed',
      r: 5,
      ...along(
        [
          [370, 514],
          [370, 214],
        ],
        (phase - MERGE) / (RISE - MERGE)
      ),
    })
  } else if (phase >= SHOW) {
    const back: Point[] = [
      [446, 206],
      [574, 206],
      [574, 786.5],
      [loopEnd.value + 8, 786.5],
    ]
    list.push({ kind: 'target', ...along(back, (phase - SHOW) / (1 - SHOW)) })
  }
  // The copy of the English leaves in time to arrive with the Italian
  if (phase >= COPY_LEAVES && phase < TO_CROSS + 0.05) {
    const f = (phase - COPY_LEAVES) / (TO_CROSS - COPY_LEAVES)
    if (f <= 1) list.push({ kind: 'memory', ...along(CROSS_PATH, f) })
    else list.push({ kind: 'memory', x: 370, y: 514 })
  }
  return list
})

let frame = 0
let start = 0
let lastPaint = 0
const tick = (now: number) => {
  if (!start) start = now
  // About 30 frames a second is plenty for a few dots
  if (now - lastPaint > 33) {
    time.value = ((now - start) / 1000) % CYCLE
    lastPaint = now
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finished.value = true
    return
  }
  frame = requestAnimationFrame(tick)
})

onUnmounted(() => cancelAnimationFrame(frame))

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
// viewBox dimensions: minX=-30, minY=180, width=620, height=620
const getTooltipStyle = (step: Step) => {
  const minX = -30
  const minY = 180
  const width = 620
  const height = 620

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

.transformer-svg {
  width: 100%;
  max-width: 540px;
  height: auto;
  display: block;
}

.svg-label {
  fill: var(--text-color, #1f2937);
  font-size: 12px;
  font-weight: 600;
  transition: fill 0.3s ease;
}

.darkmode .svg-label {
  fill: #e0e0e0;
}

.svg-label-sm {
  fill: var(--secondary-text-color, #4b5563);
  font-size: 10px;
  transition: fill 0.3s ease;
}

.darkmode .svg-label-sm {
  fill: #888;
}

.flow-line {
  stroke: #555;
  transition: stroke 0.3s ease;
}

.darkmode .flow-line {
  stroke: #b4bec9;
}

.dashed-boundary {
  stroke: rgba(0, 0, 0, 0.3);
  transition: stroke 0.3s ease;
}

.darkmode .dashed-boundary {
  stroke: rgba(255, 255, 255, 0.18);
}

.blk {
  stroke-width: 1.5;
  transition:
    fill 0.3s ease,
    stroke 0.3s ease;
}

.blk.embedding {
  fill: rgba(244, 63, 94, 0.05);
  stroke: rgba(244, 63, 94, 0.5);
}
.blk.attention {
  fill: rgba(245, 158, 11, 0.05);
  stroke: rgba(245, 158, 11, 0.5);
}
.blk.attention.masked {
  fill: rgba(245, 158, 11, 0.08);
  stroke: rgba(245, 158, 11, 0.6);
}
.blk.addnorm {
  fill: rgba(234, 179, 8, 0.04);
  stroke: rgba(234, 179, 8, 0.5);
}
.blk.feedforward {
  fill: rgba(59, 130, 246, 0.05);
  stroke: rgba(59, 130, 246, 0.5);
}
.blk.linear-blk {
  fill: rgba(139, 92, 246, 0.05);
  stroke: rgba(139, 92, 246, 0.5);
}
.blk.softmax-blk {
  fill: rgba(16, 185, 129, 0.05);
  stroke: rgba(16, 185, 129, 0.5);
}

.darkmode .blk.embedding {
  fill: rgba(251, 209, 215, 0.15);
  stroke: #fbd1d7;
}
.darkmode .blk.attention {
  fill: rgba(250, 209, 158, 0.15);
  stroke: #fad19e;
}
.darkmode .blk.attention.masked {
  fill: rgba(250, 209, 158, 0.25);
  stroke: #fad19e;
}
.darkmode .blk.addnorm {
  fill: rgba(236, 236, 159, 0.12);
  stroke: #ecec9f;
}
.darkmode .blk.feedforward {
  fill: rgba(179, 222, 244, 0.15);
  stroke: #b3def4;
}
.darkmode .blk.linear-blk {
  fill: rgba(209, 210, 235, 0.15);
  stroke: #d1d2eb;
}
.darkmode .blk.softmax-blk {
  fill: rgba(189, 224, 181, 0.15);
  stroke: #bde0b5;
}

.blk-txt {
  fill: var(--text-color, #1f2937);
  font-size: 10px;
  font-weight: 500;
  transition: fill 0.3s ease;
}

.darkmode .blk-txt {
  fill: #e0e0e0;
}

.pe-plus {
  fill: var(--text-color, #1f2937);
  font-size: 14px;
  transition: fill 0.3s ease;
}

.darkmode .pe-plus {
  fill: #e0e0e0;
}

.pe-label {
  fill: var(--secondary-text-color, #4b5563);
  font-size: 9px;
  transition: fill 0.3s ease;
}

.darkmode .pe-label {
  fill: #888;
}

.nx-label {
  fill: var(--secondary-text-color, #4b5563);
  font-size: 14px;
  font-weight: 700;
  transition: fill 0.3s ease;
}

.darkmode .nx-label {
  fill: #888;
}

.loop-line {
  fill: none;
  stroke: #ff8008;
  stroke-width: 1.2;
  stroke-dasharray: 4 3;
  opacity: 0.7;
}

.prediction {
  fill: #b35900;
  font-size: 11px;
  font-weight: 700;
}
.darkmode .prediction {
  fill: #ffc837;
}

.chip {
  fill: var(--background-color, #fff);
  stroke: #9aa5b1;
  stroke-width: 1;
}
.chip.newest {
  stroke: #ff8008;
  stroke-width: 1.5;
}
.chip-txt {
  fill: var(--text-color, #1f2937);
  font-size: 9.5px;
}

.packet {
  stroke: #fff;
  stroke-width: 1;
}
.packet.source {
  fill: #ffc837;
}
.packet.memory {
  fill: #ffc837;
}
.packet.mixed {
  fill: #ff8008;
  stroke: #ffc837;
  stroke-width: 2.5;
}

.blk.meeting {
  stroke: #ff8008;
  stroke-width: 2.5;
  filter: drop-shadow(0 0 6px rgba(255, 128, 8, 0.6));
}

.key text {
  fill: var(--text-color, #1f2937);
  font-size: 11.5px;
}

.loop-label {
  fill: #b35900;
  font-size: 11px;
  font-weight: 600;
}
.darkmode .loop-label {
  fill: #ffb366;
}
.packet.target {
  fill: #ff8008;
}

.cross-path {
  animation: crossDash 1.5s linear infinite;
}

@keyframes crossDash {
  to {
    stroke-dashoffset: -18;
  }
}

/* Tooltip overlay styling */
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
  .transformer-svg {
    max-width: 360px;
  }
}

.step-trigger:focus {
  outline: none;
}
.step-trigger:focus-visible .tooltip-circle {
  stroke-width: 3;
}
</style>
