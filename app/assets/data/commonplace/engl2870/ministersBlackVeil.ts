import type { Entry } from '../index'

export default {
  id: 'ministers-black-veil',
  title: 'The Minister’s Black Veil',
  author: 'Nathaniel Hawthorne',
  period: 'american-renaissance',
  composed: '1836',
  language: 'English',
  scene: 'ministers-black-veil',
  assigned: 'Sep 3 – Sep 8',
  tags: ['divine-authority', 'solitude-and-companionship'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      before: '"Tremble also at each other!" ',
      text:
        'When the friend shows his inmost heart to his friend; the lover to his best ' +
        'beloved; when man does not vainly shrink from the eye of his Creator, ' +
        'loathsomely treasuring up the secret of his sin; then deem me a monster, for ' +
        'the symbol beneath which I have lived, and die! I look around me, and, lo! on ' +
        'every visage a Black Veil!',
      citation: 'Mr. Hooper’s deathbed',
      highlights: [
        {
          text: 'the eye of his Creator',
          note: 'the one gaze no veil can hide from',
        },
        { text: 'on every visage a Black Veil!' },
      ],
      note: '',
      tags: ['divine-authority'],
      devices: ['Allegory (the veil as hidden sin)'],
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/search/?query=twice-told+tales',
    label: 'Project Gutenberg',
    kind: 'free',
  },
} satisfies Entry
