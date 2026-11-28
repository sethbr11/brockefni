import type { Entry } from '../index'

export default {
  id: 'franklin-autobiography',
  title: 'The Autobiography',
  author: 'Benjamin Franklin',
  period: 'revolutionary',
  composed: '1771–1790',
  language: 'English',
  scene: 'franklin-autobiography',
  assigned: 'Aug 25 – Sep 1',
  tags: ['divine-authority', 'scholarship'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      before: 'Sunday being my Studying-Day, ',
      text:
        'I never was without some religious Principles; I never doubted, for instance, ' +
        "the Existence of the Deity, that he made the World, and govern'd it by his " +
        'Providence; that the most acceptable Service of God was the doing Good to Man; ' +
        'that our Souls are immortal; and that all Crime will be punished and Virtue ' +
        'rewarded either here or hereafter; ',
      after: "these I esteem'd the Essentials of every Religion...",
      citation: 'Part Two, p. 522',
      link: {
        url: 'https://www.gutenberg.org/ebooks/20203',
        label: 'Project Gutenberg',
        kind: 'free',
      },
      highlights: [
        {
          text: 'the most acceptable service of God was the doing good to man',
          note: 'devotion measured by usefulness to others',
        },
      ],
      note: '',
      tags: ['divine-authority'],
      devices: ['Anaphora (that… that… that…)'],
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/20203',
    label: 'Project Gutenberg',
    kind: 'free',
  },
} satisfies Entry
