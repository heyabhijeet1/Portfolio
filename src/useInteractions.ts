import { useEffect } from 'react'
/** One listener for all spotlight effects, plus the active nav link. No re-renders. */
export function useInteractions() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-spot]')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - r.left}px`)
      el.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    const seen = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return
      document.querySelectorAll('nav a[href^="#"]').forEach(a =>
        a.getAttribute('href') === `#${en.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach(s => seen.observe(s))
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); seen.disconnect() }
  }, [])
}
