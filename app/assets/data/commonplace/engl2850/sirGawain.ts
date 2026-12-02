import type { Entry } from '../index'

export default {
  id: 'sir-gawain',
  title: 'Sir Gawain and the Green Knight',
  author: 'The Pearl Poet',
  period: 'middle-english',
  composed: 'c. 1390',
  language: 'Middle English',
  assigned: 'Sept 8 – Sept 15',
  tags: ['courtly-love', 'secular-authority'],
  devices: ['Bob and wheel'],
  passages: [
    {
      text:
        'On the morne, as uch mon mynez that tyme\n' +
        'That Dryghtyn for oure destyné to deye watz borne,\n' +
        'Wele waxez in uche a won in world for his sake;',
      translation:
        'On the next day, when everyone remembers the time\n' +
        'When God who died for our salvation was born,\n' +
        'Joy spreads through every dwelling on earth for his sake.',
      citation: 'Fitt II, lines 995–997',
      note: 'Translation by James Winny (Broadview Press).',
      startLine: 995,
      tags: ['divine-authority'],
      devices: [
        'Alliterative verse',
        'Alliteration (Dryghtyn... destyné... deye, etc.)',
        'Epithet (Dryghtyn)',
        'Syncretism',
      ],
      highlights: [
        {
          text: 'Dryghtyn',
          note: 'From Old English Dryhten ("Lord / chieftain")—the same heroic title for God seen in other texts (see comment).',
        },
        'oure destyné',
        'Wele waxez',
      ],
      translationHighlights: ['God', 'salvation', 'Joy spreads'],
      comment:
        'In contrast to *Beowulf*, *Sir Gawain* is more intentional with its use of the Christian Deity in the story as a whole, as the setting for the opening scene is a Christmas celebration. However, I chose this passage because it still draws upon the pagan traditions, using "Dryghtyn" as a term for God, which is also seen in *Cædmon\'s Hymn*, *The Dream of the Rood*, and *Beowulf*.',
    },
  ],
  summary:
    "In the Middle English chivalric romance *Sir Gawain and the Green Knight*, King Arthur's nephew Sir Gawain accepts a mysterious Green Knight's Christmas \"beheading game\" and sets out a year later to keep his pledge. Taking shelter at Lord Bertilak's castle Hautdesert during Christmas week, Gawain is tested in faith, courtesy, and honesty before facing the Green Chapel. These lines open Christmas morning at the castle, pausing the courtly festivities to recall Christ's birth and sacrifice for human salvation.",
  commentary: '',
  notes:
    'Preserved solely in the British Library, Cotton MS Nero A.x (c. 1390), the Pearl Manuscript, written in a Northwest Midlands dialect of Middle English. The poem pairs unrhymed alliterative long lines with a closing five-line rhyming "bob and wheel" (*ababa*) at the end of each stanza.',
  link: {
    url: 'https://www.gutenberg.org/ebooks/14568',
    label: 'Project Gutenberg · Middle English, ed. Morris',
    kind: 'free',
  },
  scene: 'sir-gawain',
} satisfies Entry
