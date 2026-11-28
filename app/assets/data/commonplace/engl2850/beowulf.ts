import type { Entry } from '../index'
import { caesura } from '../formatting'

export default {
  id: 'beowulf',
  title: 'Beowulf',
  author: 'Anonymous',
  period: 'old-english',
  composed: 'c. 1000',
  language: 'Old English',
  assigned: 'Aug 27 – Sept 1',
  tags: ['secular-authority', 'divine-authority'],
  passages: [
    {
      text:
        `Hwilum hie geheton${caesura}æt hærgtrafum\n` +
        `wigweorþunga,${caesura}wordum bædon\n` +
        `þæt him gastbona${caesura}geoce gefremede\n` +
        `wiðþeodþreaum.${caesura}Swylc wæs þeaw hyra,\n` +
        `hæþenra hyht;${caesura}helle gemundon\n` +
        `in modsefan,${caesura}metod hie ne cuþon\n` +
        `dæda demend,${caesura}ne wiston hie drihten god,\n` +
        `ne hie huru heofena helm${caesura}herian ne cuþon,\n` +
        `wuldres waldend.`,
      after: `${caesura}Wa biðþæm ðe sceal`,
      translation:
        'At times they offered honor to idols\n' +
        'at pagan temples, prayed aloud\n' +
        'that the soul-slayer might offer assistance\n' +
        "in the country's distress. Such was their custom,\n" +
        'the hope of the heathens—they remembered hell\n' +
        'in their minds, they did not know the Maker,\n' +
        'the Judge of deeds, they did not know the Lord God,\n' +
        'or even how to praise the heavenly Protector,\n' +
        'Wielder of glory.',
      translationAfter: ' Woe unto him',
      citation: 'lines 175–183',
      tags: ['divine-authority'],
      startLine: 175,
    },
    {
      text:
        `ðone siðfæt him${caesura}snotere ceorlas\n` +
        `lythwon logon,${caesura}þeah he him leof wære;\n` +
        `hwetton higerofne`,
      after: `,${caesura} hæl sceawedon.`,
      translation:
        'Wise men did not dissuade him at all\n' +
        'from that journey, though he was dear to them;\n' +
        'they encouraged his bold spirit',
      translationAfter: ', inspected the omens.',
      citation: 'lines 202–204',
      tags: [],
      startLine: 202,
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/16328',
    label: 'Project Gutenberg · J. Lesslie Hall translation',
    kind: 'free',
  },
  scene: 'beowulf',
} satisfies Entry
