import type { Entry } from '../index'

export default {
  id: 'sir-gawain',
  title: 'Sir Gawain and the Green Knight',
  author: 'The Pearl Poet',
  period: 'middle-english',
  composed: 'c. 1390',
  language: 'Middle English',
  assigned: 'Sept 8 – Sept 15',
  tags: ['courtly-love', 'secular-authority'],
  passages: [
    {
      text:
        'On the morne, as uch mon mynez that tyme\n' +
        'That Dryghtyn for oure destyné to deye watz borne,\n' +
        'Wele waxez in uche a won in world for his sake;',
      translation:
        'On the next day, when everyone remembers the time\n' +
        'When God who died for our salation was born,\n' +
        'Joy spreads through every dwelling on earth for his sake.',
      citation: 'lines 995–97',
      startLine: 995,
      tags: ['divine-authority'],
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/14568',
    label: 'Project Gutenberg · Middle English, ed. Morris',
    kind: 'free',
  },
  scene: 'sir-gawain',
} satisfies Entry
