// Text colours that pass WCAG AA (4.5:1) on the site's page backgrounds.
// A brand colour that is too light (or, in dark mode, too dark) to read is
// moved toward black or white, one small step at a time, until it passes,
// so it keeps its hue and changes only as much as it has to.

const LIGHT_PAGE = '#f4f4f4' // --background-color
const DARK_PAGE = '#2c3e50' // --background-color in dark mode

type RGB = [number, number, number]

const parse = (hex: string): RGB => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB
}

const toHex = (rgb: RGB) =>
  '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

const luminance = (rgb: RGB) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as RGB
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(parse(a)), luminance(parse(b))].sort(
    (x, y) => y - x
  ) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

export function readableOn(color: string, background: string, ratio = 4.5) {
  const start = parse(color)
  const target: RGB =
    luminance(parse(background)) > 0.18 ? [0, 0, 0] : [255, 255, 255]
  for (let step = 0; step <= 20; step++) {
    const t = step / 20
    const mixed = start.map((v, i) => v + (target[i]! - v) * t) as RGB
    if (contrast(toHex(mixed), background) >= ratio) return toHex(mixed)
  }
  return toHex(target)
}

/** CSS variables holding readable versions of `color` for both themes. */
export const readableTextVars = (color: string) => ({
  '--theme-text-light': readableOn(color, LIGHT_PAGE),
  '--theme-text-dark': readableOn(color, DARK_PAGE),
})
