import type { Period, PeriodId } from './types'

export const periods: Record<PeriodId, Period> = {
  'old-english': {
    id: 'old-english',
    label: 'Old English',
    range: 'c. 650–1066',
    order: 1,
  },
  'middle-english': {
    id: 'middle-english',
    label: 'Middle English',
    range: '1066–1500',
    order: 2,
  },
  'early-modern': {
    id: 'early-modern',
    label: 'Early Modern',
    range: '1500–1660',
    order: 3,
  },
  restoration: {
    id: 'restoration',
    label: 'Restoration & 18th Century',
    range: '1660–1800',
    order: 4,
  },
  revolutionary: {
    id: 'revolutionary',
    label: 'Revolutionary Republic',
    range: '1765–1820',
    order: 5,
  },
  'american-renaissance': {
    id: 'american-renaissance',
    label: 'American Renaissance',
    range: '1830–1865',
    order: 6,
  },
  victorian: {
    id: 'victorian',
    label: 'Victorian & Decadent',
    range: '1837–1901',
    order: 7,
  },
  'realism-naturalism': {
    id: 'realism-naturalism',
    label: 'Realism & Naturalism',
    range: '1865–1915',
    order: 8,
  },
  modernism: {
    id: 'modernism',
    label: 'Modernism & Harlem Renaissance',
    range: '1914–1945',
    order: 9,
  },
  contemporary: {
    id: 'contemporary',
    label: 'Postwar & Contemporary',
    range: '1945–present',
    order: 10,
  },
}
