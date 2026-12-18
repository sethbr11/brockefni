<template>
  <div class="cp-contents">
    <header class="cp-contents__head">
      <button
        v-if="coverCount > 1"
        type="button"
        class="cp-contents__figure cp-contents__coverbtn"
        aria-haspopup="dialog"
        @click="galleryOpen = true"
      >
        <CollectionCover
          :collection="collection"
          size="lg"
          priority
          class="cp-contents__cover"
        />
        <span class="cp-contents__covercount"
          ><span class="visually-hidden">See all </span
          >{{ coverCount }} covers</span
        >
      </button>
      <CollectionCover
        v-else
        :collection="collection"
        size="lg"
        priority
        class="cp-contents__figure cp-contents__cover"
      />
      <CoverGallery
        v-if="coverCount > 1"
        v-model:open="galleryOpen"
        :collection="collection"
      />
      <div class="cp-contents__intro">
        <p class="cp-contents__eyebrow">
          {{
            [
              collection.kind === 'course' ? 'Course' : 'Personal reading',
              collection.term,
            ]
              .filter(Boolean)
              .join(' · ')
          }}
        </p>
        <h1 class="cp-contents__title">{{ collection.title }}</h1>
        <p class="cp-contents__sub">{{ collection.subtitle }}</p>
        <p v-if="collection.description" class="cp-contents__desc">
          {{ collection.description }}
        </p>
        <p class="cp-contents__count">
          {{ collection.entries.length }} works · {{ filledCount }} filled
          <NuxtLink
            v-if="collection.entries[0]"
            :to="readLink(collection.entries[0].id)"
            class="cp-contents__begin"
            >Begin reading <span aria-hidden="true">→</span></NuxtLink
          >
        </p>
      </div>
    </header>

    <section
      v-if="essays.length"
      class="cp-contents__essays"
      aria-labelledby="cp-class-essays"
    >
      <h2 id="cp-class-essays" class="cp-contents__essayshead">
        Essays
        <span>written for this class</span>
      </h2>
      <EssayList :essays="essays" />
    </section>

    <ContentsRows :rows="rows" :grouping="collection.grouping" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
// prettier-ignore
import {
  createError,  definePageMeta,  prerenderRoutes,  useRoute,
} from '#imports'
// prettier-ignore
import {
  entryAssigned,  getCollection,  isFilled,  passageInCollection,
} from '@/assets/data/commonplace'
import { essaysForCourse } from '@/assets/data/commonplace/essays'
import { usePageSeo } from '@/composables/usePageSeo'
import EssayList from '@/components/Commonplace/essays/EssayList.vue'
import CollectionCover from '@/components/Commonplace/shared/CollectionCover.vue'
import CoverGallery from '@/components/Commonplace/shared/CoverGallery.vue'
import ContentsRows, {
  type ContentsRow,
} from '@/components/Commonplace/library/ContentsRows.vue'
import '@/components/Commonplace/library/contents-shared.css'

definePageMeta({ layout: 'commonplace' })

const route = useRoute()
const found = getCollection(String(route.params.collection))
if (!found) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Collection not found',
    fatal: true,
  })
}
const collection = found
const essays = essaysForCourse(collection.id)

// reader links carry ?from=, which the static export skips: list each work
// so every reader page gets its own HTML (for refreshes and shared links)
prerenderRoutes(collection.entries.map((e) => `/commonplace/read/${e.id}`))
const coverCount = collection.covers?.length ?? 0
const galleryOpen = ref(false)

usePageSeo({
  title: `${collection.title}: ${collection.subtitle} | Commonplace Book`,
  description: collection.description,
})

const filledCount = computed(
  () => collection.entries.filter((e) => isFilled(e, collection.id)).length
)

const readLink = (id: string) =>
  `/commonplace/read/${id}?from=collection:${collection.id}`

/** Works in collection order; ContentsRows sections them by `collection.grouping`. */
const rows = computed<ContentsRow[]>(() =>
  collection.entries.map((entry, i) => {
    const n = entry.passages.filter((p) =>
      passageInCollection(p, collection.id)
    ).length
    return {
      entry,
      n: i + 1,
      to: readLink(entry.id),
      meta: entryAssigned(entry, collection.id),
      status: n ? `${n} ${n === 1 ? 'passage' : 'passages'}` : 'not yet filled',
      empty: !n,
    }
  })
)
</script>

<style scoped>
.cp-contents__coverbtn {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}
.cp-contents__coverbtn:focus-visible {
  outline: 2px solid var(--cp-focus);
  outline-offset: 3px;
}
/* quiet hint that there are more covers; always shown on touch screens */
.cp-contents__covercount {
  position: absolute;
  top: 0.4rem;
  right: 0.4rem;
  z-index: 2;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  background: var(--cp-cover-scrim);
  color: var(--cp-cover-paper);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.06em;
}
@media (hover: hover) {
  .cp-contents__covercount {
    opacity: 0;
    transition: opacity var(--cp-dur) ease;
  }
  .cp-contents__coverbtn:hover .cp-contents__covercount,
  .cp-contents__coverbtn:focus-visible .cp-contents__covercount {
    opacity: 1;
  }
}
.cp-contents__essays {
  margin-top: 2.5rem;
}
.cp-contents__essayshead {
  display: flex;
  align-items: baseline;
  gap: 0.9rem;
  margin: 0 0 0.25rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--cp-accent-ink);
  font-size: 1.35rem;
  font-weight: 500;
  color: var(--cp-accent-ink);
}
.cp-contents__essayshead span {
  font-size: 0.75rem;
  font-weight: normal;
  letter-spacing: 0.06em;
  color: var(--cp-text-muted);
}
.cp-contents__cover {
  box-shadow: var(--cp-shadow);
}

@media (max-width: 640px) {
  .cp-contents__head :deep(.cp-cover--lg) {
    width: 6.5rem;
  }
  .cp-contents__head :deep(.cp-cover__kind),
  .cp-contents__head :deep(.cp-cover__title) {
    display: none;
  }
}
</style>
