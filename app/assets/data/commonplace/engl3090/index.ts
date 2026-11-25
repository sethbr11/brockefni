import type { Collection, Entry } from '../../commonplaceData'
import androidsCover from '@/assets/images/commonplace/engl3090-do-androids-first-edition.jpg'
import dubliners from '@/assets/images/commonplace/engl3090-dubliners.jpg'
import { orderedEntries } from '../entries'

// Each work lives in its own file in this folder (e.g. clay.ts) and is picked
// up automatically; see ../engl2850/index.ts for how to fill one in.
// To add a work: create its file, then add its id to `order` below.
//
// Scholarly readings carry 'theory-and-criticism'; the writing and style guides
// carry 'writing-and-style'. The primary works (Joyce, the four poems, Do
// Androids Dream) carry neither. Handouts, slides, sample papers and the Purdue
// OWL page are left out.
//
// The contents page is sectioned by hand (`grouping.sections` below): the novel
// the course is built around, the short works read for analysis, the criticism,
// and the writing guides. A new work goes in a section by adding its id there;
// one left out lands in a closing "Other" section.

const files = import.meta.glob<Entry>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
})

const UVU_GREEN = '#275d38'

/** syllabus order (by entry id) */
const order = [
  'culler-what-is-literature',
  'barnet-cain-writer-as-reader',
  'clay',
  'how-to-read-a-poem',
  'absurd-man-at-fourteen',
  'essay-on-craft',
  'forty-years',
  'i-saw-a-man-this-morning',
  'do-androids-dream',
  'how-to-read-literature',
  'rhee-beyond-the-uncanny-valley',
  'cloyd-electric-nature',
  'acheson-writing-essays',
  'butler-writers-style',
  'forsyth-elements-of-eloquence',
]

export const engl3090: Collection = {
  id: 'engl-3090',
  title: 'ENGL 3090',
  subtitle: 'Academic Writing for English Majors',
  kind: 'course',
  term: 'Fall 2026',
  description:
    'Close reading, literary research and academic writing, built around Philip K. Dick’s Do Androids Dream of Electric Sheep? — Dr. Estée Crenshaw at UVU.',
  initial: 'W',
  // UVU green tints the black-ink page; the novel's jacket keeps its colour
  covers: [
    {
      src: androidsCover,
      title: 'Do Androids Dream of Electric Sheep?, first-edition dust jacket',
      artist: 'Harry Sehring',
      date: '1968',
      holder: 'Doubleday, Garden City, New York',
      note: 'For Do Androids Dream of Electric Sheep?: the jacket of the first edition, with a sheep taken apart into a specimen case of parts and a wiring diagram, under the title in swirling hand lettering.',
      license: 'Public domain (no copyright notice on the jacket)',
      source: 'https://commons.wikimedia.org/wiki/File:DoAndroidsDream.png',
    },
    {
      src: dubliners,
      tint: UVU_GREEN,
      title: 'Dubliners, title page of the first edition',
      artist: 'James Joyce',
      date: '1914',
      holder: 'Grant Richards Ltd., London',
      note: 'For Joyce’s “Clay”: the collection the story belongs to, published in 1914 after nearly a decade of disputes with publishers.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Joyce_-_Dubliners,_1914_-_3690390_F.jpg',
    },
  ],
  institution: 'UVU',
  institutionColor: UVU_GREEN,
  grouping: {
    sections: [
      { label: 'Main Text', ids: ['do-androids-dream'] },
      {
        label: 'Short Works',
        ids: [
          'clay',
          'absurd-man-at-fourteen',
          'essay-on-craft',
          'forty-years',
          'i-saw-a-man-this-morning',
        ],
      },
      {
        label: 'Criticism & Theory',
        ids: [
          'culler-what-is-literature',
          'how-to-read-a-poem',
          'how-to-read-literature',
          'rhee-beyond-the-uncanny-valley',
          'cloyd-electric-nature',
        ],
      },
      {
        label: 'Writing Guides',
        ids: [
          'barnet-cain-writer-as-reader',
          'acheson-writing-essays',
          'butler-writers-style',
          'forsyth-elements-of-eloquence',
        ],
      },
    ],
  },
  entries: orderedEntries(files, order),
}
