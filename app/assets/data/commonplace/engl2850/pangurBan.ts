import type { Entry } from '../index'

export default {
  id: 'pangur-ban',
  title: 'Pangur Bán',
  author: 'Anonymous Irish monk',
  period: 'old-english',
  composed: 'c. 9th century',
  language: 'Old Irish',
  assigned: 'Sept 3',
  tags: [],
  // TODO: your passages, summary, commentary
  passages: [
    {
      text:
        'Cía beimmi amin nach ré,\n' +
        'ní derban cách ar chéle.\n' +
        'Maith la cechtar nár a dán,\n' +
        'subaigthius a óenurán.\n\n' +
        'Hé fesin as choimsid dáu\n' +
        'in muid dungní cach óenláu;\n' +
        'du thabairt doraid du glé\n' +
        'for mu mud céin am messe.',
      translation:
        'Though we be thus at any time,\n' +
        'neither of us hinders the other:\n' +
        'each of us likes his craft,\n' +
        'severally rejoicing in them.\n\n' +
        'He it is who is master for himself\n' +
        'of the work which he does every day.\n' +
        'I can perform my own work\n' +
        'directed at understanding clearly what is difficult.',
      citation: 'lines 25–32',
      highlights: [
        '',
        '',
        '',
        {
          text: 'messe',
          note: 'The dúnad is completed here—messe is the same word used to start the poem.',
        },
      ],
      translationHighlights: [
        'hinders the other',
        'severally rejoicing',
        'master for himself',
      ],
      note: "'White Pangur': A scholar and his cat",
      tags: ['scholarship'],
      devices: [
        'Personification',
        'Enjambment',
        'Rhyme (deibide)',
        'Alliteration',
        'Parallelism',
        'Circular Structure (dúnad)',
      ],
    },
  ],
  summary:
    'Pangur Bán, meaning "White Pangur", is the name of the cat in this 9th century traditional Irish poem. This anonymous work was written by a monk, presumably based on his own experience spending hours a day in his study with his cat. The poem personifies Pangur Bán, which allows parallels between the cat and the scholar to be made throughout the work.',
  commentary:
    'Following the traditional Irish poetic pattern of *deibide*, this poem comes from the perspective of a monk who spends hours every day in his study with his cat—he trying to unlock the mysteries of knowledge through his studies, his cat focusing on his "special art" of hunting, especially for mice. Though the cat\'s work is very simple, its consistency seems to encourage the scholar, as seen in the last four lines (shown above) where the monk goes so far as to call the cat the "master" over itself.\n' +
    'POETIC FORM AND LITERARY DEVICES\n' +
    "**Deibide** itself is characterized for the use of seven syllables per line, an *aabb* rhyming scheme (two rhyming couplets), and its organization into quatrains, of which this poem has eight. In each line's seven syllables there is an unstressed final syllable in *b* rhyming with a stressed final syllable in *a*; an unstressed final syllable in *d* with a stressed final syllable in *c*. In the selected passage we see this readily with the stressed *ré* paired with the unstressed *chéle*, stressed *dán* with unstressed *óenurán*, stressed *dáu* with unstressed *óenláu*, and stressed *glé* with unstressed *messe*.\n\n" +
    '**Parallelism** is the main literary device used in the poem. With the scholar as the main subject and the cat as the parallel subject, their separate actions run together across lines to create balance throughout the poem. This allows for the complex work of the monk to be put in conversation and on equal footing with the simple hunting that the cat does.\n\n' +
    '**Dúnad**, Old Irish for "closing", is a traditional Irish and Scottish Gaelic prosodic rule where a poem ends with the exact word, syllable, or opening phrase with which it began. It is a specific and formal type of circular structure. While it is not apparent in the translation, the original text uses this clearly by starting and ending the poem with the work *messe*, which is the word for "I" or "me".\n',
  notes:
    'Written in the 9th century and preserved in the Reichenauer Primer manuscript, this Old Irish poem was actually composed in Germany near Reichenau Abbey by an Irish monk. While anonymous, the style is often compared to poems by Sedulius Scottus, also a 9th century monk in Carolingian Europe (Germany and other areas in the Carloginian empire) known for his poetry and biblical commentary.',
  link: {
    url: 'https://www.asnc.cam.ac.uk/spokenword/i_pangur.php?d=tt',
    label: 'ASNC, University of Cambridge',
    kind: 'free',
  },
  scene: 'pangur-ban',
} satisfies Entry
