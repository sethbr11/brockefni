import type { Entry } from '../index'

export default {
  id: 'sumer-is-icumen-in',
  title: 'Sumer is icumen in',
  author: 'Anonymous',
  period: 'middle-english',
  composed: 'c. 1260',
  language: 'Middle English',
  assigned: 'Sept 8',
  tags: ['nature-and-creatures'],
  passages: [
    {
      text:
        'Svmer is icumen in,\n' +
        'Lhude sing cuccu!\n' +
        'Groweth sed\n' +
        'and bloweth med\n' +
        'and springth the wde nu.\n' +
        'Sing cuccu!',
      translation:
        'Summer is come in,\n' +
        'Loud sing Cuckoo!\n' +
        'Groweth seed,\n' +
        'and bloweth mead\n' +
        "And spring'th the wood now\n" +
        'Sing Cuckoo.',
      citation: 'lines 1–6',
      startLine: 1,
      devices: ['Refrain', 'Rhyme scheme', 'Imagery'],
      note: 'Also known as the Summer Canon and the Cuckoo Song. Words modernized by William Chappell, Popular Music of the Olden Time (1855), with lines divided to match the original. The class translation is Bella Millett’s (Wessex Parallel WebTexts, 2003).',
    },
    {
      text:
        'Awe bleteth after lomb,\n' +
        'lhouth after calue cu,\n' +
        'Bulluc sterteth,\n' +
        'bucke uerteth.\n' +
        'Murie sing cuccu!\n' +
        'Cuccu, cuccu,\n' +
        'Wel singes thu cuccu,\n' +
        'ne swik thu nauer nu!\n\n' +
        'Sing cuccu nu, Sing cuccu!\n' +
        'Sing cuccu, Sing cuccu nu!',
      translation:
        'Ewe bleateth after lamb,\n' +
        'Loweth after calf [the] cow.\n' +
        'Bullock starteth,\n' +
        'buck verteth\n' +
        'Merry sing, Cuckoo;\n' +
        'Cuckoo, Cuckoo!\n' +
        "Well sing'st thou Cuckoo\n" +
        'Nor cease thou never now.\n\n' +
        '[Sing cuckoo now, sing cuckoo!\n' +
        'Sing cuckoo, sing cuckoo now!]',
      citation: 'lines 7–16 (with repeating pes refrain)',
      devices: ['Refrain', 'Imagery'],
      startLine: 7,
      note: 'Words modernized by William Chappell, Popular Music of the Olden Time (1855), with lines divided to match the original. Chappell keeps the word “verteth” and does not modernize the pes refrain; the bracketed refrain is added here. The class translation is Bella Millett’s (Wessex Parallel WebTexts, 2003).',
      highlights: [
        {
          text: 'bucke uerteth',
          note: 'Other translations render this as the buck (or billy-goat) farting.',
        },
      ],
      translationHighlights: [
        {
          text: 'buck verteth',
          note: 'Other translations render this as the buck (or billy-goat) farting.',
        },
      ],
    },
    {
      text:
        'Perspice, Christicola, que dignacio,\n' +
        'Celicus agricola pro vitis vicio,\n' +
        'Filio non parcens exposuit mortis exicio;\n' +
        'Qui captivos semivivos a supplicio\n' +
        'Vite donat et secum coronat in celi solio.',
      translation:
        'Observe, Christian, such honour!\n' +
        'The heavenly farmer, owing to a defect in the vine,\n' +
        'not sparing the Son, exposed him to the destruction of death.\n' +
        'To the captives half-dead from torment,\n' +
        'He gives them life and crowns them with himself on the throne of heaven.',
      citation: 'Latin lyrics (Perspice Christicola)',
      note: 'Translation from Wikipedia contributors, “Sumer is icumen in,” CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0), with lines joined to match the Latin. Replaces an earlier translation whose source is unconfirmed.',
      tags: ['divine-authority'],
      devices: [
        'Apostrophe',
        'Metaphor',
        'Epithet',
        'Allusion',
        'Rhyme scheme',
      ],
      highlights: [
        {
          text: 'Celicus agricola',
          note: 'Heavenly husbandman / farmer—echoing John 15:1 and bridging the English spring imagery to Christian allegory.',
        },
        {
          text: 'vitis vicio',
          note: 'Fault in the vine—a Latin wordplay pairing vitis ("vine") with vitium ("vice/fault").',
        },
        'Filio non parcens',
        'in celi solio',
      ],
      translationHighlights: [
        'heavenly farmer',
        'defect in the vine',
        'not sparing the Son',
        'throne of heaven',
      ],
      comment:
        "I included the whole verse for its brevity and as a different kind of pagan/Christian pairing. Unlike *Beowulf*, where Christian lines feel added after the fact, *Perspice Christicola* works as a companion piece to *Sumer is icumen in*—crowning its earthly spring with God's redeeming authority.",
    },
  ],
  devices: ['Syncretism'],
  summary:
    "Preserved in a thirteenth-century Reading Abbey manuscript, *Sumer is icumen in* is the oldest surviving English six-part musical round (*rota*). Its Middle English lyrics celebrate the arrival of summer with growing seeds, blooming meadows, lowing cattle, and the cuckoo's call, accompanied by a repeating two-part refrain (*pes*). Written directly beneath the same musical notation in red ink is a second Latin text, *Perspice Christicola*, which recasts the spring song's natural imagery into a Christian meditation on Christ's Passion and redemption.",
  commentary: '',
  notes:
    'Preserved in the British Library, Harley MS 978, fol. 11v (c. 1260), a miscellany compiled at Reading Abbey. The Middle English text is written in black ink with the Latin contrafactum (*Perspice Christicola*) entered beneath it in red ink, sharing the same four-voice canon and two-voice repeating *pes*.',
  link: {
    url: 'https://en.wikisource.org/wiki/Sumer_is_icumen_in',
    label: 'Wikisource',
    kind: 'free',
  },
  scene: 'sumer-is-icumen-in',
} satisfies Entry
