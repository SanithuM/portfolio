import type Lenis from 'lenis'

let instance: Lenis | null = null
export const setLenis = (l: Lenis | null) => (instance = l)
export const getLenis = () => instance

export function scrollToId(id: string) {
  if (id === 'top') {
    instance ? instance.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (!el) return
  instance ? instance.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' })
}
