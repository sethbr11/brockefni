<!-- Essays as rows: on a course's contents page, and the library's Essays tab. -->
<template>
  <ul class="cp-essays">
    <li v-for="e in essays" :key="e.id">
      <NuxtLink :to="e.link" class="cp-essays__row">
        <span class="cp-essays__title"><EssayText :inlines="e.title" /></span>
        <span v-if="e.subtitle" class="cp-essays__sub"
          ><EssayText :inlines="e.subtitle"
        /></span>
        <span class="cp-essays__meta">
          {{
            [
              showCourse && getCollection(e.course)?.title,
              e.date,
              `${e.minutes} min read`,
            ]
              .filter(Boolean)
              .join(' · ')
          }}
        </span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { getCollection } from '@/assets/data/commonplace'
import type { Essay } from '@/assets/data/commonplace/essays'
import EssayText from './EssayText'
import './essay-type.css'

defineProps<{ essays: Essay[]; showCourse?: boolean }>()
</script>

<style scoped>
.cp-essays {
  list-style: none;
  margin: 0;
  padding: 0;
}
.cp-essays__row {
  display: grid;
  gap: 0.15rem;
  padding: 1rem 0.25rem 1.05rem;
  border-bottom: 1px solid var(--cp-rule);
  color: inherit;
  text-decoration: none;
  transition: background-color var(--cp-dur) ease;
}
.cp-essays__title {
  font-family: var(--cp-journal);
  font-size: 1.4rem;
  line-height: 1.25;
  color: var(--cp-ink);
}
.cp-essays__sub {
  font-family: var(--cp-journal);
  font-style: italic;
  font-size: 1.05rem;
  line-height: 1.35;
  color: var(--cp-ink);
}
/* titles of works stand upright inside an italic line */
.cp-essays__sub :deep(em) {
  font-style: normal;
}
.cp-essays__meta {
  margin-top: 0.3rem;
  font-size: 0.78rem;
  color: var(--cp-text-muted);
}
@media (hover: hover) {
  .cp-essays__row:hover {
    background: var(--cp-chip-bg);
  }
  .cp-essays__row:hover .cp-essays__title {
    color: var(--cp-accent-ink);
  }
}
</style>
