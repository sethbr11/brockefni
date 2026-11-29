import type { Entry } from '../index'

export default {
  id: 'eves-apology',
  title: "Eve's Apology in Defense of Women",
  author: 'Aemilia Lanyer',
  period: 'early-modern',
  composed: '1611',
  language: 'Early Modern English',
  assigned: 'Oct 29 – Nov 3',
  tags: ['divine-authority', 'secular-authority', 'feminism'],
  passages: [
    {
      text:
        'If any evil did in her remain,\n' +
        'Being made of him, he was the ground of all.\n' +
        'If one of many worlds could lay a stain\n' +
        'Upon our sex, and work so great a fall\n' +
        "To wretched man by Satan's subtle train,\n" +
        'What will so foul a fault amonst you all?\n' +
        "    Her weakness did the serpent's words obey,\n" +
        "    But you in malice God's dear Son betray",
      citation: 'lines 809–16',
      startLine: 809,
      note: 'Line numbers are in relation to Salve Deus Rex Judaeorum, so "1" does not represent the beginning of Eve\'s apology.',
      highlights: [
        {
          text: 'him,',
          note: "Adam, as Eve was made of Adam's rib (Genesis 2.21–22).",
        },
        {
          text: 'many worlds',
          note: 'Human beings were sometimes likened to individual worlds in the literature of the time.',
        },
        'weakness',
        'obey',
        'malice',
        'betray',
      ],
      devices: [
        'Rhyme scheme (ottava rima, abababcc)',
        'Allusion (Genesis & the Passion)',
        'Anaphora',
        'Parallelism',
        'Diction',
      ],
      comment:
        "In all of Aemilia Lanyer's arguments for women and for Eve, this passage is the most compelling and powerful to me. In this passage, she takes Eve's/women's \"evil\" and puts it next to the evil that men committed in crucifying the Savior of the world. At the very least, she makes the point that both sexes have their histories of evil, undercutting men's claim to spiritual authority over women and keeping God as the sole and rightful commander.",
      summary:
        "Excerpted from Aemilia Lanyer's 1611 volume Salve Deus Rex Judaeorum, \"Eve's Apology in Defense of Women\" pauses a meditation on Christ's Passion so Pontius Pilate's wife can speak in defense of Eve. Arguing that Eve sinned out of simplicity/ignorance rather than malice, the speaker turns the charge back on men, who received God's command directly and later condemned Christ himself. In this stanza, Lanyer brings that contrast to a head to challenge using the Fall as justification for women's subordination.",
    },
  ],
  commentary: '',
  notes:
    'First printed in London in 1611 inside Salve Deus Rex Judaeorum, one of the earliest published volumes of original English poetry by a woman. Written in iambic pentameter ottava rima stanzas (abababcc), using the closing couplet to drive home each turn in the argument.',
  link: {
    url: 'https://en.wikisource.org/wiki/Salve_Deus_Rex_Judaeorum',
    label: 'Wikisource · Salve Deus Rex Judaeorum',
    kind: 'free',
  },
  scene: 'eves-apology',
} satisfies Entry
