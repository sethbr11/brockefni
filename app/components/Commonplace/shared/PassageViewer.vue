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
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <span class="cp-pv__count" aria-live="polite"
        >Passage {{ index + 1 }} / {{ passages.length }}</span
      >
      <span class="cp-pv__dots">
        <button
          v-for="(dot, i) in dotItems"
          :key="i"
          type="button"
          class="cp-pv__dot"
          :class="{
            'is-active': i === index,
            'is-in-collection': activeCollectionId && dot.inCollection,
            'is-other-collection': activeCollectionId && !dot.inCollection,
          }"
          :title="dot.title"
          :aria-label="dot.label"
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
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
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
                ><template v-for="(part, j) in line.parts" :key="j"
                  ><mark
                    v-if="part.mark"
                    class="cp-hl"
                    :class="{
                      'is-gilding': gilding.has(markKey(part.mark.id)),
                      'is-gilt': gilt.has(markKey(part.mark.id)),
                    }"
                    tabindex="0"
                    :aria-describedby="
                      part.mark.note && part.mark.first
                        ? noteId(part.mark.id)
                        : undefined
                    "
                    @mouseenter="gild(part.mark.id)"
                    @focus="gild(part.mark.id)"
                    @click="gild(part.mark.id)"
                    ><span class="cp-hl__text">{{ part.text }}</span
                    ><template
                      v-if="
                        part.mark.first && gilding.has(markKey(part.mark.id))
                      "
                      ><span
                        v-for="f in 7"
                        :key="f"
                        class="cp-hl__fleck"
                        :style="{ '--f': f }"
                        aria-hidden="true" /></template
                    ><span
                      v-if="part.mark.note && part.mark.first"
                      :id="noteId(part.mark.id)"
                      class="cp-hl__note"
                      role="tooltip"
                      >{{ part.mark.note }}</span
                    ></mark
                  ><span v-else :class="{ 'cp-pv__context': part.context }">{{
                    part.text
                  }}</span></template
                ><template v-if="!line.parts.length">{{
                  '\u200B'
                }}</template></span
              >
            </div>
          </blockquote>
        </Transition>
        <figcaption class="cp-pv__cite">{{ current.citation }}</figcaption>
        <p v-if="current.note" class="cp-pv__note">{{ current.note }}</p>
        <fieldset
          v-if="current.comment && commentPref.enabled.value"
          class="cp-pv__comment"
        >
          <legend class="cp-pv__comment-legend">
            <svg
              class="cp-pv__comment-icon"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>My Comment</span>
          </legend>
          <div class="cp-pv__comment-body">
            <RichText :text="current.comment" />
          </div>
        </fieldset>
      </figure>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
// prettier-ignore
import {
  getCollection,  passageInCollection,  type Passage,
} from '@/assets/data/commonplace'
import { passageLines } from './passageLines'
import RichText from './RichText.vue'
import { useCommentPref } from '../composables/useCommentPref'

const commentPref = useCommentPref()

const props = defineProps<{
  passages: Passage[]
  activeCollectionId?: string
}>()

const dotItems = computed(() =>
  props.passages.map((p, i) => {
    const inCollection = passageInCollection(p, props.activeCollectionId)
    const otherLabels =
      !inCollection && p.collections?.length
        ? p.collections.map((id) => getCollection(id)?.title ?? id).join(', ')
        : ''
    const label = otherLabels
      ? `Passage ${i + 1} (${otherLabels})`
      : `Passage ${i + 1}`
    return {
      inCollection,
      label,
      title: otherLabels ? `From ${otherLabels}` : undefined,
    }
  })
)

/** the passage on show; parents bind v-model:index to follow it */
const index = defineModel<number>('index', { default: 0 })
const dir = ref(1)
const translated = ref<Record<number, boolean>>({})

const current = computed(() => props.passages[index.value])
const showTranslation = computed(
  () => !!current.value?.translation && !!translated.value[index.value]
)

const numbered = computed(() => current.value?.startLine != null)
const renderedLines = computed(() =>
  current.value ? passageLines(current.value, showTranslation.value) : []
)

/* ── emphasized phrases: gilt on first hover / focus / tap, and stay gilt ── */
const GILD_MS = 950
const gilding = ref(new Set<string>())
const gilt = ref(new Set<string>())
/** state is kept per passage and version, so it survives the Original/Translation toggle */
const markKey = (id: string) =>
  `${index.value}|${showTranslation.value ? 't' : 'o'}|${id}`
const noteId = (id: string) => `cp-hl-note-${markKey(id).replace(/\W/g, '-')}`

function gild(id: string) {
  const key = markKey(id)
  if (gilt.value.has(key) || gilding.value.has(key)) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    gilt.value = new Set(gilt.value).add(key)
    return
  }
  gilding.value = new Set(gilding.value).add(key)
  setTimeout(() => {
    const next = new Set(gilding.value)
    next.delete(key)
    gilding.value = next
    gilt.value = new Set(gilt.value).add(key)
  }, GILD_MS)
}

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
.cp-pv__dot.is-in-collection::after {
  border-color: var(--cp-accent);
  border-width: 1.5px;
  box-shadow: 0 0 0 2px var(--cp-accent-soft);
}
.cp-pv__dot.is-other-collection::after {
  border-color: var(--cp-text-faint);
  opacity: 0.5;
}
.cp-pv__dot.is-active::after {
  background: var(--cp-period);
  border-color: var(--cp-period);
  opacity: 1;
}
.cp-pv__dot.is-in-collection.is-active::after {
  border-color: var(--cp-accent);
}
.cp-pv__dot.is-other-collection.is-active::after {
  background: var(--cp-text-muted);
  border-color: var(--cp-text-muted);
}

.cp-pv__arrow {
  width: 28px;
  height: 28px;
  padding: 0;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--cp-rule-strong);
  border-radius: 50%;
  background: transparent;
  color: var(--cp-text);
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

/* ── emphasized phrases: an illuminator laying gold leaf ── */
.cp-hl {
  position: relative;
  background: none;
  color: inherit;
  cursor: pointer;
  border-radius: 2px;
  /* a faint dotted gold rule hints there is something to find */
  text-decoration: underline dotted
    color-mix(in srgb, var(--cp-gilt) 55%, transparent);
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.24em;
}
.cp-hl:focus-visible {
  outline: 2px solid var(--cp-focus);
  outline-offset: 2px;
}
.cp-hl.is-gilding,
.cp-hl.is-gilt {
  /* gone outright: the text stroke below would otherwise trace it too */
  text-decoration: none;
}

/* a shine sweeps across the letters, leaving them gold */
.cp-hl.is-gilding .cp-hl__text {
  background: linear-gradient(
    100deg,
    var(--cp-ink) 0 38%,
    var(--cp-gilt-shine) 48%,
    var(--cp-gilt) 58% 100%
  );
  background-size: 320% 100%;
  background-position: 0 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: cp-gild-sweep 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
/* settled: gilt and a little heavier (a stroke, so the line never reflows) */
.cp-hl.is-gilt .cp-hl__text,
.cp-hl.is-gilding .cp-hl__text {
  -webkit-text-stroke: 0.028em var(--cp-gilt);
}
.cp-hl.is-gilt .cp-hl__text {
  color: var(--cp-gilt);
}
/* the quill stroke beneath, drawn once */
.cp-hl.is-gilding::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.12em;
  height: 0.09em;
  border-radius: 1em;
  background: var(--cp-gilt);
  transform-origin: left;
  animation: cp-gild-stroke 0.95s ease-out forwards;
  pointer-events: none;
}
/* flecks of gold leaf flung from the start of the phrase */
.cp-hl__fleck {
  position: absolute;
  left: 0.4em;
  top: 50%;
  width: 0.42em;
  height: 0.42em;
  background: var(--cp-gilt-shine);
  clip-path: polygon(
    50% 0,
    62% 38%,
    100% 50%,
    62% 62%,
    50% 100%,
    38% 62%,
    0 50%,
    38% 38%
  );
  pointer-events: none;
  opacity: 0;
  --angle: calc(var(--f) * 51deg - 160deg);
  animation: cp-gild-fleck 0.75s ease-out calc(var(--f) * 40ms) forwards;
}

/* its gloss, once gilt */
.cp-hl__note {
  position: absolute;
  left: 0;
  bottom: calc(100% + 0.35em);
  z-index: 2;
  width: max-content;
  max-width: min(18rem, 70vw);
  padding: 0.3rem 0.55rem;
  border-radius: 6px;
  background: var(--cp-surface);
  border: 1px solid var(--cp-rule-strong);
  box-shadow: var(--cp-shadow);
  font-family: var(--cp-sans);
  font-size: 0.72rem;
  font-weight: 500;
  line-height: 1.35;
  white-space: normal;
  text-indent: 0;
  color: var(--cp-text);
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity var(--cp-dur) ease,
    transform var(--cp-dur) ease;
  pointer-events: none;
}
.cp-hl.is-gilt:hover .cp-hl__note,
.cp-hl.is-gilt:focus .cp-hl__note {
  opacity: 1;
  transform: none;
}

@keyframes cp-gild-sweep {
  to {
    background-position: 100% 0;
  }
}
@keyframes cp-gild-stroke {
  0% {
    transform: scaleX(0);
    opacity: 1;
  }
  55% {
    transform: scaleX(1);
    opacity: 1;
  }
  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}
@keyframes cp-gild-fleck {
  0% {
    opacity: 1;
    transform: rotate(var(--angle)) translateX(0) scale(0.4);
  }
  60% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: rotate(var(--angle)) translateX(2.1em) scale(1) rotate(90deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cp-hl__text {
    transition: color var(--cp-dur) ease;
  }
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

.cp-pv__comment {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 1.15rem 0 0;
  padding: 0.55rem 0.95rem 0.75rem;
  border: 1.5px dashed var(--cp-comment-border);
  border-radius: 8px;
  background: var(--cp-comment-bg);
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--cp-text);
}
.cp-pv__comment-legend {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0 0.45rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--cp-comment-accent);
}
.cp-pv__comment-icon {
  flex: 0 0 auto;
}
.cp-pv__comment-body {
  min-width: 0;
}
.cp-pv__comment-body :deep(.cp-rich > :first-child) {
  margin-top: 0;
}
.cp-pv__comment-body :deep(.cp-rich > :last-child) {
  margin-bottom: 0;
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
