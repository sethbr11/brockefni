<template>
  <section
    v-for="(sec, i) in sections"
    :key="sec.group?.id ?? i"
    class="cp-group"
    :style="sec.group?.color ? { '--cp-group': sec.group.color } : undefined"
    :aria-labelledby="sec.group ? `cp-g-${sec.group.id}` : undefined"
  >
    <h2 v-if="sec.group" :id="`cp-g-${sec.group.id}`" class="cp-group__head">
      <span class="cp-group__label">{{ sec.group.label }}</span>
      <span v-if="sec.group.detail" class="cp-group__range">{{
        sec.group.detail
      }}</span>
    </h2>
    <ol class="cp-rows">
      <li v-for="row in sec.items" :key="row.entry.id">
        <NuxtLink :to="row.to" class="cp-row">
          <span class="cp-row__num">{{ row.n }}</span>
          <span class="cp-row__main">
            <span class="cp-row__title">{{ row.entry.title }}</span>
            <span class="cp-row__author">{{ row.entry.author }}</span>
          </span>
          <span class="cp-row__date">{{ row.meta }}</span>
          <span class="cp-row__status" :class="{ 'is-empty': row.empty }">{{
            row.status
          }}</span>
        </NuxtLink>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
// Table of contents rows, split into sections by the collection's or theme's
// `grouping` (see groupings.ts); shared by a collection's page and a theme's page.
import { computed } from 'vue'
import type { Entry, Grouping } from '@/assets/data/commonplace'
import { groupEntries } from '@/assets/data/commonplace/groupings'

export interface ContentsRow {
  entry: Entry
  n: number // reading-order number, kept across sections
  to: string
  meta?: string // third column: the reading date, or the work's collection
  status: string // last column, e.g. '2 passages'
  empty?: boolean // status shown faint and italic
}

const props = defineProps<{
  rows: ContentsRow[]
  grouping?: Grouping
  renumber?: boolean
}>()

const sections = computed(() => {
  const grouped = groupEntries(props.rows, (row) => row.entry, props.grouping)
  if (!props.renumber) return grouped
  let n = 0
  return grouped.map((sec) => ({
    ...sec,
    items: sec.items.map((item) => ({ ...item, n: ++n })),
  }))
})
</script>

<style scoped>
.cp-group {
  --cp-group: var(--cp-accent-ink);
  margin-top: 2.5rem;
}
.cp-group__head {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  margin: 0 0 0.25rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--cp-group);
  font-weight: normal;
}
.cp-group__label {
  font-family: var(--cp-serif);
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--cp-group);
}
.cp-group__range {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  color: var(--cp-text-muted);
}

.cp-rows {
  list-style: none;
  margin: 0;
  padding: 0;
}
.cp-row {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr) 8.5rem 7rem;
  gap: 1rem;
  align-items: baseline;
  padding: 0.8rem 0.25rem;
  border-bottom: 1px solid var(--cp-rule);
  color: inherit;
  text-decoration: none;
  transition: background-color var(--cp-dur) ease;
}
@media (hover: hover) {
  .cp-row:hover {
    background: var(--cp-chip-bg);
  }
}
.cp-row__num {
  font-family: var(--cp-serif);
  font-size: 0.95rem;
  color: var(--cp-group);
  font-variant-numeric: oldstyle-nums;
}
.cp-row__main {
  display: grid;
  gap: 0.1rem;
  min-width: 0;
}
.cp-row__title {
  font-family: var(--cp-serif);
  font-size: 1.15rem;
  line-height: 1.3;
  color: var(--cp-ink);
}
@media (hover: hover) {
  .cp-row:hover .cp-row__title {
    color: var(--cp-accent-ink);
  }
}
.cp-row__author {
  font-size: 0.82rem;
  color: var(--cp-text-muted);
}
.cp-row__date {
  font-size: 0.78rem;
  color: var(--cp-text-muted);
}
.cp-row__status {
  font-size: 0.78rem;
  color: var(--cp-text);
  text-align: right;
}
.cp-row__status.is-empty {
  color: var(--cp-text-faint);
  font-style: italic;
}

@media (max-width: 640px) {
  .cp-row {
    grid-template-columns: 1.6rem minmax(0, 1fr);
    gap: 0.15rem 0.6rem;
  }
  .cp-row__date,
  .cp-row__status {
    grid-column: 2;
    text-align: left;
  }
  .cp-row__date:empty {
    display: none;
  }
}
</style>
