import { onMounted } from 'vue'
import { useState } from '#app'

const STORAGE_KEY = 'cp-comments'

/**
 * Whether personal "My Comment" sections are shown on passages.
 * Persisted in localStorage ('on' | 'off'). Read on mount only,
 * so SSR and first client render agree. Enabled by default.
 */
export function useCommentPref() {
  const enabled = useState<boolean>('cp-comments', () => true)
  const loaded = useState<boolean>('cp-comments-loaded', () => false)

  function load() {
    if (loaded.value || typeof window === 'undefined') return
    try {
      const v = window.localStorage.getItem(STORAGE_KEY)
      if (v === 'off') enabled.value = false
      else if (v === 'on') enabled.value = true
    } catch {
      /* storage unavailable: keep default */
    }
    loaded.value = true
  }

  function set(value: boolean) {
    enabled.value = value
    loaded.value = true
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
    } catch {
      /* ignore */
    }
  }

  onMounted(load)

  return { enabled, loaded, load, set, toggle: () => set(!enabled.value) }
}
