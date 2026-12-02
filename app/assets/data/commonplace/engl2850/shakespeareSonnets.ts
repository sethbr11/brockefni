import type { Entry } from '../index'

export default {
  id: 'shakespeare-sonnets',
  title: 'The Sonnets',
  author: 'William Shakespeare',
  period: 'early-modern',
  composed: '1609',
  language: 'Early Modern English',
  assigned: 'Oct 6',
  tags: ['courtly-love'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      text:
        'I love to hear her speak, yet well I know\n' +
        'That music hath a far more pleasing sound.\n' +
        'I grant I never saw a goddess go;\n' +
        'My mistress, when she walks, treads on the ground.\n' +
        'And yet, by heaven, I think my love as rare\n' +
        'As any she belied with false compare.',
      translation:
        'I love to hear her speak, but I also know that\n' +
        'music has a much more pleasing sound.\n' +
        'I admit that I never saw a goddess walking,\n' +
        'My mistress, when she walks, treads on the ground.\n' +
        'But, by heaven, I think my love as rare\n' +
        'As any other woman misrepresented by false comparisons.',
      citation: 'Sonnet 130, lines 9–14',
      link: {
        url: 'https://www.litcharts.com/shakescleare/shakespeare-translations/sonnets/sonnet-130',
        label: 'LitCharts',
        kind: 'free',
      },
      startLine: 9,
      highlights: ['I never saw a goddess go;', 'my love as rare'],
      translationHighlights: [
        'I never saw a goddess walking,',
        'my love as rare',
      ],
      note: 'Modern English version from LitCharts, Shakescleare.',
      tags: ['courtly-love'],
    },
  ],
  summary: '',
  commentary: '',
  scene: 'shakespeare-sonnets',
} satisfies Entry
