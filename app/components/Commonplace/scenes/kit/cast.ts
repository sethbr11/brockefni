/**
 * Recurring characters: the same costume every time they appear, like a Crash Course regular.
 * Spread onto a Figure and override what the scene needs:
 *   <Figure part="frost" v-bind="cast.frost" :x="800" :y="760" mood="happy" />
 */
export const cast = {
  /** Robert Frost: white-haired New England farmer-poet in a brown chore coat over a work shirt, no tie */
  frost: {
    body: 'coat',
    robe: 'wood',
    shirt: 'cloth-c',
    trim: 'cloth-c',
    legs: 'stone-2',
    hairColor: 'metal',
  },
  /** Walt Whitman, after the 1855 frontispiece: open shirt, work trousers, hat cocked, grey beard */
  whitman: {
    body: 'coat',
    robe: 'cloth-c',
    shirt: 'highlight',
    trim: 'highlight',
    legs: 'cloth-b',
    hat: 'brim',
    hatColor: 'ink',
    hairColor: 'metal',
    beard: true,
    beardColor: 'metal',
  },
  /** Nick Adams as a boy (Indian Camp), c. 1910: red flannel jacket, knickers — scale him ~0.6 */
  nickBoy: {
    body: 'coat',
    robe: 'cloth-a',
    shirt: 'cloth-c',
    trim: 'cloth-a',
    legs: 'wood-2',
    hairColor: 'hair',
  },
  /** Nick Adams grown (Big Two-Hearted River): same red flannel, now in a coat cut */
  nick: {
    body: 'coat',
    robe: 'cloth-a',
    shirt: 'cloth-c',
    trim: 'cloth-a',
    legs: 'stone-2',
    hairColor: 'hair',
  },
  /** Langston Hughes' speaker: 1920s suit and tie */
  hughes: {
    body: 'coat',
    robe: 'metal-2',
    legs: 'metal-2',
    trim: 'cloth-a',
    skin: 'skin-3',
    skin2: 'skin-3-shade',
    hairColor: 'ink',
  },
} as const
