<template>
  <section
    id="cp-panel-index"
    role="tabpanel"
    aria-labelledby="cp-tab-index"
    class="cp-lib__panel"
  >
    <nav ref="topNav" class="cp-az" aria-label="Jump to letter">
      <a
        v-for="g in indexGroups"
        :key="g.letter"
        :href="`#cp-idx-${g.letter}`"
        @click.prevent="jump(g.letter)"
        >{{ g.letter }}</a
      >
    </nav>
    <!-- once the top bar scrolls away, the letters follow as a rail on the left -->
    <nav
      class="cp-az-rail"
      :class="{ 'is-shown': railShown }"
      aria-label="Jump to letter"
      :aria-hidden="!railShown"
      :inert="!railShown || undefined"
    >
      <a
        v-for="g in indexGroups"
        :key="g.letter"
        :href="`#cp-idx-${g.letter}`"
        @click.prevent="jump(g.letter)"
        >{{ g.letter }}</a
      >
    </nav>
    <div
      v-for="g in indexGroups"
      :id="`cp-idx-${g.letter}`"
      :key="g.letter"
      class="cp-idx"
    >
      <h2 class="cp-idx__letter">{{ g.letter }}</h2>
      <ul class="cp-idx__list">
        <li v-for="row in g.rows" :key="row.entry.id">
          <NuxtLink
            :to="`/commonplace/read/${row.entry.id}?from=collection:${row.collections[0]!.id}`"
            class="cp-idx__row"
          >
            <span class="cp-idx__title">{{ row.entry.title }}</span>
            <span class="cp-idx__author">{{ row.entry.author }}</span>
            <span class="cp-idx__coll">{{
              row.collections.map((c) => c.title).join(' · ')
            }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
// prettier-ignore
import {
  collections,  type Collection,  type Entry,
} from '@/assets/data/commonplace'

/** Sort key: drop leading articles/quotes/diacritics so "The Altar" files under A. */
function sortKey(title: string) {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/^["'“‘\s]+/, '')
    .replace(/^(the|a|an)\s+/i, '')
    .toLowerCase()
}

const indexGroups = computed(() => {
  const byId = new Map<
    string,
    { entry: Entry; collections: Collection[]; key: string }
  >()
  for (const collection of collections) {
    for (const entry of collection.entries) {
      const existing = byId.get(entry.id)
      if (existing) existing.collections.push(collection)
      else
        byId.set(entry.id, {
          entry,
          collections: [collection],
          key: sortKey(entry.title),
        })
    }
  }
  const rows = [...byId.values()]
  rows.sort((a, b) => a.key.localeCompare(b.key))
  const groups: { letter: string; rows: typeof rows }[] = []
  for (const row of rows) {
    const ch = row.key.charAt(0).toUpperCase()
    const letter = /[A-Z]/.test(ch) ? ch : '#'
    const last = groups[groups.length - 1]
    if (last && last.letter === letter) last.rows.push(row)
    else groups.push({ letter, rows: [row] })
  }
  return groups
})

const topNav = ref<HTMLElement | null>(null)
const railShown = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!topNav.value) return
  observer = new IntersectionObserver(([e]) => {
    railShown.value = !!e && !e.isIntersecting
  })
  observer.observe(topNav.value)
})
onBeforeUnmount(() => observer?.disconnect())

/** scroll to a letter without touching the URL (keeps ?view=index intact) */
function jump(letter: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document
    .getElementById(`cp-idx-${letter}`)
    ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
</script>

<style scoped>
.cp-az {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.9rem;
  margin-bottom: 1.5rem;
  font-family: var(--cp-serif);
  font-size: 1.05rem;
}
.cp-az a {
  color: var(--cp-text-muted);
  text-decoration: none;
}
@media (hover: hover) {
  .cp-az a:hover {
    color: var(--cp-accent-ink);
  }
}

.cp-az-rail {
  position: fixed;
  top: 50%;
  left: 0.75rem;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-height: calc(100dvh - 7rem);
  overflow-y: auto;
  padding: 0.4rem 0.2rem;
  border: 1px solid var(--cp-rule);
  border-radius: 999px;
  background: var(--cp-surface);
  box-shadow: var(--cp-shadow);
  font-family: var(--cp-sans);
  font-size: 0.72rem;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
  transform: translate(-0.75rem, -50%);
  transition:
    opacity var(--cp-dur) var(--cp-ease),
    transform var(--cp-dur) var(--cp-ease);
}
.cp-az-rail.is-shown {
  opacity: 1;
  pointer-events: auto;
  transform: translate(0, -50%);
}
.cp-az-rail a {
  padding: 0.18rem 0.45rem;
  line-height: 1.2;
  color: var(--cp-text-muted);
  text-decoration: none;
}
.cp-az-rail a:focus-visible {
  color: var(--cp-accent-ink);
}
@media (hover: hover) {
  .cp-az-rail a:hover {
    color: var(--cp-accent-ink);
  }
}

.cp-idx {
  display: grid;
  grid-template-columns: 2.5rem 1fr;
  gap: 1rem;
  padding: 0.75rem 0;
  border-top: 1px solid var(--cp-rule);
  scroll-margin-top: 1rem;
}
.cp-idx__letter {
  margin: 0;
  font-family: var(--cp-serif);
  font-weight: 500;
  font-size: 1.6rem;
  line-height: 1.2;
  color: var(--cp-accent-ink);
}
.cp-idx__list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.cp-idx__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 14rem) 6rem;
  gap: 1rem;
  align-items: baseline;
  padding: 0.4rem 0;
  color: inherit;
  text-decoration: none;
}
.cp-idx__title {
  font-family: var(--cp-serif);
  font-size: 1.1rem;
  color: var(--cp-ink);
}
@media (hover: hover) {
  .cp-idx__row:hover .cp-idx__title {
    color: var(--cp-accent-ink);
  }
}
.cp-idx__author {
  font-size: 0.85rem;
  color: var(--cp-text);
}
.cp-idx__coll {
  font-size: 0.75rem;
  color: var(--cp-text-muted);
  text-align: right;
}

/* leave room for the rail wherever the centred column reaches the left edge */
@media (max-width: 72rem) {
  .cp-idx {
    padding-left: 2.75rem;
  }
}

@media (max-width: 640px) {
  .cp-az-rail {
    left: 0.35rem;
  }
  /* thumb-sized targets */
  .cp-az-rail a {
    padding: 0.32rem 0.6rem;
  }
  .cp-idx {
    grid-template-columns: 1.75rem 1fr;
    gap: 0.6rem;
  }
  .cp-idx__row {
    grid-template-columns: 1fr;
    gap: 0.1rem;
    padding: 0.5rem 0;
  }
  .cp-idx__coll {
    text-align: left;
  }
}
</style>
