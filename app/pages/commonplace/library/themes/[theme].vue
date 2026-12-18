<template>
  <div class="cp-contents">
    <header class="cp-contents__head">
      <IlluminatedInitial
        :letter="theme.label.charAt(0)"
        size="6.5rem"
        class="cp-contents__figure"
      />
      <div class="cp-contents__intro">
        <p class="cp-contents__eyebrow">Theme</p>
        <h1 class="cp-contents__title">{{ theme.label }}</h1>
        <p v-if="theme.description" class="cp-contents__desc">
          {{ theme.description }}
        </p>
        <p class="cp-contents__count">
          {{ works.length }} {{ works.length === 1 ? 'work' : 'works' }} ·
          {{ passageTotal }} {{ passageTotal === 1 ? 'passage' : 'passages' }}
          <NuxtLink
            v-if="works[0]"
            :to="readLink(works[0].id)"
            class="cp-contents__begin"
            >Begin reading <span aria-hidden="true">→</span></NuxtLink
          >
        </p>
      </div>
    </header>

    <ContentsRows
      v-if="rows.length"
      :rows="rows"
      :grouping="theme.grouping"
      renumber
    />
    <p v-else class="cp-theme__empty">
      No passages filed under this heading yet.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { createError, definePageMeta, useRoute } from '#imports'
// prettier-ignore
import {
  getCollectionsForEntry,  getEntriesByTag,  getTheme,  themePassageCount,
} from '@/assets/data/commonplace'
import { usePageSeo } from '@/composables/usePageSeo'
import IlluminatedInitial from '@/components/Commonplace/shared/IlluminatedInitial.vue'
import ContentsRows, {
  type ContentsRow,
} from '@/components/Commonplace/library/ContentsRows.vue'
import '@/components/Commonplace/library/contents-shared.css'

definePageMeta({ layout: 'commonplace' })

const route = useRoute()
const found = getTheme(String(route.params.theme))
if (!found) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Theme not found',
    fatal: true,
  })
}
const theme = found

usePageSeo({
  title: `${theme.label} | Commonplace Book`,
  description:
    theme.description ??
    `Works on ${theme.label} in Seth Brock's commonplace book.`,
})

/** works under this theme, in the order the reader steps through them */
const works = getEntriesByTag(theme.id)

const readLink = (id: string) => `/commonplace/read/${id}?from=tag:${theme.id}`

const rows = computed<ContentsRow[]>(() =>
  works.map((entry, i) => {
    const n = themePassageCount(entry, theme.id)
    return {
      entry,
      n: i + 1,
      to: readLink(entry.id),
      meta: getCollectionsForEntry(entry.id)
        .map((c) => c.title)
        .join(' · '),
      status: n
        ? `${n} ${n === 1 ? 'passage' : 'passages'}`
        : 'no passages yet',
      empty: !n,
    }
  })
)

const passageTotal = computed(() =>
  works.reduce((sum, e) => sum + themePassageCount(e, theme.id), 0)
)
</script>

<style scoped>
.cp-theme__empty {
  margin: 2.5rem 0 0;
  font-family: var(--cp-serif);
  font-style: italic;
  color: var(--cp-text-muted);
}
.cp-theme__empty code {
  font-family: var(--cp-mono, monospace);
  font-style: normal;
  font-size: 0.85em;
  padding: 0.05rem 0.3rem;
  border-radius: 3px;
  background: var(--cp-chip-bg);
  color: var(--cp-text);
}
</style>
