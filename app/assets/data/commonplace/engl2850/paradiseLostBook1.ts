import type { Entry } from '../index'

export default {
  id: 'paradise-lost-book-1',
  title: 'Paradise Lost, Book 1',
  author: 'John Milton',
  period: 'restoration',
  composed: '1667',
  language: 'Early Modern English',
  assigned: 'Nov 5 – Nov 10',
  tags: ['divine-authority'],
  devices: ['Blank verse', 'Apostrophe', 'Enjambment'],
  passages: [
    {
      text:
        'And chiefly Thou, O Spirit, that dost prefer\n' +
        "Before all Temples th' upright heart and pure,\n" +
        "Instruct me, for Thou know'st; Thou from the first\n" +
        'Wast present, and with mighty wings outspread\n' +
        'Dove-like satst brooding on the vast Abyss\n' +
        "And mad'st it pregnant: What in me is dark\n" +
        'Illumin, what is low raise and support;\n' +
        'That to the highth of this great Argument\n' +
        'I may assert Eternal Providence,\n' +
        'And justifie the wayes of God to men.',
      citation: 'lines 17–26',
      startLine: 17,
      tags: ['divine-authority', 'creation-and-art'],
      devices: ['Invocation', 'Allusion', 'Parallelism', 'Metaphor'],
      highlights: [
        "Instruct me, for Thou know'st",
        {
          text: 'Dove-like satst brooding',
          note: 'Alludes to Genesis 1:2 (the Spirit of God hovering over the primordial waters) and the Spirit descending like a dove.',
        },
        'Illumin',
        'justifie the wayes of God to men',
      ],
      comment:
        'Unlike Spenser invoking the Greek Muse Clio in *The Faerie Queene*, Milton appeals directly to the Creator Spirit who brooded over the waters at Creation. I chose this passage because it shows Milton submitting his own mind to Divine Authority in order to "justifie the wayes of God to men," setting up a sharp contrast with Satan claiming "The mind is its own place" later in Book 1 (see next passage).',
    },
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
      citation: 'lines 249–255',
      startLine: 249,
      tags: ['divine-authority'],
      devices: ['Ring Composition', 'Paradox', 'Alliteration'],
      highlights: [
        'new Possessor',
        'The mind is its own place',
        "a Heav'n of Hell, a Hell of Heav'n",
      ],
      comment:
        'After being thrust down to Hell, Satan says farewell to Heaven\'s "happy Fields" and welcomes Hell instead, trying to reframe his defeat on his own terms. While it\'s weird to think of Satan as a protagonist, it is noteworthy that, in this tale, he is able to turn around his situation by having a paradigm shift and not letting his circumstances define his outlook.',
    },
  ],
  link: {
    url: 'https://rpo.library.utoronto.ca/content/paradise-lost-book-i',
    label: 'Representative Poetry Online · Book I',
    kind: 'free',
  },
  summary:
    "John Milton's epic *Paradise Lost* opens Book 1 by invoking the Heavenly Muse to \"justify the ways of God to men,\" then plunges into Hell where Satan and the fallen angels lie stunned in a lake of fire. Rising from the flames, Satan refuses to accept defeat and rallies his legions by reframing their banishment as freedom from God's rule. In this speech, Satan claims that the mind alone—not Heaven or Hell—determines one's state, launching his rebellion against divine sovereignty.",
  commentary: '',
  notes:
    'First published in 1667 in ten books (and reissued in twelve books in 1674). Written in unrhymed iambic pentameter (*blank verse*), which Milton famously defended in a prefatory note as "ancient liberty recover’d to Heroic Poem from the troublesome and modern bondage of Riming."',
  scene: 'paradise-lost-book-1',
} satisfies Entry
