import type { School, SchoolId } from './types'

export const schools: Record<SchoolId, School> = {
  structuralism: {
    id: 'structuralism',
    label: 'Structuralism',
    description:
      'Language and culture as systems of differences: Saussure’s sign, signifier and signified, and the structures beneath a text.',
    order: 1,
    chronoOrder: 4,
  },
  'post-structuralism': {
    id: 'post-structuralism',
    label: 'Post-structuralism',
    description:
      'The unravelling of fixed structure and stable meaning: the death of the author, free play of signs, and deconstruction.',
    order: 2,
    chronoOrder: 6,
  },
  postmodernism: {
    id: 'postmodernism',
    label: 'Postmodernism',
    description:
      'Simulation, the copy without an original, and the hyperreal that takes the place of the real.',
    order: 3,
    chronoOrder: 11,
  },
  'psychoanalytic-criticism': {
    id: 'psychoanalytic-criticism',
    label: 'Psychoanalytic Criticism',
    description:
      'The unconscious at work in texts: dreams, repression, the uncanny, and Lacan’s mirror stage and symbolic order.',
    order: 4,
    chronoOrder: 3,
  },
  'feminist-criticism': {
    id: 'feminist-criticism',
    label: 'Feminist Criticism',
    description:
      'Women as writers, readers and subjects: the anxiety of authorship, écriture féminine, and patriarchy in literary history.',
    order: 5,
    chronoOrder: 9,
  },
  'marxist-criticism': {
    id: 'marxist-criticism',
    label: 'Marxist Criticism',
    description:
      'Class, labour and ideology: commodity fetishism, the state apparatuses that reproduce power, and the economics of taste.',
    order: 6,
    chronoOrder: 2,
  },
  'foucauldian-criticism': {
    id: 'foucauldian-criticism',
    label: 'Foucauldian Criticism',
    description:
      'Power as discipline and discourse: surveillance, the carceral continuum, and the production of sexuality and the subject.',
    order: 7,
    chronoOrder: 8,
  },
  'gender-and-sexuality': {
    id: 'gender-and-sexuality',
    label: 'Gender & Sexuality Studies',
    description:
      'Gender as performance, homosocial desire, the closet, and queer readings of literature.',
    order: 8,
    chronoOrder: 13,
  },
  'postcolonial-studies': {
    id: 'postcolonial-studies',
    label: 'Postcolonial Studies',
    description:
      'Empire and its aftermath: Orientalism, the subaltern, strategic essentialism, and the colonised subject.',
    order: 9,
    chronoOrder: 5,
  },
  'race-and-ethnic-studies': {
    id: 'race-and-ethnic-studies',
    label: 'Race & Ethnic Studies',
    description:
      'Race, language and identity: borderlands and mestiza consciousness, Black English, and loving blackness as resistance.',
    order: 10,
    chronoOrder: 10,
  },
  ecocriticism: {
    id: 'ecocriticism',
    label: 'Ecocriticism',
    description:
      'Literature and the environment: the Anthropocene, slow violence, and ecological thinking beyond the human.',
    order: 11,
    chronoOrder: 14,
  },
  'rhetorical-theory': {
    id: 'rhetorical-theory',
    label: 'Rhetorical Theory',
    description:
      'Persuasion, audience, and the rhetorical situation: how discourse responds to—or creates—exigence.',
    order: 12,
    chronoOrder: 1,
  },
  'pedagogy-and-literacy': {
    id: 'pedagogy-and-literacy',
    label: 'Pedagogy & Literacy Studies',
    description:
      'Critical pedagogy, literacy sponsorship, and the teaching of reading and writing.',
    order: 13,
    chronoOrder: 7,
  },
  'new-historicism': {
    id: 'new-historicism',
    label: 'New Historicism',
    description:
      'Literature read alongside the legal, medical, and cultural discourses of its historical moment.',
    order: 14,
    chronoOrder: 12,
  },
}
