import type { Entry } from '../index'

export default {
  id: 'holy-sonnets',
  title: 'Holy Sonnets',
  author: 'John Donne',
  period: 'early-modern',
  composed: 'c. 1609–1610',
  language: 'Early Modern English',
  assigned: 'Oct 29',
  tags: ['divine-authority'],
  devices: ['Sonnet'],
  passages: [
    {
      text:
        'Thou art slave to fate, change, kings, and desperate men,\n' +
        'And dost with poison, war, and sickness dwell;\n' +
        'And poppy or charms can make us sleep as well\n' +
        "And better than thy stroke; why swell'st thou then?\n" +
        'One short sleep past, we wake eternally,\n' +
        'And death shall be no more; Death, thou shalt die.',
      citation: 'Holy Sonnet X: Death, be not proud, lines 9–14',
      startLine: 9,
      highlights: ['Death, thou shalt die.'],
      tags: ['secular-authority'],
      devices: [
        'Apostrophe',
        'Personification',
        'Volta',
        'Paradox',
        'Metaphor',
      ],
      note: 'Only Holy Sonnets X and XIV were assigned readings in ENGL 2850',
      comment:
        'This closing sestet and volta dismiss death’s power—there are better ways to find rest—before reversing its fate: death itself will die. I chose this passage to show how Donne minimizes something so widely feared into simple "rest," elevating humanity above death through the resurrection of Jesus Christ.',
      summary:
        "John Donne's Holy Sonnet X acts like a manifesto against death, which has struck fear and reverence in the heart of men in all eras of time. It lists three reasons that Death is not as intimidating or powerful as it makes itself out to be: those whom it thinks it kills it does not kill, the dreadful taste of death is actually a peaceful rest, and that rest can be achieved in easier or more efficient ways. At the end, the poem concludes that, through Christ (implied), humanity awakes eternally from Death's sleep, and since nobody succumbs to that fate, it is Death itself that dies.",
      link: {
        url: 'https://rpo.library.utoronto.ca/content/holy-sonnets-death-be-not-proud',
        label: 'Representative Poetry Online',
        kind: 'free',
      },
    },
    {
      text:
        "Batter my heart, three-person'd God, for you\n" +
        'As yet but knock, breathe, shine, and seek to mend\n' +
        "That I may rise and stand o'erthrow me, and bend\n" +
        'Your force to break, blow, burn, and make me new.',
      citation:
        "Holy Sonnet XIV: Batter my heart, three-person'd God, lines 1–4",
      startLine: 1,
      highlights: ['knock', 'breathe', 'shine', 'break', 'blow', 'burn'],
      tags: ['creation-and-art'],
      devices: [
        'Apostrophe',
        'Alliteration',
        'Diction',
        'Enjambment',
        'Paradox',
        'Metaphor',
      ],
      note: 'Only Holy Sonnets X and XIV were assigned readings in ENGL 2850',
      comment:
        'These first four lines begin a poem very violent in its description of devotion and submission to Deity. This can be seen in some of the highlighted terms of the passage, which use three stresses in a row (e.g., "break, blow, burn") to get that forceful feel. I chose this passage because I think it captures that intensity very well—an intensity that continues through the rest of the short poem.',
      summary:
        "John Donne's Holy Sonnet XIV is a violent sonnet that paints God's love and an individual's relationship with the three-person'd God as that of ruler-slave. In the sonnet, forceful means are given mercifully by God to help a weak human with righteous intent come to Him and stand by His side. The speaker humbly recognizes that except God batters, overthrows, usurps, divorces, enthralls, and ravishes, they cannot reach the heights they desire to find.",
      link: {
        url: 'https://rpo.library.utoronto.ca/content/holy-sonnets-batter-my-heart-three-persond-god',
        label: 'Representative Poetry Online',
        kind: 'free',
      },
    },
  ],
  notes:
    'Circulated in manuscript among Donne’s acquaintances during his lifetime and first printed posthumously in *Poems, by J. D.* (1633; expanded in 1635). Written in iambic pentameter, the *Holy Sonnets* blend Italian (Petrarchan) octave rhyme with an English closing couplet (*abba abba cddc ee*).',
  link: {
    url: 'https://rpo.library.utoronto.ca/poets/donne-john',
    label: 'Representative Poetry Online',
    kind: 'free',
  },
  scene: 'holy-sonnets',
} satisfies Entry
