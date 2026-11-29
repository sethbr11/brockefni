import type { Entry } from '../index'

export default {
  id: 'faerie-queene',
  title: 'The Faerie Queene, Book I',
  author: 'Edmund Spenser',
  period: 'early-modern',
  composed: '1590',
  language: 'Early Modern English',
  assigned: 'Oct 8 – Oct 13',
  tags: ['divine-authority', 'creation-and-art'],
  devices: ['Rhyme scheme'],
  passages: [
    {
      text:
        'Helpe then, O holy Virgin chiefe of nine,\n' +
        'Thy weaker Novice to performe thy will,\n' +
        'Lay forth out of thine everlasting scryne\n' +
        'The antique rolles, which there lye hidden still,\n',
      after: 'Of Faerie knights and fairest Tanaquill,',
      citation: 'Proem, lines 10–13',
      startLine: 10,
      link: {
        url: 'https://rpo.library.utoronto.ca/content/faerie-queene-book-i-canto-i',
        label: 'Representative Poetry Online · Book I Canto I',
        kind: 'free',
      },
      tags: ['divine-authority', 'creation-and-art'],
      devices: ['Invocation', 'Apostrophe', 'Allusion', 'Syncretism'],
      highlights: [
        {
          text: 'O holy Virgin',
          note: 'Clio, the Muse of history. Addressed with Christian-sounding reverence as a sacred authority with allusions to Mary the mother of Jesus.',
        },
        {
          text: 'chiefe of nine',
          note: 'The nine Muses of Greek mythology, daughters of Zeus and Mnemosyne (Memory).',
        },
        {
          text: 'everlasting scryne',
          note: 'Chest or shrine where Clio preserves the ancient scrolls of history.',
        },
      ],
      note: 'Only Cantos I–IV, IX, and XI (with the Proem) were assigned readings in ENGL 2850',
      comment:
        'This invocation is another form of syncretism, though this time blending classical Greek epic convention with Christian devotion rather than Germanic paganism. Spenser calls on Clio ("chiefe of nine") like Homer or Virgil would, yet addresses her as "O holy Virgin" and humbles himself as her "weaker Novice to performe thy will," framing his poetic authority as submission to a higher, sacred power.',
    },
    {
      text:
        'But on his brest a bloudie Crosse he bore,\n' +
        'The deare remembrance of his dying Lord,\n' +
        'For whose sweete sake that glorious badge he wore,\n' +
        "And dead as living ever him ador'd",
      citation: 'Canto I, lines 10–13',
      startLine: 10,
      link: {
        url: 'https://rpo.library.utoronto.ca/content/faerie-queene-book-i-canto-i',
        label: 'Representative Poetry Online · Book I Canto I',
        kind: 'free',
      },
      tags: ['divine-authority'],
      devices: ['Allegory', 'Allusion', 'Diction'],
      highlights: [
        'bloudie Crosse',
        'dying Lord',
        'glorious badge',
        'dead as living',
      ],
      note: 'Only Cantos I–IV, IX, and XI (with the Proem) were assigned readings in ENGL 2850',
      comment:
        'Here, Spenser fuses Christian devotion with national and political allegiance. The "bloudie Crosse" on Redcrosse\'s breast is both the cross of Christ and the cross of St. George, England\'s patron saint. This turns English knighthood under Queen Elizabeth I into a sacred calling. Even so, it grounds that political service in divine authority: his "glorious badge" belongs to his "dying Lord," whom he worships "dead as living."',
    },
  ],
  summary:
    "Edmund Spenser's Renaissance epic allegory The Faerie Queene opens Book I—the Legend of Holiness—by invoking the Muse of history and introducing the Redcrosse Knight riding across the plain in battered armor marked with a red cross. Guided by Una (Truth), Redcrosse must confront error, deception, and a dragon while learning that his strength depends on divine grace rather than his own pride. Together, these opening passages frame both the poet's calling and the knight's quest under higher authority.",
  commentary: '',
  notes:
    'First published in 1590 (Books I–III) and expanded in 1596 (Books I–VI), the poem uses the nine-line "Spenserian stanza" that Spenser invented for it—eight lines of iambic pentameter followed by a twelve-syllable alexandrine, rhyming *ababbcbcc*. Written in deliberately archaic, Chaucerian-flavored diction as a political commentary to support the crown (Queen Elizabeth I).',
  scene: 'faerie-queene',
} satisfies Entry
