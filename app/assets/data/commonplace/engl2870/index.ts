import type { Collection, Entry } from '../../commonplaceData'
import franklin from '@/assets/images/commonplace/engl2870-franklin-duplessis.jpg'
import blackVeil from '@/assets/images/commonplace/engl2870-ministers-black-veil.jpg'
import whitman from '@/assets/images/commonplace/engl2870-whitman-frontispiece.jpg'
import ulysses from '@/assets/images/commonplace/engl2870-ulysses-turner.jpg'
import lucrezia from '@/assets/images/commonplace/engl2870-lucrezia-medici.jpg'
import chilkoot from '@/assets/images/commonplace/engl2870-chilkoot-pass.jpg'
import wheatPit from '@/assets/images/commonplace/engl2870-wheat-pit.jpg'
import wilde from '@/assets/images/commonplace/engl2870-wilde-sarony.jpg'
import { orderedEntries } from '../entries'

// Each work lives in its own file in this folder (e.g. riprap.ts) and is
// picked up automatically; see ../engl2850/index.ts for how to fill one in.
// To add a work: create its file, then add its id to `order` below.

const files = import.meta.glob<Entry>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
})

const UVU_GREEN = '#275d38'

/** syllabus order (by entry id) */
const order = [
  'franklin-autobiography',
  'young-goodman-brown',
  'wakefield',
  'ministers-black-veil',
  'song-of-myself',
  'crossing-brooklyn-ferry',
  'out-of-the-cradle',
  'ulysses',
  'my-last-duchess',
  'owl-creek-bridge',
  'mrs-spring-fragrance',
  'criticism-and-fiction',
  'open-boat',
  'to-build-a-fire',
  'deal-in-wheat',
  'importance-of-being-earnest',
  'indian-camp',
  'short-happy-life-of-francis-macomber',
  'big-two-hearted-river',
  'hills-like-white-elephants',
  'clean-well-lighted-place',
  'road-not-taken',
  'mending-wall',
  'stopping-by-woods',
  'birches',
  'mowing',
  'nothing-gold-can-stay',
  'after-apple-picking',
  'come-in',
  'directive',
  'we-real-cool',
  'kitchenette-building',
  'of-robert-frost',
  'last-quatrain-emmett-till',
  'bronzeville-mother',
  'harlem',
  'i-too',
  'theme-for-english-b',
  'riprap',
  'song-of-solomon',
]

export const engl2870: Collection = {
  id: 'engl-2870',
  title: 'ENGL 2870',
  subtitle: 'Literary History II',
  kind: 'course',
  term: 'Fall 2026',
  description:
    'Survey of American and British literature from the Revolutionary Republic to the present — Dr. Todd Goddard at UVU.',
  initial: 'A',
  // UVU green tints the black-ink pages; paintings and photographs keep their colour
  covers: [
    {
      src: franklin,
      title: 'Benjamin Franklin',
      artist: 'Joseph-Siffred Duplessis',
      date: 'c. 1785',
      holder: 'National Portrait Gallery, Smithsonian Institution',
      note: 'For Franklin’s Autobiography: painted while Franklin was the American envoy in France, where he wrote Part Two of the Autobiography at Passy in 1784.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Joseph_Siffrein_Duplessis_-_Benjamin_Franklin_-_Google_Art_Project.jpg',
    },
    {
      src: blackVeil,
      tint: UVU_GREEN,
      title: '“The Minister’s Black Veil”, as first printed in The Token',
      artist: 'Nathaniel Hawthorne',
      date: '1836',
      holder: 'The Token and Atlantic Souvenir (Boston: Charles Bowen)',
      note: 'For Hawthorne’s “The Minister’s Black Veil”: the story’s first appearance, unsigned (“by the author of ‘Sights from a Steeple’”), in the gift annual The Token.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:The_Token,_1836_-_Minister%27s_Black_Veil.jpg',
    },
    {
      src: whitman,
      title: 'Walt Whitman, frontispiece to the first Leaves of Grass',
      artist: 'Samuel Hollyer, after a daguerreotype by Gabriel Harrison',
      date: '1854',
      holder: 'Morgan Library & Museum',
      note: 'For “Song of Myself”: the 1855 Leaves of Grass put no author’s name on its title page. This engraving of Whitman in work clothes faced it instead; his name only surfaces inside the poem, “Walt Whitman, an American, one of the roughs.”',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Walt_Whitman,_steel_engraving,_July_1854.jpg',
    },
    {
      src: ulysses,
      title: 'Ulysses Deriding Polyphemus',
      artist: 'J. M. W. Turner',
      date: '1829',
      holder: 'National Gallery, London',
      note: 'For Tennyson’s “Ulysses”: Turner shows the hero sailing from the Cyclops’ island in the Odyssey. Tennyson, four years later, imagines the same Ulysses grown old and setting out once more “to sail beyond the sunset.”',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Turner_-_Ulysses_deriding_Polyphemus_1829.jpg',
    },
    {
      src: lucrezia,
      title: 'Lucrezia de’ Medici, Duchess of Ferrara',
      artist: 'Workshop of Agnolo Bronzino',
      date: 'c. 1560',
      holder: 'Galleria Palatina, Palazzo Pitti, Florence',
      note: 'For Browning’s “My Last Duchess”: Lucrezia married Alfonso II d’Este, Duke of Ferrara, at thirteen and died at sixteen amid rumours of poison. She is usually taken to be the Duchess whose portrait the Duke shows off in the poem.',
      license: 'Public domain',
      source:
        "https://commons.wikimedia.org/wiki/File:Allori_Agnolo_Detto_Bronzino_(bottega)_-_Lucrezia_de'_Medici_-_Galleria_Palatina.jpg",
    },
    {
      src: wheatPit,
      title: 'In the wheat pit of the Board of Trade of the city of Chicago',
      date: 'c. 1920',
      holder: 'Library of Congress, Prints and Photographs Division',
      note: 'For Frank Norris’s “A Deal in Wheat”: traders in the Chicago Board of Trade’s wheat pit, where the story’s speculators corner the market and the price of bread climbs for the poor.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:In_the_wheat_pit_of_the_Board_of_Trade_of_the_city_of_Chicago_LCCN2013646364.jpg',
    },
    {
      src: chilkoot,
      title: 'Scales and summit of Chilkoot Pass',
      artist: 'Eric A. Hegg',
      date: '1898',
      holder: 'Museum of History & Industry, Seattle',
      note: 'For Jack London’s “To Build a Fire”: in the 1897–98 Klondike gold rush, miners crossed this pass into the Yukon, weighing their supplies at “the Scales” before the last steep climb to the summit. London went over it in 1897; the Yukon trail beyond is where the story’s lone traveler freezes.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Scales_and_summit_of_Chilkoot_Pass,_1898_(MOHAI_7249).jpg',
    },
    {
      src: wilde,
      title: 'Oscar Wilde',
      artist: 'Napoleon Sarony',
      date: '1882',
      holder: 'Library of Congress, Prints and Photographs Division',
      note: 'For The Importance of Being Earnest: Sarony photographed Wilde in New York on his 1882 American lecture tour, thirteen years before the play opened in London.',
      license: 'Public domain',
      source:
        'https://commons.wikimedia.org/wiki/File:Oscar_Wilde_by_Napoleon_Sarony._Three-quarter-length_photograph,_seated.jpg',
    },
  ],
  institution: 'UVU',
  institutionColor: UVU_GREEN,
  grouping: { by: 'period' },
  entries: orderedEntries(files, order),
}
