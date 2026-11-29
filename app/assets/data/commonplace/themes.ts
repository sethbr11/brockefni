import type { Theme } from './types'

export const themes: Theme[] = [
  {
    id: 'creation-and-art',
    label: 'Creation & Poetic Craft',
    description:
      'Divine creation, cosmic architecture, and the craft or authority of the maker.',
  },
  {
    id: 'divine-authority',
    label: 'Divine Authority',
    description:
      'God’s sovereignty and command, religious devotion and obedience, and rebellion against heavenly rule.',
  },
  {
    id: 'secular-authority',
    label: 'Secular Authority',
    description:
      'Kings, lords and courts: earthly sovereignty, loyalty and judgment, and the hierarchy of worldly power.',
  },
  {
    id: 'feminism',
    label: 'Feminism',
    description:
      'Women’s voices, agency, and challenges to patriarchal authority across literature and criticism.',
  },
  {
    id: 'courtly-love',
    label: 'Courtly Love & Desire',
    description:
      'Romance conventions, chivalric devotion, and desire across medieval and Renaissance verse.',
  },
  {
    id: 'theory-and-criticism',
    label: 'Theory & Criticism',
    description:
      'Critical essays, theoretical writing and scholarship about literature and culture, as distinct from the primary works they read.',
    grouping: {
      by: 'school-chrono',
      otherLabel: 'General & Introductory',
      otherFirst: true,
    },
  },
  {
    id: 'writing-and-style',
    label: 'Writing & Style',
    description:
      'Guides to the craft of writing about literature: building an argument, organising an essay, and the choices of style and rhetoric.',
  },
  {
    id: 'scholarship',
    label: 'Scholarship',
    description:
      'Human pursuit of knowledge and study for edification of self and community.',
  },
  {
    id: 'solitude-and-companionship',
    label: 'Solitude & Companionship',
    description:
      'Isolation, quiet reflection, and the bonds—or distances—between self and others.',
  },
  {
    id: 'nature-and-creatures',
    label: 'Nature & Creatures',
    description:
      'Animals, the natural world, and human kinship or comparison with non-human life.',
  },
]
