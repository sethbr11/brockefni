// A link that opens a new tab keeps focus here, so when the reader comes
// back the browser draws its focus ring (in the system accent colour) around
// it. Drop that focus after a mouse or touch click; a keyboard press
// (detail 0) keeps it, so keyboard users don't lose their place.
export default defineNuxtPlugin(() => {
  document.addEventListener('click', (event) => {
    if (event.detail === 0) return
    const link = (event.target as Element | null)?.closest?.(
      'a[target="_blank"]'
    )
    if (link instanceof HTMLElement) link.blur()
  })
})
