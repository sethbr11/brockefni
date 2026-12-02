import type { Entry } from '../index'

export default {
  id: 'lanval',
  title: 'Lanval',
  author: 'Marie de France',
  period: 'middle-english',
  composed: 'c. 1170',
  language: 'Anglo-Norman',
  assigned: 'Sept 3',
  tags: ['courtly-love', 'secular-authority'],
  passages: [
    {
      text:
        'Tut sun aveir ad despendu,\n' +
        'Kar li reis rien ne li dona\n' +
        'Ne Lanval rien ne li demanda.\n' +
        'Ore est Lanval mut entrepris,\n' +
        'Mut est dolent e mut pensis.\n' +
        'Seignurs, ne vus esmerveillez:\n' +
        'Hume estrange descunseillez\n' +
        'Mut est dolent en autre tere,\n' +
        'Quant il ne seit u sucurs quere.',
      translation:
        'He has spent all his wealth,\n' +
        'for the king gave him nothing,\n' +
        'nor did Lanval ask him for anything.\n' +
        'Now Lanval is very unhappy,\n' +
        'very sorrowful and anxious.\n' +
        'Lords, do not wonder:\n' +
        'a foreign man without support\n' +
        'is very sorrowful in another land\n' +
        'when he does not know where to seek help.',
      citation: 'lines 30–38',
      note: 'Translation by Claire M. Waters (Broadview Press).',
      startLine: 30,
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/11417',
    label: 'Project Gutenberg · Lays of Marie de France',
    kind: 'free',
  },
  scene: 'lanval',
} satisfies Entry
