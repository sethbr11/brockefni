/**
 * Like Math.random, but the same seed always gives the same run of numbers.
 * Use it to scatter things in a template: the prerendered page and the browser
 * then agree on where everything goes, and re-rendering doesn't move it.
 */
export const seededRandom = (seed: number) => {
  let state = Math.imul(seed, 0x9e3779b1)
  return () => {
    // mulberry32
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), state | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}
