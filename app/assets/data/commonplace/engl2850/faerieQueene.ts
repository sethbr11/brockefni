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
  // TODO: your passages, summary, commentary
  passages: [
    {
      text:
        'Helpe then, O holy Virgin chiefe of nine,\n' +
        'Thy weaker Novice to performe thy will,\n' +
        'Lay forth out of thine everlasting scryne\n' +
        'The antique rolles, which there lye hidden still,\n',
      after: 'Of Faerie knights and fairest Tanaquill,',
      citation: 'Proem, lines 10–13',
      link: {
        url: 'https://rpo.library.utoronto.ca/content/faerie-queene-book-i-canto-i',
        label: 'Representative Poetry Online · Book I',
        kind: 'free',
      },
      startLine: 10,
      highlights: [
        { text: 'O holy Virgin', note: '' },
        { text: 'chiefe of nine', note: '' },
      ],
      note: '',
      tags: ['divine-authority', 'creation-and-art'],
      devices: ['Invocation'],
    },
    {
      text:
        'But on his brest a bloudie Crosse he bore,\n' +
        'The deare remembrance of his dying Lord,\n' +
        'For whose sweete sake that glorious badge he wore,\n' +
        "And dead as living ever him ador'd",
      citation: 'Canto I, lines 10–13',
      link: {
        url: 'https://rpo.library.utoronto.ca/content/faerie-queene-book-i-canto-i',
        label: 'Representative Poetry Online · Book I',
        kind: 'free',
      },
      startLine: 10,
      note: '',
      tags: ['divine-authority'],
    },
  ],
  summary: '',
  commentary: '',
  scene: 'faerie-queene',
} satisfies Entry
