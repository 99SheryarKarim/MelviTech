import { ref } from 'vue'

const root = typeof document !== 'undefined' ? document.documentElement : null
export const theme = ref(root?.dataset.theme === 'light' ? 'light' : 'dark')

function apply(next) {
  theme.value = next
  root.dataset.theme = next
  try {
    localStorage.setItem('mt-theme', next)
  } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#F4F4F1' : '#08090D')
  window.dispatchEvent(new CustomEvent('themechange', { detail: next }))
}

/** Switch theme with a circular reveal from the click point (View Transitions API when available). */
export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduce) return apply(next)

  const x = event?.clientX ?? window.innerWidth - 40
  const y = event?.clientY ?? 40
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const vt = document.startViewTransition(() => apply(next))
  vt.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
}
