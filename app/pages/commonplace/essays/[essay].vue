<template>
  <div class="cp-essay">
    <nav class="cp-essay__toc" aria-label="Sections of this essay">
      <ol>
        <li v-for="s in toc" :key="s.id">
          <a
            :href="`#${s.id}`"
            :aria-current="s.id === current ? 'true' : undefined"
            :class="{ 'is-within': s.subs.some((h) => h.id === current) }"
            @click.prevent="jump(s.id)"
            ><EssayText :inlines="s.heading"
          /></a>
          <ol v-if="s.subs.length">
            <li v-for="h in s.subs" :key="h.id">
              <a
                :href="`#${h.id}`"
                :aria-current="h.id === current ? 'true' : undefined"
                @click.prevent="jump(h.id)"
                ><EssayText :inlines="h.inlines"
              /></a>
            </li>
          </ol>
        </li>
      </ol>
    </nav>

    <article
      ref="article"
      class="cp-essay__page"
      @pointerover="onPoint"
      @pointerout="onPointOut"
      @focusin="onFocus"
      @focusout="hideCard"
      @click="onClick"
    >
      <header class="cp-essay__head">
        <h1 class="cp-essay__title">
          <EssayText :inlines="essay.title" /><template v-if="essay.subtitle"
            ><span class="cp-essay__hidden">: </span
            ><span class="cp-essay__subtitle"
              ><EssayText :inlines="essay.subtitle" /></span
          ></template>
        </h1>
        <p class="cp-essay__author">Seth Brock</p>
        <p class="cp-essay__school">Utah Valley University</p>
        <p class="cp-essay__course">
          Written for
          <NuxtLink v-if="course" :to="courseLink"
            >{{ course.title }}, {{ course.subtitle }}</NuxtLink
          >
          <span class="cp-essay__date">{{ essay.date }}</span>
        </p>
        <p class="cp-essay__actions">
          <a :href="essay.pdf" target="_blank" class="cp-essay__pdf"
            >Read as a PDF</a
          >
          <span>{{ essay.minutes }} min read</span>
        </p>
      </header>

      <section
        v-if="essay.abstract.length"
        class="cp-essay__abstract"
        aria-label="Abstract"
      >
        <p>
          <span class="cp-essay__caps">Abstract.</span>
          <EssayText :inlines="essay.abstract" />
        </p>
      </section>

      <section v-for="s in sections" :id="s.id" :key="s.id">
        <h2 v-if="s.heading"><EssayText :inlines="s.heading" /></h2>
        <template v-for="(b, i) in s.blocks" :key="i">
          <h3 v-if="b.type === 'h3'" :id="b.id">
            <EssayText :inlines="b.inlines" />
          </h3>
          <blockquote v-else-if="b.type === 'quote'">
            <p v-for="(line, j) in b.lines" :key="j">
              <EssayText :inlines="line" />
            </p>
          </blockquote>
          <p v-else><EssayText :inlines="b.inlines" /></p>
        </template>
      </section>

      <section id="works-cited" class="cp-essay__cited">
        <h2>Works Cited</h2>
        <ul>
          <li
            v-for="s in sources"
            :id="`cite-${s.id}`"
            :key="s.id"
            tabindex="-1"
            :class="{ 'is-sought': cameFrom?.source === s.id }"
          >
            <EssayText :inlines="s.inlines" />
            <button
              v-if="cameFrom?.source === s.id"
              type="button"
              class="cp-essay__return"
              @click.stop="goBack"
            >
              <span aria-hidden="true">↩</span> Back to my place
            </button>
          </li>
        </ul>
      </section>

      <footer class="cp-essay__foot">
        <template v-if="works.length">
          <h2>In the Commonplace Book</h2>
          <ul>
            <li v-for="w in works" :key="w.id">
              <NuxtLink :to="`/commonplace/read/${w.id}`">{{
                w.title
              }}</NuxtLink
              >, {{ w.author }}
            </li>
          </ul>
        </template>
        <template v-if="others.length">
          <h2>Other Essays</h2>
          <EssayList :essays="others" show-course />
        </template>
      </footer>
    </article>

    <!-- the source behind the citation being pointed at -->
    <div
      v-if="card"
      id="cp-cite-card"
      ref="cardEl"
      role="tooltip"
      class="cp-essay__card"
      :style="cardStyle"
    >
      <EssayText :inlines="card.source.inlines" />
    </div>
  </div>
</template>

<script setup lang="ts">
// prettier-ignore
import {
  nextTick,  onBeforeUnmount,  onMounted,  ref,  shallowRef,
} from 'vue'
// prettier-ignore
import {
  createError,  definePageMeta,  navigateTo,  useHead,  useRoute,
} from '#imports'
import { getCollection, getEntry } from '@/assets/data/commonplace'
// prettier-ignore
import {
  essays,  getEssay,  readEssay,  type Source,
} from '@/assets/data/commonplace/essays'
import { usePageSeo } from '@/composables/usePageSeo'
import EssayList from '@/components/Commonplace/essays/EssayList.vue'
import EssayText from '@/components/Commonplace/essays/EssayText'
import romanFont from '@/assets/fonts/stix-two-text.woff2'
import italicFont from '@/assets/fonts/stix-two-text-italic.woff2'
import '@/components/Commonplace/essays/essay-type.css'

definePageMeta({ layout: 'commonplace', key: (route) => route.path })

const found = getEssay(String(useRoute().params.essay))
if (!found) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Essay not found',
    fatal: true,
  })
}
const essay = found
const { sections, sources } = readEssay(essay)
const course = getCollection(essay.course)
const courseLink = `/commonplace/library/${essay.course}`
const works = essay.works.flatMap((id) => getEntry(id)?.entry ?? [])
const others = essays.filter((e) => e.id !== essay.id)

const toc = [
  ...sections.flatMap(({ id, heading, blocks }) =>
    heading
      ? [{ id, heading, subs: blocks.filter((b) => b.type === 'h3') }]
      : []
  ),
  { id: 'works-cited', heading: [{ text: 'Works Cited' }], subs: [] },
]

usePageSeo({
  title: `${essay.fullTitle} | Seth Brock`,
  description: essay.description,
})
useHead({
  link: [romanFont, italicFont].map((href) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossorigin: '',
  })),
})

const article = ref<HTMLElement | null>(null)
const pane = () => article.value?.closest<HTMLElement>('[data-scroll-pane]')

/** scroll to a part of the essay without touching the URL, as the index does */
function scrollPane(to: { el: HTMLElement } | { top: number }) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = reduce ? 'auto' : 'smooth'
  if ('el' in to) to.el.scrollIntoView({ behavior, block: 'start' })
  else pane()?.scrollTo({ top: to.top, behavior })
}
function jump(id: string) {
  const el = document.getElementById(id)
  if (el) scrollPane({ el })
}

/* ── citations: point at one to see its source, click to go to it ── */
const card = shallowRef<{ link: HTMLElement; source: Source } | null>(null)
const cardEl = ref<HTMLElement | null>(null)
const cardStyle = ref<Record<string, string>>({})
const cameFrom = shallowRef<{
  link: HTMLElement
  source: string
  top: number
} | null>(null)

const citeAt = (e: Event) =>
  (e.target as HTMLElement).closest<HTMLElement>('[data-cite]')

async function showCard(link: HTMLElement) {
  if (card.value?.link === link) return
  hideCard()
  const source = sources.find((s) => s.id === link.dataset.cite)
  if (!source) return
  card.value = { link, source }
  cardStyle.value = { visibility: 'hidden' }
  link.setAttribute('aria-describedby', 'cp-cite-card')
  await nextTick()
  const el = cardEl.value
  if (!el) return
  // a citation can wrap onto a second line: sit by its first part
  const at = link.getClientRects()[0] ?? link.getBoundingClientRect()
  const left = at.left + at.width / 2 - el.offsetWidth / 2
  const above = at.top - el.offsetHeight - 8
  const roof = pane()?.getBoundingClientRect().top ?? 0
  cardStyle.value = {
    left: `${Math.max(12, Math.min(left, window.innerWidth - el.offsetWidth - 12))}px`,
    top: `${above > roof ? above : at.bottom + 8}px`,
  }
}
function hideCard() {
  card.value?.link.removeAttribute('aria-describedby')
  card.value = null
}

function onPoint(e: PointerEvent) {
  const link = e.pointerType === 'mouse' && citeAt(e)
  if (link) showCard(link)
}
function onPointOut(e: PointerEvent) {
  if (e.pointerType === 'mouse' && citeAt(e)) hideCard()
}
/** keyboard only: a click focuses the link too, and has its own say below */
function onFocus(e: FocusEvent) {
  const link = citeAt(e)
  if (link?.matches(':focus-visible')) showCard(link)
}
function onClick(e: MouseEvent) {
  const link = citeAt(e)
  if (!link) return hideCard()
  e.preventDefault()
  // on a touch screen the first tap shows the source, and the second goes to it
  const touch = (e as PointerEvent).pointerType === 'touch'
  if (touch && card.value?.link !== link) return showCard(link)

  hideCard()
  const source = link.dataset.cite!
  const el = document.getElementById(`cite-${source}`)
  if (!el) return
  cameFrom.value = { link, source, top: pane()?.scrollTop ?? 0 }
  el.focus({ preventScroll: true })
  scrollPane({ el })
}
function goBack() {
  if (!cameFrom.value) return
  const { link, top } = cameFrom.value
  cameFrom.value = null
  link.focus({ preventScroll: true })
  hideCard()
  scrollPane({ top })
}

/* ── the section being read, for the contents list ── */
const current = ref(toc[0]!.id)
const places = toc.flatMap((s) => [s.id, ...s.subs.map((h) => h.id)])

/** the last heading above a line a quarter of the way down, or the first;
    at the foot of the page the last of all, which may never get that high */
function findCurrent() {
  const el = pane()
  if (!el) return
  if (
    el.scrollTop > 0 &&
    el.scrollHeight - el.clientHeight - el.scrollTop < 2
  ) {
    current.value = places.at(-1)!
    return
  }
  const line = el.getBoundingClientRect().top + el.clientHeight / 4
  current.value =
    places.findLast(
      (id) => document.getElementById(id)!.getBoundingClientRect().top <= line
    ) ?? places[0]!
}
function onScroll() {
  hideCard()
  findCurrent()
}

function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape' || e.defaultPrevented) return
  if (card.value) hideCard()
  else navigateTo(courseLink)
}

onMounted(() => {
  findCurrent()
  pane()?.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  pane()?.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.cp-essay {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 36rem) minmax(0, 1fr);
  width: 100%;
  box-sizing: border-box;
  padding: 0 1.5rem;
}
.cp-essay__page {
  grid-column: 2;
  padding: 4.5rem 0 5rem;
  font-family: var(--cp-journal);
  font-size: 1.17rem;
  line-height: 1.62;
  color: var(--cp-ink);
  font-variant-numeric: oldstyle-nums;
  overflow-wrap: break-word;
}
.cp-essay__page :deep(a) {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--cp-rule-strong);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
  transition: color var(--cp-dur) ease;
}
@media (hover: hover) {
  .cp-essay__page :deep(a:hover) {
    color: var(--cp-accent-ink);
    text-decoration-color: currentColor;
  }
}
.cp-essay__hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

/* ── title page ── */
.cp-essay__head {
  text-align: center;
}
.cp-essay__head p {
  margin: 0;
}
.cp-essay__title {
  margin: 0;
  font-weight: 400;
  font-size: clamp(2rem, 5vw, 2.6rem);
  line-height: 1.15;
  text-wrap: balance;
}
.cp-essay__subtitle {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.56em;
  line-height: 1.35;
  font-style: italic;
}
/* titles of works stand upright inside an italic line */
.cp-essay__subtitle :deep(em),
.cp-essay__page h3 :deep(em) {
  font-style: normal;
}
.cp-essay__head .cp-essay__author {
  margin-top: 2rem;
  font-variant-caps: small-caps;
  letter-spacing: 0.05em;
}
.cp-essay__school {
  font-style: italic;
  font-size: 1rem;
}
.cp-essay__head .cp-essay__course {
  margin-top: 1.6rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--cp-text-muted);
}
.cp-essay__date {
  display: block;
}
.cp-essay__head .cp-essay__actions {
  display: flex;
  justify-content: center;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.25rem 1.1rem;
  margin-top: 1rem;
  font-family: var(--cp-sans);
  font-size: 0.8rem;
  font-variant-numeric: normal;
  color: var(--cp-text-muted);
}
.cp-essay__page .cp-essay__pdf {
  color: var(--cp-accent-ink);
  font-weight: 600;
}

.cp-essay__abstract {
  margin: 2.75rem 0 0;
  padding: 1.5rem 1.8rem;
  border-block: 1px solid var(--cp-rule);
  font-size: 1rem;
  line-height: 1.55;
}
.cp-essay__abstract p {
  margin: 0;
}
.cp-essay__caps {
  margin-right: 0.25em;
  font-variant-caps: small-caps;
  letter-spacing: 0.05em;
}

/* ── body ── */
.cp-essay__page section {
  scroll-margin-top: 1rem;
}
.cp-essay__page section p {
  text-align: justify;
  hyphens: auto;
}
.cp-essay__page section > p {
  margin: 0;
}
.cp-essay__page section > p + p,
.cp-essay__page blockquote + p {
  text-indent: 1.5em;
}
.cp-essay__page h2 {
  margin: 0;
  padding: 2.9rem 0 1.15rem;
  font-weight: 400;
  font-size: 1.28rem;
  line-height: 1.35;
  text-align: center;
  text-wrap: balance;
  font-variant-caps: small-caps;
  letter-spacing: 0.035em;
}
.cp-essay__page h3 {
  margin: 1.9rem 0 0.6rem;
  font-weight: 400;
  font-style: italic;
  font-size: 1em;
  scroll-margin-top: 2rem;
}
.cp-essay__page blockquote {
  margin: 1.1rem 1.8rem;
  font-size: 0.9em;
  line-height: 1.5;
}
.cp-essay__page blockquote p {
  margin: 0;
  padding-left: 1em;
  text-indent: -1em;
  text-align: left;
  hyphens: manual;
}

/* citations read as plain text until pointed at */
.cp-essay__page :deep(.cp-cite) {
  text-decoration: underline dotted var(--cp-text-faint) 1px;
  text-underline-offset: 0.22em;
}
.cp-essay__card {
  position: fixed;
  z-index: 20;
  box-sizing: border-box;
  width: max-content;
  max-width: min(25rem, calc(100vw - 24px));
  padding: 0.75rem 0.95rem;
  border: 1px solid var(--cp-rule-strong);
  border-radius: 4px;
  background: var(--cp-surface);
  box-shadow: var(--cp-shadow-lift);
  font-family: var(--cp-journal);
  font-size: 0.92rem;
  line-height: 1.45;
  font-variant-numeric: oldstyle-nums;
  color: var(--cp-ink);
  overflow-wrap: anywhere;
  pointer-events: none;
}
.cp-essay__card :deep(a) {
  color: inherit;
  text-decoration: none;
}

/* ── works cited ── */
.cp-essay__cited ul,
.cp-essay__foot > ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.cp-essay__cited {
  line-height: 1.5;
}
.cp-essay__cited li {
  scroll-margin-top: 30vh;
  margin: 0 -0.6rem;
  padding: 0.3rem 0.6rem 0.3rem 2.4rem;
  border-radius: 4px;
  text-indent: -1.8rem;
  font-size: 1rem;
  overflow-wrap: anywhere;
  transition: background-color var(--cp-dur) ease;
}
.cp-essay__cited li:focus {
  outline: none;
}
.cp-essay__cited li.is-sought {
  background: var(--cp-accent-soft);
}
.cp-essay__return {
  display: block;
  margin: 0.25rem 0 0.1rem;
  padding: 0;
  border: 0;
  background: none;
  font-family: var(--cp-sans);
  font-size: 0.78rem;
  font-weight: 600;
  text-indent: 0;
  color: var(--cp-accent-ink);
  cursor: pointer;
}

.cp-essay__foot {
  margin-top: 4rem;
  border-top: 1px solid var(--cp-rule);
  font-size: 1rem;
}
.cp-essay__foot h2 {
  padding: 2rem 0 0.5rem;
  font-size: 1.1rem;
  text-align: left;
}
.cp-essay__foot :deep(.cp-essays__row) {
  text-decoration: none;
}
@media (hover: hover) {
  .cp-essay__foot :deep(.cp-essays__row:hover) {
    color: inherit;
  }
}

/* ── contents, beside the page where there is room ── */
.cp-essay__toc {
  grid-column: 1;
  position: sticky;
  top: 0;
  align-self: start;
  justify-self: end;
  box-sizing: border-box;
  width: 13.5rem;
  max-height: calc(100vh - 52px);
  overflow-y: auto;
  padding: 5rem 2rem 2rem 0;
  font-size: 0.8rem;
  line-height: 1.4;
}
.cp-essay__toc ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.7rem;
}
.cp-essay__toc a {
  display: block;
  padding-left: 0.8rem;
  border-left: 2px solid transparent;
  color: var(--cp-text-muted);
  text-decoration: none;
  transition: color var(--cp-dur) ease;
}
.cp-essay__toc ol ol {
  gap: 0.45rem;
  margin-top: 0.45rem;
  font-size: 0.95em;
}
.cp-essay__toc ol ol a {
  padding-left: 1.7rem;
}
.cp-essay__toc a.is-within {
  color: var(--cp-text);
}
.cp-essay__toc a[aria-current] {
  border-color: var(--cp-accent);
  color: var(--cp-text);
}
@media (hover: hover) {
  .cp-essay__toc a:hover {
    color: var(--cp-accent-ink);
  }
}
@media (max-width: 1060px) {
  .cp-essay__toc {
    display: none;
  }
}

@media (max-width: 640px) {
  .cp-essay {
    padding: 0 1.15rem;
  }
  .cp-essay__page {
    padding: 2.5rem 0 3.5rem;
    font-size: 1.1rem;
    line-height: 1.58;
  }
  /* too few words on a line to justify without gaps */
  .cp-essay__page section p {
    text-align: left;
  }
  .cp-essay__abstract {
    padding-inline: 0.5rem;
  }
  .cp-essay__page blockquote {
    margin-inline: 1rem 0;
  }
}
</style>
