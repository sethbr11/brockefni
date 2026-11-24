<!-- Short warning before the reader follows the text link of a content-noted work. -->
<template>
  <dialog
    ref="dialog"
    class="cp-warn"
    :aria-labelledby="titleId"
    :aria-describedby="bodyId"
    @close="emit('close')"
    @click="onBackdrop"
  >
    <div v-if="link" class="cp-warn__body">
      <h2 :id="titleId" class="cp-warn__title">Before you go</h2>
      <div :id="bodyId">
        <p class="cp-warn__text">
          The full text of <em>{{ title }}</em> contains material that may not
          be suitable for younger readers.
        </p>
        <p class="cp-warn__note">{{ note }}</p>
      </div>

      <div class="cp-warn__actions">
        <button
          type="button"
          class="cp-warn__btn cp-warn__btn--back"
          @click="dialog?.close()"
        >
          Go back
        </button>
        <a
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="cp-warn__btn cp-warn__btn--go"
          @click="onContinue"
        >
          Continue to the text<span aria-hidden="true"> ↗</span>
          <span class="cp-sr-only">(opens {{ link.label }} in a new tab)</span>
        </a>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { nextTick, ref, useId, watch } from 'vue'
import type { TextLink } from '@/assets/data/commonplaceData'
import './reader-shared.css'

const props = defineProps<{
  open: boolean
  title: string
  note: string
  link?: TextLink
}>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'continue'): void
}>()

const dialog = ref<HTMLDialogElement | null>(null)
const uid = useId()
const titleId = `cp-warn-title-${uid}`
const bodyId = `cp-warn-body-${uid}`

watch(
  () => props.open,
  async (o) => {
    await nextTick()
    if (o && !dialog.value?.open) dialog.value?.showModal()
    else if (!o && dialog.value?.open) dialog.value.close()
  }
)

/** the link opens in a new tab; the warning closes and the inline link stays shown */
function onContinue() {
  emit('continue')
  dialog.value?.close()
}

/** clicks on the dialog element itself land on the backdrop area */
function onBackdrop(e: MouseEvent) {
  if (e.target === dialog.value) dialog.value?.close()
}
</script>

<style scoped>
.cp-warn {
  width: min(26rem, calc(100vw - 2rem));
  padding: 0;
  border: 1px solid var(--cp-rule);
  border-radius: 10px;
  background: var(--cp-surface);
  color: var(--cp-text);
  box-shadow: var(--cp-shadow-lift);
}
.cp-warn::backdrop {
  background: var(--cp-overlay);
}
.cp-warn__body {
  padding: 1.5rem 1.6rem 1.4rem;
}
.cp-warn__title {
  margin: 0;
  font-family: var(--cp-serif);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--cp-ink);
}
.cp-warn__text {
  margin: 0.7rem 0 0;
  font-size: 0.92rem;
  line-height: 1.55;
}
.cp-warn__note {
  margin: 0.7rem 0 0;
  padding: 0.5rem 0.7rem;
  border-left: 2px solid var(--cp-period);
  background: var(--cp-chip-bg);
  font-size: 0.85rem;
  line-height: 1.45;
}
.cp-warn__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.6rem;
  margin-top: 1.3rem;
}
.cp-warn__btn {
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  font: inherit;
  font-size: 0.85rem;
  line-height: 1.3;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.cp-warn__btn--back {
  border: 0;
  background: var(--cp-accent-ink);
  color: var(--cp-surface);
  font-weight: 600;
}
.cp-warn__btn--go {
  border: 1px solid var(--cp-rule);
  background: none;
  color: var(--cp-text-muted);
}
.cp-warn__btn:focus-visible {
  outline: 2px solid var(--cp-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .cp-warn__btn--go:hover {
    color: var(--cp-text);
  }
}
.cp-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
