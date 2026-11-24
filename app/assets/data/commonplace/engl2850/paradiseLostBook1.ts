import type { Entry } from '../../commonplaceData'

export default {
  id: 'paradise-lost-book-1',
  title: 'Paradise Lost, Book 1',
  author: 'John Milton',
  period: 'restoration',
  composed: '1667',
  language: 'Early Modern English',
  assigned: 'Nov 5',
  tags: ['divine-authority'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      before: 'Above his equals. ',
      text:
        'Farewel happy Fields\n' +
        'Where Joy for ever dwells: Hail horrours, hail\n' +
        'Infernal world, and thou profoundest Hell\n' +
        'Receive thy new Possessor: One who brings\n' +
        "A mind not to be chang'd by Place or Time.\n" +
        'The mind is its own place, and in it self\n' +
        "Can make a Heav'n of Hell, a Hell of Heav'n.",
      citation: 'lines 249–55',
      link: {
        url: 'https://rpo.library.utoronto.ca/content/paradise-lost-book-i',
        label: 'Representative Poetry Online · Book I',
        kind: 'free',
      },
      startLine: 249,
      highlights: ["a Heav'n of Hell, a Hell of Heav'n"],
      note: '',
      tags: ['divine-authority'],
    },
  ],
  summary: '',
  commentary: '',
  scene: 'paradise-lost-book-1',
} satisfies Entry
