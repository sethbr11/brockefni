<template>
  <section
    v-for="g in groups"
    :key="g.period.id"
    class="cp-period"
    :style="{ '--cp-period': `var(--cp-period-${g.period.id})` }"
    :aria-labelledby="`cp-p-${g.period.id}`"
  >
    <h2 :id="`cp-p-${g.period.id}`" class="cp-period__head">
      <span class="cp-period__label">{{ g.period.label }}</span>
      <span class="cp-period__range">{{ g.period.range }}</span>
    </h2>
    <ol class="cp-rows">
      <li v-for="row in g.rows" :key="row.entry.id">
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
// Table of contents rows grouped by period, shared by a collection's page and
// a theme's page.
import { computed } from 'vue'
import { periods, type Entry, type Period } from '@/assets/data/commonplaceData'

export interface ContentsRow {
  entry: Entry
  n: number // reading-order number, kept across period groups
  to: string
  meta?: string // third column: the reading date, or the work's collection
  status: string // last column, e.g. '2 passages'
  empty?: boolean // status shown faint and italic
}

const props = defineProps<{ rows: ContentsRow[] }>()

/** Rows grouped by period (chronological), given order within each. */
const groups = computed(() => {
  const map = new Map<string, { period: Period; rows: ContentsRow[] }>()
  for (const row of props.rows) {
    const period = periods[row.entry.period]
    if (!map.has(period.id)) map.set(period.id, { period, rows: [] })
    map.get(period.id)!.rows.push(row)
  }
  return [...map.values()].sort((a, b) => a.period.order - b.period.order)
})
</script>

<style scoped>
.cp-period {
  margin-top: 2.5rem;
}
.cp-period__head {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  margin: 0 0 0.25rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--cp-period);
  font-weight: normal;
}
.cp-period__label {
  font-family: var(--cp-serif);
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--cp-period);
}
.cp-period__range {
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
  color: var(--cp-period);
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
