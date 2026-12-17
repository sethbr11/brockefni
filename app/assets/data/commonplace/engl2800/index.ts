import type { Collection, Entry } from '../index'
import { orderedEntries } from '../entries'
import husbandStitch from '../engl2600/husbandStitch'
import jekyllAndHyde from '../engl2600/jekyllAndHyde'
import howToReadLiterature from '../engl3090/howToReadLiterature'
import jekyllDoor from '@/assets/images/commonplace/engl2800/jekyll-story-of-the-door.webp'
import pauloFreireMural from '@/assets/images/commonplace/engl2800/paulo-freire-mural.webp'
import bellHooks from '@/assets/images/commonplace/engl2800/bell-hooks-2014.webp'
import antiguaHearne from '@/assets/images/commonplace/engl2800/antigua-hearne.webp'
import rayBradbury from '@/assets/images/commonplace/engl2800/ray-bradbury.webp'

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
  covers: [
    {
      src: jekyllDoor,
      title: 'Mr. Hyde at the Door (“Story of the Door”)',
      artist: 'Charles Raymond Macauley',
      date: '1904',
      holder: 'Scott-Thaw Company edition, New York',
      note: 'For “Story of the Door” and Melissa J. Ganz’s “Carrying On Like a Madman”: Macauley’s 1904 alley drawing shows Hyde unlocking the blistered, knockerless door where Stevenson’s narrative—and its question of Hyde’s accountability—begins.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Jekyll.and.Hyde.Ch1.Drawing3.jpg',
    },
    {
      src: pauloFreireMural,
      title: 'Paulo Freire Mural (CEFORTEPE, Campinas)',
      artist: 'Luiz Carlos Cappellano',
      date: '2006',
      note: 'For Pedagogy of the Oppressed, Ch. 2: a mural in Campinas, Brazil depicting Freire alongside Pedagogia do Oprimido.',
      license: 'Public domain',
      source: 'https://commons.wikimedia.org/wiki/File:Painel.Paulo.Freire.JPG',
    },
    {
      src: bellHooks,
      title: 'bell hooks at The New School',
      artist: 'Alex Lozupone (Tduk)',
      date: '2014',
      note: 'For “Engaged Pedagogy”: bell hooks builds on Freire’s work to frame teaching as a practice of freedom.',
      license: 'CC BY-SA 4.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Bell_hooks,_October_2014.jpg',
    },
    {
      src: antiguaHearne,
      title:
        'A View on the Island of Antigua, the English Barracks and Saint John’s Church',
      artist: 'Thomas Hearne',
      date: '1775',
      holder: 'Yale Center for British Art',
      note: 'For A Small Place: Hearne’s 1775 watercolor depicts British barracks and St. John’s Church in colonial Antigua, the island and imperial legacy Kincaid’s essay confronts.',
      license: 'CC0',
      source:
        'https://commons.wikimedia.org/wiki/File:Thomas_Hearne_-_A_View_on_the_Island_of_Antigua,_the_English_Barracks_and_Saint_John%27s_Church_Seen_from_the_Hospital_-_B1993.30.78_-_Yale_Center_for_British_Art.jpg',
    },
    {
      src: rayBradbury,
      title: 'Ray Bradbury',
      artist: 'Alan Light',
      date: '1975',
      note: 'For “The Flying Machine” and “All Summer in a Day”: two short stories by Bradbury examining invention, memory, and cruelty.',
      license: 'CC BY 2.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Ray_Bradbury_(1975).jpg',
    },
  ],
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
