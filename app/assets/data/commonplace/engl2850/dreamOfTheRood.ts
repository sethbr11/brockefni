import type { Entry } from '../../commonplaceData'
import { caesura } from '../formatting'

export default {
  id: 'dream-of-the-rood',
  title: 'The Dream of the Rood',
  author: 'Anonymous',
  period: 'old-english',
  composed: 'c. 700–1000',
  language: 'Old English',
  assigned: 'Aug 25',
  tags: ['divine-authority'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      before: `gefæstnodon me þær feondas genoge.${caesura}`,
      text:
        `Geseah ic þa Frean mancynnes\n` +
        `efstan elne mycle${caesura}þæt he me wolde on gestigan.\n` +
        `Þær ic þa ne dorste${caesura}ofer Dryhtnes word\n` +
        `bugan oððe berstan,${caesura}þa ic bifian geseah\n` +
        `eorðan sceatas.`,
      after: `${caesura}Ealle ic mihte`,
      translationBefore: 'enemies enough fixed me fast. ',
      translation:
        'Then I saw the Lord of mankind\n' +
        'hasten eagerly when he wanted to ascend upon me.\n' +
        'I did not dare to break or bow down\n' +
        "against the Lord's word, when I saw\n" +
        'the ends of the earth tremble.',
      translationAfter: ' All I might',
      citation: 'lines 33–37',
      link: {
        url: 'https://en.wikisource.org/wiki/The_Dream_of_the_Rood',
        label: 'Wikisource',
        kind: 'free',
      },
      startLine: 33,
      note: '',
      tags: ['divine-authority'],
    },
  ],
  summary: '',
  commentary: '',
  scene: 'dream-of-the-rood',
} satisfies Entry
