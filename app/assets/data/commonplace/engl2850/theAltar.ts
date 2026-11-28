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
  devices: ['Pattern Poetry', 'Rhyme', 'Enjambment'],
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
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://rpo.library.utoronto.ca/content/altar-2',
    label: 'Representative Poetry Online',
    kind: 'free',
  },
  scene: 'the-altar',
} satisfies Entry
