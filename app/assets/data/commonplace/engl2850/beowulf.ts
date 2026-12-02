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
  tags: ['secular-authority'],
  passages: [
    {
      text:
        `Hwilum hie geheton${caesura}æt hærgtrafum\n` +
        `wigweorþunga,${caesura}wordum bædon\n` +
        `þæt him gastbona${caesura}geoce gefremede\n` +
        `wið þeodþreaum.${caesura}Swylc wæs þeaw hyra,\n` +
        `hæþenra hyht;${caesura}helle gemundon\n` +
        `in modsefan,${caesura}metod hie ne cuþon\n` +
        `dæda demend,${caesura}ne wiston hie drihten god,\n` +
        `ne hie huru heofena helm${caesura}herian ne cuþon,\n` +
        `wuldres waldend.`,
      after: `${caesura}Wa bið þæm ðe sceal`,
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
      note: 'Translation by R. M. Liuzza (Broadview Press).',
      startLine: 175,
      tags: ['divine-authority'],
      devices: [
        'Kenning (soul-slayer, heavenly Protector)',
        'Variation',
        'Epithet',
        'Syncretism',
      ],
      highlights: [
        'gastbona',
        'metod',
        'dæda demend',
        'drihten god',
        'heofena helm',
        'wuldres waldend',
      ],
      translationHighlights: [
        'soul-slayer',
        'Maker',
        'Judge of deeds',
        'Lord God',
        'heavenly Protector',
        'Wielder of glory',
      ],
      comment:
        "While many historic poems are Christian-themed, *Beowulf* is just early enough of an epic that it seems to be more rooted in the pagan traditions. I chose this passage, one of the more overtly Christian passages, to highlight the narrator's tendency to seemingly insert their own lines into an established work to make it read and align more Christian.",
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
      note: 'Translation by R. M. Liuzza (Broadview Press).',
      startLine: 202,
      tags: ['solitude-and-companionship'],
      devices: ['Diction'],
      highlights: ['snotere ceorlas', 'higerofne'],
      translationHighlights: ['Wise men', 'bold spirit'],
      comment:
        'I chose this passage because of the bit of wisdom it alludes to—wise men do not try to dissuade someone from their duty, even when that person is dear to them and has to take a different, and even dangerous, path.',
    },
  ],
  devices: ['Alliterative verse', 'Caesura'],
  link: {
    url: 'https://www.gutenberg.org/ebooks/16328',
    label: 'Project Gutenberg · J. Lesslie Hall translation',
    kind: 'free',
  },
  summary:
    "The Old English epic *Beowulf* follows a Geatish hero who sails to Denmark to deliver King Hrothgar's great hall Heorot from the monster Grendel and Grendel's mother, before later dying in old age defending his own kingdom from a dragon. Preserved in a Christian manuscript world yet set in pagan Scandinavia, the poem repeatedly balances Germanic heroic codes of loyalty, kingship, and omens against the narrator's Christian commentary on God's sovereignty.",
  notes:
    'Preserved in a single surviving manuscript, the Nowell Codex (British Library, Cotton MS Vitellius A.xv, c. 1000), charred along its edges in the 1731 Cotton Library fire. Composed in Old English alliterative four-stress verse with medial caesuras, kennings, and poetic variation.',
  scene: 'beowulf',
} satisfies Entry
