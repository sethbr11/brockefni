import type { Entry } from '../index'

export default {
  id: 'jekyll-and-hyde',
  title: 'Strange Case of Dr Jekyll and Mr Hyde',
  author: 'Robert Louis Stevenson',
  period: 'victorian',
  composed: '1886',
  language: 'English',
  scene: 'jekyll-and-hyde',
  assigned: {
    'engl-2600': 'Aug 27 – Sep 3',
    'engl-2800': 'Jul 13 – Jul 19',
  },
  tags: [],
  passages: [
    {
      text: 'Two doors from one corner, on the left hand going east, the line was broken by the entry of a court; and just at that point, a certain sinister block of building thrust forward its gable on the street. It was two storeys high; showed no window, nothing but a door on the lower storey and a blind forehead of discoloured wall on the upper; and bore in every feature, the marks of prolonged and sordid negligence. The door, which was equipped with neither bell nor knocker, was blistered and distained.',
      citation: 'Ch. 1, "Story of the Door"',
      collections: ['engl-2600', 'engl-2800'],
    },
    {
      text: 'The fog still slept on the wing above the drowned city, where the lamps glimmered like carbuncles; and through the muffle and smother of these fallen clouds, the procession of the town’s life was still rolling in through the great arteries with a sound as of a mighty wind.',
      citation: 'Ch. 4, "The Carew Murder Case"',
      collections: ['engl-2600'],
    },
    {
      text: 'With every day, and from both sides of my intelligence, the moral and the intellectual, I thus drew steadily nearer to that truth, by whose partial discovery I have been doomed to such a dreadful shipwreck: that man is not truly one, but truly two.',
      citation: 'Ch. 10, "Henry Jekyll’s Full Statement of the Case"',
      collections: ['engl-2600'],
    },
  ],
  summary: '',
  commentary: '',
  link: {
    url: 'https://www.gutenberg.org/ebooks/43',
    label: 'Project Gutenberg',
    kind: 'free',
  },
} satisfies Entry
