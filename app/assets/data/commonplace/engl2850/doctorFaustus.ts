import type { Entry } from '../index'

export default {
  id: 'doctor-faustus',
  title: 'The Tragical History of Doctor Faustus',
  author: 'Christopher Marlowe',
  period: 'early-modern',
  composed: 'c. 1592',
  language: 'Early Modern English',
  assigned: 'Oct 20 – Oct 22',
  tags: ['divine-authority', 'scholarship'],
  passages: [
    {
      text:
        'GOOD ANGEL.  O Faustus, lay that damned book aside,\n' +
        '  And gaze not on it, lest it tempt thy soul\n' +
        "  And heap God's heavy wrath upon thy head!\n" +
        '  Read, read the Scriptures; that is blasphemy.\n' +
        'EVIL ANGEL.  Go forward, Faustus, in that famous art\n' +
        "  Wherein all nature's treasury is contain'd:\n" +
        '  Be thou on earth as Jove is in the sky,\n' +
        '  Lord and commander of these elements!',
      citation: 'Act I, Scene i, lines 71–78',
      startLine: 71,
      devices: [
        'Blank verse',
        'Allegory',
        'Allusion',
        'Alliteration',
        'Syncretism',
      ],
      highlights: [
        'GOOD ANGEL',
        "God's heavy wrath",
        'EVIL ANGEL',
        {
          text: 'Jove',
          note: 'The substitution of the supreme god of the pagan Roman pantheon for the Christian God is common in Renaissance texts and in Elizabethan poetry.',
        },
      ],
      comment:
        "This is the first instance in the play of the shoulder angel and shoulder devil trope being acted out. I chose to highlight this passage because the trope acts as a vehicle throughout the play to show the good and bad in a person that can be appealed to, as well as the opportunity for redemption that Faustus still has throughout the play—it is ultimately in God's power to save, not in the law of quid pro quo.",
    },
  ],
  summary:
    "Christopher Marlowe's tragedy follows John Faustus, a brilliant scholar who grows dissatisfied with traditional academic disciplines and turns to necromancy and satanic magic. Early in the play, as Faustus considers signing away his soul to Lucifer for twenty-four years of knowledge and power, a Good Angel and an Evil Angel appear to pull him toward repentance or ambition. Throughout the rest of the play, Faustus enjoys worldly spectacle while repeatedly ignoring chances to repent before his time runs out.",
  commentary: '',
  notes:
    "Survives in two distinct posthumous quartos—the shorter A-text (1604) and expanded B-text (1616)—following Marlowe's death in 1593. Written primarily in blank verse (unrhymed iambic pentameter) with prose comic scenes, the play fuses Renaissance tragedy with the medieval morality-play tradition.",
  link: {
    url: 'https://www.gutenberg.org/ebooks/779',
    label: 'Project Gutenberg',
    kind: 'free',
  },
  scene: 'doctor-faustus',
} satisfies Entry
