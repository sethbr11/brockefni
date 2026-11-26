import type { Collection, Entry } from '../../commonplaceData'
import saussure from '@/assets/images/commonplace/engl2600-saussure-jullien.jpg'
import mansfield from '@/assets/images/commonplace/engl2600-mansfield-jekyll-hyde.jpg'
import moreau from '@/assets/images/commonplace/engl2600-moreau-ashbee.jpg'
import traumdeutung from '@/assets/images/commonplace/engl2600-traumdeutung-title.jpg'
import manifesto from '@/assets/images/commonplace/engl2600-marx-manifesto.jpg'
import panopticon from '@/assets/images/commonplace/engl2600-panopticon-reveley.jpg'
import kaaterskill from '@/assets/images/commonplace/engl2600-cole-kaaterskill.jpg'
import { orderedEntries } from '../entries'

// Each work lives in its own file in this folder (e.g. deathOfTheAuthor.ts) and
// is picked up automatically; see ../engl2850/index.ts for how to fill one in.
// To add a work: create its file, then add its id to `order` below.
//
// The critical and theoretical readings carry the 'theory-and-criticism' theme
// and a `school` (e.g. school: 'feminist-criticism'; see `schools` in
// ../../commonplaceData.ts). The contents page is sectioned by school; the
// primary works (Jekyll and Hyde, The Island of Doctor Moreau, "The Husband
// Stitch", "Goblin Market") carry neither and are listed first, in the hand-picked sections below.
//
// Theoretical lenses, by the readings that introduce them:
//   1 Death of the Author       Barthes (Sep 1)
//   2 Hyperreality              Baudrillard (Sep 8)
//   3 Uncanny                   Freud, Machado (Sep 15)
//   4 Commodity Fetishism       Marx & Engels (Sep 29)
//   5 Carceral Continuum        Foucault (Oct 6)
//   6 Gender Performance        Butler, Sedgwick (Oct 20)
//   7 Orientalism               Said (Oct 27)
//   8 Strategic Essentialism    Spivak (Oct 27)
//   9 Anthropocene              Chakrabarty, Morton (Nov 10–12)
//  10 Slow Violence             Nixon (Nov 10)

const files = import.meta.glob<Entry>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
})

const UVU_GREEN = '#275d38'

/** syllabus order (by entry id) */
const order = [
  'saussure-course-in-general-linguistics',
  'jekyll-and-hyde',
  'death-of-the-author',
  'structure-sign-and-play',
  'precession-of-simulacra',
  'interpretation-of-dreams',
  'the-uncanny',
  'husband-stitch',
  'mirror-stage',
  'agency-of-the-letter',
  'infection-in-the-sentence',
  'laugh-of-the-medusa',
  'goblin-market',
  'not-a-woman-writer',
  'manifesto-of-the-communist-party',
  'capital-vol-1',
  'reproduction-of-capitalism',
  'distinction',
  'discipline-and-punish',
  'history-of-sexuality',
  'island-of-doctor-moreau',
  'gender-trouble',
  'between-men',
  'epistemology-of-the-closet',
  'dr-jekylls-closet',
  'culture-and-imperialism',
  'can-the-subaltern-speak',
  'fact-of-blackness',
  'image-of-africa',
  'borderlands',
  'loving-blackness',
  'black-english',
  'slow-violence',
  'marland-ecocriticism',
  'climate-of-history',
  'ecological-thought',
]

export const engl2600: Collection = {
  id: 'engl-2600',
  title: 'ENGL 2600',
  subtitle: 'Critical Introduction to Literature',
  kind: 'course',
  term: 'Fall 2026',
  description:
    'Survey of critical and theoretical approaches to literature, from structuralism to ecocriticism — Dr. Ashley Nadeau at UVU.',
  initial: 'T',
  // UVU green tints the black-ink pages; paintings and posters keep their colour
  covers: [
    {
      src: saussure,
      title: 'Ferdinand de Saussure',
      artist: 'F. Jullien, Geneva',
      date: 'before 1913',
      holder: 'Indogermanisches Jahrbuch',
      note: 'For the Course in General Linguistics: Saussure died in 1913 without writing the book. Two colleagues, Charles Bally and Albert Sechehaye, assembled it from students’ notes on his Geneva lectures and published it in 1916.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Ferdinand_de_Saussure_by_Jullien.png',
    },
    {
      src: mansfield,
      title: 'Richard Mansfield as Dr. Jekyll and Mr. Hyde',
      artist: 'Henry Van der Weyde',
      date: 'c. 1887–95',
      holder: 'Van der Weyde studio, 182 Regent Street, London',
      note: 'For Jekyll and Hyde: a double exposure of the actor who made the dual role famous on stage, in the adaptation that opened in 1887, the year after the novella. Hyde crouches inside Jekyll’s own frame, one body holding both.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Richard_Mansfield_-_Dr._Jekyll_and_Mr._Hyde_(play).jpg',
    },
    {
      src: moreau,
      title: 'The Island of Doctor Moreau, frontispiece to the first edition',
      artist: 'Charles Robert Ashbee',
      date: '1896',
      holder: 'William Heinemann, London',
      note: 'For The Island of Doctor Moreau: Ashbee’s frontispiece shows three of Moreau’s Beast Folk in the island’s forest, watched by a man half-hidden behind a tree.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:The_Island_of_Doctor_Moreau_-_Charles_Robert_Ashbee.jpg',
    },
    {
      src: traumdeutung,
      tint: UVU_GREEN,
      title: 'Die Traumdeutung, title page of the first edition',
      artist: 'Sigmund Freud',
      date: '1899',
      holder: 'Library of Congress',
      note: 'For The Interpretation of Dreams: the first edition came out in November 1899 but was dated 1900 on its title page. Its motto, from Virgil’s Aeneid, threatens to stir up the underworld if heaven will not bend.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Die_Traumdeutung_(Congress_scan).jpg',
    },
    {
      src: manifesto,
      tint: UVU_GREEN,
      title: 'Manifest der Kommunistischen Partei, first edition',
      artist: 'Karl Marx and Friedrich Engels',
      date: '1848',
      holder: 'London: Workers’ Educational Association',
      note: 'For Manifesto of the Communist Party: the Communist Manifesto’s first printing, an unsigned German pamphlet published in London in February 1848.',
      license: 'Public domain',
      source: 'https://commons.wikimedia.org/wiki/File:Communist-manifesto.png',
    },
    {
      src: panopticon,
      title: 'Plan of the Panopticon',
      artist: 'Willey Reveley, for Jeremy Bentham',
      date: '1791',
      note: 'For Foucault’s Discipline and Punish: Bentham’s prison rings its cells round a central tower whose watcher cannot be seen. Foucault takes it as the figure of modern discipline, where the watched learn to watch themselves.',
      license: 'CC BY-SA 4.0 (reproduction)',
      source:
        'https://commons.wikimedia.org/wiki/File:Plan_of_Jeremy_Bentham%27s_panopticon_prison,_drawn_by_Willey_Reveley_in_1791.jpg',
    },
    {
      src: kaaterskill,
      title: 'Falls of the Kaaterskill',
      artist: 'Thomas Cole',
      date: '1826',
      note: 'For the ecocriticism readings: Cole paints the Catskills as untouched, sublime wilderness, the idea of Nature as a place apart that Morton’s The Ecological Thought argues we have to let go of.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Thomas_Cole_-_Falls_of_the_Kaaterskill_-_WGA5145.jpg',
    },
  ],
  institution: 'UVU',
  institutionColor: UVU_GREEN,
  // the primary works come first, by hand; the readings follow by school
  grouping: {
    sections: [
      {
        label: 'Main Texts',
        ids: ['jekyll-and-hyde', 'island-of-doctor-moreau'],
      },
      { label: 'Short Works', ids: ['husband-stitch', 'goblin-market'] },
    ],
    by: 'school',
  },
  entries: orderedEntries(files, order),
}
