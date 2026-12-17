import type { Collection, Entry } from '../index'
import ruthwellCross from '@/assets/images/commonplace/engl2850/ruthwell-cross.webp'
import beowulf from '@/assets/images/commonplace/engl2850/beowulf-hwaet.webp'
import grendel from '@/assets/images/commonplace/engl2850/beowulf-grendel.webp'
import easterWings from '@/assets/images/commonplace/engl2850/easter-wings.webp'
import una from '@/assets/images/commonplace/engl2850/faerie-queene-una.webp'
import faust from '@/assets/images/commonplace/engl2850/faust-rembrandt.webp'
import marie from '@/assets/images/commonplace/engl2850/marie-de-france.webp'
import commonplaceBook from '@/assets/images/commonplace/engl2850/commonplace-book.webp'
import gawain from '@/assets/images/commonplace/engl2850/gawain-green-knight.webp'
import wifeOfBath from '@/assets/images/commonplace/engl2850/wife-of-bath.webp'
import { orderedEntries } from '../entries'

// Each work lives in its own file in this folder (e.g. beowulf.ts) and is
// picked up automatically. To fill one in, edit its file:
//   passages:   [{ text: 'line one\nline two', citation: 'lines 1–2', translation?, note?, tags? }]
//               before? / after?: lines around the quote, shown light gray (text keeps only the quote)
//               translationBefore? / translationAfter?: the same lines, for `translation`
//               highlights? / translationHighlights?: phrases to gild on hover, e.g. ['a Hell of Heav\'n']
//                 or [{ text: 'ece Drihten', note: 'Eternal Lord' }] (whole words; every occurrence)
//   summary:    a short plain-language summary of the work
//   commentary: your own reading and thoughts
//   tags:       theme ids from `themes` in ../index.ts
//   Passages take their own tags?, devices? and link? too; the reader's sidebar
//   shows the work's tags/devices plus the passage's, and the passage's link
//   in place of the work's.
// Optional: devices (formal/poetic devices), notes (manuscript & form),
//   link: { url, label: 'Project Gutenberg', kind: 'free' | 'purchase' }.
// An entry with empty passages is shown as "not yet filled in".
// To add a work: create its file, then add its id to `order` below.

const files = import.meta.glob<Entry>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
})

const UVU_GREEN = '#275d38'

/** syllabus order (by entry id) */
const order = [
  'caedmons-hymn',
  'dream-of-the-rood',
  'beowulf',
  'bisclavret',
  'lanval',
  'pangur-ban',
  'sir-gawain',
  'sumer-is-icumen-in',
  'wife-of-bath',
  'nuns-priests-tale',
  'revelations-of-divine-love',
  'elizabethan-sonnet',
  'shakespeare-sonnets',
  'faerie-queene',
  'doctor-faustus',
  'the-flea',
  'the-good-morrow',
  'holy-sonnets',
  'easter-wings',
  'the-altar',
  'eves-apology',
  'blazing-world',
  'paradise-lost-book-1',
  'paradise-lost-book-9',
  'oroonoko',
]

export const engl2850: Collection = {
  id: 'engl-2850',
  title: 'ENGL 2850',
  subtitle: 'Literary History I',
  kind: 'course',
  term: 'Fall 2026',
  description:
    'Survey of British literature from the Old English period through the Restoration — Dr. Ruen-chuan Ma at UVU.',
  initial: 'L',
  // UVU green tints the black-ink pages; illustrated pages keep their colour
  covers: [
    {
      src: ruthwellCross,
      title: 'The Ruthwell Cross',
      artist: 'PaulT (Gunther Tschuch)',
      date: '2023 (cross c. 8th c.)',
      holder: 'Ruthwell Church, Dumfries and Galloway, Scotland',
      note: 'For The Dream of the Rood: an eighth-century Northumbrian stone cross whose vine-scroll borders carry runic verses closely related to the poem’s Crucifixion passage.',
      license: 'CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Ruthwell_Cross_01.jpg',
    },
    {
      src: beowulf,
      tint: UVU_GREEN,
      title: 'Beowulf, opening page (“Hwæt!”)',
      artist: 'Anonymous scribe',
      date: 'c. 975–1025',
      holder: 'British Library, Cotton MS Vitellius A XV, f. 132r',
      note: 'For Beowulf: the opening leaf of the sole surviving manuscript of the poem, charred along its edges in the 1731 Cotton Library fire. It begins with “Hwæt!”—a call for silence in the hall.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Beowulf_Cotton_MS_Vitellius_A_XV_f._132r.jpg',
    },
    {
      src: grendel,
      title: 'Grendel',
      artist: 'J. R. Skelton',
      date: '1908',
      holder: 'from H. E. Marshall, Stories of Beowulf',
      note: 'For Beowulf: Skelton’s illustration of Grendel stalking the moor toward Heorot, from H. E. Marshall’s 1908 retelling of the poem.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Stories_of_beowulf_grendel.jpg',
    },
    {
      src: marie,
      title: 'Marie de France presents her book to Henry II',
      artist: 'Charles Chasselat',
      date: '1820',
      holder: 'frontispiece, Poésies de Marie de France (Paris)',
      note: 'For Bisclavret and Lanval: a nineteenth-century frontispiece imagining Marie de France presenting her Lais to “the noble king” of the Prologue, usually identified with Henry II.',
      license: 'Public domain',
      source: 'https://commons.wikimedia.org/wiki/File:Marie_de_France.jpg',
    },
    {
      src: gawain,
      title: 'The Green Knight holds up his severed head',
      artist: 'Anonymous illustrator',
      date: 'late 14th c.',
      holder: 'British Library, Cotton MS Nero A X',
      note: 'For Sir Gawain and the Green Knight: one of the four miniatures bound with the poem’s only surviving manuscript, showing the Green Knight holding up his severed head before Arthur’s court.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Sir_Gawain_and_the_Green_Knight,_from_Pearl_Manuscript.jpg',
    },
    {
      src: wifeOfBath,
      title: 'The Wife of Bath, from the Ellesmere Chaucer',
      artist: 'Anonymous illuminator',
      date: 'c. 1400–1410',
      holder: 'Huntington Library, EL 26 C 9',
      note: 'For “The Wife of Bath’s Prologue and Tale”: her portrait in the margin of the Ellesmere manuscript, wearing her broad hat, scarlet hose, and riding spurs—matching Chaucer’s General Prologue.',
      license: 'Public domain',
      source: 'https://commons.wikimedia.org/wiki/File:Wife-of-Bath-ms.jpg',
    },
    {
      src: una,
      title: 'Una and the Lion',
      artist: 'William Bell Scott',
      date: 'c. 1860',
      holder: 'National Galleries of Scotland',
      note: 'For Spenser’s The Faerie Queene: from Book I, Canto iii, where the fierce lion forgets his rage at the sight of Una’s innocence and walks beside her as her protector.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:William_Bell_Scott_-_Una_and_the_Lion.jpg',
    },
    {
      src: faust,
      title: 'A Scholar in His Study (“Faust”)',
      artist: 'Rembrandt',
      date: 'c. 1652',
      holder: 'Metropolitan Museum of Art',
      note: 'For Marlowe’s Doctor Faustus: Rembrandt’s etching of a scholar interrupted in his study by a glowing, inscribed mirror—long titled “Faust” for its kinship with the legend of forbidden knowledge.',
      license: 'CC0',
      source:
        "https://commons.wikimedia.org/wiki/File:A_Scholar_in_His_Study_('Faust')_MET_DP814791.jpg",
    },
    {
      src: easterWings,
      tint: UVU_GREEN,
      title: '“Easter Wings”, as first printed in The Temple',
      artist: 'George Herbert',
      date: '1633',
      note: 'For Herbert’s “Easter Wings”: the first printing in The Temple (1633), laid sideways across two facing pages so the stanzas form two pairs of wings on the open book.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:GeorgeHerbertUprightVersionEasterWings1633.jpg',
    },
    {
      src: commonplaceBook,
      tint: UVU_GREEN,
      title: 'A commonplace book page (“Thus think, then drink tobacco”)',
      date: 'mid-17th c.',
      holder: 'Beinecke Library, Yale (photo: Beinecke Flickr Laboratory)',
      note: 'For the collection itself: a seventeenth-century commonplace book—a personal notebook where readers copied out poems, proverbs, and passages to keep and revisit.',
      license: 'CC BY 2.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Commonplace_book_mid_17th_century.jpg',
    },
  ],
  institution: 'UVU',
  institutionColor: UVU_GREEN,
  grouping: { by: 'period' },
  entries: orderedEntries(files, order),
}
