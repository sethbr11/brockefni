import type { Entry } from '../index'
import { caesura } from '../formatting'

export default {
  id: 'caedmons-hymn',
  title: "Cædmon's Hymn",
  author: 'Cædmon (via Bede)',
  period: 'old-english',
  composed: 'c. 731',
  language: 'Old English',
  assigned: 'Aug 25',
  tags: ['creation-and-art', 'divine-authority'],
  passages: [
    {
      text:
        `Nu sculon herian${caesura}heofonrices weard,\n` +
        `Metodes meahta${caesura}ond his modgeþanc,\n` +
        `weorc wuldorfæder,${caesura}swa he wundra gehwæs,\n` +
        `ece Drihten,${caesura}or astealde.\n` +
        `He ærest scop${caesura}ielda bearnum\n` +
        `heofon to hrofe,${caesura}halig Scieppend;\n` +
        `þa middangeard${caesura}manncynnes weard,\n` +
        `ece Drihten,${caesura}æfter teode,\n` +
        `firum foldan${caesura}Frea ælmihtig.`,
      citation: 'lines 1–9',
      link: {
        url: 'https://en.wikisource.org/wiki/C%C3%A6dmon%27s_Hymn',
        label: 'Wikisource',
        kind: 'free',
      },
      startLine: 1,
      // the nine epithets for God (see the commentary)
      highlights: [
        { text: 'heofonrices weard', note: '1 · Heaven-kingdom’s guardian' },
        { text: 'Metodes', note: '2 · the Maker, the Measurer' },
        { text: 'wuldorfæder', note: '3 · Glory-father' },
        { text: 'ece Drihten', note: '4 & 7 · Eternal Lord' },
        { text: 'halig Scieppend', note: '5 · Holy Creator, Shaper' },
        { text: 'manncynnes weard', note: '6 · Mankind’s guardian' },
        { text: 'Frea', note: '8 · Lord, master' },
        { text: 'ælmihtig', note: '9 · Almighty' },
      ],
      translationHighlights: [
        { text: 'Master of heaven', note: '1 · heofonrices weard' },
        { text: 'Maker', note: '2 · Metod' },
        { text: 'Father', note: '3 · wuldorfæder' },
        { text: 'Lord everlasting', note: '4 & 7 · ece Drihten' },
        { text: 'Creator all-holy', note: '5 · halig Scieppend' },
        { text: 'King of mankind', note: '6 · manncynnes weard' },
        { text: 'God', note: '8 · Frea' },
        { text: 'omnipotent', note: '9 · ælmihtig' },
      ],
      translation:
        'Now must we hymn the Master of heaven,\n' +
        'The might of the Maker, the deeds of the Father,\n' +
        'The thought of His heart. He, Lord everlasting,\n' +
        'Established of old the source of all wonders:\n' +
        'Creator all-holy, He hung the bright heaven,\n' +
        "A roof high upreared, o'er the children of men;\n" +
        'The King of mankind then created for mortals\n' +
        'The world in its beauty, the earth spread beneath them,\n' +
        'He, Lord everlasting, omnipotent God.',
      note: 'Notice two defining formal features of the hymn: the sequence of nine distinct divine epithets, and the architectural metaphor in line 6 (“heofon to hrofe”), where God crafts the cosmos as a protective hall with heaven as its roof. Translation by Albert S. Cook, from Cook and Tinker, Select Translations from Old English Poetry (1902). The class translation is Roy Liuzza’s (Old English Poetry: An Anthology, Broadview, 2014).',
      tags: ['creation-and-art', 'divine-authority'],
      devices: [
        'Alliterative verse',
        'Medial caesura',
        'Poetic variation (apposition)',
        'Epithet (nine names for God)',
        'Diction (heroic vocabulary for God)',
        'Heroic-Christian syncretism',
        'Architectural kenning (heofon to hrofe)',
      ],
      comment:
        'I chose to transcribe the whole poem here since it is pretty short, but also because this poem works well as one whole unit. The nine epithets work together in the stanza, building off of each other and forming an image of just how grand the Biblical God is. This is also an early example of the blending of Christianity and pagan cultures, which is a theme throughout the earlier works discussed in ENGL 2850.',
    },
  ],
  summary:
    'In Bede’s *Ecclesiastical History* (IV.24), Cædmon is an unlearned cowherd at the monastery of Whitby who flees an evening feast out of shame because he cannot sing to the harp. After he falls asleep in the stable where he is taking care of the cattle for the night, an angelic stranger appears to him in a dream, commanding him to sing “the beginning of created things.” Cædmon awakens with the divine gift of song and recites this nine-line hymn celebrating God as the heavenly architect who vaulted the sky as a protective roof for mortals before fashioning the floor of middle-earth.',
  commentary:
    '*Cædmon’s Hymn* demonstrates how early English vernacular poetry synthesizes traditional pagan heroic diction with Christian theology. The entire nine-line poem consists of a single continuous hymn of praise, moving symmetrically from God’s eternal existence to the twin acts of creation: first the heavens, then the earth.\n\n' +
    'THE NINE EPITHETS FOR GOD\n' +
    'In just nine lines, Cædmon employs nine distinct names and titles in apposition (variation), each revealing a different facet of divine sovereignty by borrowing the vocabulary of the Anglo-Saxon warlord and king:\n' +
    '1. **heofonrices weard (line 1)** — “Heaven-kingdom’s guardian” (weard denotes a watchman, guardian, or protective lord over a realm).\n' +
    '2. **Metod (line 2)** — “Maker” / “The Measurer” (in the translation here, “the might of the Maker”; etymologically rooted in metan [to measure or apportion], an ancient Germanic concept of the ordainer of fate or cosmic bounds, re-baptized as the providential Creator).\n' +
    '3. **wuldorfæder (line 3)** — “Glory-father” (father of glory and wondrous deeds).\n' +
    '4. **ece Drihten (line 4)** — “Eternal Lord” (Drihten designates the leader of a dryht, the martial warrior-retinue or comitatus).\n' +
    '5. **halig Scieppend (line 6)** — “Holy Creator” / “Shaper” (from scieppan, emphasizing tactile, artistic shaping).\n' +
    '6. **manncynnes weard (line 7)** — “Mankind’s guardian” (echoes line 1, pivoting from cosmic guardian to personal protector of mortals).\n' +
    '7. **ece Drihten (line 8)** — “Eternal Lord” (a structural refrain reaffirming God’s timeless majesty across both stages of creation).\n' +
    '8. **Frea (line 9)** — “Lord” or “Master” (an archaic Germanic title for a tribal chieftain, cognate with Old Norse Freyr).\n' +
    '9. **ælmihtig (line 9)** — “Almighty” (qualifies Frea, rendered in the translation as “omnipotent God,” the supreme chieftain over all earthly rulers).\n\n' +
    'THE COSMIC ROOF (“HEOFON TO HROFE”)\n' +
    'In lines 5–6, creation is visualized not as abstract ex nihilo genesis, but as physical architecture: “He ærest scop ielda bearnum / heofon to hrofe, halig Scieppend” (“Creator all-holy, He hung the bright heaven, / A roof high upreared, o’er the children of men”). This metaphor draws directly on Anglo-Saxon mead-hall culture, where the timbered hall (such as Heorot in *Beowulf*) served as the sanctuary of warmth, communal feasting, light, and protection against the chaotic darkness outside. By imagining heaven as a roof vaulted over the children of men, Cædmon presents the cosmos as God’s great hall, with the sky as its protective rafters and “middle-earth” (middangeard, literally the middle enclosure) as its floor.\n\n' +
    'COMMONPLACE REFLECTION & TEXTUAL PRODUCTION\n' +
    'Cædmon’s story also inaugurates our reflection on the commonplace book as a medium. Bede’s Latin narrative frames an illiterate cowherd whose oral song was originally preserved in manuscript margins and vernacular glosses. Transcribing and annotating it here in a digital miscellany mirrors that historical act of textual preservation, initiating our ongoing study of how English writers from Bede to Milton and Cavendish conceptualize divine inspiration, poetic making, and vernacular authority.',
  notes:
    'Preserved in the margins and Old English translation of Bede’s *Historia ecclesiastica gentis Anglorum* (completed 731). Composed orally in Northumbrian dialect during the abbacy of Hild at Whitby (657–680); preserved here in the standard West Saxon dialect.',
  scene: 'caedmons-hymn',
} satisfies Entry
