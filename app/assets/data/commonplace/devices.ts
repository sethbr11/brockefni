// Glossary of literary devices. Entries list devices by name in `devices`;
// the reader matches each name here (by id, label or alias, ignoring case and
// any trailing parenthetical such as "Variation (apposition)") and opens a
// definition with an example. Unmatched names still show, just not clickable.

import { caesura } from './formatting'

export interface DeviceExample {
  text: string // the quoted lines; use \n for line breaks
  work: string // title shown as the source
  entryId?: string // links to the reader when that work is in a collection
  citation?: string
  translation?: string
}

export interface Device {
  id: string
  label: string
  aliases?: string[] // other names entries may use
  definition: string
  example?: DeviceExample
}

export const devices: Device[] = [
  {
    id: 'alliterative-verse',
    label: 'Alliterative verse',
    definition:
      'Lines held together by repeating the first sound of the stressed words, instead of by rhyme. It is the basic pattern of Old English poetry and returns in fourteenth-century poems like Sir Gawain.',
    example: {
      text: 'Siþen þe sege and þe assaut watz sesed at Troye',
      work: 'Sir Gawain and the Green Knight',
      entryId: 'sir-gawain',
      citation: 'line 1',
      translation: 'After the siege and the assault had ceased at Troy',
    },
  },
  {
    id: 'caesura',
    label: 'Caesura',
    aliases: ['medial caesura'],
    definition:
      'A pause in the middle of a line. In Old English verse every line splits into two half-lines, joined across the gap by alliteration.',
    example: {
      text: `Hwæt! We Gardena${caesura}in geardagum`,
      work: 'Beowulf',
      entryId: 'beowulf',
      citation: 'line 1',
      translation: 'Listen! Of the Spear-Danes in days gone by',
    },
  },
  {
    id: 'variation',
    label: 'Variation',
    aliases: ['poetic variation', 'apposition'],
    definition:
      'Naming the same thing several times in a row with different phrases, each adding a new angle. A signature habit of Old English style.',
    example: {
      text: `þa middangeard${caesura}manncynnes weard,\nece Drihten,${caesura}æfter teode\nfirum foldan,${caesura}Frea ælmihtig.`,
      work: "Cædmon's Hymn",
      entryId: 'caedmons-hymn',
      citation: 'lines 7–9',
      translation:
        'The King of mankind then created for mortals\nThe world in its beauty, the earth spread beneath them,\nHe, Lord everlasting, omnipotent God.',
    },
  },
  {
    id: 'epithet',
    label: 'Epithet',
    definition:
      'A descriptive title used in place of, or alongside, a name: a quick portrait in a phrase.',
    example: {
      text: 'Nu sculon herian heofonrices weard',
      work: "Cædmon's Hymn",
      entryId: 'caedmons-hymn',
      citation: 'line 1',
      translation: 'Now must we hymn the Master of heaven',
    },
  },
  {
    id: 'kenning',
    label: 'Kenning',
    definition:
      'A compressed metaphor, usually a two-part compound, that names something by describing it: the sea as a "whale-road."',
    example: {
      text: 'ofer hronrade hyran scolde',
      work: 'Beowulf',
      entryId: 'beowulf',
      citation: 'line 10',
      translation: 'over the whale-road had to obey him',
    },
  },
  {
    id: 'personification',
    label: 'Personification',
    aliases: ['prosopopoeia'],
    definition:
      'Giving a human voice, feelings or actions to something that is not human.',
    example: {
      text: `Rod wæs ic aræred.${caesura}Ahof ic ricne cyning`,
      work: 'The Dream of the Rood',
      entryId: 'dream-of-the-rood',
      citation: 'line 44',
      translation: 'I was raised up as a cross; I lifted the mighty king',
    },
  },
  {
    id: 'refrain',
    label: 'Refrain',
    definition:
      'A line or phrase that repeats at intervals through a poem or song.',
    example: {
      text: 'Sumer is icumen in,\nLhude sing cuccu!',
      work: 'Sumer is icumen in',
      entryId: 'sumer-is-icumen-in',
      citation: 'lines 1–2',
      translation: 'Summer has come in,\nloudly sing, cuckoo!',
    },
  },
  {
    id: 'bob-and-wheel',
    label: 'Bob and wheel',
    definition:
      'The short closing unit of each stanza in Sir Gawain: a two-syllable line (the bob) followed by four short rhyming lines (the wheel), a quick change of pace after the long alliterative lines.',
    example: {
      text: 'wyth wynne,\nWhere werre and wrake and wonder\nBi syþez hatz wont þerinne,\nAnd oft boþe blysse and blunder\nFul skete hatz skyfted synne.',
      work: 'Sir Gawain and the Green Knight',
      entryId: 'sir-gawain',
      citation: 'lines 15–19',
      translation:
        'with joy,\nwhere war and vengeance and wonder\nhave dwelt there at times,\nand often both bliss and blunder\nhave quickly shifted since.',
    },
  },
  {
    id: 'mock-epic',
    label: 'Mock-epic',
    aliases: ['mock-heroic'],
    definition:
      'Describing something small or silly in the grand style of epic, for comic effect.',
    example: {
      text: 'His voys was murier than the myrie orgon\nOn messe-dayes that in the chirche gon.',
      work: "The Nun's Priest's Tale",
      entryId: 'nuns-priests-tale',
      citation: 'Fragment VII, lines 2851–2852',
      translation:
        'His voice was merrier than the merry organ\nthat plays in church on mass-days.',
    },
  },
  {
    id: 'syncretism',
    label: 'Syncretism',
    aliases: ['heroic-christian syncretism'],
    definition:
      'Blending ideas or images from two different traditions into one. Old English poets often cast Christian stories in the language of Germanic heroic poetry.',
    example: {
      text: `Ongyrede hine þa geong hæleð,${caesura}þæt wæs god ælmihtig`,
      work: 'The Dream of the Rood',
      entryId: 'dream-of-the-rood',
      citation: 'line 39',
      translation:
        'Then the young hero stripped himself — that was God almighty',
    },
  },
  {
    id: 'metaphor',
    label: 'Metaphor',
    aliases: ['architectural kenning', 'architectural metaphor'],
    definition:
      'Describing one thing as if it were another, without "like" or "as."',
    example: {
      text: 'That time of year thou mayst in me behold\nWhen yellow leaves, or none, or few, do hang',
      work: 'Sonnet 73',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 1–2',
    },
  },
  {
    id: 'volta',
    label: 'Volta',
    aliases: ['turn'],
    definition:
      'The turn in a sonnet where the argument or mood shifts: after line eight in the Italian sonnet, often at the closing couplet in the English one.',
    example: {
      text: 'And yet, by heaven, I think my love as rare\nAs any she belied with false compare.',
      work: 'Sonnet 130',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 13–14',
    },
  },
  {
    id: 'allegory',
    label: 'Allegory',
    definition:
      'A story in which characters and events stand for ideas, so the narrative carries a second, moral meaning.',
    example: {
      text: '"My Faith is gone!" cried he, after one stupefied moment.',
      work: 'Young Goodman Brown',
      entryId: 'young-goodman-brown',
      citation: 'the forest meeting',
    },
  },
  {
    id: 'soliloquy',
    label: 'Soliloquy',
    definition:
      'A speech in which a character alone on stage thinks aloud, letting the audience hear their private thoughts.',
    example: {
      text: 'Ah, Faustus,\nNow hast thou but one bare hour to live,\nAnd then thou must be damned perpetually.',
      work: 'Doctor Faustus',
      entryId: 'doctor-faustus',
      citation: 'final scene',
    },
  },
  {
    id: 'conceit',
    label: 'Conceit',
    aliases: ['metaphysical conceit'],
    definition:
      'An extended, clever and often surprising comparison followed through a whole poem.',
    example: {
      text: 'This flea is you and I, and this\nOur marriage bed, and marriage temple is;',
      work: 'The Flea',
      entryId: 'john-donne',
      citation: 'lines 12–13',
    },
  },
  {
    id: 'apostrophe',
    label: 'Apostrophe',
    definition:
      'Speaking directly to someone absent or something that cannot answer.',
    example: {
      text: 'Death, be not proud, though some have callèd thee\nMighty and dreadful, for thou art not so;',
      work: 'Holy Sonnet 10',
      entryId: 'john-donne',
      citation: 'lines 1–2',
    },
  },
  {
    id: 'paradox',
    label: 'Paradox',
    definition:
      'A statement that seems to contradict itself but points to a deeper truth.',
    example: {
      text: 'Except you enthrall me, never shall be free,\nNor ever chaste, except you ravish me.',
      work: 'Holy Sonnet 14',
      entryId: 'john-donne',
      citation: 'lines 13–14',
    },
  },
  {
    id: 'pattern-poetry',
    label: 'Pattern poetry',
    aliases: ['shaped verse', 'pattern verse', 'concrete poetry'],
    definition:
      'A poem printed in a shape that mirrors its subject, so the layout on the page is part of the meaning.',
    example: {
      text: 'Lord, who createdst man in wealth and store,\nThough foolishly he lost the same,',
      work: 'Easter Wings',
      entryId: 'easter-wings',
      citation: 'lines 1–2',
    },
  },
  {
    id: 'blank-verse',
    label: 'Blank verse',
    definition:
      'Unrhymed lines of iambic pentameter (ten syllables, alternating unstressed and stressed).',
    example: {
      text: "Of Man's first disobedience, and the fruit\nOf that forbidden tree whose mortal taste",
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 1–2',
    },
  },
  {
    id: 'alliteration',
    label: 'Alliteration',
    definition:
      'Repeating the first consonant sound in nearby words. Old English verse is built on it; later poets use it for emphasis and music.',
    example: {
      text: "Him the Almighty Power\nHurld headlong flaming from th' Ethereal Skie",
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 44–45',
    },
  },
  {
    id: 'allusion',
    label: 'Allusion',
    definition:
      'A brief, unexplained reference to a person, place, story or text the reader is expected to know, such as the Bible or classical myth.',
    example: {
      text: 'Was this the face that launched a thousand ships,\nAnd burnt the topless towers of Ilium?',
      work: 'Doctor Faustus',
      entryId: 'doctor-faustus',
      citation: 'Scene 13',
    },
  },
  {
    id: 'anaphora',
    label: 'Anaphora',
    definition:
      'Repeating the same word or phrase at the start of successive lines or clauses, building rhythm and emphasis.',
    example: {
      text: 'If snow be white, why then her breasts are dun;\nIf hairs be wires, black wires grow on her head.',
      work: 'Sonnet 130',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 3–4',
    },
  },
  {
    id: 'enjambment',
    label: 'Enjambment',
    aliases: ['enjambement', 'run-on line'],
    definition:
      'Letting a sentence run past the end of a line without a pause, so the thought spills into the next line. The opposite is an end-stopped line.',
    example: {
      text: 'Hail horrours, hail\nInfernal world, and thou profoundest Hell\nReceive thy new Possessor',
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 250–252',
    },
  },
  {
    id: 'imagery',
    label: 'Imagery',
    aliases: ['image'],
    definition:
      'Language that appeals to the senses (sight, sound, touch, taste, smell) so the reader can picture or feel what is described.',
    example: {
      text: 'Upon those boughs which shake against the cold,\nBare ruined choirs, where late the sweet birds sang.',
      work: 'Sonnet 73',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 3–4',
    },
  },
  {
    id: 'invocation',
    label: 'Invocation',
    aliases: ['invocation of the muse', 'invocation of a higher power'],
    definition:
      'A call to a higher power (a muse, a god, the Holy Spirit) for inspiration or aid, traditionally at the opening of an epic.',
    example: {
      text: "Sing Heav'nly Muse, that on the secret top\nOf Oreb, or of Sinai, didst inspire",
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 6–7',
    },
  },
  {
    id: 'rhyme-scheme',
    label: 'Rhyme scheme',
    aliases: ['rhyme', 'rhyme/rhyme scheme', 'end rhyme', 'deibide'],
    definition:
      'The pattern of rhyming line endings in a stanza or poem, marked with letters: a quatrain rhyming abab pairs lines 1 and 3, 2 and 4.',
    example: {
      text: 'A Gentle Knight was pricking on the plaine,\nYcladd in mightie armes and siluer shielde,\nWherein old dints of deepe wounds did remaine,\nThe cruell markes of many’ a bloudy fielde;',
      work: 'The Faerie Queene',
      entryId: 'faerie-queene',
      citation: 'Book I, Canto I, Stanza 1, lines 1–4 (abab)',
    },
  },
  {
    id: 'simile',
    label: 'Simile',
    aliases: ['epic simile', 'homeric simile'],
    definition:
      'An explicit comparison using "like" or "as." An epic simile stretches the comparison over several lines.',
    example: {
      text: 'Thick as Autumnal Leaves that strow the Brooks\nIn Vallombrosa',
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 302–303',
    },
  },
  {
    id: 'sonnet',
    label: 'Sonnet',
    aliases: [
      'shakespearean sonnet',
      'english sonnet',
      'petrarchan sonnet',
      'italian sonnet',
    ],
    definition:
      'A fourteen-line poem, usually in iambic pentameter. The Italian (Petrarchan) sonnet divides into an octave and sestet; the English (Shakespearean) into three quatrains and a closing couplet, rhyming abab cdcd efef gg.',
    example: {
      text: "Shall I compare thee to a summer's day?\nThou art more lovely and more temperate:\nRough winds do shake the darling buds of May,\nAnd summer's lease hath all too short a date;",
      work: 'Sonnet 18',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 1–4',
    },
  },
  {
    id: 'syntax',
    label: 'Syntax',
    aliases: ['word order', 'inversion'],
    definition:
      'The order and arrangement of words in a sentence. Poets often invert ordinary word order to stress a word, hold back meaning or fit the meter.',
    example: {
      text: 'Let me not to the marriage of true minds\nAdmit impediments.',
      work: 'Sonnet 116',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 1–2',
    },
  },
  {
    id: 'diction',
    label: 'Diction',
    aliases: ['word choice'],
    definition:
      'The poet’s choice of words: plain or ornate, formal or blunt, Latinate or native. A single unexpected word can change the tone of a line.',
    example: {
      text: 'And in some perfumes is there more delight\nThan in the breath that from my mistress reeks.',
      work: 'Sonnet 130',
      entryId: 'shakespeare-sonnets',
      citation: 'lines 7–8',
    },
  },
  {
    id: 'parallelism',
    label: 'Parallelism',
    definition:
      'Repeating a grammatical structure, rhythm, or pattern of ideas across lines or clauses to balance, compare, or contrast two subjects.',
    example: {
      text: 'Maith la cechtar nár a dán,\nsubaigthius a óenurán.',
      work: 'Pangur Bán',
      entryId: 'pangur-ban',
      citation: 'lines 27–28, trans. Gerard Murphy',
      translation: 'each of us likes his craft,\nseverally rejoicing in them.',
    },
  },
  {
    id: 'ring-composition',
    label: 'Ring Composition',
    aliases: ['chiasmus'],
    definition:
      'A symmetrical, mirror-like structure (A–B–C–B′–A′) in which themes, motifs, or phrases introduced in the first half of a passage or work return in reverse order in the second half.',
    example: {
      text: "The mind is its own place, and in it self\nCan make a Heav'n of Hell, a Hell of Heav'n.",
      work: 'Paradise Lost, Book 1',
      entryId: 'paradise-lost-book-1',
      citation: 'lines 254–255',
    },
  },
  {
    id: 'circular-structure',
    label: 'Circular Structure',
    aliases: ['epanadiplosis', 'inclusio'],
    definition:
      'A poetic or narrative design that returns at the end to the word, image, or situation with which it began, giving the work a closed, cyclical frame.',
    example: {
      text: 'Messe ocus Pangur Bán …\nfor mu mud céin am messe.',
      work: 'Pangur Bán',
      entryId: 'pangur-ban',
      citation: 'lines 1 & 32',
      translation: 'I and Pangur Bán …\nI can perform my own work',
    },
  },
]

const norm = (s: string) =>
  s
    .replace(/\s*\(.*\)\s*$/, '')
    .trim()
    .toLowerCase()

/** Match a device name from an entry; `detail` is its trailing parenthetical. */
export function findDevice(
  name: string
): { device: Device; detail?: string } | undefined {
  const key = norm(name)
  const device = devices.find(
    (d) =>
      d.id === key ||
      norm(d.label) === key ||
      d.aliases?.some((a) => norm(a) === key)
  )
  if (!device) return undefined
  const detail = name.match(/\(([^)]*)\)\s*$/)?.[1]?.trim()
  return { device, detail }
}
