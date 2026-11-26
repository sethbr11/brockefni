import { onMounted } from 'vue'
import { useState } from '#app'

const STORAGE_KEY = 'cp-scenes'

/**
 * Class put on <html> before first paint while an intro scene is due, so the reader shows a
 * plain cover instead of flashing its content until the scene mounts.
 */
export const SCENE_PENDING_CLASS = 'cp-scene-pending'

/**
 * Inline head script: adds SCENE_PENDING_CLASS unless scenes are turned off. Only while the
 * page is first parsing (head scripts also run on client-side navigation, after the scene has
 * already mounted), and never for more than 8 s, so a failed load can't leave the cover up.
 */
export const scenePendingScript = `try{if(document.readyState==='loading'&&localStorage.getItem('${STORAGE_KEY}')!=='off'){var h=document.documentElement;h.classList.add('${SCENE_PENDING_CLASS}');setTimeout(function(){h.classList.remove('${SCENE_PENDING_CLASS}')},8000)}}catch(e){}`

/** The scene (or the decision not to play one) has taken over: drop the cover. */
export function clearScenePending() {
  if (typeof document !== 'undefined')
    document.documentElement.classList.remove(SCENE_PENDING_CLASS)
}

/**
 * Whether intro scenes play when entering a work. Persisted in localStorage
 * ('on' | 'off'). Read on mount only, so SSR and first client render agree.
 */
export function useScenePref() {
  const enabled = useState<boolean>('cp-scenes', () => true)
  const loaded = useState<boolean>('cp-scenes-loaded', () => false)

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

/** Monotonic counter; the layout's Replay button bumps it, the reader watches it. */
export function useSceneReplay() {
  return useState<number>('cp-scene-replay', () => 0)
}
