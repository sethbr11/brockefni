import type { Entry } from '../index'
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
      note: 'Translation by R. M. Liuzza (Broadview Press).',
      startLine: 33,
      highlights: ['efstan elne mycle', 'wolde', 'berstan', 'bifian'],
      translationHighlights: ['hasten eagerly', 'wanted', 'break', 'tremble'],
      link: {
        url: 'https://en.wikisource.org/wiki/The_Dream_of_the_Rood',
        label: 'Wikisource',
        kind: 'free',
      },
      tags: ['divine-authority'],
      devices: [
        'Personification',
        'Alliterative verse',
        'Caesura',
        'Syncretism',
        'Epithet',
      ],
      comment:
        "This passage was one of my favorites when reading through the first time. It paints such a different perspective of Jesus Christ's crucifixion, making it an eager, even exciting experience. In addition, it underscores the power God has over his creations, His love for them, and all of creation's love for him.",
      summary:
        "In this Old English dream vision, a narrator wakes at midnight to behold the Cross, shining with gold and gems yet stained with blood. The Rood itself speaks, recounting how it was cut from the forest to serve as a gallows and watched Christ—depicted like a heroic warrior—hasten eagerly to climb upon it while the earth trembled. Bound by the Lord's word not to bow or break, the Cross shares in Christ's triumph and charges the dreamer to proclaim the hope of redemption.",
    },
  ],
  summary: '',
  commentary: '',
  notes:
    'Preserved in full in the late tenth-century Vercelli Book, with related verses carved in Northumbrian runes on the eighth-century Ruthwell Cross. Written in Old English alliterative verse with medial caesuras, expanding into longer hypermetric lines during the crucifixion sequence.',
  scene: 'dream-of-the-rood',
} satisfies Entry
