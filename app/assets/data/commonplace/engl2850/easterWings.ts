import type { Entry } from '../index'

export default {
  id: 'easter-wings',
  title: 'Easter Wings',
  author: 'George Herbert',
  period: 'early-modern',
  composed: '1633',
  language: 'Early Modern English',
  assigned: 'Oct 29',
  tags: ['divine-authority', 'creation-and-art'],
  devices: ['Pattern Poetry', 'Rhyme', 'Enjambment'],
  passages: [
    {
      text:
        'Lord, who createdst man in wealth and store,\n' +
        '  Though foolishly he lost the same,\n' +
        '    Decaying more and more,\n' +
        '      Till he became\n' +
        '        Most poore;\n' +
        '        With thee\n' +
        '      O let me rise\n' +
        '    As larks, harmoniously,\n' +
        '  And sing this day thy victories:\n' +
        'Then shall the fall further the flight in me.',
      citation: 'lines 1–10',
      startLine: 1,
      devices: ['Apostrophe', 'Simile', 'Paradox', 'Alliteration'],
      highlights: [
        'Most poore',
        'With thee',
        'the fall further the flight in me.',
      ],
      comment:
        "Splitting the poem into the two wings reveals a focus on original sin in this stanza, and personal sin in the other. The narrator shrinks here in original sin (or Weakness) and decay in the first five lines before growing towards redemption in the last five. I also really enjoy how Herbert is able to make the content work with the length of line it's given to provide extra meaning.",
    },
    {
      text:
        'My tender age in sorrow did beginne\n' +
        '  And still with sicknesses and shame.\n' +
        '    Thou didst so punish sinne,\n' +
        '      That I became\n' +
        '        Most thinne.\n' +
        '        With thee\n' +
        '      Let me combine,\n' +
        '    And feel thy victorie;\n' +
        '  For, if I imp my wing on thine,\n' +
        'Affliction shall advance the flight in me.',
      citation: 'lines 11–20',
      startLine: 11,
      devices: ['Metaphor', 'Paradox', 'Alliteration'],
      highlights: [
        'Most thinne',
        'With thee',
        {
          text: 'imp my wing on thine',
          note: 'A falconry term: "imping" means grafting new feathers onto a hawk\'s broken wing to restore flight.',
        },
        'Affliction shall advance the flight in me.',
      ],
      comment:
        'This stanza has the focus on personal sin, shrinking here in personal sin (or weaknesses) and punishment in the first five lines before growing towards redemption and newfound purpose in the last five.',
    },
  ],
  summary:
    'George Herbert\'s "Easter Wings" is a two-stanza pattern poem celebrating Christ\'s Resurrection by mirroring humanity\'s fall and redemption in its shape on the page. Each stanza narrows syllable by syllable down to its center ("Most poore" / "Most thinne") as the speaker traces both mankind\'s Fall and his own sorrowful, sin-punished life, then widens back out as he asks to rise "With thee" in Christ\'s victory. In the closing lines, Herbert turns the paradox of the Fortunate Fall into flight, hoping that "the fall" and "Affliction" themselves will "further" and "advance" his spiritual ascent.',
  commentary: '',
  notes:
    'First published posthumously in *The Temple: Sacred Poems and Private Ejaculations* (1633). In the 1633 edition, the two stanzas were printed sideways across two facing pages so the open book forms a pair of spread wings. The text is rotated against the flow of reading so it is unclear which stanza is meant to come first. Each ten-line stanza shrinks from ten syllables down to two and expands back to ten, rhyming *ababacdcdc*.',
  link: {
    url: 'https://rpo.library.utoronto.ca/content/easter-wings-2',
    label: 'Representative Poetry Online',
    kind: 'free',
  },
  scene: 'easter-wings',
} satisfies Entry
