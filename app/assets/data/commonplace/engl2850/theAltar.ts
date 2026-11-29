import type { Entry } from '../index'

export default {
  id: 'the-altar',
  title: 'The Altar',
  author: 'George Herbert',
  period: 'early-modern',
  composed: '1633',
  language: 'Early Modern English',
  assigned: 'Oct 29',
  tags: ['divine-authority', 'creation-and-art'],
  devices: [
    'Pattern Poetry',
    'Rhyme',
    'Enjambment',
    'Apostrophe',
    'Allusion',
    'Metaphor',
    'Diction',
  ],
  passages: [
    {
      text:
        'A broken ALTAR, Lord, thy servant rears,\n' +
        'Made of a heart and cemented with tears;\n' +
        '    Whose parts are as thy hand did frame;\n' +
        "    No workman's tool hath touch'd the same.\n" +
        '        A HEART alone\n' +
        '        Is such a stone,\n' +
        '        As nothing but\n' +
        "        Thy pow'r doth cut.",
      citation: 'lines 1–8',
      startLine: 1,
      devices: ['Alliteration'],
      highlights: [
        {
          text: 'ALTAR',
          note: 'In 17th-century printing, ALL CAPS is a typographic emphasis—similar to bolding today.',
        },
        'cemented with tears',
        {
          text: "No workman's tool hath touch'd the same.",
          note: 'Alludes to Exodus 20:25, where God commands altars of uncut stone untouched by iron tools.',
        },
        'HEART',
        "Thy pow'r doth cut",
      ],
      comment:
        'The first half of the poem, making up the first half of the written altar. I always enjoy some good Biblical references, and I love how the servant makes some strong allusions to Exodus 20:25 and Psalm 51, a psalm where David pleads for the Lord to create in him a clean heart and renew his spirit after he went in to Bathsheba. For me, it shows that while the servant offers the altar, only God has the authority to cut and reshape the heart that makes it.',
    },
    {
      text:
        '        Wherefore each part\n' +
        '        Of my hard heart\n' +
        '        Meets in this frame\n' +
        '        To praise thy name.\n' +
        '    That if I chance to hold my peace,\n' +
        '    These stones to praise thee may not cease.\n' +
        'Oh, let thy blessed SACRIFICE be mine,\n' +
        'And sanctify this ALTAR to be thine.',
      citation: 'lines 9–16',
      startLine: 9,
      devices: ['Parallelism'],
      highlights: [
        'hard heart',
        'Meets in this frame',
        {
          text: 'These stones to praise thee may not cease.',
          note: 'Alludes to Luke 19:40: if the disciples hold their peace, "the stones would immediately cry out."',
        },
        'SACRIFICE',
        'ALTAR',
      ],
      comment:
        "The second half of the written altar shifts to its purpose: praising God. There's a slight double meaning in \"Meets in this frame,\" pointing to both the speaker's heart and the poem's own shape, while the allusion to Luke 19:40 turns the poem's written \"stones\" into a permanent witness even if the speaker falls silent. At the end, the speaker asks to make God's SACRIFICE his own while offering the ALTAR back to God.",
    },
  ],
  summary:
    'George Herbert\'s "The Altar" opens "The Church" section of *The Temple* by shaping sixteen centered lines of verse into the silhouette of a classical stone altar. The speaker offers this "broken ALTAR" to God—built not out of quarried stone with human tools, but out of a contrite heart "cemented with tears" and shaped solely by divine power. Moving from the altar\'s making in the first half to its purpose in the second, the poem asks God to accept Christ\'s sacrifice on the speaker\'s behalf and sanctify his heart—and the poem itself—for praise.',
  commentary: '',
  notes:
    'First published posthumously in *The Temple: Sacred Poems and Private Ejaculations* (1633) as the opening poem of "The Church." Printed upright on a single page (and often enclosed in an engraved altar border in early editions), its sixteen lines of iambic couplets vary between pentameter, tetrameter, and dimeter to form the altar\'s top slab, narrow shaft, and base.',
  link: {
    url: 'https://rpo.library.utoronto.ca/content/altar-2',
    label: 'Representative Poetry Online',
    kind: 'free',
  },
  scene: 'the-altar',
} satisfies Entry
