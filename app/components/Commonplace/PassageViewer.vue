<!-- Passage area: one passage at a time, with optional translation toggle. -->
<template>
  <div class="cp-pv">
    <div v-if="passages.length > 1" class="cp-pv__nav">
      <button
        type="button"
        class="cp-pv__arrow"
        :disabled="index === 0"
        aria-label="Previous passage"
        @click="go(index - 1)"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <span class="cp-pv__count" aria-live="polite"
        >Passage {{ index + 1 }} / {{ passages.length }}</span
      >
      <span class="cp-pv__dots">
        <button
          v-for="(_, i) in passages"
          :key="i"
          type="button"
          class="cp-pv__dot"
          :class="{ 'is-active': i === index }"
          :aria-label="`Passage ${i + 1}`"
          :aria-current="i === index ? 'true' : undefined"
          @click="go(i)"
        />
      </span>
      <button
        type="button"
        class="cp-pv__arrow"
        :disabled="index === passages.length - 1"
        aria-label="Next passage"
        @click="go(index + 1)"
      >
        <span aria-hidden="true">›</span>
      </button>
    </div>

    <Transition
      :name="dir > 0 ? 'cp-slide-next' : 'cp-slide-prev'"
      mode="out-in"
    >
      <figure v-if="current" :key="index" class="cp-pv__passage">
        <div
          v-if="current.translation"
          class="cp-pv__toggle"
          role="group"
          aria-label="Text version"
        >
          <button
            type="button"
            :aria-pressed="!showTranslation"
            @click="setTranslation(false)"
          >
            Original
          </button>
          <button
            type="button"
            :aria-pressed="showTranslation"
            @click="setTranslation(true)"
          >
            Translation
          </button>
        </div>
        <Transition name="cp-fade" mode="out-in">
          <blockquote
            :key="showTranslation ? 't' : 'o'"
            class="cp-pv__text"
            :class="{ 'cp-pv__text--numbered': numbered }"
            :lang="showTranslation ? 'en' : undefined"
          >
            <div
              v-for="(line, i) in renderedLines"
              :key="i"
              class="cp-pv__line"
            >
              <span v-if="numbered" class="cp-pv__linenum" aria-hidden="true">{{
                line.number != null ? line.number : ''
              }}</span>
              <span class="cp-pv__linetext"
                ><span
                  v-for="(part, j) in line.parts"
                  :key="j"
                  :class="{ 'cp-pv__context': part.context }"
                  >{{ part.text }}</span
                ><template v-if="!line.parts.length">{{
                  '\u200B'
                }}</template></span
              >
            </div>
          </blockquote>
        </Transition>
        <figcaption class="cp-pv__cite">{{ current.citation }}</figcaption>
        <p v-if="current.note" class="cp-pv__note">{{ current.note }}</p>
      </figure>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Passage } from '@/assets/data/commonplaceData'

const props = defineProps<{ passages: Passage[] }>()

const index = ref(0)
const dir = ref(1)
const translated = ref<Record<number, boolean>>({})

const current = computed(() => props.passages[index.value])
const showTranslation = computed(
  () => !!current.value?.translation && !!translated.value[index.value]
)

/** a run of text on one line; `context` marks the lines around the quote (before/after) */
interface LinePart {
  text: string
  context: boolean
}
interface FormattedLine {
  parts: LinePart[]
  number?: number
}

const numbered = computed(() => current.value?.startLine != null)

const renderedLines = computed<FormattedLine[]>(() => {
  const p = current.value
  if (!p) return []
  // the translation is shown on its own; the original carries its context
  const chunks: [string, boolean][] = showTranslation.value
    ? [[p.translation ?? '', false]]
    : [
        [p.before ?? '', true],
        [p.text, false],
        [p.after ?? '', true],
      ]

  // split every chunk on its line breaks, keeping runs that share a line together
  const lines: LinePart[][] = [[]]
  for (const [chunk, context] of chunks) {
    chunk.split('\n').forEach((text, i) => {
      if (i > 0) lines.push([])
      if (text) lines[lines.length - 1]!.push({ text, context })
    })
  }

  const start = p.startLine
  if (start == null) return lines.map((parts) => ({ parts }))
  const step = p.lineStep ?? 1
  let lineCount = start
  return lines.map((parts) => {
    if (parts.every((part) => part.text.trim() === '')) return { parts }
    const currentNum = lineCount++
    const show = step <= 1 || currentNum === start || currentNum % step === 0
    return { parts, number: show ? currentNum : undefined }
  })
})

watch(
  () => props.passages,
  () => {
    index.value = 0
    translated.value = {}
  }
)

function go(i: number) {
  if (i < 0 || i >= props.passages.length || i === index.value) return
  dir.value = i > index.value ? 1 : -1
  index.value = i
}

function setTranslation(v: boolean) {
  translated.value = { ...translated.value, [index.value]: v }
}

defineExpose({
  next: () => go(index.value + 1),
  prev: () => go(index.value - 1),
})
</script>

<style scoped>
.cp-pv__nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  font-size: 0.75rem;
  color: var(--cp-text-muted);
}
.cp-pv__count {
  letter-spacing: 0.06em;
}
.cp-pv__dots {
  display: inline-flex;
  gap: 0.15rem;
}
.cp-pv__dot {
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  position: relative;
}
.cp-pv__dot::after {
  content: '';
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  border: 1px solid var(--cp-text-faint);
  transition:
    background-color var(--cp-dur) ease,
    border-color var(--cp-dur) ease;
}
.cp-pv__dot.is-active::after {
  background: var(--cp-period);
  border-color: var(--cp-period);
}

.cp-pv__arrow {
  width: 28px;
  height: 28px;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--cp-rule-strong);
  border-radius: 50%;
  background: transparent;
  color: var(--cp-text);
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}
@media (hover: hover) {
  .cp-pv__arrow:hover:not(:disabled) {
    border-color: var(--cp-period);
    color: var(--cp-period);
  }
}
.cp-pv__arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.cp-pv__passage {
  margin: 0;
}

.cp-pv__toggle {
  display: inline-flex;
  margin-bottom: 1.25rem;
  border: 1px solid var(--cp-rule-strong);
  border-radius: 999px;
  padding: 2px;
}
.cp-pv__toggle button {
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--cp-text-muted);
  font: inherit;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 0.3rem 0.8rem;
  cursor: pointer;
}
.cp-pv__toggle button[aria-pressed='true'] {
  background: var(--cp-control-bg);
  color: var(--cp-text);
}

.cp-pv__text {
  margin: 0;
  padding-left: 1.25rem;
  border-left: 2px solid var(--cp-period);
  font-family: var(--cp-serif);
  font-size: clamp(1.15rem, 1.6vw, 1.4rem);
  line-height: 1.62;
  color: var(--cp-ink);
  hanging-punctuation: first;
}

.cp-pv__text--numbered {
  padding-left: 0.75rem;
}

/* the lines around the quote, there only to set it in place */
.cp-pv__context {
  color: var(--cp-text-faint);
}

.cp-pv__line {
  display: flex;
  align-items: baseline;
}

.cp-pv__linenum {
  flex: 0 0 auto;
  min-width: 2.5ch;
  margin-right: 1.25rem;
  text-align: right;
  font-family: var(--cp-sans);
  font-size: 0.68em;
  font-variant-numeric: tabular-nums;
  color: var(--cp-text-faint);
  user-select: none;
  opacity: 0.7;
  line-height: inherit;
}

.cp-pv__linetext {
  flex: 1 1 0%;
  min-width: 0;
  white-space: pre-wrap;
  /* a line that wraps continues indented, so it never reads as a new line */
  padding-left: 1.5em;
  text-indent: -1.5em;
}
/* unnumbered passages (often prose) wrap flush, as before */
.cp-pv__text:not(.cp-pv__text--numbered) .cp-pv__linetext {
  padding-left: 0;
  text-indent: 0;
}

@media (max-width: 640px) {
  .cp-pv__text {
    font-size: 1.04rem;
  }
  .cp-pv__linenum {
    margin-right: 0.75rem;
  }
}

.cp-pv__cite {
  margin-top: 0.9rem;
  padding-left: 1.25rem;
  font-family: var(--cp-serif);
  font-style: italic;
  font-size: 0.98rem;
  color: var(--cp-text-muted);
}
.cp-pv__cite::before {
  content: '— ';
}

.cp-pv__note {
  margin: 0.9rem 0 0 1.25rem;
  max-width: 60ch;
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--cp-text-muted);
}

.cp-fade-enter-active,
.cp-fade-leave-active {
  transition: opacity var(--cp-dur) ease;
}
.cp-fade-enter-from,
.cp-fade-leave-to {
  opacity: 0;
}

.cp-slide-next-enter-active,
.cp-slide-next-leave-active,
.cp-slide-prev-enter-active,
.cp-slide-prev-leave-active {
  transition:
    opacity var(--cp-dur) ease,
    transform var(--cp-dur) var(--cp-ease);
}
.cp-slide-next-enter-from,
.cp-slide-prev-leave-to {
  opacity: 0;
  transform: translateX(12px);
}
.cp-slide-next-leave-to,
.cp-slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-12px);
}
</style>
