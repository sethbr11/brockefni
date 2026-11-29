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
        'Summer has arrived,\n' +
        'Sing loudly, cuckoo!\n' +
        'The seed is growing\n' +
        'And the meadow is blooming,\n' +
        'And the wood is coming into leaf now,\n' +
        'Sing, cuckoo!',
      citation: 'lines 1–6',
      startLine: 1,
      devices: ['Refrain', 'Rhyme scheme', 'Imagery'],
      note: 'Also known as the Summer Canon and the Cuckoo Song. Modern English translation by Bella Millett, Wessex Parallel WebTexts (University of Southampton, 2003).',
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
        'The ewe is bleating after her lamb,\n' +
        'The cow is lowing after her calf;\n' +
        'The bullock is prancing,\n' +
        'The billy-goat farting,\n' +
        'Sing merrily, cuckoo!\n' +
        'Cuckoo, cuckoo,\n' +
        'You sing well, cuckoo,\n' +
        'Never stop now.\n\n' +
        'Sing, cuckoo, now; sing, cuckoo;\n' +
        'Sing, cuckoo; sing, cuckoo, now!',
      citation: 'lines 7–16 (with repeating pes refrain)',
      devices: ['Refrain', 'Imagery'],
      startLine: 7,
    },
    {
      text:
        'Perspice, Christicola, que dignacio,\n' +
        'Celicus agricola pro vitis vicio,\n' +
        'Filio non parcens exposuit mortis exicio;\n' +
        'Qui captivos semivivos a supplicio\n' +
        'Vite donat et secum coronat in celi solio.',
      translation:
        'Look, O lover of Christ, what condescension!\n' +
        'The heavenly husbandman, because of a fault in the vine,\n' +
        'not sparing his son, exposed him to the ordeal of death;\n' +
        'and he brings back the half-dead prisoners from torment\n' +
        'to life, and crowns them with himself on the throne of heaven.',
      citation: 'Latin lyrics (Perspice Christicola)',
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
        'heavenly husbandman',
        'fault in the vine',
        'not sparing his son',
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
