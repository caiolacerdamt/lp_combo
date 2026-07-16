let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

export function scrollToId(selector) {
  const el = document.querySelector(selector)
  if (!el) {
    window.dispatchEvent(new CustomEvent('deferred-content:activate', { detail: selector }))
    return
  }
  if (lenis) {
    lenis.scrollTo(el, { offset: -72, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
