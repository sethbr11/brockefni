import type { Entry } from '../index'

export default {
  id: 'bisclavret',
  title: 'Bisclavret',
  author: 'Marie de France',
  period: 'middle-english',
  composed: 'c. 1170',
  language: 'Anglo-Norman',
  assigned: 'Sept 3',
  tags: ['nature-and-creatures', 'secular-authority'],
  devices: ['Rhyme'],
  passages: [
    {
      text:
        'La dame oï cele merveille;\n' +
        'De poür fu tute vermeille.\n' +
        "De l'aventure se esfrea,\n" +
        'E maint endreit se purpensa,\n' +
        "Cum ele s'en puïst partir;\n" +
        'Ne voleit mes lez lui gisir.',
      translation:
        'The lady heard this marvel;\n' +
        'she turned quite red with fear.\n' +
        'She was terrified by this adventure,\n' +
        'and she thought hard concerning her situation,\n' +
        'how she could get away;\n' +
        'she did not want to lie beside him any more.',
      citation: 'lines 97–102',
      note: 'Translation by Claire M. Waters (Broadview Press).',
      startLine: 97,
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/11417',
    label: 'Project Gutenberg · Lays of Marie de France',
    kind: 'free',
  },
  scene: 'bisclavret',
} satisfies Entry
