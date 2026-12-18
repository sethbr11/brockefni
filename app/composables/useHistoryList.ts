import { onMounted, ref, watch, type Ref } from 'vue'

/**
 * A list kept in the browser's history entry for this page. Back or Forward
 * (or a reload) returns to the page as it was left; a fresh visit from a link
 * starts with an empty list. Vue Router keeps its own data in the same entry
 * and merges rather than replaces it, so both survive.
 */
export function useHistoryList<T>(key: string): Ref<T[]> {
  const list = ref([]) as Ref<T[]>

  onMounted(() => {
    const saved = history.state?.[key]
    if (Array.isArray(saved)) list.value = saved
    watch(
      list,
      (value) =>
        history.replaceState({ ...history.state, [key]: [...value] }, ''),
      { deep: true }
    )
  })

  return list
}
