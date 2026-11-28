import type { Entry } from '../index'

export default {
  id: 'young-goodman-brown',
  title: 'Young Goodman Brown',
  author: 'Nathaniel Hawthorne',
  period: 'american-renaissance',
  composed: '1835',
  language: 'English',
  scene: 'young-goodman-brown',
  assigned: 'Sep 3 – Sep 8',
  tags: ['divine-authority', 'solitude-and-companionship'],
  // TODO: your passages, summary, commentary
  passages: [
    {
      text:
        '"My Faith is gone!" cried he, after one stupefied moment. ' +
        '"There is no good on earth; and sin is but a name. ' +
        'Come, devil! for to thee is this world given."',
      citation: 'the forest meeting',
      highlights: [
        { text: 'My Faith is gone!', note: 'Faith: his wife, and his belief' },
        { text: 'Come, devil! for to thee is this world given.' },
      ],
      note: '',
      tags: ['divine-authority'],
      devices: ['Allegory (Faith as both wife and belief)'],
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/search/?query=young+goodman+brown',
    label: 'Project Gutenberg',
    kind: 'free',
  },
} satisfies Entry
