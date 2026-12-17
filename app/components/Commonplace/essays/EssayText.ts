import { h, type FunctionalComponent } from 'vue'
import type { Inline } from '@/assets/data/commonplace/essays'

/** A run of essay text: italics, bold, links, and citations tied to their source. */
const EssayText: FunctionalComponent<{ inlines: Inline[] }> = ({ inlines }) =>
  inlines.map((i) => {
    if (i.em) return h('em', i.text)
    if (i.strong) return h('strong', i.text)
    if (i.cite)
      return h(
        'a',
        {
          class: 'cp-cite',
          href: `#cite-${i.cite}`,
          'data-cite': i.cite,
        },
        i.text
      )
    if (i.href)
      return h(
        'a',
        { href: i.href, target: '_blank', rel: 'noopener noreferrer' },
        i.text
      )
    return i.text
  })
EssayText.props = ['inlines']

export default EssayText
