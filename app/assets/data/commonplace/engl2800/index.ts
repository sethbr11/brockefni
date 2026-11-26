import type { Collection, Entry } from '../index'
import { orderedEntries } from '../entries'
import husbandStitch from '../engl2600/husbandStitch'
import jekyllAndHyde from '../engl2600/jekyllAndHyde'
import howToReadLiterature from '../engl3090/howToReadLiterature'

// Each work lives in its own file in this folder (e.g. bestiary.ts) and is picked
// up automatically; see ../engl2850/index.ts for how to fill one in.
// To add a work: create its file, then add its id to `order` and the relevant
// unit in `grouping.sections` below.
//
// Shared entries from other courses (jekyllAndHyde, husbandStitch,
// howToReadLiterature) are imported directly so there is only one canonical
// Entry object for each work.
//
// Intentionally omitted from the commonplace book (can be added later if desired):
//   - Unit 1 (EE): Jim Burke, The English Teacher's Companion (Ch. 1 & Ch. 4);
//     Porter, "Three Practices"; Teacher Quality Article; Morris Young,
//     "Sponsoring Literary Studies" (optional); The Daily podcast "When Book
//     Bans Came to Small Town New Jersey" (optional); EE faculty interview video.
//   - Unit 2 (WS): Mike Markel, "Introduction to Technical Communication";
//     Faigley et al., Picturing Texts (Ch. 1); WS faculty interview video.
//   - Unit 3 (LS): Lit studies faculty interview video.
//   - Unit 4 (CW): Heather Sellers, The Practice of Creative Writing (Ch. 1).

const files = import.meta.glob<Entry>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
})

const shared: Entry[] = [jekyllAndHyde, husbandStitch, howToReadLiterature]

const unit1Ids = [
  'literacy-narratives',
  'pedagogy-of-the-oppressed',
  'engaged-pedagogy',
  'i-scream-for-ya-books',
  'let-them-read',
]

const unit2Ids = [
  'nature-of-rhetorical-criticism',
  'rhetorical-situation',
  'myth-of-the-rhetorical-situation',
]

const unit3Ids = [
  'ethics-of-reading',
  'the-colonel',
  'a-small-place',
  'how-to-read-literature',
  'jekyll-and-hyde',
  'carrying-on-like-a-madman',
]

const unit4Ids = [
  'bestiary',
  'husband-stitch',
  'a-private-experience',
  'the-flying-machine',
  'all-summer-in-a-day',
  'embassy-of-cambodia',
]

/** syllabus order (by entry id) */
const order = [...unit1Ids, ...unit2Ids, ...unit3Ids, ...unit4Ids]

export const engl2800: Collection = {
  id: 'engl-2800',
  title: 'ENGL 2800',
  subtitle: 'Introduction to The English Major',
  kind: 'course',
  term: 'Summer 2026',
  institution: 'UVU',
  institutionColor: '#275d38',
  initial: 'E',
  description:
    'Survey of the four emphases of the English major—English education, writing studies, literary studies, and creative writing—across foundational essays, criticism, poetry, and fiction.',
  grouping: {
    sections: [
      { label: 'Unit 1 · English Education', ids: unit1Ids },
      { label: 'Unit 2 · Writing Studies', ids: unit2Ids },
      { label: 'Unit 3 · Literary Studies', ids: unit3Ids },
      { label: 'Unit 4 · Creative Writing', ids: unit4Ids },
    ],
  },
  entries: orderedEntries(files, order, shared),
}
